// A small math topic to try the math features (exercise trainer, worked examples, story exercises) without an API key.
export const DEMO_MATH_PACK = {
  format: 'lumen-pack',
  version: 2,
  topic: {
    title: 'Quadratische Gleichungen',
    emoji: '📐',
    summary: 'Quadratische Gleichungen sicher lösen: Diskriminante, Lösungsformel, Faktorisieren und Vieta — mit unbegrenzt vielen Übungsaufgaben.',
    sources: [{ kind: 'url', name: 'Wikipedia: Quadratische Gleichung', url: 'https://de.wikipedia.org/wiki/Quadratische_Gleichung' }],
  },
  groups: [{
    title: 'Quadratische Gleichungen',
    blocks: [
      {
        title: 'Lösungsformel und Diskriminante',
        emoji: '🧮',
        sources: [{ source: 1, location: 'Lösungsformel; Diskriminante' }],
        lernziele: ['mathematik-02'],
        overview: [
          'Eine **quadratische Gleichung** hat die Form $ax^2 + bx + c = 0$ mit $a \\neq 0$. Zuerst bringst du sie immer in diese Form.',
          'Die **Diskriminante** $D = b^2 - 4ac$ sagt dir, wie viele Lösungen es gibt: $D > 0$ zwei, $D = 0$ eine, $D < 0$ keine reelle Lösung.',
          'Die Lösungen liefert die **Lösungsformel** (Mitternachtsformel): $$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$$',
        ],
        keyPoints: [
          'Zuerst auf die Form $ax^2 + bx + c = 0$ bringen.',
          '$a$, $b$, $c$ mit Vorzeichen ablesen.',
          '$D = b^2 - 4ac$ entscheidet über die Anzahl Lösungen.',
          '$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$',
          'Probe: Lösung einsetzen, es muss $0$ herauskommen.',
        ],
        story: {
          title: 'Der Brunnen von Bern',
          setting: 'Du hilfst einer Ingenieurin, einen Springbrunnen zu planen. Die Wasserbahn ist eine Parabel — und jede Frage führt auf eine quadratische Gleichung.',
          scenes: [
            {
              heading: 'Die Normalform',
              narration: ['„Erst Ordnung schaffen“, sagt die Ingenieurin. Jede Gleichung kommt in die Form $ax^2 + bx + c = 0$.', 'Bei $2x^2 - 3x + 1 = 0$ ist $a = 2$, $b = -3$, $c = 1$. **Das Vorzeichen gehört dazu.**'],
              challenge: { prompt: 'In $3x^2 - 5x + 2 = 0$: Wie gross ist $b$?', options: ['$3$', '$-5$', '$2$', '$5$'], answer: 1, explain: 'b ist der Faktor vor $x$, mit Vorzeichen: $b = -5$.' },
            },
            {
              heading: 'Die Diskriminante',
              narration: ['„Bevor wir rechnen: Gibt es überhaupt Lösungen?“ Dafür gibt es $D = b^2 - 4ac$.', 'Beispiel $x^2 + 4x + 3 = 0$: $D = 4^2 - 4 \\cdot 1 \\cdot 3 = 16 - 12 = 4$. Positiv — also zwei Lösungen.'],
              challenge: { prompt: 'Berechne $D$ für $x^2 - 2x - 8 = 0$.', options: [], answer: -1, explain: '$D = (-2)^2 - 4 \\cdot 1 \\cdot (-8) = 4 + 32 = 36$.', exercise: { kind: 'number', exprs: ['36'], vars: [] } },
            },
            {
              heading: 'Die Lösungsformel',
              narration: ['Jetzt die Formel: $x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$.', 'Für $x^2 + 4x + 3 = 0$ mit $D = 4$: $x_{1,2} = \\frac{-4 \\pm 2}{2}$, also $x_1 = -3$ und $x_2 = -1$.'],
              challenge: { prompt: 'Löse $x^2 - 2x - 8 = 0$. Gib beide Lösungen an, getrennt mit ;', options: [], answer: -1, explain: '$x_{1,2} = \\frac{2 \\pm 6}{2}$, also $x_1 = -2$, $x_2 = 4$.', exercise: { kind: 'set', exprs: ['-2', '4'], vars: [] } },
            },
            {
              heading: 'Wenn D negativ ist',
              narration: ['Beim letzten Entwurf rechnet die Ingenieurin $D$ und erhält eine negative Zahl.', '„Dann trifft der Strahl diese Höhe nie“, sagt sie. Aus einer negativen Zahl kann man keine reelle Wurzel ziehen — **keine Lösung**.'],
              challenge: { prompt: 'Wie viele reelle Lösungen hat $x^2 + 2x + 5 = 0$?', options: ['$0$', '$1$', '$2$'], answer: 0, explain: '$D = 4 - 20 = -16 < 0$: keine reelle Lösung.' },
            },
          ],
          ending: 'Der Brunnen ist geplant. Du weisst jetzt: Normalform, Diskriminante, Lösungsformel — und bei $D < 0$ gibt es keine reelle Lösung.',
        },
        terms: [
          { term: 'Diskriminante', definition: '$D = b^2 - 4ac$, entscheidet über die Anzahl reeller Lösungen.' },
          { term: 'Lösungsformel', definition: '$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$ („Mitternachtsformel“).' },
          { term: 'Normalform', definition: 'Die Form $ax^2 + bx + c = 0$ mit $a \\neq 0$.' },
          { term: 'Doppellösung', definition: 'Bei $D = 0$ fallen beide Lösungen zusammen: $x = -\\frac{b}{2a}$.' },
          { term: 'Probe', definition: 'Lösung in die Gleichung einsetzen und prüfen, ob $0$ herauskommt.' },
        ],
        facts: [
          { statement: 'Ist $D < 0$, hat die Gleichung keine reelle Lösung.', isTrue: true, explain: 'Aus einer negativen Zahl gibt es keine reelle Wurzel.' },
          { statement: 'Bei $D = 0$ gibt es zwei verschiedene Lösungen.', isTrue: false, explain: 'Bei $D = 0$ gibt es genau eine (doppelte) Lösung.' },
          { statement: 'In $x^2 - 7x + 1 = 0$ ist $b = 7$.', isTrue: false, explain: 'Das Vorzeichen gehört dazu: $b = -7$.' },
          { statement: 'Die Diskriminante ist $b^2 - 4ac$.', isTrue: true, explain: 'Genau so ist sie definiert.' },
          { statement: 'Für $a = 0$ ist die Gleichung quadratisch.', isTrue: false, explain: 'Für $a = 0$ fällt $x^2$ weg — die Gleichung ist linear.' },
          { statement: 'Die Lösungen von $x^2 - 9 = 0$ sind $3$ und $-3$.', isTrue: true, explain: '$x^2 = 9 \\Rightarrow x = \\pm 3$.' },
        ],
        quiz: [
          { question: 'Wie viele Lösungen hat $x^2 - 6x + 9 = 0$?', options: ['keine', 'eine', 'zwei', 'unendlich viele'], answer: 1, explain: '$D = 36 - 36 = 0$: eine Doppellösung $x = 3$.' },
          { question: 'Was ist $D$ für $2x^2 + 3x - 2 = 0$?', options: ['$-7$', '$25$', '$9$', '$1$'], answer: 1, explain: '$D = 9 - 4 \\cdot 2 \\cdot (-2) = 9 + 16 = 25$.' },
          { question: 'Welche Formel liefert die Lösungen?', options: ['$x = -\\frac{c}{b}$', '$x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}$', '$x = \\sqrt{c}$', '$x_{1,2} = \\frac{b \\pm D}{a}$'], answer: 1, explain: 'Die Lösungsformel.' },
        ],
        cloze: [
          { sentence: 'Die ___ entscheidet über die Anzahl der Lösungen.', answer: 'Diskriminante', hint: '$b^2 - 4ac$' },
          { sentence: 'Ist $D$ negativ, gibt es ___ reelle Lösung.', answer: 'keine', hint: 'Wurzel aus negativer Zahl' },
          { sentence: 'Bei $D = 0$ erhält man eine ___.', answer: 'Doppellösung', hint: 'zwei gleiche Lösungen' },
        ],
        sequences: [{ prompt: 'Bringe die Schritte in die richtige Reihenfolge', items: ['Auf Normalform $ax^2 + bx + c = 0$ bringen', '$a$, $b$, $c$ ablesen', 'Diskriminante $D$ berechnen', 'Lösungsformel anwenden', 'Probe machen'] }],
        exam: [
          { question: 'Für welches $c$ hat $x^2 + 4x + c = 0$ genau eine Lösung?', options: ['$c = 2$', '$c = 4$', '$c = -4$', '$c = 16$'], answer: 1, explain: '$D = 16 - 4c = 0 \\Rightarrow c = 4$.' },
          { question: 'Welche Gleichung hat keine reelle Lösung?', options: ['$x^2 - 4 = 0$', '$x^2 + 4 = 0$', '$x^2 - 4x = 0$', '$x^2 - 4x + 4 = 0$'], answer: 1, explain: '$x^2 = -4$ ist reell unlösbar.' },
          { question: 'Die Lösungen von $2x^2 - 8x = 0$ sind…', options: ['$0$ und $4$', '$0$ und $-4$', '$2$ und $-2$', '$4$'], answer: 0, explain: '$2x(x - 4) = 0$.' },
        ],
        math: {
          formulas: [
            { name: 'Normalform', latex: 'ax^2 + bx + c = 0,\\quad a \\neq 0', explain: 'Immer zuerst herstellen.' },
            { name: 'Diskriminante', latex: 'D = b^2 - 4ac', explain: '$D>0$: zwei, $D=0$: eine, $D<0$: keine reelle Lösung.' },
            { name: 'Lösungsformel', latex: 'x_{1,2} = \\frac{-b \\pm \\sqrt{D}}{2a}', explain: 'Gilt für jede quadratische Gleichung mit $D \\geq 0$.' },
          ],
          workedExamples: [
            {
              title: 'Zwei Lösungen',
              problem: 'Löse $2x^2 - 4x - 6 = 0$.',
              result: '$x_1 = -1,\\ x_2 = 3$',
              steps: [
                { explain: 'Koeffizienten mit Vorzeichen ablesen.', work: 'a = 2,\\quad b = -4,\\quad c = -6', check: { prompt: 'Wie gross ist $b$?', kind: 'number', exprs: ['-4'], vars: [] } },
                { explain: 'Diskriminante berechnen.', work: 'D = (-4)^2 - 4 \\cdot 2 \\cdot (-6) = 16 + 48 = 64', check: { prompt: 'Berechne $D$.', kind: 'number', exprs: ['64'], vars: [] } },
                { explain: '$D > 0$: es gibt zwei Lösungen. Wurzel ziehen.', work: '\\sqrt{D} = 8', check: { prompt: 'Wie gross ist $\\sqrt{D}$?', kind: 'number', exprs: ['8'], vars: [] } },
                { explain: 'In die Lösungsformel einsetzen.', work: 'x_{1,2} = \\frac{4 \\pm 8}{4} \\;\\Rightarrow\\; x_1 = -1,\\ x_2 = 3', check: { prompt: 'Gib beide Lösungen an (getrennt mit ;).', kind: 'set', exprs: ['-1', '3'], vars: [] } },
                { explain: 'Probe mit $x = 3$: $2 \\cdot 9 - 12 - 6 = 0$ ✓', work: '', check: { prompt: '', kind: 'none', exprs: [], vars: [] } },
              ],
            },
            {
              title: 'Doppellösung',
              problem: 'Löse $x^2 + 6x + 9 = 0$.',
              result: '$x = -3$',
              steps: [
                { explain: 'Ablesen: $a = 1$, $b = 6$, $c = 9$. Dann die Diskriminante.', work: 'D = 6^2 - 4 \\cdot 1 \\cdot 9 = 36 - 36 = 0', check: { prompt: 'Berechne $D$.', kind: 'number', exprs: ['0'], vars: [] } },
                { explain: '$D = 0$: genau eine Lösung, $x = -\\frac{b}{2a}$.', work: 'x = -\\frac{6}{2} = -3', check: { prompt: 'Wie lautet die Lösung?', kind: 'number', exprs: ['-3'], vars: [] } },
              ],
            },
          ],
          templates: [
            {
              id: 'normiert', title: 'Normierte Gleichung lösen', skill: 'Lösungsformel, a = 1', difficulty: 1,
              text: 'Löse $x^2 {b:c+}x {c:+} = 0$.',
              params: [{ name: 'r1', min: -9, max: 9, step: 1, exclude: [0] }, { name: 'r2', min: -9, max: 9, step: 1, exclude: [0] }],
              derived: [{ name: 'b', expr: '-(r1+r2)' }, { name: 'c', expr: 'r1*r2' }, { name: 'D', expr: 'b^2-4*c' }, { name: 'sD', expr: 'sqrt(D)' }],
              constraints: ['r1 < r2', 'b != 0'],
              answers: [{ label: 'x', kind: 'set', exprs: ['r1', 'r2'], vars: [], display: '' }],
              hint: 'Lies $a = 1$, $b = {b}$, $c = {c}$ ab und berechne $D = b^2 - 4ac$.',
              steps: ['$a = 1,\\ b = {b},\\ c = {c}$', '$D = ({b})^2 - 4 \\cdot 1 \\cdot ({c}) = {D}$', '$\\sqrt{D} = {sD}$', '$x_{1,2} = \\frac{-({b}) \\pm {sD}}{2} \\Rightarrow x_1 = {r1},\\ x_2 = {r2}$'],
            },
            {
              id: 'allgemein', title: 'Allgemeine Gleichung lösen', skill: 'Lösungsformel, a ≠ 1', difficulty: 2,
              text: 'Löse $ {a:c}x^2 {b:c+}x {c:+} = 0$.',
              params: [{ name: 'a', min: -3, max: 3, step: 1, exclude: [0, 1] }, { name: 'r1', min: -6, max: 6, step: 1, exclude: [0] }, { name: 'r2', min: -6, max: 6, step: 1, exclude: [0] }],
              derived: [{ name: 'b', expr: '-a*(r1+r2)' }, { name: 'c', expr: 'a*r1*r2' }, { name: 'D', expr: 'b^2-4*a*c' }, { name: 'sD', expr: 'sqrt(D)' }],
              constraints: ['r1 < r2', 'b != 0'],
              answers: [{ label: 'x', kind: 'set', exprs: ['r1', 'r2'], vars: [], display: '' }],
              hint: '$a = {a}$, $b = {b}$, $c = {c}$. Berechne zuerst $D$.',
              steps: ['$a = {a},\\ b = {b},\\ c = {c}$', '$D = ({b})^2 - 4 \\cdot ({a}) \\cdot ({c}) = {D}$', '$\\sqrt{D} = {sD}$', '$x_{1,2} = \\frac{-({b}) \\pm {sD}}{2 \\cdot ({a})} \\Rightarrow x_1 = {r1},\\ x_2 = {r2}$'],
            },
            {
              id: 'anzahl', title: 'Anzahl Lösungen bestimmen', skill: 'Diskriminante deuten', difficulty: 1,
              text: 'Wie viele reelle Lösungen hat $ {a:c}x^2 {b:c+}x {c:+} = 0$?',
              params: [{ name: 'a', min: -4, max: 4, step: 1, exclude: [0] }, { name: 'b', min: -8, max: 8, step: 1, exclude: [0] }, { name: 'c', min: -6, max: 6, step: 1, exclude: [0] }],
              derived: [{ name: 'D', expr: 'b^2-4*a*c' }],
              constraints: [],
              answers: [{ label: 'Anzahl', kind: 'number', exprs: ['sign(D)+1'], vars: [], display: '' }],
              hint: 'Berechne nur $D = b^2 - 4ac$ und schau auf das Vorzeichen.',
              steps: ['$D = ({b})^2 - 4 \\cdot ({a}) \\cdot ({c}) = {D}$', '$D > 0$: 2 Lösungen, $D = 0$: 1 Lösung, $D < 0$: keine.'],
            },
          ],
        },
      },
      {
        title: 'Faktorisieren und Vieta',
        emoji: '🔗',
        sources: [{ source: 1, location: 'Satz von Vieta; Linearfaktoren' }],
        lernziele: ['mathematik-04'],
        overview: [
          'Hat $x^2 + bx + c = 0$ die Lösungen $x_1$ und $x_2$, dann gilt $x^2 + bx + c = (x - x_1)(x - x_2)$. Das ist die **Zerlegung in Linearfaktoren**.',
          'Daraus folgt der **Satz von Vieta**: $x_1 + x_2 = -b$ und $x_1 \\cdot x_2 = c$. Damit findest du Lösungen oft im Kopf.',
        ],
        keyPoints: ['$x^2 + bx + c = (x - x_1)(x - x_2)$', 'Vieta: $x_1 + x_2 = -b$', 'Vieta: $x_1 \\cdot x_2 = c$', 'Kennt man eine Lösung, folgt die zweite mit Vieta.'],
        story: {
          title: 'Das Zahlenschloss',
          setting: 'Ein altes Schloss im Museum öffnet sich nur mit den zwei Zahlen, die eine quadratische Gleichung lösen.',
          scenes: [
            {
              heading: 'Summe und Produkt',
              narration: ['Auf dem Schloss steht $x^2 - 5x + 6$. Die Kuratorin flüstert: „Suche zwei Zahlen mit **Summe 5** und **Produkt 6**.“', 'Das sind $2$ und $3$: also $x^2 - 5x + 6 = (x - 2)(x - 3)$.'],
              challenge: { prompt: 'Zerlege $x^2 - 7x + 10 = (x - u)(x - v)$. Gib $u$ und $v$ an (getrennt mit ;).', options: [], answer: -1, explain: 'Summe 7, Produkt 10: $2$ und $5$.', exercise: { kind: 'set', exprs: ['2', '5'], vars: [] } },
            },
            {
              heading: 'Die zweite Zahl',
              narration: ['Die zweite Tür: $x^2 + x - 12 = 0$, und eine Lösung ist $x_1 = 3$ bekannt.', 'Mit Vieta: $x_1 + x_2 = -b = -1$, also $x_2 = -1 - 3 = -4$.'],
              challenge: { prompt: '$x^2 - 2x - 15 = 0$ hat die Lösung $x_1 = 5$. Bestimme $x_2$.', options: [], answer: -1, explain: '$x_1 + x_2 = 2 \\Rightarrow x_2 = -3$.', exercise: { kind: 'number', exprs: ['-3'], vars: [] } },
            },
            {
              heading: 'Offen!',
              narration: ['Das Schloss klickt. „Vieta spart dir die ganze Formel“, sagt die Kuratorin, „wenn die Zahlen schön sind.“'],
              challenge: { prompt: 'Was gilt nach Vieta für $x^2 + bx + c = 0$?', options: ['$x_1 + x_2 = b$', '$x_1 \\cdot x_2 = c$', '$x_1 \\cdot x_2 = -c$', '$x_1 - x_2 = b$'], answer: 1, explain: '$x_1 x_2 = c$ und $x_1 + x_2 = -b$.' },
            },
          ],
          ending: 'Summe und Produkt der Lösungen verraten die Zerlegung — das ist Vieta.',
        },
        terms: [
          { term: 'Linearfaktor', definition: 'Ein Faktor der Form $(x - x_1)$.' },
          { term: 'Satz von Vieta', definition: '$x_1 + x_2 = -b$, $x_1 \\cdot x_2 = c$ für $x^2 + bx + c = 0$.' },
          { term: 'Faktorisieren', definition: 'Einen Term als Produkt schreiben.' },
          { term: 'Nullproduktsatz', definition: 'Ein Produkt ist $0$, wenn ein Faktor $0$ ist.' },
        ],
        facts: [
          { statement: '$x^2 - 5x + 6 = (x - 2)(x - 3)$', isTrue: true, explain: 'Ausmultiplizieren bestätigt es.' },
          { statement: 'Nach Vieta ist $x_1 + x_2 = b$.', isTrue: false, explain: 'Es gilt $x_1 + x_2 = -b$.' },
          { statement: 'Nach Vieta ist $x_1 \\cdot x_2 = c$.', isTrue: true, explain: 'Für die normierte Gleichung.' },
          { statement: '$(x + 4)(x - 1) = 0$ hat die Lösungen $4$ und $-1$.', isTrue: false, explain: 'Die Lösungen sind $-4$ und $1$.' },
        ],
        quiz: [
          { question: 'Welche Zerlegung stimmt für $x^2 + x - 6$?', options: ['$(x + 3)(x - 2)$', '$(x - 3)(x + 2)$', '$(x + 6)(x - 1)$', '$(x - 6)(x + 1)$'], answer: 0, explain: 'Summe $-1$, Produkt $-6$: $-3$ und $2$, also $(x + 3)(x - 2)$.' },
          { question: 'Lösungen von $(x - 7)(x + 2) = 0$?', options: ['$7$ und $-2$', '$-7$ und $2$', '$7$ und $2$', '$-7$ und $-2$'], answer: 0, explain: 'Nullproduktsatz.' },
          { question: 'Produkt der Lösungen von $x^2 - 4x - 21 = 0$?', options: ['$-21$', '$21$', '$4$', '$-4$'], answer: 0, explain: '$x_1 x_2 = c = -21$.' },
        ],
        cloze: [
          { sentence: 'Nach Vieta ist das Produkt der Lösungen gleich ___.', answer: 'c', hint: 'der konstante Term' },
          { sentence: 'Ein Faktor $(x - x_1)$ heisst ___.', answer: 'Linearfaktor', hint: 'linear' },
          { sentence: 'Ein Produkt ist null, wenn ein ___ null ist.', answer: 'Faktor', hint: 'Nullproduktsatz' },
        ],
        sequences: [],
        exam: [
          { question: 'Für welches $c$ ist $x = 2$ Lösung von $x^2 - 6x + c = 0$?', options: ['$c = 8$', '$c = 4$', '$c = -8$', '$c = 12$'], answer: 0, explain: '$4 - 12 + c = 0 \\Rightarrow c = 8$.' },
          { question: 'Welche Gleichung hat die Lösungen $-1$ und $4$?', options: ['$x^2 - 3x - 4 = 0$', '$x^2 + 3x - 4 = 0$', '$x^2 - 3x + 4 = 0$', '$x^2 + 5x + 4 = 0$'], answer: 0, explain: 'Summe $3 = -b$, Produkt $-4 = c$.' },
        ],
        math: {
          formulas: [
            { name: 'Linearfaktoren', latex: 'x^2 + bx + c = (x - x_1)(x - x_2)', explain: 'Gilt, wenn $x_1$, $x_2$ die Lösungen sind.' },
            { name: 'Vieta', latex: 'x_1 + x_2 = -b,\\qquad x_1 \\cdot x_2 = c', explain: 'Für die normierte Gleichung $x^2 + bx + c = 0$.' },
          ],
          workedExamples: [{
            title: 'Faktorisieren mit Vieta',
            problem: 'Zerlege $x^2 - x - 12$ in Linearfaktoren.',
            result: '$x^2 - x - 12 = (x - 4)(x + 3)$',
            steps: [
              { explain: 'Gesucht: zwei Zahlen mit Summe $-b$ und Produkt $c$.', work: 'x_1 + x_2 = 1,\\quad x_1 \\cdot x_2 = -12', check: { prompt: 'Wie gross muss die Summe $x_1 + x_2$ sein?', kind: 'number', exprs: ['1'], vars: [] } },
              { explain: 'Teiler von $-12$ durchprobieren: $4 \\cdot (-3) = -12$ und $4 + (-3) = 1$.', work: 'x_1 = 4,\\quad x_2 = -3', check: { prompt: 'Welche zwei Zahlen sind es? (getrennt mit ;)', kind: 'set', exprs: ['4', '-3'], vars: [] } },
              { explain: 'In die Linearfaktoren einsetzen.', work: '(x - 4)(x + 3)', check: { prompt: '', kind: 'none', exprs: [], vars: [] } },
            ],
          }],
          templates: [
            {
              id: 'zerlegen', title: 'In Linearfaktoren zerlegen', skill: 'Faktorisieren', difficulty: 1,
              text: 'Zerlege $x^2 {b:c+}x {c:+} = (x - u)(x - v)$. Gib $u$ und $v$ an.',
              params: [{ name: 'r1', min: -9, max: 9, step: 1, exclude: [0] }, { name: 'r2', min: -9, max: 9, step: 1, exclude: [0] }],
              derived: [{ name: 'b', expr: '-(r1+r2)' }, { name: 'c', expr: 'r1*r2' }],
              constraints: ['r1 < r2', 'b != 0'],
              answers: [{ label: '', kind: 'set', exprs: ['r1', 'r2'], vars: [], display: '' }],
              hint: 'Suche zwei Zahlen mit Summe ${=r1+r2}$ und Produkt ${c}$.',
              steps: ['Summe: $u + v = -b = {=r1+r2}$, Produkt: $u \\cdot v = c = {c}$', '$u = {r1},\\ v = {r2}$', '$x^2 {b:c+}x {c:+} = (x {=-r1:+})(x {=-r2:+})$'],
            },
            {
              id: 'vieta', title: 'Zweite Lösung mit Vieta', skill: 'Vieta anwenden', difficulty: 2,
              text: 'Die Gleichung $x^2 {b:c+}x + c = 0$ hat die Lösung $x_1 = {r1}$. Bestimme $c$ und die zweite Lösung $x_2$.',
              params: [{ name: 'r1', min: -8, max: 8, step: 1, exclude: [0] }, { name: 'r2', min: -8, max: 8, step: 1, exclude: [0] }],
              derived: [{ name: 'b', expr: '-(r1+r2)' }],
              constraints: ['r1 != r2', 'b != 0'],
              answers: [{ label: 'x₂', kind: 'number', exprs: ['r2'], vars: [], display: '' }, { label: 'c', kind: 'number', exprs: ['r1*r2'], vars: [], display: '' }],
              hint: 'Vieta: $x_1 + x_2 = -b$.',
              steps: ['$x_1 + x_2 = -b = {=r1+r2}$', '$x_2 = {=r1+r2} - ({r1}) = {r2}$', '$c = x_1 \\cdot x_2 = {r1} \\cdot ({r2}) = {=r1*r2}$'],
            },
          ],
        },
      },
    ],
  }],
};
