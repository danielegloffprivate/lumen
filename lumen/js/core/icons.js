// Line icons (24×24, drawn with the current text colour). One place, one style: Lumen uses no emojis.
const NS = 'http://www.w3.org/2000/svg';
const P = {
  menu: 'M4 8h16M4 16h10',
  close: 'M6 6l12 12M18 6L6 18',
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  down: 'M5 9l7 7 7-7',
  plus: 'M12 5v14M5 12h14',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  profile: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c1-4 4-5.5 7.5-5.5s6.500 1.500 7.500 5.500',
  matura: 'M2.500 20L9 7l4 7 2.500-4L21.500 20zM9 7V3l4 1.500L9 6',
  knowledge: 'M12 6.500C10 5 7 4.500 3.500 4.500v14c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2v-14C17 4.500 14 5 12 6.500zM12 6.500v14',
  lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  exam: 'M6 3.500h9l3.500 3.500v13.500H6zM9 11h6M9 15h6',
  pen: 'M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z',
  award: 'M12 14a5 5 0 100-10 5 5 0 000 10zM9 13.500L7.500 21l4.500-2.500 4.500 2.500L15 13.500',
  speak: 'M4 5h16v11h-9l-4 4v-4H4z',
  search: 'M10.500 17a6.500 6.500 0 100-13 6.500 6.500 0 000 13zM15.500 15.500L20.500 20.500',
  target: 'M12 20.500a8.500 8.500 0 100-17 8.500 8.500 0 000 17zM12 15.500a3.500 3.500 0 100-7 3.500 3.500 0 000 7z',
  link: 'M10 14l4-4M8.500 10.500L6 13a3.500 3.500 0 005 5l2.500-2.500M15.500 13.500L18 11a3.500 3.500 0 00-5-5l-2.500 2.500',
  file: 'M6 3.500h8l4.500 4.500v12.500H6zM14 3.500V8h4.500',
  text: 'M5 6h14M5 10.500h14M5 15h9',
  external: 'M8 16L17 7M9.500 7H17v7.500',
  trash: 'M5 7h14M9.500 7V4.500h5V7M7 7l1 13h8l1-13',
  calendar: 'M4 6h16v14H4zM4 10.500h16M8.500 3.500V7M15.500 3.500V7',
  sliders: 'M4 8h9M17 8h3M15 5.500v5M4 16h3M11 16h9M9 13.500v5',
  offline: 'M4 4l16 16M7.500 9.500A5 5 0 006 19h11M10.500 6.500A6 6 0 0117.500 12 3.500 3.500 0 0120 17',
  alert: 'M12 4l9 16H3zM12 10v4.500M12 17.300h.01',
  copy: 'M9 9h11v11H9zM5.500 15H4V4h11v1.500',
  calculator: 'M5.500 3.500h13v17h-13zM8.500 7h7v3h-7zM8.500 13.500h.01M12 13.500h.01M15.500 13.500h.01M8.500 17h.01M12 17h.01M15.500 17h.01',
  // minigames
  cards: 'M8 7h11v13H8zM5 17V4h11',
  gap: 'M4 8h16M4 16h3M17 16h3M9.500 18h5',
  order: 'M10 6h10M10 12h10M10 18h10M5 5v3M4 12h2M4 18h2',
  quiz: 'M9 9a3 3 0 116 0c0 2-3 2.500-3 4.500M12 17.500h.01',
  bolt: 'M13 3L5 13.500h6L10 21l8-10.500h-6z',
  steps: 'M4 19h5v-5h5V9h5V4',
};

export function icon(name, size = 22) {
  const svg = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'square', 'stroke-linejoin': 'miter', 'aria-hidden': 'true', class: 'icon' })) svg.setAttribute(k, v);
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', P[name] || P.file);
  svg.append(path);
  return svg;
}
