// Plays "Area fields": fills every field (edges and cells) in reading order, then answers the last question.
export default async (stage, t, { $$, type, click, tick }) => {
  const all = [];
  if (t.kind === 'grid') {
    t.cols.forEach((c, i) => t.askC?.[i] && all.push(c));
    t.rows.forEach((r, j) => { if (t.askR?.[j]) all.push(r); t.cols.forEach((_, i) => (t.modes?.[j]?.[i] || 'ask') === 'ask' && all.push(t.cells[j][i])); });
  } else if (t.kind === 'prob') t.cols.forEach((c) => c.cells.forEach((k) => k.given || all.push(k.src || k.v)));
  else t.pieces.forEach((p) => all.push(p.v));
  const inputs = $$('input.math-field');
  if (inputs.length !== all.length) throw new Error(`${inputs.length} fields, expected ${all.length}`);
  all.forEach((v, i) => type(inputs[i], String(v).replace('.', ',')));
  click('Check'); await tick(5);
  if (t.final) { type($$('input.math-field').at(-1), t.final.ans); click('Check'); await tick(5); }
};
