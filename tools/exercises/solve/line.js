// Plays "Line by line" by typing every line.
export default async (stage, t, { $, type, click, tick }) => {
  for (const s of t.steps) { type($('input.math-field'), [s.line].flat().join('; ')); click('Check line'); await tick(5); }
};
