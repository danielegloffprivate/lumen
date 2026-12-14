// Materials -> outline -> learning blocks.
// Step 1 plans the course from ALL sources together (groups + block scopes).
// Step 2 writes each block. The source documents are marked for prompt caching,
// so the per-block calls re-read them cheaply instead of paying full price every time.
import { generateJSON } from './claude.js';
import { OUTLINE_SCHEMA, BLOCK_SCHEMA, normalizeBlock, normSourceRefs } from '../core/schema.js';
import { OUTLINE_SYSTEM, BLOCK_SYSTEM, outlinePrompt, blockPrompt } from './prompts.js';
import { uid } from '../core/ui.js';

const MAX_BLOCKS = 60;
const CONCURRENCY = 3;
const MAX_REQUEST_BYTES = 30 * 1024 * 1024; // the API accepts 32 MB per request

function documentBlock(source, i) {
  const title = `Source ${i + 1}: ${source.name}`;
  if (source.pdfBase64) return { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: source.pdfBase64 }, title };
  return { type: 'document', source: { type: 'text', media_type: 'text/plain', data: source.text }, title };
}

function documentBlocks(sources) {
  const docs = sources.map(documentBlock);
  // One cache breakpoint after the last document caches all of them as a prefix.
  docs[docs.length - 1] = { ...docs[docs.length - 1], cache_control: { type: 'ephemeral' } };
  return docs;
}

/**
 * @param sources [{ id, kind, name, text?, pdfBase64?, url? }]  (already fetched/read)
 * @param opts    { granularity, focus, signal, onStep(msg), onProgress(0..1) }
 * @returns       { topic, blocks, failed }
 */
export async function buildTopic(sources, { granularity, focus, subject = null, signal, onStep = () => {}, onProgress = () => {} }) {
  if (!sources.length) throw new Error('Add at least one source.');
  const bytes = sources.reduce((n, s) => n + (s.pdfBase64?.length || 0) + (s.text?.length || 0), 0);
  if (bytes > MAX_REQUEST_BYTES) throw new Error('Together these sources are too large for one topic (over ~30 MB). Split them into two topics.');
  const docs = documentBlocks(sources);
  const names = sources.map((s) => s.name);

  onStep(sources.length > 1 ? `Reading ${sources.length} sources and planning one course from them…` : 'Reading the material and planning the course…');
  onProgress(0.03);
  const { data: outline } = await generateJSON({
    system: OUTLINE_SYSTEM,
    content: [...docs, { type: 'text', text: outlinePrompt({ granularity, focus, names, subject }) }],
    schema: OUTLINE_SCHEMA,
    effort: 'high',
    signal,
  });

  const plan = [];
  for (const g of outline.groups || []) for (const b of g.blocks || []) if (plan.length < MAX_BLOCKS) plan.push({ group: g, block: b });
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
          content: [...docs, { type: 'text', text: blockPrompt(outline, group, block, i, plan.length, names, subject) }],
          schema: BLOCK_SCHEMA,
          effort: 'medium',
          maxTokens: 64000, // math blocks (templates + worked examples) are long
          signal,
        });
        const lb = normalizeBlock(data, { id: uid(), topicId, groupId: groupIds.get(group), order: i }, { sourceCount: sources.length });
        if (!lb.story.scenes.length) throw new Error('empty story');
        if (!lb.sources.some((r) => r.location)) lb.sources = normSourceRefs(block.sources, sources.length);
        if (subject) {
          const known = new Set(subject.lernziele.map((x) => x.id));
          lb.lernziele = lb.lernziele.filter((x) => known.has(x));
        } else lb.lernziele = [];
        results[i] = lb;
        onStep(`✓ ${lb.emoji} ${lb.title}`);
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
  return { topic, blocks, failed };
}
