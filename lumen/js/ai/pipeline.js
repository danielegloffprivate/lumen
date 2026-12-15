// Materials -> outline -> learning blocks.
// Step 1 plans the course from ALL sources together (groups + block scopes).
// Step 2 writes each block. The source documents are marked for prompt caching,
// so the per-block calls re-read them cheaply instead of paying full price every time.
// Step 3 (blocks with calculations only) has every calculation recomputed and fixed before saving.
import { generateJSON } from './claude.js';
import { OUTLINE_SCHEMA, BLOCK_SCHEMA, normalizeBlock, normSourceRefs, isMathBlock } from '../core/schema.js';
import { OUTLINE_SYSTEM, BLOCK_SYSTEM, outlinePrompt, blockPrompt } from './prompts.js';
import { uid } from '../core/ui.js';
import { extractFigures, imageForClaude } from './figures.js';
import { verifyBlock } from './verify.js';

const MAX_BLOCKS = 60;
const CONCURRENCY = 3;
const MAX_FIGURES_PER_BLOCK = 4;
const MAX_REQUEST_BYTES = 30 * 1024 * 1024; // the API accepts 32 MB per request

async function documentBlocks(sources) {
  const docs = [];
  for (const [i, source] of sources.entries()) {
    const title = `Source ${i + 1}: ${source.name}`;
    if (source.kind === 'image') {
      // A photo/scan of a page: sent as an image (downscaled to the size Claude reads anyway).
      source.image ||= await imageForClaude(source.blob);
      docs.push({ type: 'text', text: `${title} (photo or scan of a page)` });
      docs.push({ type: 'image', source: { type: 'base64', media_type: source.image.mediaType, data: source.image.data } });
    } else if (source.pdfBase64) {
      docs.push({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: source.pdfBase64 }, title });
    } else {
      docs.push({ type: 'document', source: { type: 'text', media_type: 'text/plain', data: source.text }, title });
    }
  }
  // One cache breakpoint after the last document caches all of them as a prefix.
  docs[docs.length - 1] = { ...docs[docs.length - 1], cache_control: { type: 'ephemeral' } };
  return docs;
}

/** Cut out the figures a block asked for; returns media records and fixes the block's figure references. */
async function attachFigures(lb, sources, signal) {
  const requests = (lb._figureRequests || []).slice(0, MAX_FIGURES_PER_BLOCK);
  delete lb._figureRequests;
  if (!requests.length) return [];
  const found = (await extractFigures(requests, sources, { signal })).sort((a, b) => a.index - b.index);
  const remap = new Map();
  const media = found.map((f, k) => {
    remap.set(f.index, k);
    return { id: `${lb.id}:f${k}`, blockId: lb.id, blob: f.blob, type: 'image/jpeg', width: f.width, height: f.height };
  });
  lb.figures = found.map((f, k) => ({ id: media[k].id, caption: requests[f.index].caption, alt: requests[f.index].description }));
  lb.story.scenes.forEach((sc) => { sc.figure = remap.has(sc.figure) ? remap.get(sc.figure) : -1; });
  return media;
}

/**
 * @param sources [{ id, kind, name, text?, pdfBase64?, url? }]  (already fetched/read)
 * @param opts    { granularity, focus, signal, onStep(msg), onProgress(0..1) }
 * @returns       { topic, blocks, media, lernzielEstimates, failed }
 */
