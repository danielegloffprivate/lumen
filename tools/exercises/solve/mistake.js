// Plays "Find the mistake": taps the wrong line and types its correction.
export default async (stage, t, { $, $$, type, click, tick }) => {
  $$('.options > .option')[t.bad].click(); await tick(5);
  type($('input.math-field'), t.fix); click('Check line'); await tick(5);
};
