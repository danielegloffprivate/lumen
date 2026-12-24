// Only rules that find real mistakes; the style is up to the author.
const names = (text) => Object.fromEntries(text.trim().split(/\s+/).map((n) => [n, 'readonly']));
const both = names(`console crypto fetch performance structuredClone setTimeout clearTimeout setInterval clearInterval queueMicrotask
  URL URLSearchParams Response Request Headers Blob File FormData AbortController AbortSignal TextEncoder TextDecoder DOMException
  Event EventTarget CustomEvent MessageChannel BroadcastChannel atob btoa navigator`);
const browser = names(`window document location history localStorage sessionStorage indexedDB IDBKeyRange caches matchMedia getComputedStyle
  requestAnimationFrame cancelAnimationFrame requestIdleCallback cancelIdleCallback addEventListener removeEventListener dispatchEvent
  innerWidth innerHeight scrollTo scrollBy scrollX scrollY visualViewport devicePixelRatio alert confirm open getSelection
  Node Element HTMLElement SVGElement DocumentFragment DOMParser XMLSerializer Image Audio AudioContext webkitAudioContext FileReader
  MutationObserver ResizeObserver IntersectionObserver PerformanceObserver KeyboardEvent MouseEvent PointerEvent InputEvent NodeFilter
  createImageBitmap OffscreenCanvas SpeechSynthesisUtterance speechSynthesis CSS DOMRect DOMPoint Range Option ClipboardItem`);
const node = names('process Buffer setImmediate clearImmediate global globalThis');
const rules = {
  'no-undef': 'error', 'no-dupe-args': 'error', 'no-dupe-class-members': 'error', 'no-dupe-else-if': 'error',
  'no-duplicate-case': 'error', 'no-unreachable': 'error', 'no-const-assign': 'error', 'no-class-assign': 'error', 'no-func-assign': 'error',
  'no-import-assign': 'error', 'no-self-assign': 'error', 'no-self-compare': 'error', 'no-unsafe-negation': 'error',
  'no-unsafe-finally': 'error', 'no-loss-of-precision': 'error', 'use-isnan': 'error', 'valid-typeof': 'error', 'getter-return': 'error',
  'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
  'no-this-before-super': 'error', 'constructor-super': 'error', 'no-invalid-regexp': 'error', 'no-async-promise-executor': 'error',
};
export default [
  { ignores: ['lumen/vendor/**', 'node_modules/**'] },
  { linterOptions: { reportUnusedDisableDirectives: 'off' } },
  { files: ['lumen/js/**/*.js'], languageOptions: { sourceType: 'module', globals: { ...both, ...browser } }, rules },
  { files: ['lumen/js/boot.js'], languageOptions: { sourceType: 'script', ecmaVersion: 5, globals: { ...both, ...browser, Promise: 'readonly' } }, rules },
  { files: ['lumen/sw.js'], languageOptions: { sourceType: 'script', globals: { ...both, ...names('self caches clients') } }, rules },
  { files: ['tests/**/*.mjs', 'tools/**/*.mjs', '*.mjs'], languageOptions: { sourceType: 'module', globals: { ...both, ...browser, ...node } }, rules },
];
