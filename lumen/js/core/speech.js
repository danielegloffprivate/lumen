// Speak instead of type: a microphone button that writes what you say into a text field.
// Uses the browser's speech recognition where it exists (Chrome, Edge, Safari). Where it doesn't,
// the keyboard's own dictation key (on iPhone/iPad) works in the same text field.
import { h, toast } from './ui.js';

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = () => !!Recognition;

const LANGS = { german: 'de-CH', deutsch: 'de-CH', french: 'fr-CH', französisch: 'fr-CH', english: 'en-GB', englisch: 'en-GB', italian: 'it-CH', italienisch: 'it-CH', spanish: 'es-ES', spanisch: 'es-ES' };
/** "German" / "Deutsch" / "fr" → a speech language tag. */
export function speechLang(language) {
  const l = String(language || '').toLowerCase();
  if (LANGS[l]) return LANGS[l];
  if (/^(fr|en|it|de)/.test(l)) return { fr: 'fr-CH', en: 'en-GB', it: 'it-CH', de: 'de-CH' }[l.slice(0, 2)];
  return 'de-CH';
}

/**
 * A button for a textarea. Returns { el, stop() }. el is a small hint when recognition isn't available.
 */
export function micButton(textarea, lang = 'de-CH') {
  if (!Recognition) {
    return { el: h('div', { class: 'small faint' }, 'To speak instead of typing, tap the microphone on your keyboard.'), stop() {} };
  }
  let rec = null, base = '';
  const btn = h('button', { class: 'btn', type: 'button', style: { minHeight: '52px' } }, 'Speak');
  const set = (on) => { btn.textContent = on ? 'Stop' : 'Speak'; btn.classList.toggle('primary', on); btn.setAttribute('aria-pressed', String(on)); };
  const stop = () => { try { rec?.stop(); } catch { /* already stopped */ } rec = null; set(false); };
  btn.addEventListener('click', () => {
    if (rec) return stop();
    rec = new Recognition();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    base = textarea.value ? `${textarea.value.trim()} ` : '';
    rec.onresult = (e) => {
      if (!textarea.isConnected) return stop(); // the screen was left while listening
      let finalText = '', interim = '';
      for (let k = 0; k < e.results.length; k++) {
        const r = e.results[k];
        if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript;
      }
      textarea.value = `${base}${finalText}${interim}`.replace(/\s+/g, ' ');
      textarea.dispatchEvent(new Event('input'));
    };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') toast('Microphone not allowed — use the microphone key on your keyboard instead.', 'bad');
      else if (e.error === 'network') toast('Speech recognition needs the internet. The microphone key on your keyboard may still work.', 'bad');
      else if (e.error === 'no-speech') toast('Nothing heard. Tap Speak and try again.');
      stop();
    };
    rec.onend = () => { if (rec) { rec = null; set(false); } };
    try { rec.start(); set(true); } catch { stop(); }
  });
  return { el: btn, stop };
}