export async function buildTopic(sources, { granularity, focus, subject = null, maxBlocks = MAX_BLOCKS, signal, onStep = () => {}, onProgress = () => {} }) {
  if (!sources.length) throw new Error('Add at least one source.');
  const bytes = sources.reduce((n, s) => n + (s.pdfBase64?.length || 0) + (s.text?.length || 0) + (s.kind === 'image' ? Math.min(s.blob.size, 4e6) : 0), 0);
  if (bytes > MAX_REQUEST_BYTES) throw new Error('Together these sources are too large for one topic (over ~30 MB). Split them into two topics.');
  const docs = await documentBlocks(sources);
  const hasVisuals = sources.some((s) => s.kind === 'pdf' || s.kind === 'image' || s.pdfBase64);
  const allMedia = [];
  const names = sources.map((s) => s.name);

  onStep(sources.length > 1 ? `Reading ${sources.length} sources and planning one course from them…` : 'Reading the material and planning the course…');
  onProgress(0.03);
  // The outline call uses a different schema and effort than the block calls, so it could never reuse their
  // cache: it reads the documents without writing a cache entry (a write costs 1.25× and would be wasted).
  const { cache_control: _unused, ...lastDoc } = docs[docs.length - 1];
  const { data: outline } = await generateJSON({
    system: OUTLINE_SYSTEM,
    content: [...docs.slice(0, -1), lastDoc, { type: 'text', text: outlinePrompt({ granularity, focus, names, subject }) }],
    schema: OUTLINE_SCHEMA,
    effort: 'high',
    label: 'plan course',
    signal,
  });

  const plan = [];
  for (const g of outline.groups || []) for (const b of g.blocks || []) if (plan.length < Math.min(maxBlocks, MAX_BLOCKS)) plan.push({ group: g, block: b });
  if (!plan.length) throw new Error('Claude could not find anything to learn in this material.');
  onStep(`Planned ${plan.length} learning blocks in ${outline.groups.length} group(s): “${outline.title}”.`);
  onProgress(0.1);

  const topicId = uid();
  const groupIds = new Map(outline.groups.map((g) => [g, uid()]));
  const results = new Array(plan.length);
  const failed = [];
  let done = 0;

  const makeOne = async (i) => {
    const { group, block } = plan[i];
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const { data } = await generateJSON({
          system: BLOCK_SYSTEM,
          content: [...docs, { type: 'text', text: blockPrompt(outline, group, block, i, plan.length, names, subject, hasVisuals) }],
          schema: BLOCK_SCHEMA,
          effort: 'medium',
          maxTokens: 64000, // math blocks (templates + worked examples) are long
          label: 'write blocks',
          signal,
        });
        const lb = normalizeBlock(data, { id: uid(), topicId, groupId: groupIds.get(group), order: i }, { sourceCount: sources.length });
        if (!lb.story.scenes.length) throw new Error('empty story');
        if (!lb.sources.some((r) => r.location)) lb.sources = normSourceRefs(block.sources, sources.length);
        if (subject) {
          const known = new Set(subject.lernziele.map((x) => x.id));
          lb.lernziele = lb.lernziele.filter((x) => known.has(x));
        } else lb.lernziele = [];
        if (hasVisuals && lb._figureRequests?.length) {
          onStep(`  ↳ cutting out ${Math.min(lb._figureRequests.length, MAX_FIGURES_PER_BLOCK)} figure(s) for “${lb.title}”…`);
          allMedia.push(...await attachFigures(lb, sources, signal));
        }
        delete lb._figureRequests;
        if (isMathBlock(lb)) {
          onStep(`  ↳ checking every calculation in “${lb.title}”…`);
          try {
            const { fixed } = await verifyBlock(lb, { signal });
            if (fixed) onStep(`  ↳ corrected ${fixed} item${fixed > 1 ? 's' : ''} in “${lb.title}”`);
          } catch (e) { if (signal?.aborted) throw e; onStep(`  ↳ calculation check skipped (${e.message})`); }
        }
        results[i] = lb;
        onStep(`✓ ${lb.emoji} ${lb.title}${lb.figures.length ? ` · ${lb.figures.length} figure${lb.figures.length > 1 ? 's' : ''}` : ''}`);
        break;
      } catch (e) {
        if (signal?.aborted) throw e;
        if (attempt === 1) { failed.push(block.title); onStep(`✗ ${block.title}: ${e.message}`); }
      }
    }
    done++;
    onProgress(0.1 + 0.9 * (done / plan.length));
  };

  // First block alone (writes the prompt cache), then the rest in parallel.
  await makeOne(0);
  let next = 1;
  const worker = async () => { while (next < plan.length) { const i = next++; await makeOne(i); } };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const blocks = results.filter(Boolean);
  if (!blocks.length) throw new Error('No learning blocks could be generated.');
  const groups = outline.groups.map((g) => ({
    id: groupIds.get(g),
    title: g.title,
    blockIds: blocks.filter((b) => b.groupId === groupIds.get(g)).map((b) => b.id),
  })).filter((g) => g.blockIds.length);

  const topic = {
    id: topicId,
    title: outline.title,
    emoji: (outline.emoji || '📚').slice(0, 4),
    summary: outline.summary,
    language: outline.language,
    sources: sources.map((s) => ({ id: s.id, kind: s.kind, name: s.name, url: s.url || null, hasFile: false })),
    subjectId: subject?.slot || null,
    groups,
    createdAt: Date.now(),
  };
  // Effort per Lernziel of the subject (Matura): only valid ids, sane ranges.
  const known = new Set((subject?.lernziele || []).map((x) => x.id));
  const lernzielEstimates = Object.fromEntries((outline.lernzielEstimates || [])
    .filter((e) => known.has(e.id) && +e.minutes > 0)
    .map((e) => [e.id, { minutes: Math.min(600, Math.max(5, Math.round(+e.minutes))), difficulty: Math.min(5, Math.max(1, parseInt(e.difficulty, 10) || 3)) }]));
  const keptMedia = allMedia.filter((m) => blocks.some((b) => b.id === m.blockId));
  return { topic, blocks, media: keptMedia, lernzielEstimates, failed };
}
