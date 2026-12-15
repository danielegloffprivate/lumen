# Brief: build Lumen packs from the best web sources, one per Lernziel

Lumen is a Matura study app. For each Lernziel assigned to you, find the best teaching sources on the web and turn
exactly those sources into a "Lumen pack" (JSON). Lumen shows these packs only when the learner switches
"Generate with Claude" on for that Lernziel, labelled "From sources Claude found".

Files (repository root = C:\Users\Egloff Daniel\Desktop\LernenApp):
- `tools/found/manifest.json`: every Lernziel: option, subject, lang, id, area, text, out (where the pack goes).
- `tools/found/prompt_template.txt`: the full instructions and the exact JSON shape. Read it fully first. Fill
  {{SUBJECT}}, {{ID}}, {{AREA}}, {{TEXT}}, {{LANG}} from the manifest entry and follow it exactly. Its "reply with a
  JSON code block" means: write that JSON (no code fence, nothing else) to the entry's `out` path.
- `tools/found/check_pack.py`: run `python tools/found/check_pack.py <out>` after writing; fix until it prints OK.

For each assigned Lernziel, in order:
1. Skip it if its `out` file already exists and passes the check.
2. Search the web (WebSearch) and read the candidate pages (WebFetch). Pick the 1–3 best: reputable, precise, at
   Matura level, in the entry's `lang` when possible. Openly licensed sources (Wikipedia, Serlo, ZUM, OER) are
   preferred when they are as good.
3. Build the pack ONLY from what those pages say. Put each page's real title and full URL in topic.sources
   ("kind": "url"). Never invent facts. Every block's "lernziele" is exactly ["<id>"].
4. Write in your own words. Never copy sentences or passages from a source (short technical terms and formulas
   are fine). The packs are published in a public repository.
5. Maths, physics, chemistry: solve every worked example, check question and answer key yourself and verify it a
   second way (you can run `python -c "..."` to compute). Every number must be exactly right.
6. Language subjects (Französisch, Englisch): write the pack in that language; for Deutsch in German.
7. Write the file (create folders as needed), UTF-8, then run the check script and fix every problem.

Do not edit any other file, do not commit, do not run git. If no usable source can be found for a Lernziel, write
nothing for it and list it in your final report with the reason. Final report: one line per Lernziel: id, OK or
the problem, and the source domains used.
