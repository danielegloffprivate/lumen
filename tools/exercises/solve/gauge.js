// Plays "Guess the number": moves the slider, locks the guess in, picks the right answer to the follow-up question.
export default async (stage, t, { $, $$, type, click, tick }) => {
  const { rich } = await import('/js/games/hands/kit.js');
  const s = $('input[type="range"]'); type(s, Math.round(+s.max * (0.1 + 0.8 * Math.random()))); click('That’s my guess'); await tick(5);
  const want = document.createElement('div'); want.append(rich(t.ask.o[0]));
  $$('.option').find((b) => b.textContent === want.textContent).click(); await tick(5);
};
