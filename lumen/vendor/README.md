# Bundled libraries

Lumen loads nothing from a CDN: these copies ship with the app. `npm run check` compares them with the checksums below. Two or three times a year, look for security fixes: `npm audit` in an empty folder with these versions as `dependencies` (last done: December 2026, nothing open).

| File | Library | Source | SHA-256 |
|---|---|---|---|
| `anthropic/sdk.mjs` | @anthropic-ai/sdk 1.21.0 (MIT) | esm.sh browser bundle | `927e966a044af673700bcae48b34a43acf7f3e334ae0e5beef7e12d8f305a3e8` |
| `katex/katex.mjs` | KaTeX 0.19.1 (MIT) | npm, `dist/katex.min.js` wrapped as a module | `79d28c69509b0438df4beb99fb69f93057acdc4f46da71fab63633f708919c69` |
| `katex/katex.min.css` | KaTeX 0.19.1 | npm, `dist/katex.min.css` with only the woff2 fonts | `1a18155222e88777a8ad26099cca6bddb1a5173c3f8e6aecb7904002114c14e1` |
| `pdfjs/pdf.min.mjs` | pdfjs-dist 4.10.38 (Apache 2.0) | npm, `build/` | `27fc2a057a00f92a4334ad06e17dbd7259912954e9fb7f76400bcca5fd190a9c` |
| `pdfjs/pdf.worker.min.mjs` | pdfjs-dist 4.10.38 | npm, `build/` | `1baa1844c89c80a5b2797c916e75ab29254be46d8e9cb53cb6364d7aad84be36` |
| `supabase/supabase-js.mjs` | @supabase/supabase-js 2.120.1 (MIT) | esm.sh browser bundle | `36f05a6eef1000df290580290efd71f6925a33b9b6dbbd42eba8ee66f02e7a94` |

## Updating KaTeX
In a new empty folder: `npm pack katex@<version>` and unpack it. Then
- `katex/katex.mjs` = `const module = { exports: {} }, exports = module.exports;` + `dist/katex.min.js` + `export default module.exports;` (half the size of the `katex.mjs` from the package)
- `katex/katex.min.css` = `dist/katex.min.css` without the `.woff` and `.ttf` sources
- `katex/fonts/` = the `.woff2` files, `katex/LICENSE` = `LICENSE`
- new version and checksums in the table above: `sha256sum lumen/vendor/katex/katex.m*`

KaTeX runs with `trust` off, so formulas can't add links, pictures or attributes.
