// Text size of the whole app (Settings, Learning): an installed app has no browser menu for it. Kept on this device.
const KEY = 'lumen-text';
export const TEXT_SIZES = [['100', 'Normal'], ['112.5', 'Large'], ['125', 'Extra large']];

export function getTextSize() {
  let v = null;
  try { v = localStorage.getItem(KEY); } catch { /* storage blocked */ }
  return TEXT_SIZES.some(([x]) => x === v) ? v : '100';
}
const apply = () => { const v = getTextSize(); document.documentElement.style.fontSize = v === '100' ? '' : `${v}%`; };
export function setTextSize(v) { try { localStorage.setItem(KEY, v); } catch { /* storage blocked */ } apply(); }
apply();
