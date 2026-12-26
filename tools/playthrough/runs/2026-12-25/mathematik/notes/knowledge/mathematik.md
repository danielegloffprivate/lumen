# What the app taught me (maths). Only from the screens; block number in the heading.
## B01-1 Lineare Gleichungen mit einer Variablen
- Äquivalenzumformung = step that does not change the Lösungsmenge 𝕃 (set of all numbers for which the equation is true, written 𝕃 = {2}). Waagenmodell: both sides equally heavy; do the same on both sides.
- Allowed: add/subtract the same term on both sides; multiply/divide both sides by the same number ≠ 0. Rewriting one side only (expand, collect) is allowed, its value stays the same. Forbidden: divide by 0 (no result), multiply by 0 (0 = 0, every number fits).
- Kommandostrich "| −2": the step done next on both sides; take the Gegenoperation. First the single number away, then the number before x (divide).
- x on both sides: first all x to one side. Example 9−2x = 2x−7 |−2x |−9 → −4x = −16 → x = 4 (minus : minus = plus).
- Denominator: multiply by it, every Summand and both sides; two denominators: Hauptnenner = kgV (x/2 − 1 = x/5 + 2, times 10: 5x−10 = 2x+20, x = 10). Bruchstrich acts as a bracket round the numerator.
- Brackets: number times every Summand; minus before bracket turns every sign: 9−(3x−5) = 14−3x.
- Never divide by x if x can be 0: 5x = 2x → 3x = 0 → x = 0.
- Quadrieren is no Äquivalenzumformung: x=−1 → x²=1 gives Scheinlösung 1. You may apply a function to both sides safely only if it is umkehrbar (+1, ·2 yes; square, ·0 no).
- Probe always in the Ausgangsgleichung, never the last line.
- Word problems: call the wanted number x, "gleich viel" = equals sign: 20x = 96+12x → x = 12.
## B01-2 Zwei Gleichungen, zwei Variablen: Additionsverfahren
- Choose the variable to eliminate; bring its coefficients to the kgV by multiplying the equations (EVERY term, right side too, factor ≠ 0); different signs → add, equal → subtract (watch −(−4y) = +4y). Solve for the rest, insert to get the other variable, check the pair in the other equation (one equation alone fits many pairs).
- Example I 2x+3y=8, II 5x−2y=1: 5·I − 2·II: 19y = 38, y = 2, x = 1. Which variable goes first changes only the way, not the solution.
- Solution = geordnetes Paar (Tupel) (x; y), order counts.
- Every linear equation with two variables is a Gerade. One solution = Schnittpunkt. False statement 0 = 2: no solution (unlösbar), parallel lines. True 0 = 0: infinitely many, lines identisch. (3x−2y=4, 6x+ky=5 has none for k = −4.)
- Word problems: name the unknowns, number × price, one equation per fact (120 persons, 20 and 8 Fr., 1920 Fr. → 40 children).
- Spaltenpfeile: numbers before x (top: right/left, bottom: up/down) = first arrow, before y = second arrow, right side = target point. x and y say how often each arrow is walked; negative = backwards.
## B01-3 Drei Gleichungen, drei Variablen
- Eliminate the same variable twice, using all three equations (kgV of the coefficients, or directly subtract if equal) → 2 equations with 2 variables → 1 equation → rückwärts einsetzen. Order of variables doesn't matter.
- Gauss-Verfahren: row I stays; II′ = II − k·I, III′ = III − m·I (all numbers incl. right side), then III″ = III′ − n·II′ → Treppe (Stufenform); solve from bottom to top. Example: x+y+2z=9, 2x+3y+5z=23, 3x+5y+4z=25 → y+z=5, 2y−2z=−2 → −4z=−12 → (1; 2; 3).
- Solution = Tripel (a; b; c) in the order of the variables; must satisfy all three. 0 = 5 no solution; 0 = 0 tells nothing → too few conditions → infinitely many.
## B16-1 Konstante, identische, lineare (affine) Funktionen
- f(x) = mx + n: m = Steigung (what is added per 1 to the right), n = y-Achsenabschnitt, graph cuts the y-axis at (0|n), sign belongs to n. Graph always a Gerade. "affin" = more exact name if n ≠ 0. Definitionsbereich ℝ. A point (x|f(x)) lies on the graph.
- m = 0: konstante Funktion f(x) = n, waagrecht, no Nullstelle if n ≠ 0. n = 0: Proportionalität f(x) = mx, through the Ursprung (0|0). Identität f(x) = x (m = 1, n = 0); f(x)=1 is constant.
- m > 0 rises, f(x) → ∞ for x → ∞; m < 0 falls, f(x) → −∞. Only m decides.
- Two points: m = (y₂−y₁)/(x₂−x₁), then n = y₁ − m·x₁. Example (−1|7), (2|−2): m = −3, n = 4.
- Nullstelle = x with f(x) = 0: solve mx + n = 0 (cuts x-axis there).
- From a drawing: read n on the y-axis, Steigungsdreieck: height / width (4 right, 2 down → −0,5).
- m = tan α (height : horizontal distance); α = tan⁻¹(m) (arctan), calculator in DEG. 15 % means 15 m up per 100 m horizontal, m = 0,15, α ≈ 8,5°. 100 % = 45°.
- Compare tariffs: set f(x) = g(x) → Schnittpunkt. 15x = 8x+84 → x = 12; from the 13th ride the Abo is cheaper.
## B16-2 Potenz-, Quadratwurzel- und Betragsfunktion
- Potenzfunktion f(x) = a·x^r. Definitionsbereich D = allowed x, Wertebereich W = possible values.
- Even natural exponent: "U", symmetric to y-axis ((−x)⁴ = x⁴), D = ℝ, W = ℝ₀⁺ (a > 0) or ℝ₀⁻ (a < 0, turned down). Odd: "S", punktsymmetrisch to the origin ((−x)³ = −x³), W = ℝ. ℝ₀⁺ = positive numbers and 0; ℝ⁺ = without 0.
- Negative whole exponent: x^(−n) = 1/xⁿ, Hyperbel, two branches, D = ℝ\{0}, gets nearer to 0 for big x but never 0. Even: both branches up, W = ℝ⁺; odd: one up, one down, W = ℝ\{0}.
- √x: D = W = ℝ₀⁺, √49 = 7 only. Definitionsbereich: set the term under the root ≥ 0 and solve (√(2x−10): x ≥ 5; √(7−x): x ≤ 7).
- Betrag |x| = x for x ≥ 0, −x for x < 0; V with tip; D = ℝ, W = ℝ₀⁺; √(x²) = |x|. At the tip: stetig (no gap/jump) but not differenzierbar (Knick, no unique slope).
- |x−1| = 4: distance from 1 is 4; two cases: 5 and −3. |x−2| ≤ 3 → −3 ≤ x−2 ≤ 3 → [−1, 5] (both ends included; middle 2, 3 to each side).
- Shifted: parabola y = a(x−u)²+v, Scheitel (u|v) (sign in the bracket flips), a < 0 opens downwards = highest point; a from one point: insert. V: y = a|x−u|+v, tip (u|v), slope right a, left −a; two line formulas. Root: y = a√(x−u)+v starts at (u|v), goes right; √(−(x−u)) goes left, x ≤ u.
- Ableitung f′(x) = slope at each place (f = 5|x−2|: f′(0) = −5).
- Scaling: area grows with length factor squared (1,5² = 2,25 → 125 % more), volume/weight with the third power (edge ×3 → ×27).
## B55-1 Der Satz des Pythagoras
- Right triangle: Katheten = two sides at the right angle; Hypotenuse = opposite the right angle, longest. a² + b² = c² (c Hypotenuse), only with a right angle. Areas of the squares over the Katheten together = square over the Hypotenuse.
- Proof: big square with side a+b, in each corner the same right triangle (a, b); middle = slanted square with side c (its corner = 180° − 90°, because the two acute angles sum to 90°). (a+b)² = c² + 4·ab/2 → a² + b² = c².
- Hypotenuse c = √(a²+b²); Kathete b = √(c²−a²) (subtract!). Diagonal of a rectangle = Hypotenuse. Height of an equal-sided (two sides equal) triangle halves the base.
- Umkehrung: if (two shorter)² sum = (longest)² → right-angled, right angle opposite the longest. Else not.
- Pythagoreische Tripel: whole numbers, (3,4,5), (5,12,13), all multiples; infinitely many. Babylonian tablet Plimpton 322 (time of Hammurabi, over 1000 years before Pythagoras). Euklid proved it c. 300 BC in the "Elemente".
- Shortcut over a field: saved = a + b − diagonal.
- Sichtweite from height h: s = √((R+h)² − R²) = √(2Rh + h²), R = 6371 km, h in km too (20 m → 16 km; 100 m → 35,7 km). View line is perpendicular to the Erdradius.
- Distance of points: √(Δx² + Δy²), in space √(Δx² + Δy² + Δz²).
- Kosinussatz (every triangle, γ between a and b): c² = a² + b² − 2ab·cos γ; γ = 90°: cos = 0 → Pythagoras is the special case.
- (Proof order) A = (a+b)² → A = c² + 4·ab/2 → set equal: (a+b)² = c² + 2ab → expand: a² + 2ab + b² = c² + 2ab → take away 2ab: a² + b² = c². Typical mistakes: c²+a² for a Kathete; one triangle is only half of the rectangle a·b; forgetting 2ab.
## B55-2 Sinus, Kosinus und Tangens
- Right triangle seen from angle α: Gegenkathete lies opposite α, Ankathete lies at α (with the Hypotenuse it forms α), Hypotenuse opposite the 90°. Looking from the other acute angle, the two Katheten swap roles.
- sin α = Gegenkathete/Hypotenuse, cos α = Ankathete/Hypotenuse, tan α = Gegenkathete/Ankathete. An angle and one side fix the whole right triangle.
- Side on top of the fraction wanted → multiply: a = c·sin α, b = c·cos α, a = b·tan α (ladder 8 m, 35°: height 8·sin35° = 4,59 m). Side in the denominator wanted → divide: b = a/tan α, c = a/sin α (3 m, 30°: 3 : 0,5 = 6 m).
- Angle from two sides: label the sides first, then the Umkehrfunktion: arcsin (Gegen & Hyp), arccos (An & Hyp), arctan (both Katheten) = keys sin⁻¹, cos⁻¹, tan⁻¹. Calculator on DEG = Grad; RAD = another angle unit.
- Triangle area A = ½·a·b·sin γ (γ between a and b) → sin γ = 2A/(ab). A=12, a=6, b=8: sin γ = 0,5, γ = 30°.
- Tower from distance d under angle α: h = d·tan α (40 m, 50°: 47,67 m). Road p % means tan α = p/100; 15 % ≈ 8,5°; 100 % = 45°, not 90°. 6° = 10,5 %. Sun: tan α = height/shadow; shorter shadow = higher sun; shadow = height/tan α.
- sin²α + cos²α = 1 (from a²+b²=c² divided by c²); sin²α = (sin α)². cos α = √(1−sin²α) for a sharp angle (0,6 → 0,8; 0,96 → 0,28; not 1−0,96). Two sides given: third side with Pythagoras, then ratio (c=25, a=7 → b=24, cos α = 24/25).
- Values by heart: sin30 = ½, sin45 = √2/2, sin60 = √3/2; cos30 = √3/2, cos45 = √2/2, cos60 = ½; tan α = sin α/cos α: tan30 = √3/3 (= 1/√3), tan45 = 1, tan60 = √3; tan90° not defined (cos90° = 0). Ankathete 9, 30° → 3√3.
- cot α = 1/tan α = Ankathete/Gegenkathete.
- These side ratios hold ONLY in right triangles; otherwise Sinussatz or Kosinussatz.
- (B16-2 addition) Parabel n-ter Ordnung = graph of xⁿ with a natural exponent n. Potenzfunktion f(x)=a·x^r needs a ≠ 0.
## B65-3 Vektoren in Koordinaten
- Spaltenvektor = tower of numbers, each number is a Komponente: top x (right +, left −), then y (up +, down −), in space third z (height). 0 = no movement there. In one line (3; −2) with Strichpunkt = Vektor (movement); A(2|1) with vertical line = Punkt (place).
- Ortsvektor OA→ (short a→): starts always in the Ursprung O(0|0), ends at the point, same numbers as the point.
- Verbindungsvektor AB→ = Spitze minus Fuss = OB→ − OA→ = b→ − a→, komponentenweise. A(2|1), B(6|4) → (4; 3). Careful 1−(−2) = 3. Space: A(5|2|1), B(3|3|1) → (−2; 1; 0).
- BA→ = A − B = exactly opposite to AB→. From K to origin: O − K.
- Target = Start + Bewegung (B = A + AB→); Start = Ziel − Bewegung (A = B − AB→). Probe: Spitze minus Fuss gives the vector again.
- Länge = Betrag |AB→| = √(Komponente1² + Komponente2² (+ Komponente3²)), by Pythagoras (flight = Hypotenuse); (5;12) → 13; (−2;4;4) → 6. Minus disappears when squared; never just add the numbers.
- Add and multiply line by line: a→+b→, 3a→; 2a→−3b→ watch double minus. Length of a double flight: first add, then length (single lengths added give more).
- Parallelogramm ABCD: AD→ = BC→ and AB→ = DC→ (not CD→). D = A + BC→. A(1|2), B(6|3), C(8|7) → D(3|6). Same in space.
## B65-1 Vektor, Vektoraddition, Multiplikation mit Skalar
- Vektor = Länge (Betrag) + Richtung; start point free. Each drawn arrow is only a Repräsentant. Same length and same direction = same vector. Kraft, Geschwindigkeit, elektrische Feldstärke = Grössen mit Betrag und Richtung = vectors.
- Addition komponentenweise (5;1)+(1;3)=(6;4); drawn: second arrow at the tip of the first (Pfeil an Pfeil); order does not matter: a→+b→ = b→+a→. OA→+AB→ = OB→.
- Skalar k times each component: 3·(2;−3) = (6;−9). a→+a→ = 2a→. Find k: k·(4;−2) = (−2;1) → 4k = −2, k = −½, check with the 2nd line.
- kollinear = one is a multiple of the other = arrows parallel. Test: divide line by line, same k everywhere → kollinear ((6;−9),(4;−6): 1,5 and 1,5); different → not. Missing component: (12;y),(8;−6): k=1,5, y=−9.
- Gegenvektor −a→ (k = −1): same length, opposite direction, all signs change. a→+(−a→) = Nullvektor 0→ = (0;0); a→+0→ = a→ (neutrales Element). a→−b→ = a→+(−b→).
- AB→ = Ziel minus Start. a→+x→ = b→ → x→ = b→−a→. B = A + AB→.
- Rules: (k₁+k₂)a→ = k₁a→+k₂a→; (k₁k₂)a→ = k₁(k₂a→); 1·a→ = a→. 2(3a→)−a→ = 5a→.
- Mixed: first the multiples, then line by line: 2a→−3b→. Reach a target z→ = m·a→+n·b→: solve by components; −z→: both numbers change sign. k·(2;−1)+2·(1;3)=(8;3) → k=3.
- Betrag |a→| = √(a₁²+a₂²(+a₃²)), never negative; |(2;−3;6)| = 7. Unknown component: (8;y), Betrag 17, y>0 → y² = 289−64, y = 15.
## B65-2 Linearkombination und kollineare Vektoren
- Linearkombination = sum of multiples r·a→ + s·b→, result is a vector again; r, s = Linearfaktoren (any real number; negative = backwards). a=(1;2), b=(3;0): 2a+2b = (8;4). If z→ = r a→+s b→ then k·z→ = k r a→ + k s b→ (−3(4a−b) = −12a+3b).
- Is u→ a Linearkombination of a→, b→? Set u→ = r a→+s b→, one equation per Komponente, solve the system; Lösung exists → yes; no Lösung → no (target not reachable). Solve by multiplying a row and subtracting (right side too) or by Einsetzen (r = 14−4s into the other row, whole bracket times). Probe in ALL rows. Ex. r(2;1)+s(1;3)=(7;11) → r=2, s=3. Buttons (1;1;2),(1;1;1),(3;3;5): first two components always equal → (1;0;0) impossible.
- Parallelogramm, sides a→, c→ from one corner: diagonal = a→+c→; diagonals halve each other: centre m→ = 0,5(a→+c→); c→ = 2m→−a→.
- Kollinear: b→ = k a→ with the same k in EVERY component (space: all three); arrows on the same or parallel lines; lengths may differ; k>0 same direction, k<0 opposite. (2;1),(−6;−3): opposite, three times as long. Adding the same number is not a multiple.
- Unknown component for parallel vectors: k from a fully known component, then compute: (3;−2;5),(−9;6;t): k=−3, t=−15. (2;a),(5;10): k=2,5, 2,5a=10, a=4 (divide!).
- linear abhängig (two vectors) = kollinear, one is superfluous; also shown by r a→+s b→ = 0→ with not both numbers zero → rearrange: 4a+5b=0 → a = −5/4 b.
- linear unabhängig: r a→+s b→ = 0→ only with r = s = 0 (triviale Lösung). Proof: set up the system, show r=s=0 is the only solution.
- Points kollinear = all on one line; two points always; A,B,C: AC→ is a multiple of AB→ → on one line.
- Gerade: x→ = (1;2)+r(2;3): start point + r · Richtungsvektor. Point on the line? find r from each component; same r → yes, different → no. P(12|y) on (0;5)+r(3;1): r=4, y=9. Kollineare Richtungsvektoren → lines parallel or identisch (then they can't cut or be windschief = pass each other in space).
- (B65-2 route exercise) Vector equation = two equations, one per row. Number in front changes the length, minus turns the direction. Multiplying z→ multiplies both Linearfaktoren.
## B96-1 Population, Bestand und relative Häufigkeit
- Grundgesamtheit = Population = all objects one wants to say something about (age of bikes in town → all bikes in town; the age is only what is measured). In reality always finite. Must be abgegrenzt: sachlich (was/wer?), räumlich (wo?), zeitlich (wann?). Number of units doesn't matter for that.
- Bestandsmasse (Bestand) = what is there at one Zeitpunkt / Stichtag (Einwohner on 1 Jan, Lagerbestand 31 Dec, patients at 8 h). Bewegungsmasse = Ereignisse in a Zeitraum (births, weddings, removals of a year, Notrufe in a week).
- Stichprobe = finite Teilmenge of the Grundgesamtheit; its Umfang = n.
- absolute Häufigkeit H = how often (a count); relative Häufigkeit h = H/n = Anteil, between 0 and 1 (0–100 %). 12 of 30 → 0,4 = 40 %. Backwards: H = h·n; n = H/h (18/0,24 = 75).
- All H together = n (each counted once; more → someone counted twice); all h together = 1 = 100 %, missing one = 1 − rest. Several values ("höchstens zwei" = 0, 1 or 2): add H first, divide by n.
- Kreisdiagramm: angle = h·360°; 1 % = 3,6°; 90° = 0,25. 7 of 40 → 63°.
- Compare groups of different size only with relative Häufigkeiten; difference of two percentages is in Prozentpunkte (30 % − 25 % = 5 Prozentpunkte). Absolute numbers can mislead (450 of 90 000 = 0,5 % < 200 of 25 000 = 0,8 %).
- Also: statistische Masse = Grundgesamtheit; its single objects = statistische Einheiten / Merkmalsträger (same sachlich, räumlich, zeitlich criteria). Notation H_n(a) = how often value a among n observations, h_n(a) = H_n(a)/n.
- (repeat questions on B16-2) Definitionsbereich D = all allowed x; Wertebereich W = set of all values that can come out (y).
## B97-1 Stabdiagramm und Kreisdiagramm
- Relative Häufigkeit f_i = h_i/n (Anzahl : Gesamtzahl; first add up the total: 14+6+12+8 = 40, Zug 8/40 = 0,2).
- Kreisdiagramm shows how a whole is split into parts; only fits when data are Teile eines Ganzen (sum 100 %), few categories, no negative values. Winkel α_i = f_i·360°; p % → p·3,6° (12 % → 43,2°). 9 of 20 → 162°.
- Kontrolle: all angles add to 360°; missing one = 360° − others. Round only at the end; 1–2° rounding error → correct the BIGGEST Sektor (121+85+77+78 = 361 → 121 becomes 120).
- Backwards: Anteil = angle/360°, persons = Anteil·n; percent = angle : 3,6 (126° → 35 %). 60° for 15 persons → 90 in all.
- More than about 7 Sektoren = unübersichtlich → smallest ones together as «Sonstige» (add the percentages first, then angle); never leave them out (sum would not be 100 %).
- Not a Kreisdiagramm: losses/negative values, temperatures, several answers allowed (sum 140 %). Two Kreisdiagramme are hard to compare; bars are easier to compare.
- Stabdiagramm: one thin vertical bar per Ausprägung, length proportional to the Häufigkeit (h_i or f_i). Allowed already for nominal data.
- nominal = categories without order (hobby, Haarfarbe, Kanton); ordinal = natural order (Noten, Kleidergrösse S M L) → bars in that order; quantitativ = values are real numbers (Anzahl Geschwister) → axis massstäblich, gaps stay (1,3,8: 4 cm between 1 and 3 → 10 cm between 3 and 8). For pure categories distances mean nothing (draw equal).
- Sign ≙ «entspricht»: two things belong together but are not the same: 1 % ≙ 3,6°.
## B97-2 Histogramm
- For stetige data (every Zwischenwert possible: Alter, Gewicht, Zeit, Körpergrösse), first divided into Klassen. Categories (Sportarten, Marken) → Säulendiagramm with gaps. In the Histogramm the rectangles touch, no gaps.
- Klasse [a,b) = «a bis unter b»: [ belongs, ) does not; value 20 → [20,30). I choose limits and widths myself.
- Klassenbreite = upper − lower; Klassenmitte = (lower+upper)/2. Mitte 42, Breite 12 → [36,48).
- Grouping loses information: exact values unknown; Histogramm acts as if values were gleichmässig verteilt in the class.
- Höhe = Häufigkeitsdichte = Anzahl/Breite (n_i/b_i), = persons per unit (0,6 = on average 0,6 persons per year of age); 8 in 160–165 → 1,6. May be below 1.
- FLÄCHE = Anzahl (Breite·Höhe), not the height. Sum of all areas = total number. Breite = Anzahl/Höhe (12/0,8=15). A broad class with many values can be lower than a narrow one. Same number, 3 times as broad → height a third.
- All classes equally broad: numbers may be used directly as heights. Different widths: Dichte is a must.
- Relative Häufigkeitsdichte = n_i/(N·b_i) (first share, then : Breite): 15 of 50, Breite 10 → 0,03. Then area = Anteil, all areas together = 1. Good to compare groups of different size. Number = area·N (10·0,025·80 = 20).
- A single exact value has width 0 → area 0 → Häufigkeit null.
## B101-1 Zufallsexperiment, Ergebnis und Ereignis
- Zufallsexperiment, 3 conditions: Ablauf genau festgelegt; all possible Ausgänge known before; Ausgang of a single Durchgang nicht vorhersagbar. (Würfel, Münze, Glücksrad, gemischte Karten; not: 8·5, urn with only red balls.)
- Ergebnis = one single outcome (3). Ergebnismenge Ω = set of all results, {1;2;3;4;5;6}; Münze {Kopf; Zahl}.
- Several throws: result = ordered pair (3;1) or n-Tupel (t₁;…;tₙ); order counts (KZ ≠ ZK). Number = multiply: Tetraeder (1–4) twice 4·4 = 16; coin and dice 2·6 = 12; coin 3 times 2³ = 8; coin 5 times beginning with KK: 2·2·2 = 8 (fixed throws don't count, free ones do).
- mehrstufig = several Vorgänge one after the other (draw two balls), drawn as Baumdiagramm, each Stufe its own Äste; one spin = einstufig, no matter how many fields.
- Ereignis = Teilmenge of Ω (set of all fitting results), odd: A = {1;3;5}. A tritt ein if the result lies in A. «höchstens 3» = {1;2;3}. Augensumme 6 with two Tetraeder: (2;4),(3;3),(4;2) = 3 elements.
- 3 is an Ergebnis, {3} a set = Ereignis; exactly one result in it = Elementarereignis (as many as results).
- sicheres Ereignis = Ω (always), unmögliches Ereignis = ∅ (never).
- n results → 2ⁿ Ereignisse (∅ and Ω included). One result makes exactly half of them happen (4 results: 16, 8 happen).
- Gegenereignis Ā = everything of Ω not in A; happens exactly when A doesn't; together Ω, nothing in common, never both. «beide Kopf» → «mindestens eine zeigt Zahl».
- Written: A ∪ Ā = Ω, A ∩ Ā = ∅; |Ω| = n = number of results.
- Potenzmenge 2^Ω = 𝒫(Ω) = set of ALL Teilmengen of Ω, ∅ and Ω included; Ω={a;b}: ∅,{a},{b},{a;b} = 2² = 4 (from the explain exercise).
- Mächtigkeit |A| = number of elements of a finite set, |{1;3;5}| = 3 (not a Betrag).
## B101-2 Wahrscheinlichkeit eines Ereignisses
- P(∅) = 0 (unmöglich), P(Ω) = 1 (sicher); every Wahrscheinlichkeit lies between 0 and 1. 0,02 = possible but unlikely. Can be given as fraction, decimal, %.
- Laplace-Experiment = finitely many, equally likely results (fair dice, coin, equal fields: 1/8 = 12,5 %). Not: Reisszwecke, Kronkorken, wheel with unequal fields (two results doesn't mean ½ each).
- Laplace-Regel: P(A) = günstige : mögliche Ergebnisse; only for a Laplace-Experiment. «mindestens 5» = 2/6 = 1/3; 1–12 divisible by 4: 3/12 = 1/4.
- Urne: divide by ALL balls, not by the other colour (2 green, 7 yellow: P(grün) = 2/9). «nicht rot» = all others (9/15 = 3/5).
- «oder»: collect all fitting numbers, count each once: «ungerade oder 6» = {1;3;5;6} → 4/6 = 2/3.
- Two throws of a Tetraeder: 16 equally likely pairs (table 4×4), (1;3) and (3;1) are different. Both even 4/16; sum 4: 3/16; at least one 4: 7/16 ((4;4) counted once); most likely sum 5 (4 pairs).
- A-priori-Ansatz = calculated before the experiment, without trying; also klassische Wahrscheinlichkeit; result always a fraction of whole numbers = rationale Zahl (never √2/2).
- For Laplace you need number of günstige and of mögliche results, no Versuche. π/4 is irrational: never possible either.
- Zwei Würfel: 36 pairs (table 6×6, equal sums on a diagonal). Pairs per sum: 2:1, 3:2, 4:3, 5:4, 6:5, 7:6 (most), 8:5, 9:4, 10:3, 11:2, 12:1. «mindestens 9» = 10/36 = 5/18; «mindestens 11» = 3/36; «höchstens 4» = 6/36.
- Choosing without order (Lotto 3 of 10): 10·9·8 = 720 ordered, divided by 3·2·1 = 6 orders = 120 Tipps. 2 of 5 people: 20 : 2 = 10.
- Fakultät n! = n·(n−1)·…·1 = number of orders of n different things (4 books: 24). Binomialkoeffizient (n tief k) = n!/(k!(n−k)!), calculator nCr. (6 tief 2) = 6·5/(2·1) = 15; (9 tief 4) = 126. One Tipp wins: P = 1/(n tief k).
- De Méré, three dice: 6·6·6 = 216 ordered Tripel, only these are equally likely. Zusammensetzung with 3 different numbers = 6 Tripel, two equal (2,2,6) = 3 Tripel. Sum 11: 27/216 = 1/8; sum 12: 25/216; sum 4: 3/216.
- Unequal fields (no Laplace): P(A) = sum of the P of the results in A ({1;2}: 0,2+0,3 = 0,5). All together = 1 → missing one = 1 − rest. Gezinkter Würfel P(6)=0,25: others 0,75:5 = 0,15 each; P(gerade) = 0,55.
## B02-1 Lösungsformel (Mitternachtsformel): Herleitung und Diskriminante
- Quadratische Gleichung ax²+bx+c = 0, a ≠ 0. First bring everything left and sum up, 0 on the right; only then read a (at x²), b (at x), c (alone), sign belongs to the number. 5x²−3 = 2x²+4x → 3x²−4x−3 = 0, b = −4. 6−x²+4x: a=−1, b=4, c=6.
- Mitternachtsformel: x₁,₂ = (−b ± √(b²−4ac)) / (2a); 2a stands under the whole Zähler, −b too.
- Herleitung: c right: ax²+bx = −c → divide all by a (allowed, a≠0): x²+(b/a)x = −c/a → quadratische Ergänzung: add (b/2a)² on both sides (half of the number before x, squared) → (x+b/2a)² = (b²−4ac)/(4a²) → root with ± (y²=k, k>0 has two solutions √k and −√k) → subtract b/2a.
- Ergänzung with numbers: x²+6x: half 3, 3² = 9 (picture: square x², two rectangles 3x, missing corner 3²); x²−10x: 25 → (x−5)². 2x²+12x=14 → x²+6x=7 → add 9.
- Solving with Ergänzung: x²+6x+9 = 25 → (x+3)² = 25 → x+3 = 5 or −5 → 2, −8. x²+8x−20=0 → (x+4)²=36 → 2, −10. Number before x²: divide by it first (every Glied, right side too): 2x²+20x=22 → (x+5)²=36.
- Square already alone (no simple x-term, e.g. 5x²−7=13): isolate and take root: x²=4, x=±2; 3(x+2)²−5=22 → (x+2)²=9 → 1, −5.
- Diskriminante D = b²−4ac, compute first. D>0 two real solutions, D=0 exactly one (doppelte Lösung) x = −b/(2a) (4x²−12x+9: 1,5), D<0 no real one. a and c different signs → D always > 0. In the picture: parabola y=ax²+bx+c hits the x-axis twice / touches / never (Nullstellen = solutions).
- Solutions lie symmetrically: ±√D/(2a) around the middle −b/(2a) = Mittelwert of the two (−3 and 9: middle 3 = −b/2 → b=−6).
- D a Quadratzahl → no root stays; otherwise irrational (D=5).
- Parameter: exactly one solution → set D=0 and solve: x²+10x+c: 100−4c=0, c=25; two solutions c<25. 2x²−8x+c: c=8.
- Komplexe Zahlen: i² = −1, √−16 = 4i, numbers like 3+2i. D<0 → two complex solutions: x²+2x+5: D=−16, x=−1±2i; x²−4x+13: 2±3i.
- Factor form y = a(x−x₁)(x−x₂): Nullstellen x₁, x₂, sign turns: 3(x−2)(x+5) → 2, −5.
- Scheitelform y=a(x−u)²+v, Scheitel (u|v), (x+2)²−5 → (−2|−5). a: from the Scheitel go 1 right, the change up/down = a; a<0 opens downwards (mirrored at x-axis). Scheitel (3|−2), through (4|1) → a=3.
- Second Herleitung without fractions: multiply ax²+bx=−c with 4a, add b²: (2ax+b)² = b²−4ac, then root, −b, :2a. (6x+5)²=49 → 1/3, −2.
- pq-Formel only for the normierte Form (1 before x²) x²+px+q=0: x = −p/2 ± √((p/2)²−q). Otherwise divide first: 3x²−6x−45 → x²−2x−15 → 1±4 = 5, −3.
- The two complex solutions for D<0 are called konjugiert (from the Remember page).
## B02-2 Die Lösungsformel anwenden
- Recipe: 1. everything to the left, sum up, 0 on the right (only then read a, b, c); 2. compute D = b²−4ac; 3. insert into x = (−b ± √D)/(2a); 4. Probe. 5x+3x²−7 = 2x²+3x → x²+2x−7=0. 2x²+8 = 9x+3 → a=2, b=−9, c=5.
- Examples: x²+2x−35: D=144, 5 and −7. 2x²+3x−5: D=49, 1 and −5/2 (Nenner 2a = 4). 3x²+2x−8: 4/3, −2. 4x²+4x−3: 1/2, −3/2.
- Sign trap (most frequent mistake): put negative numbers in brackets. b=−12 → −b=+12, b²=+144. 4x²−12x−40: D=144+640=784, √=28, x=5, −2. Don't forget the root of D.
- You may divide the equation by a number first (4x²−12x−40 → x²−3x−10): D, 2a, −b change, solutions stay.
- Probe: put the solution into the Ausgangsgleichung, both sides equal. Satz von Vieta for x²+px+q=0: x₁+x₂ = −p, x₁·x₂ = q. x²−4x−21, one solution 7 → other −3.
- Exact roots: take out square factors: √32=4√2, √72=6√2, √28=2√7. When cancelling divide every Summand: (−2±4√2)/2 = −1±2√2; (6±4√5)/2 = 3±2√5. x²−x−1=0 → (1±√5)/2.
- c missing: 0 is always a solution; ausklammern: 3x²=12x → 3x(x−4)=0 → 0, 4 (Produkt null, wenn ein Faktor null ist). Never divide by x, solution 0 gets lost. 4x²−10x: 0; 2,5.
- b missing: isolate x²: 3x²−5=70 → x²=25 → ±5; x²−7=0 → ±√7.
- a negative: multiply all with −1 (every sign changes): −x²+2x+3 → x²−2x−3 → 3, −1.
- D=0: one (doppelte) solution: x²−6x+9 → 3; x²+8x+16 → −4.
- Find two numbers (x² alone, 0 on the right): product = c, sum = b: x²−9x+20: −4, −5 → (x−4)(x−5)=0 → 4, 5. x²+2x−15 = (x+5)(x−3).
- Quadratisch ergänzen: 2x²+8x−10=0 → x²+4x=5 → +4 → (x+2)²=9 → 1, −5.
- Word problem: bed 4 m longer than wide, 96 m²: x(x+4)=96 → x²+4x−96=0 → 8 or −12; width never negative → 8 m (length 12). Read whether width or length is asked.
- Parabola from Nullstellen + point: y=a(x−x₁)(x−x₂), insert the point, solve for a: zeros −1, 5, through (1|−4): −4=a·2·(−4) → a=0,5. a → −a: all y change sign, mirrored at x-axis ((1|−16) → (1|16)), x stays.
- Parameter k: x²+kx+9: D=k²−36. No real solution: −6<k<6; one: k=±6; two: k<−6 or k>6.
## B04-1 Ausklammern und binomische Formeln rückwärts
- Faktorisieren = turn a Summe into a Produkt. Ausklammern: ggT of the numbers, and the letter with the lowest Hochzahl; only what is in every Summand: 13a³+7a² = a²(13a+7); 18x²+12x = 6x(3x+2); 15x³+10x² = 5x²(3x+2). Probe: ausmultiplizieren.
- If nothing is left of a Summand, a 1 stays: 6a²+6 = 6(a²+1). Minus before a bracket turns all signs: −(5−x) = −5+x.
- Ausmultiplizieren as Feld (table: row times column): (x+3)(2x−5): 2x², −5x, 6x, −15 → 2x²+x−15. (3x−4)² = 9x²−24x+16; (3x−y)² = 9x²−6xy+y². Backwards: field ÷ left edge = top edge.
- 1./2. binomische Formel backwards: two squares with Plus and Mittelterm exactly 2ab; check it! x²+8x+16 = (x+4)²; x²−14x+49 = (x−7)² (sign of Mittelterm = sign in the bracket). x²+6x+16 is no square; x²+kx+64: k=16; x²−12x+?: 36 (half, squared).
- 3.: a²−b² = (a+b)(a−b): x²−25 = (x+5)(x−5); middle fields cancel. Plus between (x²+25) doesn't work. 53²−47² = 100·6 = 600.
- Vorzahl: take its root too: 4x²−49 = (2x+7)(2x−7); 9x²−12x+4 = (3x−2)²; 36x²+kx+25: k=60.
- Order: first ausklammern, then binomische Formel, until nothing can be split (vollständig): 3x²−48 = 3(x+4)(x−4); 2x²+12x+18 = 2(x+3)². Quick control: put x=1 in both forms, same number.
- Use: product is null only if one factor is null: x²−36=0 → ±6. 4x²=20x → 4x(x−5)=0 → 0; 5 (never divide by x). Brüche: (x²−36)/(x−6) = x+6 for x≠6; only Faktoren may be gekürzt, never single Summanden.
- (x+4)²−(x−1)²: keep the second in brackets, then turn all signs: → 10x+15. (x+5)²−(x−2)² = 14x+21.
## B04-2 Zerlegung in Linearfaktoren über die Nullstellen
- Satz von Vieta for x²+px+q (Normalform, a=1): product of Nullstellen = q, sum = −p; try Teilerpaare of q until the sum fits. x²+4x+3: −1, −3 → (x+1)(x+3). x²−3x−10: 5, −2. x²+9x+20: −4, −5. Nullstellen 3 and −8 → sum −5 → p=5.
- Linearfaktor = (x − x₁), sign turns: Nullstelle −2 → (x+2); 7 → (x−7). (x+9)(x−2) → −9, 2.
- Linearfaktorform: a(x−x₁)(x−x₂), a = number before x², must stay in front: 4x²−12x−40 = 4(x+2)(x−5). First ausklammern, then Vieta in the bracket. 3x²+3x−36 → 3, −4. Minus in front: −x²+7x−10 = −(x−2)(x−5); −2x²+8x+10 = −2(x−5)(x+1). a makes the parabola steeper, Nullstellen stay.
- If a can't be taken out: Mitternachtsformel: 2x²+5x−3: D=49 → 1/2, −3 → 2(x−1/2)(x+3) = (2x−1)(x+3): the factor goes into exactly ONE bracket (both Summanden there). 3x²−5x−2: 2, −1/3. x²−3x+1: (3±√5)/2, also real Nullstellen.
- Build a term: brackets from Nullstellen, ausmultiplizieren, at the end times a: −6, 2, a=½ → ½x²+2x−6; −1, 5, a=3 → 3x²−12x−15.
- Bruch kürzen: factor the Zähler, equal factors cancel: (x²+6x+8)/(x+4) = x+2 for x≠−4; (x²−x−12)/(x−4) = x+3 for x≠4.
- Vieta for an equation: first 0 on the right: x²+8x+10=−5 → x²+8x+15=0 → −3, −5. x²+3x−20=8 → 4, −7.
- No constant: 4x²=−12x → 4x(x+3)=0 → 0, −3; dividing by x swallows the 0.
- Squares: 3x²−48 = 3(x+4)(x−4); 9x²+12x+4 = (3x+2)²; 4x²+12x+9 = (2x+3)².
- Number before x², by Feld: try Teiler until the two x-fields give the middle: 2x²+5x−12 = (2x−3)(x+4) (8x−3x); 2x²+7x+3 = (2x+1)(x+3); 3x²+10x+8 = (3x+4)(x+2).
- Parabola: Nullstellen −3, 1 through (2|10): y=a(x+3)(x−1), 10=5a, a=2. −1, 4 through (3|12): a=−3. a<0: mirrored, opens down.
- Function 3. Grades: three Nullstellen = three brackets: y=a(x+2)(x−1)(x−3), through (0|3): 3=6a, a=0,5. Nullstelle 0 gives factor x: a·x(x+5)(x−2).
- D=0: doppelte Nullstelle, term = square of a Linearfaktor, parabola only touches the x-axis: x²−4x+4=(x−2)²; x²+10x+c: c=25; x²+kx+36: k=±12.
- D<0: no real Nullstellen, parabola doesn't meet the x-axis, no Zerlegung in reelle Linearfaktoren: x²+12x+37 (D=−4); x²−4x+7 (D=−12); x²+8x+c for c>16. Sum of two squares x²+9 (D=−36) never splits, (x+3)(x−3) = x²−9. 2x²+18 only to 2(x²+9).
- (B04-2 area exercise) Backwards by Feld: 4x²−17x+15 = (4x−5)(x−3) (−12x and −5x); 16x²−9 = (4x+3)(4x−3); trainer: 3x²−27x+60 = 3(x−4)(x−5); 3x²+10x+7 = (3x+7)(x+1).
## B07-1 Lineare Ungleichungen mit einer Unbekannten
- Ungleichung: wanted are all numbers that make the statement true = Lösungsmenge, mostly a whole Bereich, drawn on the Zahlenstrahl. Linear = can be brought to ax+b<0 with a≠0 (no x², no x in the Nenner): 3(x+1)<5−x is linear.
- Subtracting the same on both sides doesn't change the sign: 5x<4x+7 → x<7; 7x>6x−9 → x>−9.
- Teaser: −3x<12, dividing by −3 and writing x<−4 is wrong: x=0 is a solution. Right: x>−4, see next line.
- Rules: plus/minus the same number or term: sign stays. Times/divided by a positive number: stays (also if the other side is negative: 4x<−10 → x<−5/2). Times/divided by a NEGATIVE number: sign turns (< to >, ≤ to ≥): −2x≥10 → x≤−5. Changing all signs = times −1, turns too: 2<5 but −2>−5 (Zahlengerade mirrored at 0).
- Several steps: 1−4x≤−11 → −4x≤−12 → x≥3. −x/3>2 | ·(−3) → x<−6. Probe: put in x=0 or a number from the solution.
- Swapping the sides turns the sign: −3≥x is x≤−3 (point always shows to the smaller number). 2x+9>6x−7 → 16>4x → x<4.
- Brackets first: 3(x−4)+5>7x+1 → 3x−7>7x+1 → −4x>8 → x<−2. −3(2−x) = −6+3x.
- Tarifvergleich: A 30+2x, B 12+5x: A cheaper (smaller price) means 30+2x<12+5x → 18<3x → x>6; drawn: where line A lies below line B, right of the Schnittpunkt. Fixed cost counts once.
- Whole numbers: x>3,5: smallest is 4; x>−2,5: −2; x<8: biggest is 7 (limit not included with <, included with ≤). 3x−2≤16: x≤6 → 1 to 6, six natural numbers.
- Lösungsmenge written L = {x | …}, drawn on the Zahlenstrahl.
## B07-2 Quadratische Ungleichungen: Nullstellen und Testpunkte
- Bring to x²+px+q > 0 (<, ≤, ≥): everything to one side, right 0. x²+2x>5x+4 → x²−3x−4>0. Never just take the root: x²−4<0 is not x<2 (x=−5 fails), a second limit is missing.
- Solve the equation (Vieta: x²−7x+12: 3, 4; x²+3x−10: 2, −5). Solutions = only possible Grenzen («Grenzsteine»). Two Grenzen → 3 open sections + 2 single points = 5 parts.
- One Testpunkt per section (left, between, right; not a Grenze itself): true → whole section belongs to L. x²−4x+3≥0: x=2 → −1 false; x=4 → 3 true; so L=(−∞,1]∪[3,∞).
- Grenzen belong to L with ≤, ≥ (eckige Klammer, full point), not with <, > (runde). x²−4x+3≤0: [1,3]; >0: (−∞,1)∪(3,∞).
- ℝ∖(1,3) = all numbers except those between 1 and 3 (1 and 3 stay) = (−∞,1]∪[3,∞); ℝ∖[1,3] = (−∞,1)∪(3,∞).
- Minus before x²: divide by the negative number, all signs change AND the sign turns: −2x²+2x+12>0 → x²−x−6<0 → (−2,3). −x²+6x−5>0 → 1<x<5.
- Never divide by x (its sign is unknown): x²>3x → x(x−3)>0 → x<0 or x>3. x²≤6x → 0≤x≤6.
- Recipe: one side 0 → divide by the number before x² (negative: turn) → Nullstellen → one test per section → check Grenzpunkte → put together.
- x²≤25 → −5≤x≤5; x²>49 → x<−7 or x>7 (always two limits).
- Product > 0 if both factors have the same sign, < 0 if different: (x+3)(x−2)>0 → x<−3 or x>2. (x+1)(x−4)<0 → −1<x<4, whole numbers 0,1,2,3.
- Picture: f(x)<0 = graph below the x-axis; upward parabola: negative between the Nullstellen, positive outside. x²−4<0: (−2,2). x²−10<0: whole numbers −3…3 (√10≈3,16) = 7.
- No Grenzen (D<0): only one section ℝ, one test decides: true → L=ℝ, false → L=∅. x²+4x+6>0 (D=−8): ℝ; <0: ∅. x²−2x+7: D=−24. x²>0 fails at x=0; x²+3>0 always true.
- Area word problem: sides x and 8−x, area >12: x(8−x)>12 → x²−8x+12<0 → 2<x<6. «mindestens» = ≥, limits belong to L: x(9−x)≥14 → 2≤x≤7. x(14−x)>40 → 4<x<10.
## B07-3 Bruch- und Betragsungleichungen: Definitionsmenge, Fallunterscheidung
- Definitionsmenge always first: only the Nenner counts, not the Zähler. 5/(x+4): D=ℝ∖{−4}; (x−7)/(2x−10): not 5; 3/(x²+2x): Nenner x(x+2), not 0 and −2.
- Before multiplying with a Nenner you must know its Vorzeichen: negative Nenner turns the sign. Trap: 3(x−1)/(x−2)<4 multiplied blindly gives x>5, but x=0 is a solution too. x²+1 is always positive, no cases needed.
- Fallunterscheidung: Fall Nenner>0 (sign stays), Fall Nenner<0 (sign turns). Cut (schneiden) each result with the condition of its case (both must be true). Whole solution = Vereinigung of all Teillösungen. Example above: x>2: x>5; x<2: x<5 cut with x<2 → x<2. L=(−∞,2)∪(5,∞). (x+5)/(x−1)<2: x<1 or x>7.
- A case can be empty: 6/(x−2)>3: case x>2 gives x<4 → (2,4); case x<2 gives x>4, doesn't fit → nothing. L=(2,4). 8/(x−1)>2: (1,5).
- Testpunkte instead of cases (right side 0): Grenzen = Nullstellen of Zähler AND of Nenner; one test per section. (x²−12x+20)/(x−1)<0: Grenzen 1, 2, 10; L=(−∞,1)∪(2,10). (x²−7x+10)/(x−3)>0: Grenzen 2, 3, 5; x=4 gives −2, so (3,5) not in L.
- At the Nennernullstelle the term has no value but can jump from − to + (1/(x−2): 1,999 → −1000; 2,001 → 1000), so test left and right of it.
- Short way: Bruch positive if Zähler and Nenner have the same sign, else negative. (x+2)/(x−5)>0: x<−2 or x>5. (x+4)/(x−3)<0: −4<x<3.
- Betrag: |a|=a for a≥0, else −a. Cases at the Knick (inside = 0). |2x+1|<x+5: x≥−1/2: x<4; x<−1/2: −2x−1<x+5 → x>−2; L=(−2,4). Picture: where the graph of |2x+1| lies below the line x+5. |3x−6|<x+2, case x≥2: x<4. |2x−4|<x+1: 1<x<5.
- Abstand: |x−6| = Abstand of x to 6; |x+1| = Abstand to −1. |x−6|<2: (4,8). |x−3|<5: −2<x<8. "less than 4 from 7": |x−7|<4.
- |…|<c always gives both limits: −c<inside<c, do the same in all three parts: |2x−4|<10 → −6<2x<14 → −3<x<7. |x+1|<4: −5<x<3. |2x+6|<8: −7<x<1. |x−2|≤3: −1…5, 7 whole numbers.
- |…|>c: outside, two parts with "oder": |x−10|>3: x<7 or x>13. |x+2|>5: x<−7 or x>3.
- Sum of Abstände: |x−1|+|x+1|≥6: between −1 and 1 always 2, outside grows; exactly 6 at ±3, L=(−∞,−3]∪[3,∞). |x−2|+|x+2|=10: ±5 (between always 4).
- (trainer) (4x+18)/(x+5)<6: x>−5 gives x>−6 → x>−5; x<−5 gives x<−6. So x<−6 or x>−5. |x+4|>5: x<−9 or x>1. "Find the mistake": correct line for 15/x>5 is 0<5x<15 (no negative x solves it).
## B17-1 Sinus und Kosinus: Einheitskreis und Graphen
- Einheitskreis (radius 1, centre origin): point P(cos x | sin x); cos = waagrechte, sin = senkrechte coordinate (height). Start x=0 at (1|0): cos 0=1, sin 0=0.
- Bogenmass: 360° = 2π, 180° = π; 2π/3 = 120°.
- π/2: (0|1), sin=1 (Maximum), cos=0. π: (−1|0), cos=−1, sin=0. 3π/2: bottom, sin=−1 (Minimum). Wertebereich of both: [−1; 1]; sin x = 1,2 has no solution.
- Learn by heart: sin π/6=1/2, sin π/4=√2/2, sin π/3=√3/2; cos π/6=√3/2, cos π/4=√2/2, cos π/3=1/2 (30°, 45°, 60°).
- sin²x+cos²x=1 for every x (sin²x means (sin x)²): sin x=0,5 → cos²x=0,75; cos x=0,8 → sin²x=0,36.
- Periode 2π: subtract full rounds first: cos 7π = cos π = −1; cos 8π = cos 0 = 1.
- sin(π/2+4π)=1, cos 11π=−1, sin(25π/6)=sin(4π+π/6)=0,5.
- Sinus is ungerade: sin(−x)=−sin x, graph punktsymmetrisch zum Ursprung. Kosinus is gerade: cos(−x)=cos x, achsensymmetrisch zur y-Achse. (Turning backwards mirrors at the waagrechte Achse: only the height changes sign.) sin(−π/2)=−1, cos(−π/3)=0,5.
- Graphs: sin starts at (0|0) and rises, cos starts at (0|1) and falls. cos x = sin(x+π/2): cos graph = sin graph shifted π/2 (Viertelperiode) to the LEFT (plus inside = left).
- Nullstellen: sin at kπ (k whole), cos at π/2+kπ. Counting: borders count: sin in [0; nπ] has n+1; [0; 3π]: 4; [−2π; 2π]: 5; cos in [0; 4π]: 4.
- Wave y = a·sin(bx)+d: Mittellinie y=d=(highest+lowest)/2; Amplitude |a| = highest − d; Periode = 2π/b, b = 2π/Periode. Max 5, min 1, Periode π: y=2sin(2x)+3. 4sin(3x)−1: lowest −5. sin(4x): Periode π/2; 3sin(6x): π/3. Max 9, min 3, Periode π/2, rising at 0: 3sin(4x)+6.
- a positive: at x=0 goes up from the Mittellinie, highest after a Viertelperiode; a negative: goes down first (−4sin x+5).
- a·cos(bx) = a·sin(bx+π/2): 2cos(5x)=2sin(5x+π/2); 5sin(2x+π/2)=5cos(2x).
- Ableitung f′ = Steigung at each point: (sin x)′=cos x, (cos x)′=−sin x; a factor stays: 3cos x → −3sin x; 4sin x−3cos x → 4cos x+3sin x. Slope of 5sin x at π: −5. Sine: slope 1 at 0, 0 at π/2 and 3π/2, −1 at π.
- Compare f and f′: f waagrecht → f′ has a Nullstelle; f rises → f′ positive (above x-axis); f falls → f′ negative (below).
- Right triangle: sin α = Gegenseite/Hypotenuse = a/c, cos α = anliegende Seite/Hypotenuse = b/c; Hypotenuse = longest side c. 8,15,17 with 8 opposite: cos α=15/17. Pythagoras divided by c² gives sin²α+cos²α=1.
- Riesenrad (enter at the bottom, radius r): angle = time/Umlaufzeit·360°; height above the Einstieg h = r − r·cos α (calculator on DEG). r=20, 2 of 12 min: 60°, h=10 m. r=10, 120° (cos=−0,5): 15 m. r=15, 4 of 10 min: 144°, 27,1 m. For α>90° cos is negative, h>r, formula stays true.
## B17-2 Exponential- und Logarithmusfunktionen
- a^x: variable in the exponent, Basis a fixed, positive, not 1. Definitionsbereich ℝ, Wertebereich ]0;∞[ (always positive, never 0). x-Achse = Asymptote (line the graph comes as near as you like but never reaches). Every graph through (0|1), a⁰=1. a>1 steigt streng, 0<a<1 fällt streng.
- Find the Basis from a point: through (3|64): a³=64, a=4. 2^x from hour 4 to 7: factor 2³=8.
- Minus im Exponenten = Kehrwert: a^(−n)=1/aⁿ; 4^(−3)=1/64; (1/3)^(−2)=3²=9. a^(−x)=(1/a)^x: Spiegelbild of a^x at the y-Achse. 5^(−x) falls, through (0|1).
- log_a(x)=y means a^y=x: with which Hochzahl do I get this number? log₂64=6, log₂(1/4)=−2, log₃(1/9)=−2, log_(1/3)(1/81)=4. log₅(x)=3 → x=5³=125. log_a(a^x)=x, a^(log_a x)=x.
- log_a is the Umkehrfunktion of a^x: x and y swap, graph mirrored at the line y=x; (3|8) on 2^x → (8|3) on log₂.
- log_a(x): Definitionsbereich ]0;∞[ (not defined for 0 and negatives), Wertebereich ℝ, only Nullstelle x=1; through (1|0) and (a|1) (read the Basis there). Through (49|2): a²=49, a=7. a>1 steigt streng, x→0⁺: −∞; 0<a<1 fällt streng, x→0⁺: +∞. y-Achse = Asymptote.
- e≈2,71828; ln = natürlicher Logarithmus (Basis e). ln(e^x)=x, e^(ln 3)=3, e⁰=1. (e^x)′=e^x (slope = value everywhere). a^x=e^(x·ln a).
- Basiswechsel: log_a(x)=ln x/ln a (ln of the Basis below). log₂10=ln10/ln2≈3,32.
- Solve with same Basis: first the Potenz alone, then same Basis → same Hochzahl. 3·2^(x−1)=48 → 2^(x−1)=16=2⁴ → x=5. 5·2^(x+1)=80 → x=3. 2·5^x is NOT 10^x.
- Solve with ln: 4e^(3x)+1=9 → e^(3x)=2 → 3x=ln2 → x=(ln 2)/3 (divide the whole ln, not the number inside). e^(x+2)=5 → x=ln(5)−2. 3e^(2x)=30 → x=(ln10)/2≈1,15.
- Other Basis: ln(a^x)=x·ln a. 7^x=20 → x=ln20/ln7≈1,54. 5^x=12 → ln12/ln5≈1,54.
- Log rules: ln a+ln b=ln(a·b); ln a−ln b=ln(a/b); ln(2³)=3·ln2. ln5+ln8−ln10=ln4. Equations: ln x+ln4=ln28 → 4x=28 → x=7; ln x−ln3=ln5 → x=15 (same logs, same insides).
- Curve y=a·b^x: a = Anfangswert (at x=0), b = quotient of neighbours (value at 1 : value at 0). (0|4),(1|6): y=4·1,5^x. (0|80),(1|60): b=0,75, at 3: 33,75. a negative: curve below the x-axis, b stays positive: (0|−2),(1|−6): a=−2, b=3.
- Shifted log y=log_b(x−u)+v: only for x>u, senkrechte Asymptote x=u. One to the right of it the log is 0: read v. b to the right it is 1 higher. Asymptote x=1, (2|−3), (5|−2): u=1, v=−3, b=4.
- Doubling: d=0,2·2ⁿ mm; 10 m=10 000 mm: 2ⁿ=50 000, n=ln50000/ln2≈15,6 → after 16 days. 1 mm=10⁻³ m, 1 km=10⁶ mm.
- Growth p% per year: factor q=1+p/100 (4 %: 1,04; 2,5 %: 1,025). Doubled: qⁿ=2, n=ln2/ln q (4 %: 17,7 years; 2,5 %: 28,1).
- Zerfall with Halbwertszeit T: N(t)=N₀·(1/2)^(t/T). 80 mg, T=6 h, 15 h: 14,1 mg. 200 mg, T=8 h, 20 h: 35,4 mg.
- "Mindestens ein Erfolg" (success p): 1−(1−p)ⁿ ≥ wanted chance. p=1/4, 90 %: (3/4)ⁿ≤0,1 → n≥ln0,1/ln0,75≈8,004 → n=9 (round up). ln(3/4) is negative, so dividing turns the sign.
## B19-1 Verschieben und strecken: f(x+k), f(x)+k, k·f(x)
- Outside: f(x)+k = shift in y-Richtung: k>0 up, k<0 down. x²−3: Tiefpunkt (0|−3). Add to the number already there: x²−4x+1, 6 down → x²−4x−5; √(5x)+7, 3 down → √(5x)+4 (under the root nothing changes).
- Inside: f(x+k) = shift in x-Richtung, the wrong way round: k>0 LEFT, k<0 RIGHT. (x−2)²: 2 right; (x+7)²: Scheitel at x=−7 (where the bracket is null). x³ 4 left: (x+4)³. Typical mistake: x² 3 right is (x−3)², not x²−3.
- Replace EVERY x by (x+k), numbers without x stay: x²+2x, 1 right: (x−1)²+2(x−1)=x²−1. x²−4x, 1 left: x²−2x−3. 2x²−x+5, 3 left: 2(x+3)²−(x+3)+5. 4x³−7, 2 left: 4(x+2)³−7.
- Scheitel = lowest or highest point of a parabola; Normalparabel x² has it at (0|0).
- k·f(x): every y-Wert times k; k>1 Streckung in y-Richtung (steeper), 0<k<1 Stauchung (flatter). Factor hits every Summand: 1,5(x³+2)=1,5x³+3; 0,5(x²−6)=0,5x²−3. Points: x stays, height times k: (6|−2) with 3 → (6|−6). Nullstellen stay (k·0=0). Hochpunkt (1|6), factor 2 → (1|12).
- Point goes along: inside changes only x, outside only y. P(6|1) on f, g=f(x+4)−2 → (2|−1). P(1|8), f(x−2)+1 → (3|9). Know f(5)=9, g=f(x+2)+3: x+2=5 → g(3)=12.
- (x−5)²+3: Scheitel (5|3). Scheitel (−2|−7): (x+2)²−7.
- Factor from Scheitel (u|v) and a point: g=a(x−u)²+v, insert point. (2|−1),(4|11): 12=4a, a=3. (−1|−3),(2|15): 18=9a, a=2. Faster: from Scheitel 1 to the right, height changes by a. a<0 opens down. Betrag y=a|x−u|+v: Spitze (u|v), a = slope of the right Ast; Spitze (3|1) through (4|5): 4|x−3|+1.
- −f(x): umgeklappt an der x-Achse, only the height changes sign: Scheitel (−3|−4)→(−3|4). −[(x−4)²−3] = −(x−4)²+3.
- Wave y=a·sin(bx+c)+d: Amplitude |a| = height above Mittellinie y=d; Periode 2π/b (π → b=2; 4π → b=0,5). Highest 7, lowest 1: d=4, Amplitude 3. Starts where bracket null: x=−c/b: sin(2x+1): −1/2; sin(4x+2): 0,5 left (not 2); sin(2x−3): 1,5 right. Start upwards at x=0,25 with b=2: c=−0,5.
- Together: 3x³+4, 3 left, 5 up → 3(x+3)³+9. 2x²−5, 4 right, 1 down → 2(x−4)²−6. x³−2x+1, 1 left, 3 down: g(1)=f(2)−3=2. Normalparabel factor 4, 1 left, 6 down: 4(x+1)²−6, Scheitel (−1|−6), factor doesn't move it. Factor 3, umgeklappt, 2 right, 5 up: −3(x−2)²+5.
- Order counts: first 3 up, then factor 2: 2(x²+3)=2x²+6; first stretch, then shift: 2x²+3.
## B19-2 Spiegeln und Betrag: f(−x), −f(x), −f(−x), |f(x)|
- −f(x): Spiegelung an der x-Achse. x stays, y changes sign: (2|−3)→(2|3). EVERY Summand changes sign: 3x²−5x → −3x²+5x; −x³+4x−7 → x³−4x+7. Only points with y=0 stay in place.
- f(−x): Spiegelung an der y-Achse (minus inside at the x). y stays, x changes sign: (2|−3)→(−2|−3). Replace x by −x: even powers swallow the minus, (−x)²=x²; odd keep it, (−x)³=−x³; numbers without x stay. 5x²−2x+7 → 5x²+2x+7; x³−4x²+x → −x³−4x²−x; 2x³+1,5 → −2x³+1,5. g(3)=f(−3).
- −f(−x): Spiegelung am Ursprung = both, order doesn't matter. Both coordinates change sign: (2|−3)→(−2|3). Two steps: first f(−x), then turn every sign: 4x³+3x²−5 → −4x³+3x²−5 → 4x³−3x²+5; x³−2x²+4 → x³+2x²−4. f(−5)=12 → g(5)=−12.
- Root √(x−1)+2: Anfang (1|2) where root is null, goes right, rises. f(−x)=√(−x−1)+2: Anfang (−1|2), goes left (minus before x under the root = left). −f(x)=−√(x−1)−2: Anfang (1|−2), right, falling. −f(−x): Anfang (−1|−2), left, falling. Minus before the root = falling. √(x+3)−4 at the y-Achse: starts (3|−4), left: √(−x+3)−4.
- Bauform y=a√(b(x−u))+v: Anfang (u|v), b=−1 left. Find a by inserting a point: Anfang (3|0), left, through (−1|4): 4=a√4, a=2. (0|0) left through (−9|6): 2√(−x). (2|1) left through (−7|7): 7=3a+1, a=2.
- g=−3·f(x): umklappen and stretch; y times −3, x stays, factor hits every Summand. |x−4|−1 → −3|x−4|+3, Spitze (4|−1)→(4|3), V opens down, right Ast slope −3. −4(x²−3x+2)=−4x²+12x−8. f(5)=−4 → −2·f(5)=8.
- f(−x)=f(x) for all x: graph symmetrisch zur y-Achse (x², x⁴+1, x⁴−3x²+1: only even powers and a number; not (x−2)²). Then −f(−x)=−f(x).
- |f(x)|: only the part below the x-Achse is flipped up, rest stays (f(x)≥0: |f(x)|=f(x)); never below the x-Achse. x²−3x−4: part between −1 and 4 flipped, Tiefpunkt (1,5|−6,25) → Hochpunkt (1,5|6,25). x²−2x−8 at x=1: −9 → 9. x²+2: nothing changes. Nullstellen the same as f; left/right not swapped, not made symmetric to the y-Achse.
- |line|: V with Spitze at the Nullstelle: |2x−6|: Spitze (3|0), flipped for x<3, |f(1)|=4; |−3x+12|: x=4. |2x−10|=4: 2x−10=4 or −4 → 7 and 3.
## B56-1 Sinus, Kosinus und Tangens am Einheitskreis
- Einheitskreis: centre (0|0), radius 1, all points fulfil x²+y²=1. Angle α measured from (1|0) counterclockwise → P(cos α | sin α): x = Kosinus, y = Sinus (height). P(0,28|0,96): cos α=0,28. cos and sin always in [−1; 1].
- 0°: (1|0); 90°: (0|1), sin 1, cos 0; 180°: (−1|0); 270°: (0|−1), sin −1. 3cos180°−2sin90°=−5.
- sin²α+cos²α=1 (Pythagoras, arm = Hypotenuse 1). Point right below with x=0,6: y=−0,8. y=0,5 right above: x=√0,75≈0,87.
- Real wheel (α from the bottom, radius r): h=r−r·cos α; α=t/T·360°. r=30, T=12, t=4: 120°, h=45 m. r=20, T=10, t=3: 108°, h≈26,18 m. Calculator on degrees.
- Table 30°/45°/60°: sin 1/2, √2/2, √3/2; cos the other way round √3/2, √2/2, 1/2; tan 45°=1, tan 60°=√3≈1,73.
- tan α = sin α/cos α. Not defined at 90° and 270° (cos=0 in the Nenner).
- Bogenmass: 180° = π. To degrees: replace π by 180° (2π/5=72°, π/6=30°, π/4=45°). To radians: x°/180°·π (40° = 2π/9 ≈ 0,70).
- Quadranten counterclockwise: I to 90°, II to 180°, III to 270°, IV to 360°. sin + in I, II (above); cos + in I, IV (right); tan + in I, III (same signs), − in II, IV. sin<0 and tan>0 → III.
- Backwards: from sin find cos²=1−sin², then choose the sign of the root by the Quadrant. sin=5/13 in I: cos=12/13. sin=8/17 in II: cos=−15/17, tan=−8/15. sin=12/13 in II: cos=−5/13. sin=0,6 in II: tan=−0,75.
- tan as picture: ray from the centre hits the vertical Tangente x=1 at height tan α. 45°: (1|1). At 90° parallel, no hit. tan can take every real value (tan α=1000 just below 90°).
- Periode: sin, cos 360° (2π), tan already 180° (π): sin(x+2kπ)=sin x, cos the same, tan(x+kπ)=tan x, k in ℤ. Big angles: subtract 360° as often as possible: 1110°→30°, sin390°=1/2, cos780°=cos60°=1/2, 1000°→280°. For tan subtract 180°: tan585°=tan45°=1, tan240°=√3, tan495°=tan135°=−1; same tan as 20°: 200°.
- Spiegelplätze: 180°−α same sin, cos opposite (150°: 1/2, −√3/2; 40° and 140° same sin). α+180° is opposite: both signs change (sin210°=−1/2, cos210°=−√3/2, sin240°=−√3/2≈−0,87). 360°−α below: same cos, sin with minus (330°). 17π/6 = 5π/6+2π, 5π/6=150°, sin 1/2.
- Negative angle = clockwise: cos(−x)=cos x (gerade, f(−x)=f(x)); sin(−x)=−sin x (ungerade, f(−x)=−f(x)); tan ungerade. cos(−420°)=cos420°=cos60°=1/2; sin(−390°)=−1/2.
- Wave y=a·sin(bx+c)+d: d=Mittellinie=(max+min)/2; a=Amplitude=(max−min)/2 (between −1 and 7: d=3, a=4); a negative: starts downwards. 2sin x+5 lowest 3; 3sin(2x)−5 highest −2 (b does not matter for that).
- Periode p=2π/b: sin(4x): π/2; b=1/2: 4π; repeats after π: b=2. Bigger b = shorter wave.
- Start of the wave where bx+c=0: x=−c/b (divide by b!). sin(x−π/3): π/3 to the right; sin(3x+π/2) starts at −π/6; sin(2x−π) is π/2 to the right of sin(2x).
- cos x = sin(x+π/2) (shifted π/2 left, starts at the top); cos(3x)=sin(3x+π/2).

## B57-1 Beziehungen beim gleichen Winkel
- Trigonometrischer Pythagoras: sin²α+cos²α=1, for every angle. Where from: a=c·sin α, b=c·cos α into a²+b²=c², divide by c². sin²α means (sin α)²: first sine, then square. Without squares it is wrong (45°: √2/2+√2/2≈1,41).
- Given sin²α=0,3: cos²α=0,7 (already a square, do not square again).
- Check two values: the squares must add up to exactly 1. 0,6/0,8 and 0,28/0,96 fit; 0,6/0,7 do not.
- From sin to cos: cos²=1−sin², make ONE fraction, then the root. sin=3/5 acute: cos=4/5. 5/13→12/13, 20/29→21/29, 8/17→15/17. Typical mistake: cos α=1−8/17 (root of each part alone) is wrong.
- tan α=sin α/cos α (cos α≠0); equal Nenner cancels: (8/17)/(15/17)=8/15. sin=1/3: cos=√8/3, tan=1/√8. sin=1/4: tan=1/√15≈0,26.
- Sign: root is ±, the quadrant decides. sin + in 1., 2.; cos + in 1., 4.; tan + in 1., 3. Stumpf (90°-180°) = 2. quadrant: cos and tan negative.
  Examples: 2.: cos=−5/13→sin=12/13; sin=0,96→cos=−0,28; sin=3/5→tan=−3/4. 3.: cos=−8/17→sin=−15/17, tan=15/8. 4.: cos=7/25→sin=−24/25; cos=5/13→tan=−12/5. 300°: sin −, cos +.
- Only tan known: divide sin²+cos²=1 by cos²: 1+tan²α=1/cos²α. So 1/cos²α−tan²α=1 always. tan=2 acute: 1/cos²=5, cos=1/√5. tan=3: cos²=1/10. tan=4: cos²=1/17. 1/cos²=26, acute: tan=5. As a triangle: tan=2 → legs 2 and 1, hypotenuse √5.
- Simplify: (1) replace tan by sin/cos and cancel: sin α/tan α=cos α, tan α·cos α=sin α. (2) 1−sin²α=cos²α, 1−cos²α=sin²α: (1−sin²α)/cos α=cos α; (1−cos²α)/(sin α·cos α)=tan α. (3) third binomial formula: (1−sin α)(1+sin α)=1−sin²α=cos²α.

## B57-2 Komplement-, Supplement- und Gegenwinkel
- Komplementwinkel: add up to 90° (the two spitze Winkel in a right triangle, β=90°−α). Gegenkathete of α = Ankathete of β, so sin α=cos β. sin(90°−α)=cos α, cos(90°−α)=sin α, tan(90°−α)=1/tan α (fraction upside down: 4/7→7/4; 0,4→2,5). cos 25°=sin 65°; sin x=cos 74° → x=16°.
- Values: sin 30°=1/2, 45°=√2/2, 60°=√3/2; cos by the partner angle: cos 30°=√3/2, cos 45°=√2/2, cos 60°=1/2. Point on the Einheitskreis: (cos α|sin α), 30° → (√3/2|1/2).
- Supplementwinkel: add up to 180°. Mirror at the y-axis: y stays, x changes sign. sin(180°−α)=sin α, cos(180°−α)=−cos α, tan(180°−α)=−tan α. sin 150°=1/2, cos 120°=−1/2, cos 135°=−√2/2≈−0,71, cos 150°=−√3/2. Obtuse angle with the same sine as 35°: 145°.
- Gegenwinkel −α (turned clockwise): mirror at the x-axis: x stays, y changes sign. cos(−α)=cos α, sin(−α)=−sin α, tan(−α)=−tan α. (0,8|0,6) → (0,8|−0,6). tan(−45°)=−1.
- 360°−α: same place as −α, same rules: cos same, sin and tan with minus. sin 300°=−√3/2≈−0,87, cos 300°=1/2, sin 315°=−√2/2.
- 180°+α: point exactly opposite, both coordinates change sign: sin(180°+α)=−sin α, cos(180°+α)=−cos α, tan(180°+α)=tan α. sin 225°=cos 225°=−√2/2, cos 240°=−1/2.
- Second angle in [0°,360°): same sine (same height) → 180°−α (sin=1/2: 30°, 150°). Same cosine (same x) → 360°−α (cos=1/2: 60°, 300°; 80°, 280°). Same tangent → 180°+α (75°, 255°).
- Exact value without calculator: (1) write the angle as 180°−, 180°+ or 360°− an acute angle, (2) put it in, (3) sign from the quadrant, (4) known value.
- Long terms: bring each part back to α first, then add. sin(−α)+sin(180°−α)=0; cos(−α)−cos(180°−α)=2cos α; sin(90°−α)+cos(−α)=2cos α; sin(360°−α)−cos(90°−α)=−2sin α.
- Only sin known: first cos by sin²+cos²=1. sin α=5/13, acute: cos α=12/13, so cos(180°−α)=−12/13.

## B65-3 review (parallelogram)
- Corners in order A,B,C,D: AD→=BC→, so D=A+BC→. A=B−AB→ (from the end back to the start). Distance of A and B = length of AB→: components (4|2) → √20.

## B67-3 Das Skalarprodukt: Rechnen und Orthogonalität
- Skalarprodukt: a→·b→ = a₁b₁+a₂b₂ (space: +a₃b₃): top times top, bottom times bottom, then ADD. Result is a number (Skalar), not a vector. (−3;4)·(5;2)=−7; (2;−3;4)·(5;1;−2)=−1. Order does not matter: a→·b→=b→·a→.
- orthogonal = senkrecht: exactly when a→·b→=0. (2;8)·(4;−1)=0 → rechter Winkel. 2 or −1 is "nearly", but not senkrecht. Gegenvektor is parallel, not senkrecht.
- Unknown component: write the Skalarprodukt with t, set it =0, solve. (5;t),(2;−10): 10−10t=0, t=1. (t;2),(t;−8): t²=16, t=4 or −4. If another number is required, put that on the right: (3;−1)·(x;2)=10 → x=4. Unknown in both: collect: (x;5)·(3;x)=8x.
- Any senkrechter vector in the plane: swap the components and change one sign: (2;7) → (7;−2).
- Vector times itself: a→·a→=|a→|² (length squared). Norm (Länge) |a→|=√(a→·a→). (3;−4): 25 → length 5; (2;−1;2) → 3. Backwards: a→·a→=81 → length 9; length 1,5 → a→·a→=2,25. Don't mix the two up.
- Einheitsvektor = vector of length 1; test v→·v→=1. e₁=(1;0;0), e₂=(0;1;0), e₃=(0;0;1): two different ones give 0 (senkrecht), one with itself 1. (0,8;0;z), z>0: 0,64+z²=1, z=0,6 (not 1−0,8).
- Angle φ: a→·b→=|a→||b→|cos φ, so cos φ = a→·b→/(|a→||b→|). Steps: (1) Skalarprodukt, (2) both lengths, (3) divide, (4) cos⁻¹ with calculator on DEG. (3;4),(5;−12): −33/(5·13)≈−0,508 → 120,5°. (1;2),(4;3): 26,6°. Same in space.
- Sign: positive = spitzer Winkel, 0 = rechter, negative = stumpfer (more than 90°).
- Right angle in a triangle at B: both vectors start at B: BA→·BC→=0 (Ziel minus Start). A(1|1),B(3|2),C(2|y): (−2;−1)·(−1;y−2)=4−y=0, y=4. Bracket around y−2!
- Brackets: multiply out like numbers, each with each, then a→·a→=|a→|², b→·b→=|b→|² (don't forget to square), middle ones together. |a|=3,|b|=2,a·b=4: (a−2b)·(3a+b)=3·9−5·4−2·4=−1. (a+b)·(a+b)=|a|²+2a·b+|b|²: with 3, 4, 2 → 29. In a grid: four fields, factor times factor times a·a, a·b or b·b, then add up. (3a−b)·(3a−b), |a|=4,|b|=2,a·b=−1: 144+3+3+4=154.

## B67-1 Basis und Koordinaten in Ebene und Raum
- Basis = linear unabhängige Vektoren that erzeugen the whole space (erzeugen = every vector can be built from them). Plane: exactly 2, space: exactly 3; this number = Dimension, the same for all bases of a space. 3 vectors in the plane are always linear abhängig; 2 in space reach only a plane. 3 in space are not enough by themselves: (1,0,0),(0,1,0),(1,1,0): third = sum of the others → no Basis.
- Plane test: two vectors are a Basis when neither is a Vielfaches of the other (not same or opposite direction). Right angle or equal length NOT needed. (2;1),(−2;−1) reach only a Gerade. (1;5),(3;t): factor 3, t=15 kollinear, otherwise Basis.
- Koordinaten of v→ in a basis = the Vorfaktoren x, y in x·b₁+y·b₂=v→. Find them: one equation per row, solve the system, Probe. b₁=(2;1), b₂=(1;3), v=(5;5): x=2, y=1. b₁=(1;2), b₂=(3;1), v=(9;8): 3 and 2.
- Same arrow, other basis → other Koordinaten. Longer basis vectors → smaller Koordinaten: (8;6) in (2;0),(0;3): 4 and 2.
- Backwards (Koordinaten → vector): insert as Vorfaktoren and add, no system. (2,−1) in (2;1),(1;3): (3;−1). Negative = backwards. (0,−2) = twice backwards along b₂ (not the y-axis).
- Space, basis (1,0,0),(1,1,0),(1,1,1): solve from the bottom up: (3,5,2): z=2, y+z=5 → y=3, x=3−3−2=−2.
- Standardbasis: (1,0),(0,1), space (1,0,0),(0,1,0),(0,0,1): Koordinaten = Komponenten.
- With a fixed basis the Koordinaten are eindeutig (because linear unabhängig), so you may compare: p·b₁+5b₂=3b₁+(p+q)b₂ → p=3, p+q=5, q=2.
- Proof of independence: r·b₁+s·b₂=0→, show that ONLY r=s=0 works (Nulllösung). That r=s=0 is a solution is true for every pair and proves nothing. (2;1),(1;3): s=−2r, r−6r=−5r=0 → r=0, s=0.
- Order counts: first Koordinate belongs to the first named vector. Basis b₂,b₁ with (2,5) = 5b₁+2b₂. (4,−1) becomes (−1,4) when swapped.

## B67-2 Orthonormierte Basen und kartesische Koordinatensysteme
- Orthogonal (senkrecht): Skalarprodukt = 0. Missing t: set the Skalarprodukt = 0 and solve: (3,t,2)·(4,−1,−5)=12−t−10=0 → t=2. (4;t)·(1;2)=0 → t=−2.
- Second axis in the plane without calculating: swap the components, change ONE sign: (5;−3) → (3;5) or (−3;−5). Length stays the same.
- Länge (Norm): |v→| = √(v→·v→); (1,2,0): √5. Abstand of P and Q: Ziel minus Start, then length: P(1|2|3), Q(4|8|5): (3,6,2) → √49 = 7.
- Normieren = divide the vector by its own length; direction stays, length becomes 1 (Einheitsvektor). (8;−6): length 10 → (0,8;−0,6). (−9;12): length 15 → (−0,6;0,8).
- ONB = Orthonormalbasis: Basisvektoren paarweise senkrecht (ortho) AND all of length 1 (normal). Check both: Skalarprodukt 0, each length 1. The Standardbasis is an ONB.
- Orthogonalbasis: paarweise senkrecht, length doesn't matter. Every ONB is an Orthogonalbasis, not the other way round. (1;1),(−1;1): only Orthogonalbasis, divide by √2 → ONB. (3;4),(−4;3): divide by 5. (1;0),(0,6;0,8): both length 1 but Skalarprodukt 0,6 → neither.
- Koordinaten in an ONB: v_i = v→·b_i, one Skalarprodukt per axis, no system. 45° bench b₁=(1/√2)(1;1), b₂=(1/√2)(−1;1), v=(1;2): v₁=3/√2, v₂=1/√2. b₁=(0,6;0,8), b₂=(−0,8;0,6), v=(5;10): v₁=3+8=11.
- With roots: 15/√5 = 3√5, 10/√10 = √10 (because √5·√5=5). Example b₁=(1/√5)(2;1), b₂=(1/√5)(−1;2), v=(4;7): 3√5 and 2√5.
- Why it works: multiply v→=v₁b₁+v₂b₂ with b₁: b₁·b₁=1 (length 1), b₂·b₁=0 (senkrecht), only v₁ is left. So for v=4b₁−7b₂: v·b₂=−7.
- With ONB-Koordinaten lengths and Skalarprodukte are calculated as usual, however the ONB is turned: Koordinaten (5,12) → length 13; (3,−1)·(2,5)=1. v·w = v₁w₁+v₂w₂+v₃w₃ with the Koordinaten holds only in an ONB.
- Not an ONB (schiefe Achsen, or length not 1): trick is wrong, solve the system. b₁=(1;2), b₂=(3;1), v=(7;4): r+3s=7, 2r+s=4 → r=7−3s, s=2, r=1. Axes (2;0),(0;5), v=(6;10): 3 and 2 (not v·b₁=12).
- Space: same with three axes; if the third axis is (0,0,1) the z-Komponente stays.
- Kartesisches System: has an ONB as basis, e₁,e₂,e₃: e_i·e_k=0 for i≠k, e_i·e_i=1; in space as Rechtssystem (Daumen, Zeige-, Mittelfinger of the right hand = e₁, e₂, e₃). e₁,e₂,−e₃ is an ONB but not a Rechtssystem.
- An ONB always exists (Vektorraum with Skalarprodukt and finite dimension): Gram-Schmidt makes from any basis, step by step, senkrechte Einheitsvektoren (only the name was taught, not the calculation).

## B68-1 Mittelpunkt einer Strecke und Schwerpunkt eines Dreiecks
- Mittelpunkt: ADD the two values, divide by 2, each coordinate alone (space: z too). M((x_A+x_B)/2 | (y_A+y_B)/2), m→ = ½(a→+b→). B(7|1),C(5|5): (6|3); (1|0|−4),(3|6|2): (2|3|−1). Typical mistake: subtracting instead of adding.
- Seitenhalbierende: connects the middle of a side with the opposite corner (not necessarily senkrecht to the side). From C it goes to the middle of AB.
- Schwerpunkt S = Schnittpunkt of the Seitenhalbierenden (two are enough, the third is a check); a cardboard triangle balances there.
- S: sum of the three x divided by 3, same for y (and z); zeros count too. s→ = ⅓(a→+b→+c→). A(0|0),B(7|1),C(5|5): S(4|2). P(4|2|−5),(3|−1|2),(2|2|0): S(3|1|−1). S in the Ursprung ⇔ a→+b→+c→ = Nullvektor.
- S divides every Seitenhalbierende 2:1 from the corner: corner–S = ⅔ of the length, S–Seitenmitte = ⅓. Length 9: 6 cm from the corner. S 4 cm from the Seitenmitte: whole 12. Corner A(0|0), Seitenmitte (9|3): S = ⅔·(9|3) = (6|2); in general A + ⅔ of the way: A(1|2), M(7|−1): x = 1+⅔·6 = 5.
- Backwards: b→ = 2m→ − a→; M(5|2), A(3|6): B(7|−2). c→ = 3s→ − a→ − b→; S(3|2), A(1|1), B(6|0): C(2|5). Do the Probe.
- Teilverhältnis λ: T on the line AB with AT→ = λ·TB→ (first piece : second piece, not : whole). 6 cm and 4 cm: λ=1,5. x_T = (x₁+λx₂)/(1+λ), same for y; A(1|3),B(7|6), λ=2: T(5|5). A(2|1),B(10|5), λ=3: x=8.
- λ=1 Mittelpunkt; λ>0 T between A and B; λ<0 T outside; λ=0 T in A; λ=½: T nearer to A.
- Proof why :3: s→ = a→+⅔AM→, m→ = ½(b→+c→), AM→ = m→−a→ (Spitze minus Fuss). Insert: s→ = a→+⅔(½(b→+c→)−a→) = a→+⅓(b→+c→)−⅔a→ = ⅓(a→+b→+c→). Multiply the a→ in the bracket by ⅔ too. All corners have the same factor ⅓, so it is the same S for all three Seitenhalbierende.

## B67-3 review (explain, day 13)
- a→ ⊥ b→: "a senkrecht b". ⇔ (genau dann, wenn): the two statements are always both true or both false; a→⊥b→ ⇔ a→·b→=0.

## B68-2 Norm (Betrag) eines Vektors
- Betrag = Norm = Länge of the vector, |v→|. 2D: √(v₁²+v₂²); 3D: √(v₁²+v₂²+v₃²) (from Pythagoras: components = Katheten, vector = Hypotenuse; in space Pythagoras twice: diagonal of a face, then Raumdiagonale). (3;4)→5, (5;12)→13, (−7;24)→25, (8;15)→17, (−2;3;−6)→7, (−4;8;1)→9. Never just add the components (that is the detour round the corner).
- Partial root: √20=√(4·5)=2√5, √52=√(4·13)=2√13. Backwards: which whole-number vector has length √29? Two square numbers with sum 29: 4+25 → (2;5).
- Minus disappears when squared: (−5)²=+25, so √(25+4), not √(−25+4). Betrag never negative; |−v→|=|v→|. Only the Nullvektor has Betrag 0 (a sum of squares is 0 only if every component is 0).
- Abstand of A and B: AB→ = Ziel minus Start, then the Betrag. A(1|2),B(9|17): (8;15) → 17. C(2|−1|3),D(4|2|−3): (2;3;−6) → 7; careful: 2−(−1)=3.
- Two flights one after the other: first add the vectors, then the Betrag: (5;−2)+(1;10)=(6;8) → 10. Not add the lengths.
- |k·v→| = |k|·|v→|. |v→|=6: |−2,5·v→|=15. −3 times: three times as long, opposite direction. |v→|=5, |k·v→|=20 → k=4 or k=−4.
- Dreiecksungleichung: |a→+b→| ≤ |a→|+|b→| (direct way never longer than the detour). Equal only if both point in the same direction; the exact length depends on the angle. Lengths 6 and 2: at most 8, so 9 impossible.
- Einheitsvektor of v→: e→_v = v→/|v→|, length 1, signs stay. (3;4)→(0,6;0,8); (5;12)→(5/13;12/13); (1;−2;2): Betrag 3 → ⅓(1;−2;2). Probe: ⅓·3=1.
- Same direction but length 10: first normieren, then times 10: (3;4)→(0,6;0,8)→(6;8).
- Unknown component: set the formula equal to the length and square both sides: (2;6;h), length 7: 4+36+h²=49, h²=9, h=3 or −3; "gestiegen" → h=3. (t;6), length 10: t=8 (t>0). (t;−4;4), length 9: t=±7. (t;2t), length √45: 5t²=45, t=3; careful (2t)²=4t².

## B67-1 review (explain, day 13)
- Erzeugendensystem: vectors from which every vector of the space can be combined. Basis = such vectors that are also linear unabhängig.

## B98-1 Lagemasse: Mittelwert, Median, Modus
- Mittelwert (x̄) = Summe aller Werte geteilt durch die Anzahl n. 5, 10, 8, 5, 2 → 30:5=6. Repeated values: 3 times 4 and 2 times 9 → (12+18):5=6; NOT the average of 4 and 9 (6,5), because the groups differ in size.
- Backwards: Mittelwert · Anzahl = Summe. Mean 10 of three numbers, two are 7 and 12 → 30−19=11. Grades 4,5; 5; 4, wanted mean 4,75 → 19−13,5=5,5. New value added: five values with mean 8, then 14 → (40+14):6=9.
- Median: sort FIRST. n odd: the middle value (15 values → 8th place, 7 on each side). n even: average of the two middle values: 2, 5, 5, 6, 8, 50 → (5+6):2=5,5. Unknown: 3, 5, x, 11 with median 7 → (5+x):2=7 → x=9.
- Modus: the most frequent value, only read off, not calculated. There can be several: 4, 4, 5, 7, 7 → 4 and 7. The Modus is the value, not its Häufigkeit.
- Ausreisser = a value far away from the others. It pulls the Mittelwert (every value is fully in the sum), the Median hardly changes (unempfindlich). 5, 5, 6, 8, 50: mean 14,80, median 6 → the median describes the typical value better. 4, 6, 7, 8, 10 with 10 → 40: mean goes up by 30:5=6, median stays 7.
- A few very large values: Mittelwert > Median (wages, few earn very much → take the median). A few very small values: Median > Mittelwert (1, 8, 9, 10, 12: median 9, mean 8).
- Which one fits: Modus for everything that can be counted, also categories without order (Lieblingstier: only Modus). Median needs data that can be ordered (nie/selten/oft, S/M/L/XL, gut/mittel/schlecht). Mittelwert needs real numbers. Numbering categories (Hund=1, Katze=2) and averaging has no meaning.
- Median of ordered categories: 4 Anfänger, 2 Mittlere, 5 Profis = 11 people → 6th place → Mittlere (Modus = Profis).

## B55-2 review (guess exercise, day 13)
- Tower: height = distance · tan(angle): 20·tan64° ≈ 41 m (at 45° height = distance). Sun: tan α = height : shadow, 1,7:5,6 → 16,9°. 14 % Steigung: tan α = 0,14 → 8°; 20 % is only a bit over 11°.

## B98-2 Streumasse: Varianz und Standardabweichung
- Streuung = how strongly the values differ from the Mittelwert x̄. ALWAYS calculate x̄ first. Abweichung = Wert − Mittelwert (x_i − x̄): below the mean it is negative (4,2 with mean 7 → −2,8).
- The sum of all Abweichungen is always 0 (plus and minus cancel), so it says nothing about the Streuung → that is why we square. Missing one: −3; 1,5; −0,5; x → x = 2.
- Quadratsumme (Summe der Abweichungsquadrate): 3, 5, 10: mean 6, deviations −3, −1, 4 → 9+1+16=26. 10, 9, 13, 15, 16: mean 12,6 → 37,2.
- Σ (sum sign): Σx_i = all values added; (1/n)Σx_i = x̄.
- Varianz with n: s̃² = (1/n)·Σ(x_i−x̄)² = mean squared deviation. 37,2:5=7,44. It is "verzerrt" (on average too small as an estimate).
- Korrigierte Varianz: s² = (1/(n−1))·Σ(x_i−x̄)². 37,2:4=9,3. Larger than s̃². It estimates the Varianz of the Grundgesamtheit without systematic error: on average right = erwartungstreu.
- Changing between them: go back to the Quadratsumme. s̃²=4, n=5 → 4·5=20, 20:4 → s²=5. s²=9, n=5 → 9·4=36, 36:5 → s̃²=7,2.
- True mean μ of the Grundgesamtheit known (machine fills exactly μ=500 g, 8 packets): divide by n (8), because μ is not estimated from the data.
- Varianz is never negative (−4,5 → calculation mistake, also with negative data). All values equal → Varianz 0.
- Standardabweichung = root of the Varianz: s=√s² (√9,3≈3,05), s̃=√s̃² (√7,44≈2,73). Unit: Varianz in squared unit (cm², €²), Standardabweichung in the unit of the data (cm, €), easier to interpret. Quadratsumme 50, n=9 → 50:8=6,25 → s=2,5 cm. Backwards: s=1,5 m → 2,25 m².
- Steps for s: 1. x̄, 2. deviations, 3. square and add, 4. divide by n−1, 5. root (do not forget!). 10, 10, 10, 6: x̄=9; 1, 1, 1, −3; 12; 12:3=4; s=2. 17, 13, 17, 10, 13: x̄=14, 36, 36:4=9, s=3.
- Compare: larger Varianz = values differ more, also with the same mean (7,7,7 → 0; 4,7,10 → s̃²=6). How big the values are does not matter: 48, 50, 52 (Quadratsumme 8) spreads less than 1, 3, 8 (26).
- Verschiebungssatz (exact, for s̃² with n): s̃² = (1/n)·Σx_i² − x̄² = Mittel der Quadrate minus Quadrat des Mittelwerts. 1, 3, 5, 7: 84:4=21, 21−4²=5. n=10, Σx²=290, x̄=5 → 29−25=4. n=5, sum 40, Σx²=360 → 72−64=8. On a computer with large values and small spread it can be inexact: two almost equal numbers are subtracted, rounding loses digits.
- Proof: (x_i−x̄)² = x_i²−2x̄x_i+x̄² (binomial formula); split the sum and take out 2x̄ (same in every summand); (1/n)Σx_i = x̄; so −2x̄·x̄+x̄² = −x̄². Left: (1/n)Σx_i²−x̄². Part −2x̄·(1/n)Σx_i with x̄=3 is −18. Wrong: (x_i²−x̄²)², or +x̄² at the end.
- Ausreisser: strong influence, because its big deviation is also squared (10 times the deviation counts 100 times). 10, 10, 10, 10, 60: mean 20, 400+1600=2000, the 60 gives 80 % of the Quadratsumme.

## B97-1, B98-1, B04-2 review (day 14)
- Kreisdiagramm: 1 % = 3,6°. 403 of 1300 = 31 % → 111,6°; 472 of 800 = 59 % → 212,4°.
- Median (model answer): mittlerer Wert der sortierten Daten; half of the values lie below and half above. Modus = Modalwert, Median = Zentralwert.
- Function from zeros: y=a(x−x₁)(x−x₂)…, then put the last point in to get a. Zeros −3, −1, 0 through (−4|6): −12a=6 → a=−0,5. A minus before a mirrors the graph at the x-axis.

## B102-1 Gegenereignis, oder, und, unvereinbar
- Ā = Ω∖A = everything in Ω not in A. {2,4,6} → {1,3,5}. Wheel 1–8 «mindestens 4»: Ā = {1,2,3}. Opposite of «mindestens 3» = «höchstens 2» (not höchstens 3); «mindestens 4» ↔ «höchstens 3». Together Ω, no common element.
- P(Ā) = 1 − P(A). No 6: 5/6. 14 of 40 Lose win: Niete 26/40 = 0,65.
- Vereinigung A∪B = «oder» = mindestens eines (one, the other or both). Schnitt A∩B = «und» = both; never greater than A or B (P(A)=0,3: Schnitt 0,4 impossible).
- Additionssatz: P(A∪B) = P(A)+P(B)−P(A∩B), because the Schnitt is counted twice. Dice {2,4,6} or {2,3,5}: 1/2+1/2−1/6 = 5/6. Cards 1–12 «gerade oder durch 3»: 6+4−2 = 8 → 2/3. 0,55+0,3−0,15 = 0,7. Primzahl = exactly two Teiler (1 is none).
- Unvereinbar = disjunkt: A∩B = ∅; only then just add: P(A∪B) = P(A)+P(B). 3 red, 4 blue, 5 green: red or green 8/12. {1,2} and {2,4} are not unvereinbar.
- Rearranged: P(A∩B) = P(A)+P(B)−P(A∪B): 0,7+0,5−0,9 = 0,3. Result 0 → no overlap. «Weder noch» = 1−P(A∪B). Weder noch 0,15, P(A)=0,5, P(B)=0,6: union 0,85, Schnitt 0,25. If P(A)+P(B) > 1 (0,7 and 0,6) they must overlap.
- De Morgan: not(A∪B) = Ā∩B̄ («weder A noch B»); not(A∩B) = Ā∪B̄ («nicht beide», at least one doesn't happen). The Überstrich turns ∪ into ∩ and back. P(A∩B)=0,35 → P(Ā∪B̄)=0,65.
- Vierfeldertafel idea (square, area 1; rows A, Ā; columns B, B̄): P(A∩B̄) = P(A)−P(A∩B); P(Ā∩B) = P(B)−P(A∩B); the 4 fields sum to 1. P(A)=0,5, P(B)=0,6, Schnitt 0,2: fields 0,2; 0,3; 0,4; 0,1; A oder B = three fields = 0,9.
- «Mindestens ein …»: use the Gegenteil «kein einziges». Independent tries (don't influence each other): multiply. P(mindestens ein Treffer) = 1−(1−p)ⁿ. Three throws, at least one 6: 1−(5/6)³ ≈ 0,421. Coin 4 times: 15/16. p=0,2, 5 tries: 1−0,8⁵ ≈ 0,672. Bracket around the fraction on the calculator.
- Mindestens zwei gleich = 1 − alle verschieden. 4 people, numbers 1–10: 10/10·9/10·8/10·7/10 = 0,504 → 0,496. 3 people, weekdays: 7/7·6/7·5/7. 5 people, 12 months all different ≈ 0,382. 3 people, 1–8: 1−(8·7·6)/8³ ≈ 0,344.
- How many tries n: 1−(1−p)ⁿ ≥ wanted → (1−p)ⁿ ≤ 1−wanted → n·ln(1−p) ≤ ln(1−wanted) → divide by ln(1−p), which is negative (number between 0 and 1): sign turns → n ≥ ln(1−wanted)/ln(1−p), always round UP. Six, 90 %: ln0,1/ln(5/6) ≈ 12,63 → 13. p=0,25, 95 %: 10,41 → 11.
- B102-1 exercise «Reihenfolge»: order for «mindestens ein Treffer» : P(A)=1−P(Ā) → one try without success (5/6) → multiply P(Ā)=(5/6)⁸ → insert → ≈0,767. (5/6)⁸ alone is P(Ā); (1/6)⁸ would be «all 8 hit». Wheel p=1/10, 80 %: ln0,2/ln0,9≈15,28 → 16. Six with 99 %: 25,26 → 26.

## B07-2, B07-3, B68-1, B68-2, B98-2 review (day 14)
- x²+6≥22 → x²≥16 → x≤−4 oder x≥4 (greater: outside −r and r); x²<36 → −6<x<6 (smaller: between).
- |x+1|<6 → −7<x<5. |3x−3|<3 → 0<x<2. |2x+5|<x+4 → −3<x<−1 (both cases).
- Komponente = single entry v₁, v₂, v₃ of a vector. Nullvektor: all Komponenten 0, Betrag 0. Schwerpunkt = Schnittpunkt der Seitenhalbierenden, Gleichgewichtspunkt; ratio 2:1 measured from the corner.
- n=7, sum of squares 574, x̄=9: Varianz 82−81=1. Quadratsumme 40, n=5: 8 (by n) and 10 (by n−1).

## B102-2 Unabhängige Ereignisse – und der Unterschied zu unvereinbar
- Unabhängig = whether B happens doesn't change the probability of A (they don't influence each other). Test (Produktregel): P(A∩B) = P(A)·P(B). Equal → unabhängig, not equal → (stochastisch) abhängig.
- Method: 1) P(A), 2) P(B), 3) P(A∩B) directly from the common results, never by the product (else you compare the product with itself), 4) only then compare.
- Dice: odd {1,3,5} and <5 {1,2,3,4}: 1/2·2/3 = 1/3 = P({1,3}) → unabhängig. Divisible by 3 and even: 1/3·1/2 = 1/6 = P({6}) → unabhängig. Even and prime: 1/6 ≠ 1/4 → abhängig. {4,5,6} and {2,4,6}: 1/3 ≠ 1/4 → abhängig. Common numbers, or P(A)=P(B), prove nothing.
- Needed Schnitt for independence: 0,35·0,4 = 0,14; with every other value abhängig.
- Works also without Laplace (gezinktes Tetraeder): add the single P's. 0,2/0,3/0,2/0,3: {1;2} 0,5, {2;4} 0,6, product 0,3 = P({2}) → unabhängig. 0,1/0,3/0,2/0,4: {2;4} 0,7 · {3;4} 0,6 = 0,42 ≠ 0,4 → abhängig. 0,1/0,4/0,1/0,4: {1;2},{2;3}: 0,4 ≠ 0,25 → abhängig.
- TRAP unvereinbar ≠ unabhängig. Unvereinbar: cannot happen together, A∩B = ∅, P(A∩B) = 0. If P(A)>0 and P(B)>0 the product is never 0 → unvereinbar events are always abhängig (B happens → A is excluded). {1},{2}: 0 ≠ 1/36. The other way: unabhängig with positive P → Schnitt > 0 → not unvereinbar.
- Known unabhängig → just multiply for «und», then Additionssatz for «oder»: 0,4 and 0,5: Schnitt 0,2, union 0,4+0,5−0,2 = 0,7. 0,3 and 0,6: 0,18, union 0,72. Percent: 40 % and 25 % → 0,4·0,25 = 0,1 = 10 % (change to decimals first).
- Missing probability: P(B) = P(A∩B)/P(A) (only if unabhängig). 0,2/0,8 = 0,25; 0,27/0,6 = 0,45. Result > 1 → impossible (0,6/0,3 = 2); the Schnitt is never greater than P(A).
- Union given, no Schnitt: P(A∩B) = P(A)+P(B)−P(A∪B), then compare with the product. 0,5/0,6/0,8: 0,3 = 0,3 unabhängig. 0,5/0,2/0,6: 0,1 = 0,1 unabhängig. 0,6/0,3/0,8: 0,1 ≠ 0,18 abhängig. 0,3/0,4/0,7: Schnitt 0 → unvereinbar and abhängig.
- Three events, vollständig unabhängig: product rule for each pair (AB, AC, BC) AND P(A∩B∩C) = P(A)·P(B)·P(C): 4 equations. Pairs alone are not enough: two coins, A first Kopf, B second Kopf, C both the same: each 1/2, each pair 1/4, but all three 1/4 ≠ 1/8. 0,5·0,4·0,3 = 0,06.
- Stochastisch abhängig = statement about numbers, not about Ursache (ursächlich). Glace and Sonnenbrand: the sun is behind both; Störche and births: e.g. size of the village. A cause must be proved in another way.
- Square with fields (unabhängig): edges P(A), P(Ā) and P(B), P(B̄); each field = edge · edge; the 4 fields sum to 1. V 0,8, G 0,3: 0,24; 0,56; 0,06; 0,14. «V oder G» = 3 fields = 1−0,14 = 0,86. Weder noch: 0,5 and 0,9 → 0,5·0,1 = 0,05. Genau eines = the two mixed fields: 0,9 and 0,2 → 0,9·0,8+0,1·0,2 = 0,74.
- If A, B unabhängig, then A and B̄ too: P(A∩B̄) = P(A)−P(A∩B) = P(A)−P(A)·P(B) = P(A)·(1−P(B)) = P(A)·P(B̄). 0,7 and 0,4: 0,7·0,6 = 0,42. Not true for all events, only unabhängige.
- n independent tries with the same p, works every time: pⁿ (key x^y or ^). 0,97¹⁰ ≈ 0,737; 0,95⁸ ≈ 0,663; 0,6³ = 0,216. More must work → smaller.
- At least one hit: 1−(1−p)ⁿ, Gegenteil = «jedes Mal daneben». p=1/5, 4 tries: 1−(4/5)⁴ = 369/625 ≈ 0,59; p=1/4, 2 tries: 7/16; p=0,3, 5 tries: 1−0,7⁵ ≈ 0,832. Wrong: 1−pⁿ (= opposite of «every time hit»).

## B102-2 exercises, B67-1, B67-2, B68-1 review (day 15)
- The product rule can be tested in every experiment, not only Laplace (weighted Tetraeder 0,2/0,3/0,2/0,3: {1;2},{2;4}: Schnitt 0,3 = 0,5·0,6 → unabhängig).
- Square: «A oder B» quickest = 1 − field where neither happens (0,1 and 0,8: 1−0,18 = 0,82).
- Coordinates in a basis: v=(9;8), b1=(1;2), b2=(3;1): x+3y=9, 2x+y=8 → x=3, y=2.
- Normieren (−9;12): length 15 → (−0,6;0,8). Schwerpunkt A(−1|4), B(6|−2), C(4|10) = (3|4).
- Wheel half red, quarter blue, quarter green: colours not gleich wahrscheinlich → no Laplace-Experiment.

## B05-1 Biquadratische Gleichungen und Substitution
- Biquadratisch: ax⁴+bx²+c = 0, only x⁴, x² and a constant (constant may be 0: 2x⁴+x²=0 counts), no x³, no x. Order first: 3x⁴ = 7x²−2 → 3x⁴−7x²+2 = 0 is one. Not: x⁴+x³−2, x⁴+x²+x, x⁴+2x−3.
- Step 1 Substitution (swap): z = x², so x⁴ = (x²)² = z². x⁴−5x²+6=0 → z²−5z+6=0; 2x⁴−7x²=4 → 2z²−7z−4=0 (sign turns when brought over).
- Step 2: solve the quadratische Gleichung in z: pq-Formel z = −p/2 ± √((p/2)²−q) (needs 1 before z², otherwise divide the whole equation first) or Mitternachtsformel (any a≠0), or two numbers with product c and sum b: z²−20z+64 = (z−4)(z−16). z²−10z+9 = (z−1)(z−9).
- Step 3 Resubstitution (back to x): solve x² = z, x = ±√z. Without it the task is not finished, z values are not the solutions.
- Number of real solutions: each positive z gives two (±√z), z=0 gives one (x=0), negative z none (a square is never negative; parabola never below the x-axis). At most four in all. z=0 and z=7 → 3 solutions; z=−9 and −1 → 0.
- Examples: x⁴−4x²+3: z=3, 1 → ±√3, ±1. x⁴−13x²+36: z=4, 9 → ±2, ±3. x⁴−29x²+100: ±2, ±5. x⁴+x²−2: z=1, −2 → ±1. x⁴+3x²−4: ±1. x⁴−5x²−36: z=9, −4 → ±3.
- Number before x⁴: 3x⁴−30x²+27 → :3 → x⁴−10x²+9 → L={−3;−1;1;3}. 3x⁴−51x²+48 → z²−17z+16 → ±1, ±4. 4x⁴−5x²+1: z=(5±3)/8 = 1, 1/4 → ±1, ±1/2.
- Constant missing: ausklammern: x⁴−25x²=0 → z(z−25)=0 → L={−5;0;5}. x⁴=36x² → −6;0;6. Never divide by x²: the solution 0 gets lost.
- Bracket squared: (x²−10)²=36 → root with ±: x²−10 = 6 or −6 → x²=16 or 4 → ±4, ±2. (x²−5)²=16 → x²=9 or 1. (x²−17)²=64 → x²=25 or 9 → ±5, ±3.
- Only x⁴: isolate, root twice: 2x⁴−5=157 → x⁴=81 → x²=9 (−9 is no square) → ±3. x⁴=625 → ±5. 3x⁴+2=50 → x⁴=16 → ±2.
- z-equation has a negative number under the root (Diskriminante negative) → whole equation has no real solution: x⁴+2x²+3: −1±√(−2). z²−4z+9: under the root 4−9=−5. x⁴+3x²+5: left side is at least 5, so none.
- Any repeated term can be substituted: e^(2x) = (e^x)², t = e^x. e^(2x)−2e^x−3=0 → t²−2t−3=0 → t=3 or −1; e^x is always positive, so −1 falls away; x = ln 3 ≈ 1,099. ln (natürlicher Logarithmus) undoes «e hoch». e^(2x)−9e^x+20=0 → t=4, 5 → x = ln4≈1,386, ln5≈1,609.
- (day 15 warm-ups) Orthogonalbasis with equal lengths: divide both vectors by the length: (3;4), (−4;3) → by 5. Swapping the order of the basis swaps the coordinates. Histogram class [10,20): lower limit included, upper not. Kreisdiagramm sector: Anteil·360° (9/24 → 135°).
## B05-1 exercises, exam, trainer, B97-1, B97-2, B07-1 review (day 15)
- (B05-1) Typical mistake: x²=4 oder x²=36 → not only 2 and 6, but ±2, ±6. Examples: 4x⁴−40x²+36=0 → :4 → z=1, 9 → ±1, ±3. x⁴−34x²+225: z=17±√(289−225)=17±8 = 25, 9 → ±5, ±3. e^(2x)−5e^x−6=0 → t=6 (−1 falls away) → x=ln 6≈1,792. In the pq-Formel something negative under the root = no reelle Lösung.
- (B67-1) Koordinaten are eindeutig because the Basisvektoren are linear unabhängig; length 1 or right angle is not needed for that.
- (B97-2) Klassenmitte = (lower+upper)/2; lower limit = Mitte − Breite/2 (Mitte 42, Breite 12 → [36,48)). Data with every Zwischenwert possible = stetig.
- (B07-1) Mal or geteilt by a negative number turns the sign, plus and minus do not: −½x<0, ·(−2) → x>0. −2(x+4) ≤ 4x−26 → ausmultiplizieren, −4x, +8, :(−6) → x≥3.
## B05-2 Wurzelgleichungen: isolieren, quadrieren, Probe
- Wurzelgleichung: die Unbekannte steht mindestens einmal unter einer Wurzel. Radikand = Ausdruck unter der Wurzel. Aus negativen Zahlen gibt es keine reelle Quadratwurzel.
- Definitionsmenge D: jeder Radikand ≥ 0; bei mehreren Wurzeln müssen alle Bedingungen gleichzeitig gelten. √(x+2): x≥−2. √(x−3): x≥3. √(2x+10): x≥−5. Minus vor x: √(10−2x): 2x≤10, x≤5. √(12−3x): x≤4 (control: x=0 gives √12, works).
- Ablauf: 0) Definitionsmenge. 1) Wurzel isolieren (allein auf eine Seite), sonst bleibt nachher eine Wurzel übrig. 2) beide Seiten quadrieren; steht rechts eine Summe/Differenz: ganze Klammer mit binomischer Formel, Mittelterm nicht vergessen: (x−1)²=x²−2x+1, (x−6)²=x²−12x+36, (2x−5)²=4x²−20x+25. 3) alles auf eine Seite, quadratische Gleichung lösen (pq-Formel, Mitternachtsformel oder zerlegen: x²−9x+14=(x−7)(x−2); x²−10x+21 → 3, 7). 4) Probe mit JEDEM Kandidaten in der Ausgangsgleichung, nie in der quadrierten (dort passt auch der falsche).
- Scheinlösung: erfüllt nur die umgeformte (quadrierte) Gleichung, nicht die ursprüngliche. Grund: Quadrieren ist keine Äquivalenzumformung, das Vorzeichen geht verloren: 2≠−2, aber 4=4. Addieren, durch 2 teilen, Seiten vertauschen sind eindeutig rückgängig zu machen, da entsteht keine.
- Eine Wurzel ist nie negativ: wird die andere Seite beim Kandidaten negativ, fällt er weg. √(x+2)=x−4: 7 und 2, bei 2 rechts −2 → L={7}. √(x+1)=x−5: 3 ist falsch, rechts −2. Im Bild: y=x trifft √(x+2) nur bei 2; bei −1 trifft sie den gespiegelten Ast −√(x+2).
- Negative Kandidaten sind nicht immer falsch: √(x+6)=−x: 3 und −2 → L={−2}. Auch ein Kandidat in der Definitionsmenge kann falsch sein; das zeigt nur die Probe.
- Beispiele: √(x+2)=x → x²−x−2=0 → 2, −1 → L={2}. √(2x+3)=x → 3 (−1 falsch). √(x+20)=x → Kandidaten 5, −4. √(3x+10)=x → x²−3x−10=0. √(4x+5)=x → 5. √(x+5)+1=x → √(x+5)=x−1 → x²−3x−4=0 → 4, −1 → L={4}. √(x+9)=x−3 → 0, 7 → L={7}. √(x+4)+2=7 → √=5 → x=21.
- Minus vor der Wurzel: Wurzel auf die andere Seite, Rest hinüber: x−√(x+3)=3 → √(x+3)=x−3 → x²−7x+6=0 → 6, 1 → L={6}. x−√x=6 → √x=x−6. x−√(x+7)=5 → x²−11x+18=0 → 9, 2 → L={9}.
- Zahl vor der Wurzel: zuerst Zahl daneben weg, dann durch den Faktor: 2√(3x+1)−3=5 → 2√=8 → √=4 → 3x+1=16 → x=5. 3√(2x−1)+4=19 → √=5 → x=13. 4√x+1=9 → √x=2 → x=4.
- Beide Kandidaten stimmen, wenn x nur als x² vorkommt: √(x²+16)+1=6 → x²=9 → ±3. √(x²+11)−2=4 → ±5. √(x²+9)=5 → ±4.
- Zwei Wurzeln: isolieren, quadrieren, übrige Wurzel isolieren, nochmals quadrieren. (2+√x)²=4+4√x+x (es bleibt eine Wurzel). √(x+5)=1+√x → x+5=1+2√x+x → √x=2 → x=4. √(8−2x)=1+√(5−x), D=(−∞;4]: 8−2x=1+2√(5−x)+5−x → 2−x=2√(5−x) → 4−4x+x²=20−4x → x²=16 → Probe: 4 falsch (0 ≠ 2), −4 stimmt (4=1+3) → L={−4}.

### B05-2 exercise, exam, trainer (day 16)
- Reihenfolge der Schritte: 2√(3x−3)−3=3: +3, :2, quadrieren, +3, :3 → x=4. √(x²+144)+7=20: −7, quadrieren, −144, Wurzel ziehen (±!) → x=±5, beide bestehen die Probe. √(2x+8)+5=7 → −2.
- √(x+k)=x: x²−x−k=0, nur die positive Lösung: k=30 → 6, 42 → 7, 72 → 9, 12 → 4. √(x+7)+5=x → Kandidaten 2, 9. √(x+17)+3=x → 8. √x=x−2 → L={4}. x−√(x+1)=5 → L={8}. √(x+10)+2=x → Kandidaten −1, 6.
- L={−1; 2} bei √(x+2)=x: vergessen wurde die Probe.

## B05-3 Bruchgleichungen: Definitionsmenge und Hauptnenner
- Bruchgleichung: die Unbekannte steht im Nenner mindestens eines Bruchs.
- Schritt 1, Definitionsmenge: jeden Nenner = 0 setzen, diese Zahlen (Definitionslücken) ausschliessen: 3/(x−2): D=ℝ∖{2}. Der Zähler spielt keine Rolle: (x−5)/(2x+6): D=ℝ∖{−3}, 5 ist erlaubt. 1/x+2/(x+3): 0 und −3. x²−16=0: ±4.
- Schritt 2: jeden Term auf beiden Seiten mit dem Hauptnenner multiplizieren, in jedem Bruch kürzt sich der eigene Nenner weg. Schritt 3: ausmultiplizieren, zusammenfassen, alles auf eine Seite. Schritt 4: quadratische Gleichung lösen (Zerlegen, pq-Formel, Mitternachtsformel, Nullprodukt). Schritt 5: jede Lösung mit D abgleichen, verbotene Zahl fliegt raus.
- Nur ein Nenner: Zahl daneben zuerst weg, dann mal Nenner, Nenner bleibt in der Klammer: 12/(x−3)+2=5 → 12=3(x−3) → x=7. 15/(x+2)−1=4 → 15=5(x+2) → 1. 10/(x+1)=2 → 10=2(x+1), nicht 2x+1.
- Sofort multiplizieren: JEDER Summand bekommt den Nenner: 8/x+1=5 → 8+x=5x → 2. 6/x−4=1 → 6−4x=x.
- Zerlegen: Produkt = c, Summe = b (Zahl vor x): x−10/x=3 → x²−3x−10=(x−5)(x+2) → 5, −2. x−12/x=4 → 6, −2. x²−2x−15=(x−5)(x+3).
- Hauptnenner finden: Zahlen: kgV, dazu die Faktoren mit x: x und 2 → 2x; 4x und 6 → 12x (nicht 24x²); x und 4 → 4x. Kein Nenner steckt im anderen → Produkt aller Nenner: x, x+3, 2 → 2x(x+3); x und x−4 → x(x−4); x+1, x−5, 4 → 4(x+1)(x−5). Nie addieren. Steckt einer im anderen: x−3 und x²−9 → x²−9; x−1, x+1, x²−1 → (x−1)(x+1).
- x+a/x=b → x²−bx+a=0: x+6/x=5 → 2, 3. x+8/x=6 → 2, 4. x+15/x=8 → 3, 5. x+9/x=6 → nur 3 (D=0). 1/x+1/3=5/6 → mal 6x: 6+2x=5x → 2. Im Bild: Stellen, wo x+6/x die Höhe 5 hat; bei 0 kein Funktionswert.
- Nur Quadrate (kein x-Term): 4/x−x/4=8/x−3x/4, mal 4x: 16−x²=32−3x² → x²=8 → ±2√2. 9/x−x/2=x/2 → ±3. 12/x−x/3=0 → ±6. 10/x+x=3x → x²=5 → ±2,24.
- Zwei Nenner mit x: 1/x+1/(x+3)=1/2 → 2(x+3)+2x=x(x+3) → x²−x−6=0 → 3, −2. 1/x+1/(x−3)=1/2 → x²−7x+6=0 → 1, 6. Zahl ≠1 vor x²: Mitternachtsformel, Brüche als Lösung sind kein Fehler.
- Diskriminante b²−4ac negativ → keine reelle Lösung, L={}: x+5/x=2 → 4−20=−16. x+10/x=4 → −24. x+7/x=2 → L={}; x+1/x=2 hat D=0, also eine Lösung.
- Falle: eine Lösung kann verboten sein. x+4/(x−2)=(x+2)/(x−2) → x²−3x+2=0 → 1, 2; 2 verboten → L={1} (Bild: Gerade x−1 mit Loch bei 2). x²/(x−3)=9/(x−3) → L={−3}. x+6/(x−3)=2x/(x−3) → 2 (3 verboten). (x²−x)/(x−4)=12/(x−4) → −3 (4 verboten).
- 0 ist nicht immer verboten, nur wenn sie einen Nenner null macht. (x+1)/(x−1)−(x−1)/(x+1)=x²/(x²−1), D=ℝ∖{−1;1}: (x+1)²−(x−1)²=x² → 4x=x² → x(x−4)=0 → L={0;4}. 3x/(x+2)=x → x(x−1)=0 → 0, 1.
- Satz vom Nullprodukt: ein Produkt ist null, wenn ein Faktor null ist. Fehlt das konstante Glied: x ausklammern. Nie durch x teilen, sonst geht x=0 verloren.
### B05-3 exercise, exam, trainer (day 16)
- One fraction = number: mal Nenner, dann teilen: −5/(x−2)=5 → −5=5(x−2) → −1=x−2 → x=1. −18/(x+1)=9 → −2=x+1 → x=−3. (6x−3)/3=5 → 6x−3=15 → x=3. Am Schluss darf man die Seiten vertauschen (1=x ist x=1).
- x+a/x=b: x+18/x=9 → 3, 6. x+32/x=12 → 4, 8. x+24/x=11 → 3, 8. x+10/x=7 mal x → x²+10=7x.
- Zwei Brüche: 4/x+4/(x+6)=1 → −4, 6. 2/x+2/(x+3)=1 → −2, 3. 1/x+1/(x+2)=3/4 → 3x²−2x−8=0 → −4/3, 2.
- Verbotene Lösung: x²/(x+2)=(2x+8)/(x+2) → nur 4 (−2 verboten). x²/(x−5)=(4x+5)/(x−5) → nur −1 (5 verboten). x/(x−1)=2/x → x²−2x+2=0, Diskriminante negativ → {}. 3/x+x/2=5/2 mal 2x → 6+x²=5x.
## B68-2, B98-1, B02-1, B02-2, B05-1 review (day 16, 12:25)
- Einheitsvektor zu (8;−15): Betrag 17, erste Komponente 8/17≈0,47. (t;2t) mit Betrag √45: t²+4t²=5t²=45 → t=3; (2t)²=4t².
- Zwei Modi: 3, 8, 5, 3, 9, 8, 1 → 3 und 8.
- Quadratisch ergänzen, Zahl vor x² zuerst wegteilen: 2x²+20x=22 → x²+10x=11 → +25 → (x+5)²=36. 3x²−12x−15=0 → (x−2)²=9 → 5, −1.
- a, b, c erst ablesen, wenn rechts 0 steht: 2x²+8=9x+3 → 2x²−9x+5=0 → a=2, b=−9, c=5.
- Resubstitution: Rückgängigmachen der Substitution, aus den z-Lösungen werden die x-Lösungen. Biquadratisch: ax⁴+bx²+c=0, ohne x³ und ohne x.
## B06-1 Gleichungen 3. Grades: Lösung raten, Polynomdivision, Rest quadratisch lösen
- Eine bequeme Formel wie die Mitternachtsformel gibt es nicht. Ablauf: 1) eine Lösung raten, 2) durch (x − x₁) teilen, 3) Restgleichung 2. Grades lösen (Zerlegen, Wurzel oder Mitternachtsformel), 4) alle Lösungen angeben, die geratene nicht vergessen.
- Raten: ganzzahlige Lösungen teilen das Absolutglied (Zahl ohne x), positive UND negative Teiler (gilt bei Leitkoeffizient 1 und ganzzahligen Koeffizienten). x³−3x+10: Kandidaten ±1, ±2, ±5, ±10. Einsetzen, kommt 0 heraus → Lösung. x³+4x²−29x+24: 1+4−29+24=0 → x=1. x³+x²−8x−12=0 → 3. x³−4x²+x+6=0 → 3.
- Ist x₁ Lösung, geht die Division durch den Linearfaktor (x − x₁) ohne Rest auf. Vorzeichen dreht sich: Lösung −1 → (x+1); Faktor (x+6) → Lösung −6.
- Polynomdivision wie schriftlich dividieren: höchste Potenz teilen, zurückmultiplizieren, subtrahieren, wiederholen. (x³+4x²−29x+24):(x−1): x³:x=x²; x²(x−1)=x³−x², subtrahieren → 5x²−29x; 5x²:x=5x; 5x(x−1)=5x²−5x → −24x+24; −24, Rest 0. Ergebnis x²+5x−24, ein Grad weniger. Achtung minus minus: 3x²−(−2x²)=5x².
- Weitere: (x³+2x²−5x−6):(x−2)=x²+4x+3. (x³+5x²+2x−8):(x+2)=x²+3x−4.
- Höchstens drei Lösungen (geratene + höchstens zwei). Beispiele: x³+4x²−29x+24 → 1, 3, −8. x³+x²−10x+8 → 1, 2, −4. x³−4x²−41x−36 → −1, 9, −4 (Rest x²−5x−36). x³+3x²−6x−8 → −1, 2, −4. Geraten 2, Rest x²−6x+9=(x−3)² → nur zwei verschiedene: 2, 3.
- Rest ungleich 0: die Zahl ist keine Lösung → anderen Kandidaten suchen, nicht mit dem Quotienten weiterrechnen. (Ob −4 passt, wenn 4 nicht passt, weiss man noch nicht.)
- Produktform: für jede Lösung (x − Lösung): 4, −2, −3 → (x−4)(x+2)(x+3). Division sofort sehen: (x−2)(x+1)(x−7) durch (x−2) = (x+1)(x−7)=x²−6x−7.
- Fehlt eine Potenz, mit Vorzahl 0 hinschreiben, sonst verrutschen die Spalten: x³−13x+12 = x³+0x²−13x+12; x³+5x²−6 = x³+5x²+0x−6. x³−13x+12=0 → 1, −4, 3 (Rest x²+x−12). x³−7x+6=0 → 1, 2, −3. (x³−3x+2):(x−1): nach x² folgt +x.
- Fehlt im Rest der Teil mit x: Wurzel ziehen, x²−9=0 → ±3. Geraten 5, Rest x²−16 → 5, 4, −4.
- Zahl vor x³ bleibt im Ergebnis: 2x³:x=2x². 2x³−3x²−11x+6=0: x=3, Rest 2x²+3x−2 → 1/2, −2. Auch Brüche können Lösungen sein. (3x³−7x²+4x−4):(x−2)=3x²−x+2. 2x³−x²−5x−2=0 → 2, −1, −1/2 (Rest 2x²+3x+1).
- Fehlende Zahl a: Division durch (x−2) geht genau dann auf, wenn x=2 Lösung ist → einsetzen, =0 setzen, nicht dividieren. (x³+2x+a):(x−2): 8+4+a=0 → −12. (x³+a):(x+1): x=−1 → a=1. (x³−4x+a):(x−3) → −15. (x³+ax−10):(x+2): −8−2a−10=0 → a=−9.
- Feld: links x und −2, oben Glied für Glied das Ergebnis, jedes Feld = Zeile mal Spalte. (x³−x²−5x+6):(x−2): oben x², darunter −2x²; gebraucht −x², fehlt +x² → oben x, darunter −2x; gebraucht −5x, fehlt −3x → oben −3; (−2)(−3)=6 passt. Ergebnis x²+x−3. Steht −3x² da und gebraucht wird −x²: fehlt +2x².
- Letztes Feld = Zahl ohne x: Teiler (x+4), letztes Glied −2 → −8. Vorwärts: alle sechs Felder zusammenzählen: (x+2)(x²−3x+4)=x³−x²−2x+8.
- Kurve 3. Grades aus Nullstellen: y=a(x−x₁)(x−x₂)(x−x₃), ein Punkt liefert a. −3, −1, 2 durch (0|−3): −3=a·3·1·(−2)=−6a → a=0,5. −2, 1, 4 durch (0|−16): 8a=−16 → a=−2.
- Berührt die Kurve die x-Achse nur: doppelte Nullstelle, Klammer zweimal. Berührung bei 2, Schnitt bei −1: a(x−2)²(x+1). Berührung −1, Schnitt 3: a(x+1)²(x−3).
- Fehlt das Absolutglied: x ausklammern, x=0 ist eine Lösung. x³−2x²−3x=x(x²−2x−3)=0 → 0, 3, −1. x³+2x²−15x=0 → 0, 3, −5. 2x³=18x → 2x(x²−9)=0 → 0, 3, −3. Nie durch x teilen, sonst fehlt die 0.
## B98-1, B02-1, B02-2 review (day 16, 12:44 and 12:59)
- Zwei Modi: Hund 7, Katze 9, Hamster 3, Fisch 9 → Katze und Fisch. Median bei geordneten Stufen: 4 Anfänger, 2 Mittlere, 5 Profis → 11 Personen, 6. Stelle = Mittlere (Modus: Profis).
- D=0: x=−b/(2a): 4x²−12x+9=0 → 1,5. a und c mit verschiedenen Vorzeichen → D immer positiv, zwei Lösungen (3x²−x−8=0).
- x²+kx+16=0 ohne reelle Lösung: D=k²−64<0 → −8<k<8. 2x²+7=39 → ±4.
### B06-1 exercise, exam (day 16), B17-2 review
- (x³+8x²+14x−8):(x+4)=x²+4x−2. (x+4)(2x²−2x−2)=2x³+6x²−10x−8. x³+x²−22x−40=0 → −4, −2, 5. 2x³−17x²+32x−12=0 → 2, 6, 1/2. (x³−4x²−41x−36):(x+5)=x²−9x+4 Rest −56. (x³+3x+a):(x−3) → a=−36.
- Fehler bei Logarithmen: ln25−ln5=ln(25/5)=ln5, nicht ln(25−5). 3·5^x=1875: zuerst durch 3 → 5^x=625, x=4 (nicht 15^x). ln x+ln6=ln42 → 6x=42, x=7 (nicht x+6).
- B06-1 trainer (day 17): x³−11x²+30x=0 → 0, 5, 6. x³+4x²−15x−18=0 mit x₁=3: Rest x²+7x+6 → −1, −6. x³+2x²−29x−30=0: geraten −1, Rest x²+x−30 → 5, −6.
## B26-1 Grenzwert: Wohin strebt f(x)? (day 17, scenes 1–8 of 13, story not finished)
- lim_{x→x₀} f(x), gelesen «Limes von f(x) für x gegen x₀»: der Grenzwert = Wert, dem f(x) beliebig nahe kommt, wenn x immer näher an x₀ rückt. Bild: Schritte halbieren auf eine Tür zu; man kommt nie an, das Ziel ist klar.
- Stetige (glatte) Kurven wie eˣ oder ln: Grenzwert = Funktionswert, also einsetzen. lim_{x→0} eˣ = e⁰ = 1; eˣ+2 → 3; 5eˣ−2 → 3. ln 1 = 0.
- Es zählt nur die Nähe, nicht die Stelle selbst: f(x₀) kann fehlen oder abweichen. f(x)=1 (x<0), x+1 (x>0): Grenzwert in 0 ist 1, obwohl f(0) fehlt. f(x)=2x+5 für x≠1, f(1)=100: Grenzwert bei 1 ist 7. «Bei x=2 nicht definiert» sagt noch nichts: Grenzwert kann existieren oder fehlen.
- Einseitig: linksseitig lim_{x→0⁻} (nur von links), rechtsseitig lim_{x→0⁺} (nur von rechts). Grenzwert existiert nur, wenn beide einseitigen Grenzwerte existieren und gleich sind. Verschieden → Sprungstelle, kein Grenzwert.
- Vorzeichenfunktion sgn(x): −1 für x<0, 1 für x>0; in 0 kein Grenzwert. 3·sgn(x) links → −3. 5·sgn(x)+2: links −3, rechts 7.
- Stückweise Funktion: jede Seite nur mit ihrer Formel rechnen, dann vergleichen. x (x≤4), x+3 (x>4): links 4, rechts 7 → keiner. x² (x≤3), 2x+1 (x>3): 9 und 7 → keiner. 3x (x<2), x+4 (x>2): beide 6 → Grenzwert 6. Verschiedene Formeln stören nicht, nur verschiedene Ankunftswerte. Nie Mittelwert nehmen.
- lim_{x→0} |x| = 0 (Abstand zur Null, beide Seiten → 0).
- Mit Folgen: x_n=1/n kommt von rechts gegen 0, x_n=−1/n von links. Eine einzige Folge beweist nichts; erst wenn ALLE Folgen gegen x₀ denselben Wert liefern, gibt es den Grenzwert. Zwei Folgen mit verschiedenen Werten → kein Grenzwert. f=x+1 (x<0), x+6 (x>0): mit −1/n → 1, mit 1/n → 6.
- 0/0 beim Einsetzen sagt noch nichts. Vorgehen: Zähler zerlegen, Faktor kürzen, dann einsetzen. Kürzen erlaubt, weil x nur nahe bei x₀ liegt, nie genau dort (Faktor nicht null).
  - Differenz von Quadraten: (x²−9)/(x−3)=x+3 → bei 3: 6 (nur ein Loch auf Höhe 6). (x²−25)/(x−5) → 10. (x²−49)/(x+7)=x−7 → bei −7: −14.
  - Drei Glieder: zwei Zahlen mit passendem Produkt und Summe. (x²+3x−10)/(x−2)=x+5 → 7. (x²+x−12)=(x+4)(x−3). (x²−2x−15)/(x−5)=x+3 → 8.
## Reviews day 17 (09:09, 09:34, 09:54)
- 5x²−3=2x²+4x → 3x²−4x−3=0, b=−4 (Minus gehört zu b). 5x+3x²−7=2x²+3x → x²+2x−7=0, D=32, x=−1±2√2.
- Gegenereignis: zusammen alle Zahlen, keine gemeinsam: «mindestens 4» und «höchstens 3». Rad 1–8: Gegenereignis von «mindestens 4» = {1;2;3}.
- Abweichung = Wert − Mittelwert (4,2 bei 7: −2,8). Abweichungsquadrate von 3, 5, 10: 9+1+16=26.
- 24x³+36x²=12x²(2x+3); 15x³+10x²=5x²(3x+2). Nullstellen 3 und −8: Summe −5=−p → p=5. 7x>6x−9 → x>−9.
### B26-1 scenes 9–13 (day 17)
- f(x)=1/x bei 0: von links → −∞, von rechts → +∞ → kein Grenzwert. Schuld ist nicht die Lücke, sondern dass die Seiten auseinanderlaufen. f(−0,001)=−1000. 1/(x−2) bei 2: links −∞, rechts +∞ (1/x um 2 nach rechts verschoben).
- Grenzwert im Unendlichen (x → ∞ oder x → −∞): fester Zähler durch x strebt gegen 0: 1/x, 5/x, −8/x, 3/x → 0. Der Rest bleibt: lim_{x→∞}(1/x+4)=4; lim_{x→−∞}(3/x−5)=−5. x als Zeit: was passiert nach sehr langer Zeit? Tee T(t)=20+60/t → 20 °C.
- Sekante = Gerade durch zwei Punkte des Graphen (bei x und x+h). Steigung = Höhe durch Breite = (f(x+h)−f(x))/h. x²+1 bei 3: h=1 → 7; h=0,1 → 6,1; h=0,01 → 6,01 (immer 6+h). x² zwischen 2 und 2,5: (6,25−4)/0,5=4,5.
- Tangente: h → 0. Rechnung: f(3+h)=9+6h+h²+1; minus 10 → 6h+h²; durch h → 6+h → 6. Bleibt 10+h, ist die Tangentensteigung 10.
- Diese Steigung heisst Ableitung f'(3)=6. Schnelle Regel: aus a·x²+c wird 2ax. x²+1 → 2x; 3x²+2 → 6x, f'(1)=6; 4x²−7 → 8x, f'(−2)=−16. Die Konstante c verschiebt den Graphen nur, ändert die Steigung nicht.
- Remember: lim_{x→x₀} f(x)=y₀; Sprung: beide Seiten existieren, aber verschieden → kein Grenzwert; f muss in x₀ nicht definiert sein.
## Review day 17 (10:18)
- 14 von 40 Gewinne: Niete 1−14/40=0,65. 4x²−4x=4x(x−1) (es bleibt 1, nicht 0). Linear ist eine Ungleichung ohne x² und ohne x im Nenner: 3(x+1)<5−x → 4x−2<0.
### B26-1 exercise, exam (day 17)
- Reihenfolge bei 0/0: 1) x₀ probeweise einsetzen: Zähler und Nenner null. 2) Zähler faktorisieren. 3) gemeinsamen Faktor kürzen. 4) x₀ einsetzen. (x²+2x−24)/(x−4)=x+6 → bei 4: 10. (x²−7x+12)/(x−4)=x−3 → 1. (x²−6x+8)/(x−4)=x−2 → 2. Graph hat dort ein Loch auf dieser Höhe.
- 0/0 ist kein Wert (nicht 1, nicht 0), sondern das Zeichen: zuerst umformen. Vorzeichen: zur Nullstelle −6 gehört der Faktor x+6, zur Nullstelle 3 der Faktor x−3.
### B05-2 review (explain, day 17)
- Quadrieren: beide Seiten hoch 2, um die Quadratwurzel loszuwerden. Scheinlösung: Kandidat, der die quadrierte Gleichung erfüllt, aber nicht die Ausgangsgleichung.
### B26-1 trainer (day 17)
- Trainer 3/3: Stufe 5 | −6 bei 0: links 5, rechts −6. f=4 links, x+4 rechts, Lücke bei 0: Grenzwert 4. lim_{x→∞}(−5+4/x)=−5.
- Review 17-1: f' von −sin x ist −cos x; von −3cos x+1 ist 3 sin x (0;3;0;−3;0 bei 0,π/2,π,3π/2,2π). Beim Ableiten rückt die Welle um eine Viertelperiode nach links. Wo f waagrecht: f'=0; wo f steigt: f'>0.
- P(nicht A und B)=P(B)−P(A∩B): 0,7−0,3=0,4. Varianz = s²: 1,5²=2,25. Quadrat eines Binoms: Mittelterm 2·√erstes·√letztes (x²+kx+64 → 16).
## B26-2 Stetigkeit: Zeichnen ohne Absetzen (day 17, scenes 1–6 of 13)
- Stetig in x₀: Der Grenzwert existiert UND ist gleich dem Funktionswert f(x₀). Beides nötig. Anschaulich: Graph ohne Absetzen zeichnen.
- |x| in 0: stetig (Grenzwert 0 = |0|), aber nicht differenzierbar (Steigung links −1, rechts +1). Knick ist erlaubt, Knick ist kein Sprung.
- f(5)=3, beide Seiten → 4: Grenzwert 4 existiert, aber f in 5 unstetig.
- Sprungstelle: links und rechts verschiedene Werte. x für x≤1, x+1 für x>1: 1 und 2 → unstetig nur dort. sgn(x) = −1 (negativ), 0 bei 0, 1 (positiv): unstetig nur in 0. Sprunghöhe = rechts − links: x² (x≤2), 3x+1 (x>2): 7−4=3. Mehrere Stücke: jede Naht einzeln prüfen. Voller Punkt gehört dazu, hohler nicht.
- Hebbare Unstetigkeit: Grenzwert existiert, nur der Punkt sitzt falsch oder fehlt. Beheben: Funktionswert = Grenzwert setzen. (x²−16)/(x−4) bei 4: f(4)=8. x+1 für x≠2, f(2)=5 → f(2)=3 setzen.
- Naht mit Parameter: Nahtstelle in beide Stücke einsetzen, gleichsetzen, auflösen. 2x (x≤3), x+q: 6=3+q, q=3. 4x−1 (x≤2), x²+q: 7=4+q, q=3. ax+2 (x≤3), x+8: 3a+2=11, a=3.
- Pol: Nenner null, Zähler nicht null, |h(x)| → ∞: h(x)=(x+5)/(x−3) bei 3 (Zähler 8). Kein endlicher Grenzwert → nicht stetig fortsetzbar, nicht hebbar. Auf dem Definitionsbereich ist ein Bruch überall stetig. Fortsetzbar nur, wenn dort ein endlicher Grenzwert existiert: (x²−4)/(x−2) → 4; aber 1/(x−2), (x+2)/(x−2), (x²+4)/(x−2) haben einen Pol.
- Naht: 1) Höhe gleich → stetig. 2) auch Steigung gleich → kein Knick. Ableitung f' = Steigung an jeder Stelle: Gerade mx+n → m; ax²+bx+c → 2ax+b (Zahl ohne x fällt weg). x²−3x+5 → 2x−3; x²−2x bei 3: Steigung 4 (3 ist die Höhe); 3x²−5x+2 → 6x−5.
### B26-2 scenes 7–13 and Remember (day 17)
- Naht prüfen, Beispiele: bei 1: x²+1 | 2x: Höhe 2=2, Steigung 2=2 → stetig und differenzierbar. Bei 2: x+1 | −3x+9: Höhe 3=3, Steigung 1 und −3 → Knick, keine Ableitung, Graph von f' springt von 1 auf −3. Bei 0: x²+4 | 5x+4: Höhe 4=4, Steigung 0 und 5 → stetig, nicht differenzierbar.
- Ohne Knick mit m und n: zuerst Steigung gleich (m), dann Höhe gleich (n): x²+3 (x≤1) | mx+n: m=2·1=2; 2·1+n=4 → n=2.
- Differenzierbar → immer stetig. Umgekehrt NICHT (Knick). Unstetig → nicht differenzierbar. Weiss man nur "stetig", kann die Ableitung existieren oder fehlen.
- Abkürzung: Bei stetigen Funktionen Grenzwert = einsetzen. Stetig auf ihrem Definitionsbereich: Polynome, Brüche von Polynomen (gebrochen-rational), e^x, ln x, sin x, cos x. lim_{x→3}(x²−2x+5)=8; lim_{x→1} ln x=ln 1=0; lim_{x→2}(x³−4x+1)=1; lim_{x→0}(e^x+cos x)=2; lim_{x→0} x·cos x=0; lim_{x→0}(x²+3)cos x=3. Nicht einsetzen, wenn die Stelle nicht zum Definitionsbereich gehört: cos x/x bei 0 (Nenner 0, Pol).
- Zwischenwertsatz: f auf [a,b] stetig → f nimmt jeden Wert zwischen f(a) und f(b) (mindestens einmal) an. f(0)=2, f(4)=9: der Wert 5 kommt vor. f(1)=−3, f(5)=4 (Vorzeichenwechsel): mindestens eine Nullstelle, nicht genau eine (auch drei möglich); sagt nichts über Steigen oder den grössten Wert.
- Satz vom Minimum und Maximum: f auf [a,b] stetig → f hat dort einen kleinsten und einen grössten Wert. Nullstelle nicht nötig (x²+1), Knicke erlaubt.
- Stifttest reicht nicht immer: x·sin(1/x) schwingt nahe 0 unendlich oft. Exakt: ε-δ-Definition (Epsilon-Delta): kleine Änderung von x bewirkt nur kleine Änderung von f(x); zu jeder Toleranz ε in der Höhe gibt es eine passende Toleranz δ bei x.
- Remember: unstetig in x₀: kein Grenzwert, oder Grenzwert ≠ f(x₀), oder f(x₀) nicht definiert.
- Reviews: 36x²+kx+25 Quadrat eines Binoms: k=2·6·5=60. x²−18x+81=(x−9)². 2x²+18 nur bis 2(x²+9). 2x²−x−3=(2x−3)(x+1).
### B56-1 repeat, proof exercise (day 17)
- cos 150° exakt, Reihenfolge: 150°=180°−30° → cos 150°=cos(180°−30°) → −cos 30° (2. Quadrant: Kosinus negativ) → −√3/2. −1/2 wäre falsch (1/2 ist sin 30°).
- Beweis sin²α+cos²α=1 (a gegenüber, b anliegend, c Hypotenuse): a²+b²=c² → durch c² teilen: a²/c²+b²/c²=1 (rechts wird auch geteilt) → (a/c)²+(b/c)²=1 → a/c=sin α, b/c=cos α. Aus einer Summe darf man die Wurzel nicht einzeln ziehen.
- sin α=21/29, 1. Quadrant: cos²α=1−441/841=400/841, cos α=20/29, tan α=21/20 (Sinus durch Kosinus, nicht umgekehrt). Das Quadrat verrät das Vorzeichen nicht, der Quadrant schon.
### B26-2 exercise, exam, trainer (day 17) – block complete
- Graph lesen: Sprung → nicht stetig; Stücke treffen sich ohne Knick (Steigung links = rechts) → differenzierbar; Stücke treffen sich mit Knick → stetig, aber nicht differenzierbar. Links 3, rechts 5 bei x=1 → kein Grenzwert, nicht stetig.
- f' zu einem Streckenzug: auf jeder Geraden ist f' waagrecht (Steigung überall gleich), bei jedem Knick macht f' einen Sprung und ist nicht definiert.
- Naht mit q: 3x (x≤2) | x+q: q=4; 5x (x≤−1) | x+q: q=−4; 2x (x≤4) | x+q: q=4. 3x (x≤−3) | x−2: f(−3)=−9, rechts −5. (2x−1)/(x+2): stetig auf D, in −2 nicht stetig fortsetzbar.
- lim_{x→4}(x²−3x+3)=7; lim_{x→−5}(x−6)=−11; lim_{x→2}(x²+3x−7)=3.
## B29-1 Grenzwerte an einer Stelle: einsetzen, kürzen, von links und rechts (day 17, story complete)
- Grenzwert (Limes): welchem Wert f(x) beliebig nahe kommt, wenn x gegen p läuft; immer x≠p. Der Funktionswert f(p) ist egal: 5x−1 für x≠2, f(2)=20 → Grenzwert 9 (dort nicht stetig). Stetig bei p: lim = f(p).
- Stetig (Polynom): einsetzen. lim_{x→2}(x²+3x)=10; lim_{x→−1}(x²−4x+2)=1+4+2=7.
- Rechenregeln, wenn beide Grenzwerte existieren: Summe, Differenz, Produkt einzeln. Quotient nur, wenn der Grenzwert des Nenners nicht 0 ist. f→15, g→−3: f/g→−5. f→6, g→−2: f·g−g → −12+2=−10. (3x+4)/(x+3) bei 2: 10/5=2. f→8, g→0: die Regel sagt nichts.
- 0/0 beim Einsetzen: noch unbestimmt, nicht «kein Grenzwert» und nicht 0. Umformen: faktorisieren, gemeinsamen Faktor kürzen, einsetzen. Kürzen erlaubt, weil x≠p. Dahinter kann jede Zahl stecken. 0/0 nur, wenn Zähler UND Nenner null werden: (x²−9)/(x−3) bei 3; (x−3)/(x+3) gibt einfach 0.
  - x²−a²=(x−a)(x+a): (x²−1)/(x−1)=x+1 → 2 (Gerade mit Loch); (x²−25)/(x+5)=x−5 → bei −5: −10; (x²−36)/(x+6) bei −6: −12. Faktor im Nenner: (x−4)/(x²−16)=1/(x+4) → 1/8 (oben bleibt 1).
  - Drei Glieder: zwei Zahlen mit passendem Produkt und Summe; eine Klammer muss (x−p) sein, weil der Zähler bei p null ist. (x²−x−2)/(x−2)=x+1 → 3. (x²+2x−24)/(x−4)=x+6 → 10. (x²+9x+14)/(x+2)=x+7 → bei −2: 5.
  - Oben und unten faktorisieren: (x²−2x−3)/(x²−9)=(x+1)/(x+3) → bei 3: 2/3. (x²+3x−4)/(x²−1)=(x+4)/(x+1) → bei 1: 5/2. (x²−5x+6)/(x²−4)=(x−3)/(x+2) → bei 2: −1/4. (x²+x−12)/(x²−2x−3)=(x+4)/(x+1) → bei 3: 7/4.
- Polstelle: nur der Nenner wird null, der Graph schiesst ins Unendliche. (x+1)/(x−4) bei 4. 1/x bei 0: links −∞, rechts +∞.
- Linksseitig x→p⁻ (nur x<p), rechtsseitig x→p⁺ (nur x>p). Beidseitiger Grenzwert nur, wenn beide einseitigen existieren und gleich sind.
- Vorzeichen am Pol: Vorzeichen von Zähler und winzigem Nenner auf jeder Seite. (x+2)/(2(x−1)) bei 1: links −∞ (f(0,99)=−149,5), rechts +∞ (f(1,01)=150,5) → kein Grenzwert. 3/(x−2): f(1,99)=−300. −2/(x−3) für x→3⁺: −∞.
- Nenner nie negativ (x², (x−3)², Betrag): beide Seiten gleich. 1/x² bei 0: beide +∞, «also Grenzwert +∞» (so gelehrt). −4/x²: beide −∞. 1/(x−3)²: f(2,9)=100.
- Zwei Stücke: jede Seite nur mit ihrer Formel. x/2+1 | −x+9 bei 4: 3 und 5 → kein Grenzwert, nicht stetig, Sprung; mit −x+7 rechts wäre er 3. 2x | x+1 bei 1: 2. x²+1 | 3x−5 bei 2: links 5, rechts 1. x²−1 | 2x+q bei 3: 8=6+q, q=2.
- lim_{x→0} sin x/x = 1 (merken!), nur im Bogenmass; für kleine Winkel sind sin x und x fast gleich gross. f(0,1)≈0,998. Faktor bleibt: 5 sin x/x → 5.
### B29-1 exercise, exam (day 18)
- Fehlerfalle: x²−64 ist (x−8)(x+8), nicht (x−8)². Grenzwert von (x²−64)/(x−8) bei 8 ist 16, nicht 0. Ebenso (x²−36)/(x−6) → 12, (x²−4)/(x−2) → 4.
- 1/|x| bei 0: beidseitig +∞. (x²+5x−6)/(x+6) = x−1 → bei −6: −7.
- (B29-1 trainer, day 18, block complete) (4x+1)/(x−1) bei 2: 9. (x²+7x+6)/(x+1)=x+6 → bei −1: 5. (x²−3x+2)/(x²−1)=(x−2)/(x+1) → bei 1: −1/2.

## B29-2 Grenzwerte für x gegen unendlich (day 18)
- lim_{x→+∞}: wohin läuft f(x), wenn x immer grösser wird; x→−∞: immer weiter nach links. Testen mit einer Wertetabelle mit riesigen Zahlen (x=1000, 1 000 000).
- x² → +∞ auf beiden Seiten (Quadrat nie negativ). x³ → −∞ für x→−∞ (Minus bleibt).
- e^x: nach rechts → +∞, sehr schnell (e^10≈22 026, e^15≈3 269 017); nach links → 0, bleibt positiv (e^−1≈0,37; e^−3≈0,05; e^−5≈0,007). Danach normal weiterrechnen: x→−∞: 3e^x+8 → 8; 7−4e^x → 7. x→+∞: 100−2e^x → −∞.
- Rangliste für grosse x: x im Exponenten > höchste Potenz > x ohne Exponent > x in einer Wurzel (am schwächsten). Der stärkste Term bestimmt den Grenzwert, mit seinem Vorzeichen: e^x−x³ → +∞; x^5−e^x → −∞ (x→+∞). Bei kleinem x kann die Potenz noch vorn liegen (x=4: x³ vor e^x), es zählt weit rechts.
- Bruch: oben und unten durch die höchste Potenz des Nenners teilen, kleine Brüche → 0. (3x²−x)/(2x²+5) = (3−1/x)/(2+5/x²) → 3/2. (4x²+7x)/(2x²−3) → 2. Gleicher Grad: Verhältnis der Leitkoeffizienten (Zahlen vor der höchsten Potenz); der Graph schmiegt sich an diese Höhe.
- 7/x → 0 auch für x→−∞ (dort von unten statt von oben): Nenner beliebig gross, Zähler fest. Gleicher Grad: gleicher Grenzwert für +∞ und −∞, Vorzeichen mitnehmen: (−8x+5)/(2x+9) → −4; (−6x+1)/(4x−5) → −1,5. Es zählt die Zahl vor der höchsten Potenz, nicht die erste: (2−5x²)/(10x²+x) → −0,5.
- Waagrechte Asymptote: strebt f(x) im Unendlichen gegen eine Zahl c, schmiegt sich der Graph an die Linie y=c. x/(x+4)=1/(1+4/x) → y=1. (10x²−1)/(5x²+x): y=2 (nicht x=2). Senkrechte Asymptoten nur bei einzelnen x-Stellen (Nenner null): 7x/(x+2): y=7 und x=−2.
- Mit x³ genauso: (6x³+x)/(2x³−x²+5) → 3 (auch x→−∞), y=3. (3x³+1)/(4x³−x): y=0,75. 5/x³ → 0 für x→−∞, denn der Betrag des Nenners wächst.
- Hyperbel f(x)=a/(x−u)+v: senkrechte Asymptote x=u (Nenner null), waagrechte y=v (Bruch verschwindet). 4/(x+2)−1: x=−2, y=−1. 3/(x−4)+1: x=4, y=1.
- a aus einem Punkt: Punkt in a/(x−u)+v einsetzen. x=1, y=2, (3|5): 5=a/2+2 → a=6. x=2, y=1, (4|5): a=8. x=−1, y=4, (1|1): 1=a/2+4 → a=−6.
- Versteckte Hyperbel: (2x+7)/(x+1): u=−1 (Nenner null), v=2/1=2 (Zahlen vor x), a mit x=0: 7=a/1+2 → a=5, also 5/(x+1)+2. Kontrolle: 2(x+1)+5=2x+7. (4x+1)/(x−3): u=3, v=4. (3x+10)/(x+2): v=3, f(0)=5=a/2+3 → a=4.
- Andere Schreibweise: höchste Potenz oben und unten ausklammern und kürzen; jeder Summand wird durch x² geteilt: 6x²+5x = x²(6+5/x); 9x²−7 = x²(9−7/x²). (8x²+3x)/(4x²+1) → 2, y=2. (5x²+2x)/(4x²+8) → 1,25.
- Höchste Potenz unten grösser: Grenzwert 0 (Nenner gewinnt), grosse Faktoren ändern nichts: (5x+1)/(x²+3) → 0; (50x²+1)/(x³+4) → 0; (4x+9)/(x²+1)+3 → 3.
- (Remember page B29-2) Merksatz: der stärkste Term entscheidet; bei Brüchen durch die höchste Potenz des Nenners teilen, Terme wie c/x gehen gegen 0; strebt f(x) für x→±∞ gegen eine Zahl → waagrechte Asymptote. Story complete, exercise and exam open.
### B29-2 exercise, exam (day 18)
- Schreibweise in vier Zeilen: 1) höchste Potenz oben und unten ausklammern: (9x²−9x)/(4x²+1) = x²(9−9/x) / (x²(4+1/x²)). 2) x² kürzen. 3) Brüche mit x im Nenner → 0: (9+0)/(4+0). 4) ausrechnen: 9/4, Asymptote y=9/4. Ebenso (3x²−2x)/(6x²+9) → 1/2; (3x²−x)/(4x²+5) → 3/4.
- Falsch: (3−1)/(4+5), also die Zahlen aus 1/x und 5/x² stehen lassen: diese Glieder gehen gegen null. Grenzwert 0 gibt es nur, wenn der Nenner den höheren Grad hat.
### Reviews day 18 (10:58, 11:11, 11:41, explain B26-1)
- x²: Faktor 5, 3 links, 9 unten → 5(x+3)²−9. P(−3|−3), g=f(x−5)+1 → (2|−2).
- x⁴−29x²+100=0: z=4, 25 → x=±2, ±5. x⁴=36x²: z(z−36)=0 → x=0, ±6 (null nicht vergessen).
- Unabhängigkeit auch bei gezinktem Tetraeder prüfen: P(A)·P(B)=0,5·0,5=0,25, aber P(A∩B)=0,4 → nicht unabhängig.
- 3/(x²+2x): ausgeschlossen 0 und −2. x²−6x+8≤0 → [2, 4]. Testpunkte: je einer links, zwischen, rechts der Grenzen, nicht die Grenzen selbst. Vor dem Multiplizieren mit dem Nenner dessen Vorzeichen kennen.
- Folgenkriterium: Grenzwert ist a, wenn für jede Folge x_n → x₀ gilt f(x_n) → a.
## B30-2 Gebrochenrationale Funktionen: Zählergrad, Nennergrad, Polstellen und Lücken (day 18, story complete)
- Gebrochenrationale Funktion: f(x)=p(x)/q(x), Bruch aus zwei Polynomen, x muss im Nenner vorkommen. (x²+1)/(x−5) ja; (x²+1)/5 nein; e^x/(x−5) nein (e^x ist kein Polynom).
- Zählergrad n = höchste Potenz oben, Nennergrad m = höchste unten. Leitkoeffizient a_n (oben), b_m (unten) = Zahl vor der höchsten Potenz, mit Vorzeichen, nicht einfach die erste Zahl. (3x⁴−x²−1)/(x⁶+10x⁴−5): n=4, a_n=3, m=6, b_m=1. 3x²−5x⁶+x⁴: Grad 6, Leitkoeffizient −5.
- Definitionslücken = Nullstellen des Nenners; Nullstellen des Zählers spielen keine Rolle. IMMER vor dem Kürzen bestimmen. (2x+3)/(x²−4): D=ℝ∖{−2; 2}. Drei Glieder: Produkt und Summe: x²−9x+20=(x−4)(x−5), D=ℝ∖{4; 5}. x²+3x−18=(x+6)(x−3).
- Methode an jeder Lücke: 1) Zähler dort nicht 0 → sicher Polstelle. 2) Zähler auch 0 (0/0 ist kein Ergebnis, sondern das Zeichen fürs Kürzen) → faktorisieren, kürzen, neu prüfen. 3) Gekürzter Nenner dort noch 0 → Polstelle; sonst hebbare Lücke (Loch, nur ein Punkt fehlt).
- Polstelle: Werte gehen gegen ±∞, senkrechte Asymptote x=c. 1/(x−2) bei 2: links −∞ (f(1,9)=−10, f(1,99)=−100), rechts +∞ (f(2,1)=10): mit Vorzeichenwechsel. −3/(x+2) bei −2: links +∞, rechts −∞. (x+5)/(x−3): bei 3 Zähler 8, Polstelle.
- Ohne Vorzeichenwechsel: im gekürzten Nenner bleibt ein Quadrat: 7/x², 2/(x−1)²: beide Seiten +∞. 5/(x−4)²: f(3,9)=500.
- Loch: Höhe = Stelle in den gekürzten Term einsetzen = Grenzwert dort. (x²−1)/(x−1)=x+1, Loch (1|2), D=ℝ∖{1}: Gerade ohne diesen Punkt. (x²−9)/(x−3): Loch (3|6). (x²−25)/(x+5): x−5, Höhe −10.
- Differenz von Quadraten: a²−b²=(a+b)(a−b); (x−4)² wäre falsch für x²−16. lim_{x→4}(x²−16)/(x−4)=8; lim_{x→−1}(x²−1)/(x+1)=−2; lim_{x→−2}(x²+6x+8)/(x+2): (x+2)(x+4) → 2; lim_{x→6}(x²−8x+12)/(x−6)=4.
- Zwei Lücken: 2x/(x(x−2)) → 2/(x−2): Loch (0|−1), Polstelle 2. (x+1)/((x+1)(x−4)): Loch bei −1, Polstelle 4. (x−5)/(x²−7x+10)=1/(x−2): Loch bei 5 auf Höhe 1/3, Polstelle 2. (x+4)/(x²+x−12): Loch bei −4, Höhe −1/7.
- Höhere Potenzen ausklammern: x³−6x²=x²(x−6); (x³−6x²)/(x(x−6)(3x−1)) = x/(3x−1): Löcher bei 0 und 6, Polstelle nur 1/3. (x²−4x)/(x(x−4)(2x+5)): Polstelle −2,5.
- Falle: x/x³=1/x²: oben und unten 0, aber Nenner nach dem Kürzen noch 0 → Polstelle, beide Seiten +∞. x⁴/x³=x: Loch (0|0). Doppelter Faktor: (x²−25)/(x²−10x+25)=(x+5)/(x−5), nur ein Faktor kürzbar → Polstelle 5 mit Vorzeichenwechsel. (x²−9)/(x²+6x+9)=(x−3)/(x+3): Polstelle −3 mit Wechsel.
- Weit draussen: höchste Potenz ausklammern, jeder Summand wird geteilt (4x → 4/x), Brüche mit x im Nenner → 0. (6x²+4x)/(3x²+5) → 2, waagrechte Asymptote y=2. Gleicher Grad: immer Quotient der Leitkoeffizienten: (10x²−3)/(4x²+x) → 2,5.
- Alle Asymptoten: zuerst faktorisieren und kürzen. (x²+3x)/(x²−6x)=(x+3)/(x−6): x=6, y=1; bei 0 nur Loch, keine Asymptote. (x²−2x)/(x²−4)=x/(x+2): x=−2, y=1.
- Grad 1 oben und unten, nichts kürzt sich weg: verschobene Hyperbel a/(x−u)+v; u = Nullstelle des Nenners, v = Quotient der Zahlen vor x. (5x−2)/(x+4): x=−4, y=5.
- a finden: (3x+1)/(x−2): 3(x−2)=3x−6, bis 3x+1 fehlen 7 → 3+7/(x−2), a=7. Oder mit Punkt: f(3)=10=a/1+3. (4x+3)/(x−1): a=7, v=4. (2x−9)/(x−3) = −3/(x−3)+2. a negativ: Äste links oben und rechts unten.
### B29-2 trainer (day 18) – block complete
- (6x−6)/(2x−3) → 3; (−x+1)/(5x²+9) → 0; (−12x³−2x)/(2x³+7x²+2) für x→−∞ → −6.
### Reviews day 18 (11:54, 12:17, 12:37)
- x⁴=49x²: nicht durch x² teilen, sonst fehlt x=0. z²−4z+9=0: unter der Wurzel (p/2)²−q=−5, keine reelle Lösung.
- P(A)=0,6, P(B)=0,3, P(A∪B)=0,8: Schnitt 0,1, Produkt 0,18 → abhängig. Störche und Geburten: etwas Drittes kann dahinter stecken (Grösse des Dorfes), Zusammenhang beweist keine Ursache.
- x²≤6x → 0≤x≤6. x²+3>0 gilt immer, x²>0 nicht bei x=0. Mit x²+1 darf man eine Ungleichung ohne Fallunterscheidung multiplizieren (immer positiv).
- (x+5)/(x−1)<2, Fall x>1: x>7. 8/(x−1)>2: (1, 5). (x+4)/(x−3)<0: −4<x<3.
- Einheitskreis: P(cos x|sin x), Sinus = Höhe. 2π/3=120°. cos π − sin(π/2) = −2.
### B30-2 exercise, exam, trainer (day 18) – block complete
- Fehler suchen: (x²−81)/(x−9) ist (x−9)(x+9)/(x−9) → 18, nicht (x−9)². (x²−4)/(x−2) → 4. (9x²+9x)/(4x²+6): durch x² geteilt (9+9/x)/(4+6/x²) → 9/4; aus bx wird b/x, nicht b.
- (x⁴−x³)/(x(x−1)(2x−1)): Polstelle nur bei 0,5. (x²−1)/(x²−2x+1): bei 1 Polstelle. (x²−4)/(x+2): Loch (−2|−4). (x²−49)/(x+7): Loch (−7|−14). (x²−1)/(x+1): Loch (−1|−2).
- (x+1)/(x²−3x−4): Loch bei −1 auf Höhe −1/5, Polstelle 4. (x+6)/(x²+11x+30): Loch bei −6 auf Höhe −1, Polstelle −5.
- (x−3)/(x²−9) hat ZWEI Definitionslücken (3 und −3), 1/(x+3) nur −3.
- (5x−4−x²)/(4x³−1): n=2, a_n=−1, m=3, b_m=4. (4x²−7x⁵+1)/…: n=5, a_n=−7.
### B01-1 repeat (day 18)
- 4(x+3)=x+3: Klammer ausmultiplizieren, x wegnehmen, Zahl ohne x nach rechts, durch die Zahl vor x teilen → x=−3. Jede Zeile ist eine Äquivalenzumformung: auf beiden Seiten passiert dasselbe. 3x heisst 3 mal x: teilen, nicht subtrahieren.

## B30-1 Asymptoten definieren und bestimmen (day 19, story complete 18/18, exam still open)
- Asymptote: Linie, der sich der Graph beliebig nahe annähert (Abstand wird beliebig klein). n = Zählergrad, m = Nennergrad (Grad = höchste Hochzahl von x). Vier Arten: senkrecht, waagrecht, schief, Näherungskurve.
- Gradvergleich:
  - n < m: y = 0 (x-Achse). 4x/(x²+3) → y=0; (5x²+1)/(x³+2) → y=0.
  - n = m: y = a_n/b_m, Quotient der Leitkoeffizienten (Zahl vor der HÖCHSTEN Potenz, nicht die erste im Term). (6x²+7x)/(3x²+10x+5) → 2; (5x²−1)/(2x²+x) → 5/2; (9x²+1)/(6x²−5) → 1,5; (8x−3x²)/(x²+4) → −3.
  - n = m+1: schiefe Asymptote y = mx+t, Polynomdivision. (x³+1)/(x²−4) hat eine; (x³+1)/(x−4) nicht (Unterschied 2).
  - n > m+1: Näherungskurve, auch Polynomdivision; ihr Grad ist n−m (7 und 3 → Grad 4).
  - Ein Polynom ohne Nenner (x³+4x) wird beliebig gross, hat keine waagrechte Asymptote.
- Grenzwert zeigen: 1) oben und unten höchste Potenz ausklammern, JEDEN Summanden teilen (9x : x² = 9/x; 2x³−4x = x³(2−4/x²)). 2) kürzen. 3) Brüche mit x im Nenner → 0. (4x²+6x)/(8x²+3) → 4/8 = 1/2; (7x²−2x)/(2x²+9) → 3,5.
- Senkrechte Asymptote x=c: erst faktorisieren und VOLLSTÄNDIG kürzen, dann Nullstellen des Nenners suchen. Weggekürzte Stelle = hebbare Definitionslücke (Loch), keine Asymptote. Zähler prüfen, wo der Nenner null ist: ist er auch null, kann sich etwas wegkürzen; ist er nicht null, bleibt die senkrechte Asymptote.
  - Drei Glieder zerlegen: x²+7x+10: zwei Zahlen mit Produkt 10, Summe 7 → (x+2)(x+5). x²+9x+14=(x+2)(x+7).
  - (x²+x−2)/(x²−3x+2)=(x+2)/(x−2): Loch bei 1, Asymptote x=2. (x²−4)/(x²−5x+6): Loch 2, x=3. (x²−3x−10)/(x²−25)=(x+2)/(x+5): Loch 5, x=−5. (x+3)/(x²+8x+15): Loch −3, Polstelle −5.
  - Zwei: (3x²+1)/(x²−16): x=±4 (Zähler dort 49), dazu y=3. (x+1)/(x²−49): x=±7.
- ALLE Asymptoten = immer beides: Nenner prüfen UND Grade vergleichen. (x+6)/(x−2): x=2, y=1. (4x²+3)/(2x²−10x): Nenner 2x(x−5): x=0, x=5, y=2 (die 0 nicht vergessen).
- x=c ist keine Funktionsgleichung (zu einem x unendlich viele y); y=7 ist eine Funktion.
- Hyperbel a/(x−u)+v: 1/x gestreckt mit a, um u nach rechts, um v nach oben. Asymptoten x=u, y=v. 4/(x+3)−5: x=−3, y=−5. 2/(x−4)+1: x=4, y=1.
  - Formel aus der Karte: u, v von den Linien ablesen, a mit einem Punkt. x=1, y=2, (2|5): a/(2−1)+2=5 → a=3. x=−2, y=3, (0|−1): −1=a/2+3 → a=−8.
  - a>0: Äste rechts oben und links unten vom Kreuz; a<0: links oben und rechts unten. u und v verschieben nur das Kreuz.
- Schiefe Asymptote = nur der Polynomteil, der Restbruch geht gegen 0. (x²+x−2)/(x+1)=x−2/(x+1) → y=x. (2x²+3x−1)/(x−1)=2x+5+4/(x−1) → y=2x+5. 3x+2−8/(x−1) → y=3x+2. Abstand zur Geraden = Restbruch.
- Polynomdivision wie schriftliches Teilen, (4x²−3x+5):(x+2): 4x²:x=4x; 4x·(x+2)=4x²+8x; abziehen: −11x+5. −11x:x=−11; −11(x+2)=−11x−22; abziehen: 5−(−22)=27 Rest. Ergebnis 4x−11+27/(x+2), Asymptote y=4x−11. Nie nach dem ersten Schritt aufhören. Vorsicht Vorzeichen beim Abziehen: (5x²+x−3):(x−1): 5x, es bleibt 6x−3.
  - (3x²+7x−2)/(x+1): y=3x+4, Rest −6. (2x²−5x+1):(x−3)=2x+1, Rest 4.
- Näherungskurve: (x⁴−1)/x = x³−1/x → y=x³. (2x⁴+x)/(x²+1)=2x²−2+(x+2)/(x²+1) → y=2x²−2. (x³−2x+6)/x → y=x²−2 (jeden Summanden durch x teilen).
- e-Funktion: e^x → 0 für x→−∞. a·e^(b(x−c))+d hat waagrechte Asymptote y=d; a, b, c ändern nichts. 3e^x−2: y=−2. −4e^(3(x+2))+7: y=7. 5−2e^(x+1): y=5. a·e^x+d mit y=−4 durch (0|3): d=−4, e⁰=1, a−4=3, a=7.
### Reviews day 19 (09:12, 09:37, 09:53, 10:14), 20/20
- √(x+9)=x−3: Kandidaten 0 und 7, Probe: nur 7. √(x+1)=x−5: x=3 falsch, rechts −2, Wurzel nie negativ.
- sin(bx) mit Periode 4π: b=2π/(4π)=0,5. x²−4x um 1 nach links: x²−2x−3. cos(11π)=−1; sin(25π/6)=0,5. sin hat in [−2π; 2π] 5 Nullstellen.
- x³+x²−8x−12=0: 3 ist Lösung. (x³+2x²−5x−6):(x−2)=x²+4x+3. 2^x: von Stunde 4 bis 7 mal 2³=8. 4^(−3)=1/64.
### B30-1 exercise, exam (day 19), explain B30-2, proof repeat B57-1
- Hyperbel a/(x−u)+v aus dem Bild: zuerst Asymptoten u und v ablesen, dann a mit einem Punkt. x=2, y=−1, (1|−5) → 4/(x−2)−1. u=−1, v=−2, (0|2) → a=4. u=2, v=1, (0|2,5) → a=−3. Warum: bei x=u wird der Nenner null, für grosse x verschwindet der Bruch, übrig bleibt y=v.
- Exam: (−3x²−14x−14)/(x+3) → y=−3x−5. (x²+5x+6)/(x²−2x−8): Loch −2, x=4. (3x²−x−7)/(x−2) → y=3x+5. (x+8)/(x+3): x=−3, y=1. (4x−1)/(3x−3): y=4/3. −e^(2(x+1))−3: y=−3. (2x²−8)/(x²−9): x=±3, y=2.
- Beweis 1+tan²α=1/cos²α: sin²α+cos²α=1, alles (auch rechts!) durch cos²α teilen, zweiten Bruch kürzen, ersten als (sin α/cos α)² schreiben = tan²α. Nicht aus jedem Summanden einzeln die Wurzel ziehen.
- Beweis sin²α+cos²α=1: a²+b²=c², durch c² teilen, als (a/c)²+(b/c)²=1 schreiben. sin α=15/17, 1. Quadrant: cos²=64/289, cos=8/17, tan=15/8.
### Review day 19 (11:01), 5/5
- 6/x−4=1 mal x: 6−4x=x (jeder Summand). x−12/x=4: x²−4x−12=0, x=−2; 6. Hauptnenner von 4x und 6: 12x.
### Reviews day 19 (11:38, 11:49, 12:11), trainer B57-2 and B30-1, B01-2 repeat, explain B29-1
- 1/x+1/3=5/6 mal 6x: 6+2x=5x, x=2. x+15/x=8: 3; 5. x+9/x=6: nur 3 (Diskriminante 0). (3x³−7x²+4x−4):(x−2)=3x²−x+2. 2x³−x²−5x−2=0: 2; −1; −1/2. 2x³=18x: 0; 3; −3 (nie durch x teilen, sonst fehlt 0). (x³−4x+a):(x−3) ohne Rest: x=3 einsetzen, a=−15.
- 5^(−x)=(1/5)^x fällt, geht durch (0|1). log₇(x)=2 → 7²=49. a^x ist nie negativ, auch bei negativem x. a^x (a>1) nähert sich für x→−∞ der x-Achse.
- sin α=1/6 spitz: cos(180°−α)=−√35/6≈−0,986. tan(90°−α)=Kehrwert von tan α (4/9 → 9/4).
- Bestimmt divergent: f(x) wächst über jede Schranke (Grenzwert +∞) bzw. fällt unter jede Schranke (−∞).
- Polstelle: Stelle, wo der Nenner null ist, f dort nicht definiert ist und gegen ±∞ strebt.
- (−x²+1)/(x²−25): x=±5, y=−1. (x²+2x−10)/(x+4): y=x−2. (−9x−6)/(x²+4): y=0.
- Gleichungssystem mit 2 Unbekannten = Vektorgleichung: die Lösung sagt, wie oft man jeden Spaltenpfeil braucht.

## B32-2 Von der Sekante zur Tangente: mittlere und momentane Änderungsrate (day 19, story complete, exam open)
- Steigung durch zwei Punkte: m=(y₂−y₁)/(x₂−x₁), bei negativen Zahlen Klammern. (−3|8),(2|−7): −15/5=−3 (fällt). (−1|6),(5|−3): −1,5. Punkt (1|2), m=3: bei x=5 y=2+4·3=14.
- Sekante: Gerade durch zwei Punkte des Graphen. Differenzenquotient (f(x)−f(x₀))/(x−x₀) = Sekantensteigung = mittlere Änderungsrate im Intervall (Höhengewinn durch waagrechte Strecke).
- Rezept: beide Funktionswerte ausrechnen, abziehen, durch die Länge des Intervalls teilen (Anfangswert nie vergessen!). 2x³ auf [1;3]: (54−2)/2=26. −x²+10 auf [0;3]: −3 (Sekante fällt, Werte nehmen im Schnitt ab). x²+3x auf [1;4]: 8. x²+1 auf [0;4]: 4. x³−4x auf [−1;3]: (15−3)/4=3. Höhe 500 m bei km 2, 900 m bei km 6: 400/4=100 m pro km (nicht durch 6).
- Rückwärts: Rate auf [1;5] ist −2, f(1)=10: f(5)=10−8=2.
- Nur Anfang und Ende zählen, nicht der Verlauf: x² von −3 bis 3 gibt 0. Rate 0 heisst: beide Enden gleich hoch, Sekante waagrecht; nicht konstant, nicht f=0.
- Rückt der zweite Punkt an P, dreht sich die Sekante und wird zur Tangente: Gerade, die sich anschmiegt und den Graphen dort in nur einem Punkt berührt (Sekante schneidet in zwei). x² bei 1: x=3: 4; 2: 3; 1,5: 2,5; 1,1: 2,1; 1,01: 2,01; von links 0,9: 1,9; 0,99: 1,99 → 2.
- x→1 «x strebt gegen 1»: beliebig nahe, nie erreicht. Zielwert = Grenzwert (lim). Er ist nicht der Funktionswert: f(1)=1 ist die Höhe, nicht die Steigung. x³ bei 1: 3,31; 3,0301; 2,9701 → 3.
- x=x₀ direkt einsetzen gibt 0/0, nicht definiert. Darum faktorisieren, kürzen (erlaubt, weil x≠x₀), dann streben lassen: (x²−1)/(x−1)=x+1 → 2. (x²−16)/(x+4) bei −4: −8. (x²−25)/(x−5): 10. Zuerst Zahl ausklammern: (3x²−12)/(x−2)=3(x+2) → 12; (4x²−36)/(x−3)=4(x+3) → 24. 
- Mittel und Moment sind verschieden: 3x² auf [2;6] im Mittel 24, bei 2 nur 12. 2x² auf [1;5]: 12, bei 1: 4.
- h-Methode: zweiter Punkt bei x₀+h, (f(x₀+h)−f(x₀))/h, h→0. Binom mit doppeltem Produkt: (2+h)²=4+4h+h². Ausrechnen, durch h kürzen, erst dann h→0 (vorher 0/0). 3x² bei 2: 12+3h → 12. ((4+h)²−16)/h=8+h. x²+5x bei 1: 7+h → 7. x²−2x bei 5: 8+h.
- Für jede Stelle: ((x+h)²−x²)/h=2x+h, also f'(x)=2x. Faktor bleibt, aus 5x wird 5, Zahl allein fällt weg: 0,5x²+3x−4 → x+3; −3x²+7x−2 → −6x+7. x² hat Steigung 10 bei x=5.
- Graph von f': −x²+4x → −2x+4, links vom Scheitel positiv, am Scheitel 0, rechts negativ (Gerade). Scheitel bei f'=0: −2x+6=0 → x=3.
- Mittlere Rate: Intervall, Sekante. Momentane Rate: eine Stelle, Tangente. f'(x₀)=lim_{x→x₀} (f(x)−f(x₀))/(x−x₀), «f Strich von x₀». Kette: Differenzenquotient = Steigung der Sekante, erst sein Grenzwert = Steigung der Tangente. f(3) Höhe, f'(3) Steilheit. «Nach 2 h steigt T mit 3 Grad pro Stunde»: T'(2)=3.
- Weg s(t): Durchschnittsgeschwindigkeit = mittlere Rate (Weg durch Zeit), Momentangeschwindigkeit (Tacho) = Tangentensteigung v(t)=s'(t). s=k·t² → v=2kt. 0,5t²: in 6 s Schnitt 18/6=3 m/s, Tacho bei 6: 6 m/s (6+0,5h). 3t² nach 5 s: 30 m/s, Schnitt 15. 2t² zwischen 2 und 5: 14 m/s; 20 m/s bei t=5. 4t² nach 3 s: 24.
- Gerade y=mx+b, b = Höhe auf der y-Achse, mit Punkt: Sekante (1|1),(3|9): m=4, 1=4+b, b=−3, y=4x−3. m=3 durch (2|1): b=−5.
- Tangente in einem Schritt: t(x)=f(x₀)+f'(x₀)(x−x₀). x² bei 1: y=2x−1. f(2)=5, f'(2)=3: 5+3(x−2). x² bei 4: 16+8(x−4)=8x−16.
- Wurzel: x−x₀=(√x−√x₀)(√x+√x₀), Differenzenquotient =1/(√x+√x₀) → f'(x₀)=1/(2√x₀). Bei 25: 1/10.
- Wurzeln schätzen: Tangente bei der nächsten Quadratzahl. √38≈6+2/12≈6,17 (Rechner 6,164). √66≈8+2/16=8,125. √83≈9+2/18≈9,11.
### B32-2 exercise (h-Methode ordnen), exam (day 19), reviews 13:35
- h-Methode in fünf Zeilen: 1) Funktion einsetzen: ((5+h)²−(5+h)−20)/h (20 = f(5)). 2) Klammern ausmultiplizieren (25+10h+h²−5−h−20)/h. 3) Zusammenfassen, Zahlen ohne h fallen weg: (9h+h²)/h. 4) h ausklammern und kürzen: 9+h. 5) h gegen 0: f'(5)=9 für x²−x. Ebenso x²+3x bei 4: 11+h → 11; x²+x bei 3: 7+h → 7.
- Fallen: gemischtes Glied (10h, 8h) vergessen; Funktionswert f(4)=28 ist nicht die Steigung; am Schluss für h 0 einsetzen, nicht 1.
- Exam-Beispiele: Steigung durch (3|2),(6|−7): −3. 5x² auf [2;4]: 30, bei 2: 20. −x²+4 auf [0;2]: −2, Sekante fällt. x² auf [−2;2]: 0, also f(−2)=f(2), Sekante waagrecht (nicht: f konstant). x³ von 1 bis 2: 7. s=0,2t² in den ersten 10 s: 2 m/s.
- Reviews: g(x)=−f(−x): Punkt (6|−3) → (−6|3); 4x³−3x²+4 → 4x³+3x²−4. |−3x+6|: Nullstelle 2, g(5)=9.
- Waagrechte Asymptote (block says): Gerade y=c, wenn f(x) für x→±∞ gegen die Zahl c strebt. Verhalten im Unendlichen: die Grenzwerte von f für x→+∞ und x→−∞.
### B32-2 trainer, B16-1 trainer, review (day 20, 09:01–09:17) – B32-2 complete
- −2x² auf [−2;0]: mittlere Rate 4. f'(−4)=16 für −2x². Gerade durch (−4|−5),(1|5): 2x+3. Durch (−5|−4),(2|−4): m=0.
- Bestimmt divergent: f(x) wächst über jede Schranke (Grenzwert +∞) bzw. fällt unter jede Schranke (−∞).
- Wurzelgraph ab (2|1) nach links durch (−7|7), y=a√(−(x−2))+1: 6=3a, a=2.
## B32-1 Ableitbar in einem Punkt und auf einem Intervall (day 20, story complete, 23 scenes)
- Definition: f ist bei x₀ ableitbar (= differenzierbar), wenn lim_{x→x₀} (f(x)−f(x₀))/(x−x₀) existiert und eine reelle, also ENDLICHE Zahl ist. Dieser Grenzwert heisst Differenzialquotient = Ableitung f'(x₀) = Steigung der Tangente. x=x₀ direkt einsetzen geht nicht (Nenner 0). Grenzwert unendlich → nicht ableitbar.
- h-Methode ist gleichwertig: x=x₀+h, lim_{h→0} (f(x₀+h)−f(x₀))/h.
- Lupe: beim Zoomen wird der Graph zu einer geraden Linie, die nicht senkrecht steht → ableitbar; bleibt ein Knick → nicht.
- Sekante x² durch (2|4),(4|16): 6. Differenzenquotient von x² bei 5 mit h=0,1: 10,1 (=2·5+h, noch Sekante; Ableitung 10).
- Ableitungen: x² → 2x₀ (Quotient 2x₀+h; bei −3: −6+h; f'(−4)=−8). Faktor bleibt stehen: 3x² → 6x (Quotient 6x+3h), 4x² bei 3: 24 (36 ist die Höhe). 2x² bei 1: Quotient 4+2h. Gerade mx+b → überall m (b fällt weg): −2x+9 → −2.
- Mehrere Glieder: jedes einzeln ableiten. x²−6x bei 2: Quotient −2+h → −2. x²+4x bei 1: 6. x²−8x bei 3: −2.
- 1/x (x≠0): 1/(x₀+h)−1/x₀ = −h/(x₀(x₀+h)), durch h: −1/(x₀(x₀+h)) → g'(x₀)=−1/x₀². g'(2)=−1/4, g'(−3)=−1/9. Überall im Definitionsbereich ableitbar. Steigung −1/25 bei x=5 UND x=−5. 5/x → −5/x² (Minus aus dem Zähler 5x−5(x+h)=−5h). 12/x bei 2: −3.
- x³: (x+h)³=x³+3x²h+3xh²+h³; Quotient 3x²+3xh+h² → 3x². f'(2)=12, f'(−5)=75. Bei 1: 3+3h+h².
- Einseitige Ableitungen: ableitbar genau dann, wenn linksseitige und rechtsseitige Ableitung existieren und gleich sind (beide 5 → f'=5, nicht addieren, kein Durchschnitt; 4 und 6 → gibt es nicht).
- |x| bei 0: Quotient rechts x/x=1, links −x/x=−1 → nicht ableitbar, aber stetig (Grenzwert 0=|0|).
- 2x für x≥0, −5x für x<0: links −5, rechts 2 → nicht ableitbar bei 0.
- a|x−u|: Knick wo der Betrag null wird, Steigungen −a links, a rechts (a>0). 3|x−2|: −3 und 3 bei 2; 4|x+3|: Knick bei −3.
- |x²−9|: Betrag klappt den Teil unter der x-Achse hoch. Zwischen −3 und 3: −x²+9, Steigung −2x; aussen 2x. Bei 3: −6 und 6, Knick; ebenso bei −3. |x²−4|: Knicke bei −2 und 2. |x²−16| auf [−5;5]: 2 Stellen.
- Ableitbar ⇒ stetig. Nicht stetig ⇒ nicht ableitbar. Umkehrung falsch (|x|). sgn(x): −1 links, 1 rechts von 0, Sprung bei 0: weder stetig noch ableitbar. «f'(2)=7» → sicher stetig bei 2; 7 ist nicht die Höhe, sagt nichts über andere Stellen.
- Nahtstelle bei Stücken: 1) Höhe: Stelle in beide Stücke einsetzen, gleich = stetig; verschieden = Sprung, weder noch. 2) Steigung beider Stücke, gleich = ableitbar, sonst Knick.
  x+2 | x²−x+3 | −x+7: bei 1 Höhen 3,3 Steigungen 1,1 → ableitbar; bei 2 Höhen 5,5 Steigungen 3,−1 → nur stetig. x² bis 2, dann 4x−4: ableitbar.
  Parameter: 3x+1 bis 2, dann x²+c: 7=4+c, c=3 (stetig). x² bis 3, dann mx−9: m=6 (Höhen 9 und 9 prüfen).
- Graph von f': jede Gerade gibt ein waagrechtes Stück auf der Höhe ihrer Steigung; am Knick springt f' und hat dort keinen Wert.
- √x bei 0 (nur von rechts): Quotient √x/x=1/√x; x=0,01 → 10; 0,0004 → 50; wächst über alle Grenzen → nicht ableitbar.
- ³√x (auch für negative x, ³√(−8)=−2) bei 0: kein Sprung, kein Knick, aber senkrechte Tangente: Quotient 0,1/0,001=100 → ∞. Nicht ableitbar. Von −0,008: 25 (auch positiv).
- Verhinderer: Sprung, Knick, senkrechte Tangente.
- Auf einem Intervall ableitbar = an JEDER Stelle des Intervalls ableitbar; eine Ausnahme genügt zum Nein. x³ auf [−5;5] ja (f'(x)=3x² ist die Ableitungsfunktion), |x| nein. |x−4| ist auf [5;9] ableitbar, auf [0;8] und [3;5] nicht.
- x²·sin(1/x) mit f(0)=0: Quotient bei 0 ist x·sin(1/x) → 0, weil Sinus zwischen −1 und 1 bleibt und x gegen 0 geht. Also f'(0)=0. Aber f'(x) schwankt nahe 0 zwischen etwa −1 und 1, kein Grenzwert: f' bei 0 nicht stetig.
- Stetig differenzierbar = f ableitbar UND f' stetig. Der Zittergraph ist überall ableitbar, aber nicht stetig differenzierbar.
- Reviews day 20: f→6, g→−2: f·g−g → −10. Punkt an der x-Achse gespiegelt bleibt, wenn y=0. Loch bei x=2 sagt noch nichts über den Grenzwert.
### B32-1 exercise (h-Methode ordnen), exam (day 20)
- Reihenfolge h-Methode: einsetzen → Klammer ausmultiplizieren (bzw. gemeinsamer Nenner) → x², x³ fällt weg / Zähler zusammenfassen → h ausklammern → h kürzen → erst dann h gegen 0.
- 6/x: (1/h)(6/(x+h)−6/x) = (1/h)·(6x−6(x+h))/(x(x+h)) = (1/h)·(−6h)/(x(x+h)) = −6/(x(x+h)) → −6/x². Das Minus passt zum Graphen: er fällt auf beiden Seiten von 0.
- Typische Fehler: h=0 setzen, bevor gekürzt ist (0/0); 2xh bei (x+h)² vergessen; gemischte Glieder bei (x+h)³ vergessen; Brüche im Nenner subtrahieren; Minus vor der Klammer dreht das Vorzeichen von h; 3xh enthält h und geht ganz gegen null.
### Exercise B67-3, reviews day 20 (11:03–11:34)
- Rechter Winkel bei B: beide Vektoren müssen bei B beginnen, BA→·BC→=0. A(−1|−1), B(3|−4), C auf y=−8: C(0|−8).
- Skalarprodukt positiv: spitzer Winkel, null: rechter, negativ: stumpfer.
- Senkrechter Vektor in der Ebene: Komponenten tauschen und ein Vorzeichen drehen, (2;1) → (−1;2).
- Asymptoten: senkrecht x=c an einer Polstelle (keine Funktionsgleichung); waagrecht y=c, bei gebrochenrationalen Funktionen wenn Zählergrad höchstens = Nennergrad.
- g(x)=−2f(x), f(5)=−4 → g(5)=8 (umgeklappt und doppelt so weit von der x-Achse). ax+2 | x+8 bei 3 stetig: 3a+2=11, a=3. Kleinster Wert von cos: −1.
### B32-1 trainer (day 20) – block complete
- Sekantensteigung x² zwischen −2 und 0: −2. h-Methode: (−2x²)' bei 1: −4; (1/x)' bei 4: −1/16.
### Reviews day 20 (12:03–12:55), 20/20
- 3x für x<2, x+4 für x>2: beide Seiten 6 → Grenzwert 6; verschiedene Formeln stören nicht. −4/x² bei 0: beide Seiten −∞. 1/(x−2) bei 2: links −∞, rechts +∞.
- |f| der Geraden −3x+12: Spitze des V bei der Nullstelle x=4. |x²+2| = x²+2 (liegt schon über der x-Achse).
- Rad, Drehwinkel α von unten: h=r−r·cos α. r=20, 90° → 20 m; Runde 10 min, nach 3 min α=108°, h≈26,18 m.
- (x²+x−12)/(x²−2x−3) für x→3: (x+4)/(x+1) → 7/4.
- Stetig auf [a,b]: sicher grösster und kleinster Wert; Nullstelle nicht sicher, Knicke erlaubt. Bei Vorzeichenwechsel der Randwerte mindestens eine Nullstelle.
- a·sin(bx+c)+d: tiefster Punkt d−a, höchster d+a (a positiv): 2sin(x)+5 → 3; 3sin(2x)−5 → −2; b ändert nur die Periode. sin α=20/29, α spitz → cos α=21/29.
## B49-1 Das Integral als Fläche: Rechtecke, Unter- und Obersumme (day 20, scenes 1–6 of 17)
- Idee: Fläche unter krummem Rand mit Rechtecken messen, bis die Kurve kaum noch auffällt (viele schmale besser als wenige breite).
- Konstante Funktion: ∫_a^b c dx = (b−a)·c. ∫_1^5 3 dx=12; ∫_2^7 4 dx=20; ∫_{−2}^6 3 dx=8·3=24. Rückwärts: ∫_1^b 5 dx=30 → b−1=6, b=7.
- ∫_a^b f(x) dx = bestimmtes Integral = orientierte Fläche zwischen Graph und x-Achse von a bis b. a, b: Grenzen (untere, obere). f(x): Integrand. dx: x ist die Integrationsvariable. ∫ ist ein langes S wie Summe. ∫_2^6 5t dt: Integrand 5t, Variable t.
- Streifenbreite Δx=(b−a)/n. [2;5], n=6: 0,5. [−1;3], n=5: 0,8. Rückwärts n=(b−a)/Δx: [3;8], Breite 0,25: 20 Streifen.
- Untersumme U_n: pro Streifen die KLEINSTE Höhe. Steigt f, liegt sie am linken Rand. Zwischen Treppe und Kurve bleibt etwas frei.
- Methode: 1) Δx, 2) Ränder ab dem linken Rand a zählen (nicht ab 0), 3) in f einsetzen, 4) Höhen addieren, mal Δx.
- x² auf [0;1]: U_4=1/4·14/16=14/64=0,21875; U_2=1/2·1/4=1/8. 3x+1 auf [2;4], U_4: Ränder 2; 2,5; 3; 3,5, Höhen 7; 8,5; 10; 11,5, Summe 37, U_4=18,5. x² auf [1;3]: U_4=0,5·(1+2,25+4+6,25)=6,75. 2x+1 auf [0;4]: U_4=1+3+5+7=16. x² auf [0;8]: U_4=2·56=112; auf [0;6]: U_3=2·20=40.
- Obersumme (bisher nur in Lösungen genannt): mit den rechten Höhen, wenn f steigt: 2x+1 auf [0;4]: 24; x² auf [0;6], 3 Streifen: 112.
### B49-1 scenes 7–17 (day 20) – story complete, exercise and exam still open
- Obersumme O_n: pro Streifen die GRÖSSTE Höhe. Steigt f: rechter Rand. x² auf [0;1]: O_4=1/4·30/16=30/64, U_4=14/64, Lücke 1/4. Wahre Fläche liegt dazwischen: U < A < O. Obersumme etwas zu viel, Untersumme etwas zu wenig.
- Verfeinern (schmalere Streifen): Obersumme wird nie grösser, Untersumme nie kleiner. U_4=18, O_4=30: O_8=33 unmöglich.
- Fällt f, ist es umgekehrt: Untersumme rechter Rand, Obersumme linker Rand. 10−x auf [0;6], n=3: U_3=2·(8+6+4)=36, O_3=48.
- x auf [0;1]: U_3=1/3, O_3=2/3. x² auf [0;1]: U_3=1/3·(0+1+4)/9=5/27, O_3=1/3·(1+4+9)/9=14/27. x² auf [0;6]: O_3=2·(4+16+36)=112.
- Orientierter Flächeninhalt: Fläche unter der x-Achse zählt negativ. ∫_1^3 (−4)dx=−8; ∫_{−1}^4 (−3)dx=−15. Stückweise konstant: 5 auf [0;2], −2 auf [2;6]: 10−8=2.
- Gerade über der Achse: Rechteck (Breite·kleinere Höhe) + Dreieck (1/2·Breite·Höhenunterschied). ∫_1^4 (x+2)dx=9+4,5=13,5; ∫_2^6 (x+1)dx=12+8=20. Dreieckshöhe ist nur der Unterschied (11−7=4, nicht 11).
- Gerade schneidet die Achse: 1) Nullstelle, 2) zwei Dreiecke, 3) unten minus, oben plus. ∫_0^5 (2x−4)dx=−4+9=5; ∫_0^3 (2x−2)dx=−1+4=3; ∫_0^4 (3x−3)dx=−1,5+13,5=12.
- Grobschätzung: m kleinster, M grösster Wert auf [a;b]: (b−a)·m ≤ ∫ ≤ (b−a)·M. x² auf [2;4]: zwischen 8 und 32; auf [0;2] obere Grenze 8; auf [3;5] untere Grenze 18. f zwischen 2 und 7 auf [1;4]: 6 bis 21, 24 unmöglich.
- Dirichlet-Funktion: 1 bei rationalen, 0 bei irrationalen Zahlen (√2). In jedem Streifen liegen beide Sorten, U=0, O=1 auf [0;1], sie kommen sich nie näher → nicht integrierbar. Mit Werten 3 und 1 auf [0;2]: O=6, U=2, Lücke immer 4, auch bei 1000 Streifen.
- F(x) = bis x angesammelte Fläche: F(b)−F(a)=∫_a^b f(x)dx, also F(b)=F(a)+Fläche. F(0)=1, Höhe 3 von 0 bis 2: F(2)=7. F(3)=10, Höhe 4 bis 5: F(5)=18.
- Mittlere Höhe (bei jeder Geraden): (Höhe links + Höhe rechts)/2 · Breite, mit Vorzeichen. Von 3 auf −1, Breite 2: 2. Von 2 auf 8, Breite 3: 15. F(0)=4, f fällt von 5 auf 1 bis x=4: F(4)=4+12=16.
- F'=f: Höhe von f = Steigung von F. F heisst Stammfunktion von f. f über der Achse: F steigt; darunter: F fällt. f schneidet die Achse: F hat Extrempunkt; von oben nach unten Hochpunkt (von unten nach oben also Tiefpunkt).
- Formel: ∫_0^b x² dx = b³/3 (ein Drittel des Rechtecks b·b²). Allgemein ∫_0^b x^n dx = b^(n+1)/(n+1), untere Grenze 0. Faktor bleibt stehen. ∫_0^3 x² dx=9; ∫_0^6 x²/2 dx=1/2·6³/3=36; ∫_0^2 5x⁴ dx=5·2⁵/5=32.
### Review day 20 (13:14–13:18), 4/4
- sin(13π/6)=sin(π/6)=1/2 (2π weg). 0,28 und 0,96 können sin und cos sein (Quadrate geben 1). 90° → (0|1). sin δ=3/5, stumpf: cos=−4/5, tan=−3/4.
### B49-1 exercise "guess the area", exam (day 20) – exam passed, trainer open
- Fläche unter Parabel vom Scheitel aus = 1/3 des Rechtecks: x²/4 von 0 bis 3: 1/3·3·9/4=2,25. 2x² auf [0;5], n=5: U_5=2·(0+1+4+9+16)=60; auf [0;10], n=5: U_5=2·2·(0+4+16+36+64)=480 (Untersumme immer zu klein, mehr Streifen → näher).
- x auf [0;1]: U_2=1/4, O_2=3/4, U_4=3/8, U_6=5/12. [−1;3], n=6: Δx=2/3. ∫_{−3}^3 6 dx=36. x² auf [1;3]: 2 ≤ ∫ ≤ 18. ∫_a^b c dx = c·(b−a), nicht c·(a+b).
### Repeat B67-1, explain B26-2 (day 20)
- Koordinaten bezüglich einer Basis = Vorfaktoren, nur ein solches Paar: (−8;0)=3·(−2;1)+1·(−2;−3). a→, b→ kollinear (b→=−2·a→): nur Ziele auf der Geraden erreichbar.
- Knick: Spitze im Graphen wie bei |x|, macht nicht unstetig, aber nicht differenzierbar. Sprungstelle: Unstetigkeit, bei der beide einseitigen Grenzwerte existieren, aber verschieden sind.
### B49-1 trainer, review (day 21) – block complete
- x² auf [0;1]: U_2=1/8; O_6=1/6·(1+4+9+16+25+36)/36=91/216≈0,421. [0;5], n=6: Δx=5/6.
- Skalarprodukt: (t;−4;3)·(2;5;6)=2t−20+18=0 → t=1. (3;−6)⊥(4;2). (3;−1;1)⊥(1;2;−1). Gegenvektor ist parallel, nicht senkrecht.

## B49-2 Das Integral als Grenzwert von Summen (day 21, story complete, exercise and exam open)
- Verfeinern: Obersumme sinkt oder bleibt gleich, Untersumme steigt oder bleibt gleich, U ≤ O. Der Unterschied wird kleiner. U_4=3,2, O_4=4,0: möglich ist U_8=3,4, O_8=3,8.
- Gauss-Summe: 1+2+…+n = n(n+1)/2. 1+…+50=50·51/2=1275.
- f(x)=x auf [0;1]: Streifen 1/n breit, Höhen 1/n, 2/n, …, n/n. O_n = 1/n²·n(n+1)/2 = (n+1)/(2n) = 1/2+1/(2n). U_n = 1/2−1/(2n). Lücke O_n−U_n = 1/n. O_10=11/20, O_25=0,52. Lücke 0,02 → n=50.
- Bestimmtes Integral = gemeinsamer Grenzwert von U_n und O_n für n→∞. Haben beide denselben Grenzwert, heisst f integrierbar; ein Grenzwert allein genügt nicht. ∫_0^1 x dx=1/2. 2x: U_n=1−1/n, O_n=1+1/n → 1. U_n→2, O_n→3: nicht integrierbar (nicht die Mitte nehmen).
- Quadratsumme: 1²+2²+…+n² = n(n+1)(2n+1)/6. Bis 20²: 20·21·41/6=2870.
- x² auf [0;1]: Höhen (k/n)², 1/n³ ausklammern: O_n = 1/n³·n(n+1)(2n+1)/6 = (n+1)(2n+1)/(6n²). O_2=15/24=5/8, O_5=66/150=0,44, O_10=77/200.
- Ausmultipliziert: (n+1)(2n+1)=2n²+3n+1, jedes Glied durch 6n²: O_n=1/3+1/(2n)+1/(6n²); U_n=1/3−1/(2n)+1/(6n²). Lücke 1/n, also U_n=O_n−1/n. O_20=0,35875 → U_20=0,30875. n→∞: ∫_0^1 x² dx=1/3. Mit endlich vielen Streifen ist O etwas zu gross, U etwas zu klein.
- Grenzwert eines Bruchs: jedes Glied einzeln teilen, Terme mit n im Nenner → 0: (5n²−2n+3)/(2n²) → 5/2.
- Breiteres Feld: Δx=(b−a)/n; [0;2]: 2/n; [0;5]: 5/n. x² auf [0;2]: Ränder 2/n, 4/n, …, 2; O_3=2/3·(4+16+36)/9=112/27, U_3 (linke Ränder)=2/3·20/9=40/27. O_n=8/n³·(1²+…+n²) → 8·1/3=8/3. x² auf [0;3]: O_3=1+4+9=14; O_n=27/n³·(1²+…+n²) → 27/3=9 (27 aus Breite 3/n und Höhen 9k²/n²).
- Dirichlet (1 rational, 0 irrational) auf [a;b]: jede U=0, jede O=b−a, verschiedene Grenzwerte → nicht integrierbar. [2;7]: O=5, U=0.
- Abkürzung: Stammfunktion F mit F'=f, dann ∫_a^b f(x)dx=F(b)−F(a) = [F(x)]_a^b, immer obere minus untere Grenze. Der Weg über Summen erklärt, was das Integral IST (Definition), F ist nur der schnellere Rechenweg. f=x: F=1/2·x²; ∫_2^6 x dx=18−2=16.
- F finden: Exponent um 1 erhöhen, durch den neuen Exponenten teilen; Faktoren bleiben; Zahl 5 → 5x. 6x²+4x → 2x³+2x². ∫_1^2 (6x²+4x)dx=24−4=20. ∫_1^3 3x² dx=27−1=26. ∫_1^3 (3x²+2x)dx=36−2=34. ∫_1^2 (8x³−3)dx: F=2x⁴−3x, 26−(−1)=27 (minus negativ gibt plus).
- ∫_0^b x^n dx=b^(n+1)/(n+1). ∫_0^2 x³/2 dx=1/2·16/4=2 (ein Viertel des Rechtecks 2·4=8).
- Integral mit beweglicher Grenze: I(b)=∫_0^b (2x−8)dx=b²−8b: I(1)=−7, I(4)=−16, I(5)=−15, I(6)=−12. I fällt, solange f unter der Achse liegt (Fläche negativ), tiefster Wert bei der Nullstelle von f (4), danach steigt I. Bei 2x−6: Nullstelle 3, kleinster Wert I(3)=−9.
- Ohne Formel: F(b)=F(a)+Fläche von a bis b; unter einer Geraden Fläche=mittlere Höhe·Breite. F(0)=2, f von −1 auf 5 bis x=3: Fläche 6, F(3)=8. F(2)=5, Höhe −2 bis 6: F(6)=−3. F(1)=4, f von −2 auf 6 bis x=5: F(5)=12.
### Exercise B67-2, explain B32-2, reviews day 21 (09:11–10:20)
- (−1;−7) in Basis (−3;−1),(−1;−3): x=−0,5, y=2,5 (Gleichungssystem; Koordinaten müssen nicht ganz sein). (3;2) und (−2;3): senkrecht, gleich lang √13, durch √13 → ONB. Zu (−1;3) senkrecht: (3;1), (12;4).
- Feste Stelle x₀: bestimmter x-Wert, den man festhält («x null»); der Index 0 unterscheidet ihn vom beweglichen x. x→x₀: x kommt beliebig nahe, ist aber nie gleich x₀.
- (x²+1)/5 ist nicht gebrochenrational (kein x unten), e^x/(x−5) auch nicht (e^x kein Polynom). Leitkoeffizient von 5x²+3−8x³: −8. 1+tan²α=1/cos²α. (1−cos α)(1+cos α)=sin²α. α im III. Quadranten, sin=−20/29: cos=−21/29. (t;2)⊥(t;−8): t=±4. Länge 1,5: a→·a→=2,25.
- (Remember page B49-2) Definition: ∫_a^b f(x)dx = lim_{n→∞} U_n = lim_{n→∞} O_n, falls beide Grenzwerte gleich sind.
### B49-2 exercise, exam (day 21) – exam passed 20/20, trainer (3 exercises in a row) still open
- F aus den Flächen bauen: Startwert F(0), dann Streifen für Streifen die orientierte Fläche dazu (mittlere Höhe · Breite). f-Höhen 1, −3, 1, −2, −3 bei x=0…4, F(0)=2: Flächen −1; −1; −0,5; −2,5 → F=1; 0; −0,5; −3. f-Höhen −1, −3, 3, 2, 1, F(0)=1 → F=−1; −1; 1,5; 3.
- F(b)−F(a)=∫_a^b f(x)dx. f über der Achse: F steigt; schneidet f die Achse: F hat Extrempunkt.
- Hauptsatz (Name kam in der Lösung): I(b)=F(b)−F(0). ∫_0^b (−2x+2)dx=−b²+2b: I(1)=1, I(2)=0, I(3)=−3, I(4)=−8.
- x² auf [0;1]: U_10=O_10−1/10=77/200−20/200=57/200. O_4=0,46875 > 1/3: noch zu gross. x² auf [0;2], n=2: O_2=5, U_2=1.
- 1+…+31=496; 1²+…+13²=819; 1²+…+10²=385. x auf [0;1]: O_42=43/84, O_32−U_32=1/32. lim(1/3−1/(2n)+1/(6n²))=1/3.
### Exercise B16-2, explain B32-1, proof B01-3, reviews day 21 (10:42–11:22), reviews 10/10
- −|x+2|−1: Steigung 1 links, −1 rechts von −2; 2|x+1|+1: −2 links, 2 rechts von −1; am Knick stetig, nicht ableitbar.
- Stetig differenzierbar: f differenzierbar und f' stetig.
- Gauss: x+2y−2z=4, 3x+5y−4z=11, 4x+5y+z=16 → II−3·I: −y+2z=−1; III−4·I: −3y+9z=0; III'−3·II': 3z=3 → (0; 3; 1). Zuerst Treppe nach unten, dann von unten einsetzen. Fehler: beim Abziehen den z-Term oder die rechte Seite vergessen.
- 30° ↔ (√3/2 | 1/2). tan160°=−tan20°. (x+1)/(x²+3x−18): Lücken −6; 3. (x−6)/(x+1): ℝ∖{−1}.
### Review and trainer B49-2 (day 21, 11:45–11:55) – block B49-2 complete
- (x²−36)/(x−6) = Gerade y=x+6 ohne Punkt (6|12). 3x/(x(x+6)): Loch bei 0 auf Höhe 3/6=0,5. (x²−9)/(x²+6x+9)=(x−3)/(x+3): bei −3 Polstelle mit Vorzeichenwechsel (ein Faktor bleibt unten). 0/0 beim Einsetzen = Zeichen: kürzen möglich.
- sin300°=−sin60°=−√3/2≈−0,87. sin(180°−α)=sinα, cos(−α)=cosα. tan(90°−α)=1/tanα. lim (10x²−3)/(4x²+x)=10/4=2,5 (gleicher Grad: Leitkoeffizienten).
- 1+…+24=300. x auf [0;1]: O_n=1/2+1/(2n), O_44=45/88.
## B34-3 Die Grundableitungen: Potenzen, sin, cos, e^x und ln (day 21, story complete 19/19 scenes; exercise, exam, trainer open)
- f'(x₀) = Steigung der Tangente an den Graphen von f bei x₀ (nicht Höhe, nicht y-Achsenschnitt). Tangente durch (4|1),(6|7): f'(4)=(7−1)/(6−4)=3. f(5)=2, f'(5)=−3: bei x=5 Höhe 2, Graph fällt.
- Potenzregel: (x^n)' = n·x^(n−1): Exponent nach vorne, Exponent um 1 kleiner; gilt auch für negative und gebrochene Exponenten. Faktoren bleiben stehen, Summen Stück für Stück, Zahl allein fällt weg. 4x³+6x−9 → 12x²+6. x⁹−3x⁴ → 9x⁸−12x³. x^7 → 7x^6.
- Steigung an einer Stelle: zuerst ableiten, dann einsetzen. x⁵ bei 2: 5·2⁴=80; bei −1: 5. 2x⁴−5x+1: f'(−1)=−8−5=−13.
- Vor dem Ableiten umschreiben: 1/x^n = x^(−n); √x = x^(1/2); n-te Wurzel aus x = x^(1/n).
  - (1/x)' = (x^(−1))' = −x^(−2) = −1/x². 1/x² → −2/x³. 1/x⁴ → −4/x⁵ (Exponent wird kleiner: −4 → −5, nicht −3). 1/x⁵ → −5/x⁶. 6/x² → −12/x³, f'(2)=−1,5.
  - (√x)' = ½·x^(−1/2) = 1/(2√x), für x>0; bei x=0 keine Ableitung. f'(4)=1/4. 8√x → 4/√x. 12√x → 6/√x, f'(9)=2.
  - 4. Wurzel x → ¼·x^(−3/4). 3. Wurzel x → ⅓·x^(−2/3) (1/3−1=−2/3).
- h-Methode: Sekantensteigung (f(x+h)−f(x))/h aufschreiben, vereinfachen, h ausklammern und kürzen, erst dann h→0. Zu früh h=0 gibt 0/0.
  - 3x²: (6xh+3h²)/h = 6x+3h → 6x. 4x²: 8x+4h. 5x²: 10x+5h → 10x.
  - x³: (x+h)³=x³+3x²h+3xh²+h³; gekürzt 3x²+3xh+h² → 3x² (3xh und h² gehen mit h gegen 0). ((2+h)³−8)/h = 12+6h+h².
  - 3/x: gemeinsamer Nenner: (3x−3(x+h))/(x(x+h)) = −3h/(x(x+h)); durch h: −3/(x(x+h)) → −3/x². 1/x bei 2: −1/(2(2+h)) → −1/4.
  - √x: mit der Summe √(x+h)+√x erweitern, (a−b)(a+b)=a²−b²; oben bleibt h; 1/(√(x+h)+√x) → 1/(2√x). lim_{h→0}(√(9+h)−3)/h = 1/6.
- Wurzeln schätzen mit der Tangente: t(x)=f(x₀)+f'(x₀)·(x−x₀); nahe bei x₀ fast auf der Kurve. x₀ = nahe Quadratzahl. √103: 10+(1/20)·3=10,15 (genau ≈10,149). √50: 7+(1/14)·1≈7,07. √146: 12+(1/24)·2≈12,08.
- (sin x)' = cos x; (cos x)' = −sin x (Minus nur beim Ableiten des Kosinus). Sinuskurve: Steigung 1, 0, −1, 0. 2cos x−sin x → −2sin x−cos x. 5cos x+2x → −5sin x+2, bei π/2: −3. 3sin x−4x: f'(π)=−3−4=−7. Kosinuskurve bei π/2: Steigung −1 (0 ist die Höhe).
- Werte: sin0=0, sin(π/2)=1, sinπ=0; cos0=1, cos(π/2)=0, cosπ=−1. Rechner auf Bogenmass (RAD).
- (e^x)' = e^x (eigene Ableitung). Potenzregel passt nicht, weil x im Exponenten steht; sie braucht x als Basis. e^x+x² → e^x+2x.
- (ln x)' = 1/x, nur für x>0 (ln x gibt es nur dort). f'(5)=1/5. Steigung 1/7: 1/x=1/7 → x=7. ln x wird nach rechts immer flacher. 3e^x+2ln x: f'(1)=3e+2≈10,15.
- Zahl k im Exponenten vor der Variablen: (A·e^(kt))' = A·k·e^(kt), Exponent bleibt. 50e^(0,4t) → 20e^(0,4t). Bakterien B=200e^(0,3t): Zuwachs pro Stunde bei t=5: B'(5)=60e^(1,5)≈269. B=500e^(0,2t): B'(4)=100e^(0,8)≈223.
- f'' = Ableitung von f' (nicht das Quadrat von f'); f''' = Ableitung von f''. sin x: f''=−sin x; e^x: f''=e^x, f''(0)=e⁰=1; ln x: f''=−1/x²; x⁴−3x²: f''=12x²−6; cos x: f''(0)=−1.
- Weg s(t): s'(t) = momentane Geschwindigkeit, s''(t) = momentane Beschleunigung (Ableitung der Geschwindigkeit nach der Zeit). s=t² (m): s'=2t, s''=2; nach 3 s: 6 m/s, jede Sekunde 2 m/s dazu. Konstantes Tempo: s''=0. s=2t³: s'=6t², s''=12t, s''(3)=36 m/s².
- Graphen f, f', f'' zuordnen. Regel 1: f waagrecht → f'=0; f steigt → f' über der x-Achse; f fällt → f' darunter. Hochpunkt: f'=0, wechselt von plus nach minus. Nullstellen von f sagen nichts über die Steigung.
- Regel 2: f''>0 → f linksgekrümmt (Schale); f''<0 → rechtsgekrümmt (Hügel). Krümmungswechsel = Wendepunkt, dort f''=0 und f'' wechselt das Vorzeichen. x³−6x²: f''=6x−12, null bei 2; links rechts-, rechts linksgekrümmt. x³+9x²: 6x+18=0 → x=−3. f''=4−2x: linksgekrümmt links von 2.
### B34-3 exercise, exam, trainer (day 21) – block B34-3 complete
- −e^(−x)−2 → f'(x)=e^(−x) (Zahl −1 im Exponenten kommt als Faktor dazu, heisst dort "innere Ableitung"; Konstante ändert keine Steigung): bei −1, 0, 1, 2: 2,7; 1; 0,4; 0,1. 2ln x−2 → 2/x.
- f=cos x: f'=−sin x beginnt bei 0, geht zuerst nach unten; die Welle rückt beim Ableiten um eine Viertelperiode nach links.
- 1/x⁶ → −6/x⁷. x⁴ bei 3: 4·27=108. √x bei 49: 1/14, bei 9: 1/6. ln x Steigung 1/6 → x=6.
### Trainer B98-1, explain B06-1 (day 21)
- Mittelwert von fünf Zahlen 10, vier sind 17, 20, 1, 8 → 50−46=4.
- Nullstelle eines Polynoms: Stelle x mit P(x)=0, also Lösung der Gleichung P(x)=0. Kubische Gleichung: x³ ist die höchste Potenz.
## B34-1 Konstanten-, Faktor- und Summenregel (days 21–22, story complete 10/10; exam, exercise, trainer open)
- Konstantenregel: y=C → y'=0. Graph einer konstanten Funktion = waagrechte Gerade, steigt nirgends. y=7 → 0; y=√5 → 0 (nur eine Zahl, kein x).
- Potenzregel (x^n)'=n·x^(n−1): x⁹ → 9x⁸, x⁶ → 6x⁵; x allein → 1.
- Faktorregel: y=a·f(x) → y'=a·f'(x): eine Zahl als Faktor bleibt stehen (auch negative und Brüche). 5x² → 10x; −8x → −8; (1/3)x⁶ → 2x⁵; −2x⁵ → −10x⁴. (1/4)x⁸ → 2x⁷, f'(−1)=−2 (Hochzahl 7 ungerade).
- Summenregel: (u+v)'=u'+v', jeden Summanden einzeln ableiten. −5x²+4x⁶ → −10x+24x⁵; 2x⁷+6x → 14x⁶+6. Bei zwei Geraden sieht man es: Steigungen 5 und −2 → Summe steigt mit 3.
- Differenzregel: (u−v)'=u'−v', das Minus bleibt. 5x−x³ → 5−3x², f'(2)=−7. 7x−2x⁴ → 7−8x³.
- Zahlen allein fallen weg, bei 4x bleibt die 4: 2x³−7x²+4x−1 → 6x²−14x+4. x⁴−5x²+3x−8 → 4x³−10x+3.
- Die Ableitung ist linear = Faktor- und Summenregel zusammen: Summen aufteilen, Faktoren nach vorne ziehen. f'(3)=2, g'(3)=5: (4f+g)'(3)=4·2+5=13 (die 4 gehört nur zu f). f'(3)=4, g'(3)=−9: (2f+g)'(3)=−1. f'(2)=9, g=3f+30: g'(2)=27.
- Konstante dazu (2x²+9 → 4x) schiebt den Graphen nur senkrecht, die Steilheit bleibt, Tangenten parallel: (f+50)'=f', nicht f'+50. x²+9 und x²−100 haben dieselbe Ableitung 2x.
- Geschwindigkeit: v(t)=s'(t), nach t ableiten. s=2t²: v=4t, v(7)=28 m/s. Weg durch Zeit (98:7=14 m/s) ist nur der Durchschnitt der ganzen Fahrt. s=5t²: v(3)=30. s=1,5t²: v(8)=24. s=3t², v=30: 6t=30 → t=5 s (nicht 3t²=30, das wäre der Weg).
- Scheitel einer Parabel: dort Steigung null. −x²+6x−1: y'=−2x+6: bei 0: 6, bei 3: 0 (Scheitel), bei 4: −2. x²−8x+3: 2x−8=0 → x=4.
- Stelle zu gegebener Steigung: 1) ableiten, 2) f'(x)=Steigung setzen, 3) lösen. 10x−x³, Steigung −2, x>0: 10−3x²=−2 → x²=4 → x=2. x³−5x, Steigung 22, x>0: 3x²=27 → x=3. x²−8x Steigung 0: x=4 (bei 0 und 8 ist die Höhe null, nicht die Steigung).
- Unbekannter Faktor a: a ist eine Zahl, bleibt stehen. ax²+6: f'=2ax, f'(5)=10a=40 → a=4. ax³+1: f'=3ax², f'(1)=15 → a=5. ax²−7x: f'(2)=4a−7=5 → a=3.
### Review day 22 (09:10–09:16), 5/5
- lim_{x→−4}(x²−16)/(x+4): kürzen → x−4 → −8. Mittlere Änderungsrate x²+3x von 1 bis 4: (28−4)/3=8. (3;4), (−4;3): beide durch 5 → ONB. Gerade durch (1|2), Steigung 3: bei x=5: 2+4·3=14.
### B34-1 exercise (find the mistake), exam (day 22) – exam passed 18/18
- Häufiger Fehler: die Zahl ohne x beim Ableiten stehen lassen. x³+5x+2 → 3x²+5 (nicht 3x²+5+2), f'(2)=17. 4x³−2x−3 → 12x²−2, f'(1)=10. 2x³+2x−3 → 6x²+2, f'(2)=26.
- (f+3)'=f' (nicht f'+3); (−f)'=−f'.
### Review (10:21), 5/5, and trainer B34-1 (day 22) – block B34-1 complete
- −x²+2 → −2x. −5x²+5x+6: f'(−2)=20+5=25. ax³+3 mit f'(2)=−24: 12a=−24 → a=−2.
- Linie, der sich ein Graph beliebig nahe annähert = Asymptote. Steigung durch (−1|6), (5|−3): −9/6=−1,5. (3,t,2)⊥(4,−1,−5): 12−t−10=0 → t=2.
### Review day 22 (10:31), 5/5
- (5x²+1)/(x³+2): Zählergrad kleiner → waagrechte Asymptote y=0. ⊥ zu (7;−2): vertauschen, ein Vorzeichen ändern → (2;7). Mitte: Koordinaten ADDIEREN, durch 2: (2|3),(8|11) → (5|7).

## B34-2 Produktregel und Quotientenregel (day 22, scenes 1–2)
- Falle: Faktoren einzeln ableiten und multiplizieren ist falsch: x²·x³ → nicht 2x·3x²=6x³, sondern (x⁵)'=5x⁴.
- Produktregel: (u·v)' = u'v + uv' (erste ableiten, zweite bleibt, PLUS erste bleibt, zweite ableiten). Probe: 2x·x³+x²·3x²=5x⁴. x²·x⁴ → 2x·x⁴+x²·4x³=6x⁵.
- Mit Werten: u(3)=2,u'(3)=5,v(3)=4,v'(3)=−1: 5·4+2·(−1)=18 (nicht u'v'=−5).
- Vorgehen: u und v festlegen, u' und v' bilden, einsetzen, ausmultiplizieren. Bild: u·v als Rechteckfläche; wächst u, Streifen rechts, wächst v, Streifen oben → zwei Summanden.
- (x²+x)·2x → (2x+1)·2x+(x²+x)·2=6x²+4x. (3x+2)(x−4) → 3(x−4)+(3x+2)=6x−10. x²(x+3) → 3x²+6x. (2x+5)(x−1) → 4x+3. (x²−3)·4x → 12x²−12.
### B34-2 scenes 3–6 (day 22)
- Ableitung an einer Stelle: Regel aufschreiben, NICHT ausmultiplizieren, gleich einsetzen. (x²+1)(4x−3): f'(2)=4·5+5·4=40. (x²+2)(x−1): f'(1)=3. (x²−1)(3x+2): f'(2)=4·8+3·3=41. (x+4)(x²+x): f'(−1)=0+3·(−1)=−3.
- Bausteine: (ln x)'=1/x, (e^x)'=e^x. x³·ln x → 3x²ln x+x². x²·ln x → 2x ln x+x. x⁴·ln x → 4x³ln x+x³ (x⁴·1/x=x³).
- x·e^x → e^x+x·e^x = e^x(1+x) (e^x ausklammern). x²e^x → 2x e^x+x²e^x, f'(1)=3e≈8,15.
- (e^(kx))'=k·e^(kx): Zahl vor dem x kommt als Faktor. e^(5x) → 5e^(5x); e^(−x/4) → −¼e^(−x/4).
- Tablette c(t)=6t·e^(−t/4) (mg/l, t in h): höchster Punkt = Kurve waagrecht = c'(t)=0. c'=6e^(−t/4)+6t·(−¼)e^(−t/4)=6e^(−t/4)(1−t/4).
### B34-2 scenes 7–9 (day 22)
- Gipfel finden: Produkt ist null, wenn ein Faktor null ist; e^(…) ist nie null → Klammer=0. 1−t/4=0 → t=4; vorher c'>0, nachher c'<0 → Maximum. 5t·e^(−t/2): c'=5e^(−t/2)(1−t/2) → t=2.
- Höhe des Gipfels: Zeitpunkt in c einsetzen, nicht in c' (c' dort ist 0). c(4)=24e^(−1)≈8,83 mg/l. 10t·e^(−t/5): t=5, c=50e^(−1)≈18,39. 9t·e^(−t/6): t=6, 54e^(−1)≈19,87.
- Quotientenregel: (u/v)' = (v·u' − u·v')/v². Merkwort NAZ−ZAN: Nenner mal Ableitung Zähler minus Zähler mal Ableitung Nenner, durch Nenner im Quadrat. Gilt nur, wo Nenner ≠ 0.
- x/(x+1) → ((x+1)−x)/(x+1)²=1/(x+1)², y'(1)=1/4. x/(x+4) → 4/(x+4)², y'(1)=0,16. (x+2)/(x−5) bei x=5 nicht ableitbar (Bruch existiert nicht).
### Reviews day 22 (10:49, 11:14), 10/10
- (8x−3x²)/(x²+4): Asymptote −3 (Leitkoeffizient = vor der höchsten Potenz). Mittlere Änderungsrate 0 = nur Anfangs- und Endwert gleich. (9;8) in Basis (1;2),(3;1): r=3, s=2. Abstand (1|4|−2),(3|1|4)=7.
### B34-2 scenes 10–12 (day 22)
- Reihenfolge im Zähler zählt: u'v zuerst, dann −uv'. Vertauscht (uv'−u'v) gibt genau das Negative (7−4=3, 4−7=−3). Beim Plus der Produktregel darf man tauschen, beim Minus nicht. u=2,u'=3,v=4,v'=5: (12−10)/16=1/8.
- Zähler aufräumen: Klammer nach dem Minus setzen, JEDES Vorzeichen darin kehrt sich um: −(x²−4x+1)=−x²+4x−1. (x²+3)/(x+2) → (2x(x+2)−(x²+3))/(x+2)²=(x²+4x−3)/(x+2)², bei 1: 2/9. (x²+1)/(x+3) → Zähler x²+6x−1.
- Zwei Geraden im Bruch: x-Terme fallen weg, Zähler ist eine Zahl. (3x+4)/(x+2) → 2/(x+2)². x/(x+5) → 5/(x+5)². (5x+1)/(x+2) → 9/(x+2)², y'(1)=1.
### B34-2 scenes 13–15 (day 22) – story complete 15/15; exam, exercise, trainer open
- 2x/(x³+3x): Zähler 2(x³+3x)−2x(3x²+3)=−4x³, Nenner (x³+3x)² bleibt; Steigung bei 1: −4/16=−1/4.
- Reziprokenregel (Kehrwert): (1/v)'=−v'/v² (Spezialfall u=1, u'=0). 1/x → −1/x², y'(2)=−1/4. Andere Zahl oben bleibt Faktor: 6/x → −6/x², bei 3: −2/3; 10/x bei 5: −0,4. 1/(x²+1) → −2x/(x²+1)².
- Herkunft Quotientenregel: u/v = u·(1/v), Produktregel: u'·1/v + u·(−v'/v²) = (u'v−uv')/v².
- Welche Regel? Malzeichen zwischen zwei Termen mit x: Produktregel ((x²−5)·√x). x unter dem Bruchstrich: Quotientenregel (x²/(x−3)). 7x⁵+2x³: Summen- und Faktorregel. (x²+1)/7: unten kein x, 1/7 ist nur Faktor → 2x/7.
- Vorgehen: u, v festlegen; u', v' bestimmen; in Formel einsetzen; vereinfachen.
### Reviews day 22 (11:39, 12:02), 10/10
- (x−5)(x+1)/((x−5)(x−8)): bei 5 hebbare Definitionslücke. (x+1)/(x²−49): senkrechte Asymptoten ±7. ((4+h)²−16)/h=8+h. (5;−3) in Basis (3;1),(1;−2): 1 und 2. Koordinaten eindeutig → vergleichen: p=3, p+q=5 → q=2.
### B34-2 exercise (3/3), exam (19/19), trainer (3/3) (day 22) – block B34-2 complete
- Gipfel von a·t·e^(−t/k): Höhe durch Einsetzen von t=k: 9t·e^(−t/4): 36/e≈13,2; 4t·e^(−t/5): 20/e≈7,4; 2t·e^(−t/2): 4/e≈1,5 mg/l. Zuerst gewinnt der Faktor t, später die Exponentialfunktion, dazwischen Maximum.
- (3x−4)(4x−3) → 24x−25. (x²+1)/(x−1) → (x²−2x−1)/(x−1)², bei 2: −1. (3x−1)/(x+6) → 19/(x+6)². (2x+3)/(x+1) → −1/(x+1)². 5x/(x³+x): Zähler −10x³. 2/x bei 4: −1/8; 4/x bei 3: −4/9. (x²−4)(4x−5) bei −2: 52. (x²+3)(x−5) bei −2: 35. x²/(x+4) bei 1: 9/25.
### Review day 22 (12:53), 5/5
- Zählergrad = Nennergrad+1 → schiefe Asymptote. s=2t² von 2 bis 5: 14 m/s. Basis vertauscht → Koordinaten vertauscht: (4;−1) → (−1;4). (4;10) in (1;1),(1;3): r=1, s=3.
### Review day 22 (13:05), 5/5
- Polynomdivision: (5x²+x−3):(x−1): erst 5x, es bleibt 6x−3. (3x²+7x−2)/(x+1): schiefe Asymptote y=3x+4, Rest −6. (2x²−5x+1):(x−3)=2x+1, Rest 4. Basis des Raums hat genau 3 Vektoren. Schwerpunkt = ⅓ der Summe der Ecken: (12;−9;6) → (4;−3;2).
## B63-1 Der Sinussatz (day 22, story complete 11/11; exercise, exam, trainer open)
- Sinussatz, in EVERY triangle (also without right angle, where SOH-CAH-TOA does not help directly): a/sin α = b/sin β = c/sin γ = 2R. Each side stands over the sine of its GEGENWINKEL (the angle opposite). Not a·sin α = b·sin β, not a/α = b/β, not with swapped angles. Names do not matter: p opposite δ, r opposite ε → p/sin δ = r/sin ε. Sides are in the same ratio as the sines of their Gegenwinkel. (a=8, sin α=0,5, sin β=0,75: value 16, b=12.)
- Proof with the height h on side c: left h = b·sin α, right h = a·sin β; set equal b sin α = a sin β; divide → a/sin α = b/sin β. (b sin α=4, a=8 → sin β=½. b=10, α=40° → h=6,43.)
- Proof with the Umkreis (circle through all three corners, radius = Umkreisradius R): draw the diameter from a corner to the opposite point; Satz des Thales → right triangle with Hypotenuse 2R. Umfangswinkelsatz: over the same Sehne the angles on the circle are equal, so α comes again there: sin α = a/(2R) → a/sin α = 2R = DIAMETER of the Umkreis. b/sin β=26 → R=13. a=9, α=30° → 2R=18, R=9.
- Third angle: Winkelsumme 180°. γ=75°, β=2α → 3α=105°, α=35°. α=50°, γ=100° → β=30°, sin β=½. Exact: sin30=½, sin45=√2/2, sin60=√3/2, sin90=1.
- Side: b = a·sin β/sin α. c=6, γ=25°, β=100°, α=55°: b≈13,98, a≈11,63. a=6, α=45°, β=60° → b=3√6. b=10, β=40°, γ=70° → c=14,62. Buoy: AB=500 m, 62° at A, 71° at B → γ=47° opposite AB; BC opposite 62°: 500·sin62/sin47 ≈ 604 m.
- Angle: sin β = b·sin α/a, then arcsin (key sin⁻¹, Umkehrfunktion; NOT 1/sin x). Calculator shows only the acute (spitz) angle, but sin(180°−β)=sin β: 40° and 140°. So check β₂ = 180°−β₁ too. b=5, c=3, γ=35°: sin β≈0,956, β₁≈72,93°, β₂≈107,07° (α≈37,93°>0, both exist). a=7, b=4, α=65° → β=31,19°. Stumpf with sin β=0,9: 180−64,16=115,84°.
- The larger side always lies opposite the larger angle.
- β₂ possible only if something is left for the third angle: α=40°, β₁=65° → β₂=115°, γ=25°. α=70°, β₁=50° → β₂=130° falls away (70+130>180), not because obtuse is forbidden. Two triangles → ask for one more measurement. (Picture: the short side swings like a pendulum and hits the base line at B₁ and B₂.)
- Needed: a PAIR (side + its Gegenwinkel) plus one more side or angle.
- Cases: WSW / SWW (two angles, one side): unique; if the pair is missing get it by the third angle (c=8, α=50°, β=60° → γ=70° is the pair with c). SsW (two sides, angle opposite the LARGER): wanted angle is acute, exactly one triangle (a=9, b=5, α=50°). sSW (angle opposite the SMALLER): check 180°−β₁, often two (a=6, b=8, α=40°: 59° and 121°, two). SWS (two sides and the angle between) and SSS: no pair → Kosinussatz first; both unique (a=5, b=7, γ=60° → Kosinussatz for c). Immediately Sinussatz: b, β, γ.
- Final check: all angles positive, sum 180°; every side shorter than the sum of the other two (10,3,4 impossible); calculator on DEG.
- Area: h = b sin α on c → A = ½·b·c·sin α: two sides and the angle BETWEEN. 6, 5, 30° → 7,5. 8 m, 11 m, 40° → 28,28 m². Backwards: A=20, b=10, sin α≈0,8 → 20=4c, c=5. A=30, b=12, c=10 → sin α=0,5, α=30°.
### B63-1 exercise (day 23)
- Solve a/sin α = b/sin β for sin α: ·sin α, ·sin β, :b → sin α = a sin β / b (3 steps). A = ½bc sin α for b: ·2, :(c sin α) → b = 2A/(c sin α). Take off from outside to inside what stands with the unknown.
### Review day 23 (09:07), 5/5
- (x⁴ ln x)' = 4x³ ln x + x³. s=1,5t² → v(8)=24 m/s. ((2x+3)/(x+1))' = −1/(x+1)². g=3f+30, f'(2)=9 → g'(2)=27.
### Review and trainer B63-1 (day 23) – block B63-1 complete
- Trainer 3/3: a=9, α=30°, β=90° → b=18. a=13, b=5, α=85° → β=22,5°. a=9, b=14, α=30° → β=51,1° or 128,9° (both, 30+128,9<180).
- Review 5/5: bestimmt divergent = f grows over every bound (+∞) or falls under every bound (−∞). Secant of x² through (2,4),(4,16): 12/2=6. ∫ from −2 to 6 of 3 dx = 8·3 = 24. Symmetrie: cos gerade, sin and tan ungerade.
## B63-2 Der Kosinussatz (day 23, scenes 1–6)
- For two sides and the angle BETWEEN them (eingeschlossener Winkel) = case SWS; no pair side + Gegenwinkel, so no Sinussatz. Valid in every triangle, also stumpfwinklig. Left the square of the wanted side, right the other two sides and the angle between them (= Gegenwinkel of the wanted side), with MINUS:
  c² = a²+b²−2ab cos γ; b² = a²+c²−2ac cos β; a² = b²+c²−2bc cos α. Names do not matter: s² = p²+q²−2pq cos δ (δ between p and q).
- The formula gives first the square: take the root at the end. DEG mode. a=3, c=5, β=75° → b≈5,12 (tunnel, km). a=6, b=9, γ=50° → c≈6,90. a=3, b=8, γ=60° → 73−24=49, c=7. a=7, b=15, γ=60° → 13.
- Obtuse angle: cos negative, minus times minus = plus, so it is ADDED: b=4, c=7, α=110° → 9,17. a=3, b=5, γ=120° (cos=−0,5) → 34+15=49, c=7.
- γ=90°: cos=0, last term falls away → Pythagoras is a special case (9, 12 → 15). Correction term 2ab cos γ: a=4, b=5, γ=60° → c² is 20 smaller than a²+b².
- Proof: side a at the bottom, γ at C, b goes up to A. Height h from A on a. Left right triangle, hypotenuse b: h = b sin γ, floor piece x = b cos γ. Right: piece a−x, hypotenuse c: c² = h²+(a−x)² = b² sin²γ + a² − 2ab cos γ + b² cos²γ. Because sin²γ+cos²γ=1: c² = a²+b²−2ab cos γ. The −2ab cos γ comes from multiplying out (a−x)². (b=6, γ=30° → h=3, x=3√3. a=12, b=10, γ=60° → pieces 5 and 7.)
### Review day 23 (09:59), 5/5
- finite limit of Differenzenquotient → ableitbar/differenzierbar. ∫₁^b 5 dx=30 → b=7. |(−7;24)|=25. Mean of 12,7,15,6 = 10. Varianz: spread around the Mittelwert.
### B63-2 scenes 7–9 (day 23) – story complete 9/9; exercise, exam, trainer open
- SSS (three sides, no angle): cos β = (a²+c²−b²)/(2ac), cos γ = (a²+b²−c²)/(2ab), cos α by the same pattern (b²+c²−a²)/(2bc). Subtracted is always the square of the Gegenseite. Then arccos (Umkehrfunktion). Largest angle lies opposite the longest side. 5,7,8 → β=60°. 4,5,6 → cos γ=0,125, 82,8°. 7,8,9 → largest: 32/112, 73,4°.
- Sign: cos positive → spitz, zero → exactly 90°, negative → stumpf (90° to 180°), not a mistake. 7,8,13: −56/112=−0,5 → γ=120°. 2,3,4: −0,25 stumpf. 5,16,19 → 120°. Quick test with the longest side c: a²+b²−c² negative → stumpf (5,6,8: −3); 6,8,10: 90°; 5,6,7 and 7,8,9 have none.
- The rest: with one angle known there is a pair → second angle with Kosinus- or Sinussatz, third by Winkelsumme 180° (fastest). α=70°, β=48° → γ=62°. a=10, b=7, α=80° → sin β=7 sin80/10, β≈43,6°, γ≈56,4°.
- If side and angle already form a pair (c and γ) the Sinussatz is more convenient: c=9, γ=65°, β=50° → b=9 sin50/sin65≈7,61.
### Reviews day 23 (10:21, 10:37), 10/10
- x² at 5 with h=0,1: Differenzenquotient 10,1 (=2·5+h); at −3: −6+h. 2x² at 1: 4+2h. ∫₁⁴: 1 and 4 are the Grenzen. ∫₂⁶ 5t dt: Integrand 5t, Variable t. √52=2√13. Only the Nullvektor has Betrag 0. Weighted mean: 3 times 4 and 2 times 9 → 6 (not 6,5). Grades 4,5; 5; 4, average 4,75 → 5,5 needed. Streuung: first the Mittelwert.
### Trainer B63-2, reviews and exercise B98-2 day 23 (11:39–12:32) – block B63-2 complete
- Trainer 3/3: a=15, b=8, γ=60° → 13. a=11, c=8, β=145° → b=18,14. a=15, b=9, c=21 → cos γ=−0,5, γ=120°.
- Standardabweichung (by n) = about the typical distance from the Mittelwert. 9,15,17,19,10: mean 14, Quadratsumme 76, 76:5=15,2, root 3,90. 14,12,11,18,15 → √6≈2,45.
- Reviews 15/15: 1/x has slope −1/25 at x=5 and x=−5. (12/x)'=−12/x², at 2: −3. Obersumme of a falling function: LEFT edge. 3x+1 up to 2, then x²+c: stetig for c=3. x² up to 3, then mx−9: ableitbar for m=6 (heights fit too). ∫₋₁⁴(−3)dx=−15. 5 on [0,2], −2 on [2,6] → 2. (t;2t) length √45 → t=3. Unit vector of (8;−15): first component 8/17. Median also for ordered steps: 4 Anfänger, 2 Mittlere, 5 Profis → 6th of 11 = Mittlere. Modus: most frequent VALUE, several possible.
## B59-1 Additionstheoreme für Sinus, Kosinus und Tangens (day 23, story)
- sin(α+β)=sinα cosβ+cosα sinβ. sin is NOT additive: sin30+sin60≈1,37 but sin90=1 (sine never above 1). Counterexample 45°,45°: 1,41 instead of 1. With one angle 0° the wrong equation is true by chance.
- Picture on the Einheitskreis: height of the point at α+β = sin(α+β), cut in two pieces sinα cosβ and cosα sinβ. The drawing works only for spitze Winkel, the formulas hold for ALL angles (150°, 80° too).
- sin(α−β)=sinα cosβ−cosα sinβ: replace β by −β, cos(−β)=cosβ (gerade), sin(−β)=−sinβ (ungerade). sin(β−α)=−sin(α−β). (0,8·0,96−0,6·0,28=0,6)
- Exact values: split into 30°,45°,60° (sin30=cos60=½, sin45=cos45=√2/2, sin60=cos30=√3/2). sin105=sin(60+45)=sin75=sin(45+30)=(√6+√2)/4≈0,966. sin15=sin(60−45)=(√6−√2)/4≈0,2588. Rounded: sin85 from 40+45 ≈0,996.
- Kosinus turns the sign round: cos(α−β)=cosα cosβ+sinα sinβ; cos(α+β)=cosα cosβ−sinα sinβ. cos105=(√2−√6)/4.
### B59-1 scenes 5–10 (day 23) – story complete 10/10; exercise, exam, trainer open
- Kosinus again: Differenz → PLUS, Summe → MINUS. cos15=cos(45−30)=(√6+√2)/4 = sin75 (15° and 75° komplementär). cosα=0,6, sinα=0,8, cosβ=0,8, sinβ=0,6 → cos(α−β)=0,96. Typical mistake: cos(60+30) with plus gives √3/2; right √3/4−√3/4=0=cos90.
- Angles without degrees (spitz): get the missing sin/cos by sin²+cos²=1, then insert. sinα=3/5, cosβ=5/13 → cosα=4/5, sinβ=12/13: sin(α+β)=63/65, cos(α+β)=(20−36)/65=−16/65. sinα=8/17, sinβ=3/5 → sin(α+β)=77/85, cos(α−β)=84/85.
- Tangens: tan(α+β)=(tanα+tanβ)/(1−tanα tanβ); tan(α−β)=(tanα−tanβ)/(1+tanα tanβ): below the opposite sign. Derivation: sin(α+β)/cos(α+β), divide top and bottom by cosα cosβ. Not usable if cosα=0 or cosβ=0 (then tanα or tanβ does not exist). Only sin and cos known: first tan=sin/cos.
  2 and 3 → 5/(1−6)=−1. ½ and ⅓ → 1. 4 and 3, difference → 1/13. ¼ and 3/5 (spitz) → tan=1, so α+β=45°.
  tan30=√3/3, tan45=1, tan60=√3. tan105=(√3+1)/(1−√3), expand with 1+√3: (4+2√3)/(−2)=−2−√3.
- Doppelwinkel (set β=α): sin2α=2 sinα cosα. cos2α=cos²α−sin²α=1−2sin²α=2cos²α−1 (by sin²+cos²=1). sinα=3/5, cosα=4/5 → sin2α=24/25, cos2α=7/25. cosα=0,9 → 0,62 (not 2·0,9). Kosinus missing: get it first: sinα=2/3 → cosα=√5/3, sin2α=4√5/9≈0,9938. sinα=5/13 → 120/169.
- Read backwards: sin2x cosx+cos2x sinx=sin3x. sin6x cos2x−cos6x sin2x=sin4x (sign stays for Sinus). cos9x cos4x+sin9x sin4x=cos5x, cos8x cos3x−sin8x sin3x=cos11x (sign turns for Kosinus). sin50cos20−cos50sin20=sin30=½.
- Shifts: cos(φ+180°)=−cosφ; sin(φ+90°)=cosφ (insert cos180=−1, sin180=0; cos90=0, sin90=1).
- Drehstrom: three equal waves shifted by 120° each add up to 0 for every φ (cos120=cos240=−½, sin120=√3/2, sin240=−√3/2: cos(φ+120)=−½cosφ−(√3/2)sinφ, cos(φ+240)=−½cosφ+(√3/2)sinφ). Values 0,8 and −0,1 → third −0,7.
- From the "Remember" list B59-1: tan2α = 2tanα/(1−tan²α) (set β=α in the Tangens formula).
### B59-1 proof exercise (3/3), exam passed (20/20) (day 23) – trainer open
- Tangens derivation in steps: (sinα cosβ+cosα sinβ)/(cosα cosβ−sinα sinβ) → top and bottom divided by cosα cosβ → kürzen: (sinα/cosα+sinβ/cosβ)/(1−(sinα/cosα)(sinβ/cosβ)) → (tanα+tanβ)/(1−tanα tanβ).
- cos105 in steps: 105=60+45 → cos60cos45−sin60sin45 → ½·√2/2−√3/2·√2/2 → (√2−√6)/4.
- cos2α: put α for β: cosα cosα−sinα sinα = cos²α−sin²α; cos²α=1−sin²α inserted: 1−2sin²α. Traps: 2cosα (the 2 must not come to the front); cos²α+sin²α would always be 1.
- Exam: tan75=2+√3, cos75=(√6−√2)/4. tanα=tanβ=2 → −4/3. cos3x cos2x+sin3x sin2x=cos x. sin6x cosx+cos6x sinx=sin7x. sinα=3/5, cosβ=5/13 (spitz): tan(α+β)=−63/16. sinφ+sin(φ+120°)+sin(φ+240°)=0. The Einheitskreis derivation is for 0°–90°, but the theorems hold for all angles.
### Explain B34-3, repetition B68-1 (day 23)
- f'(x): read «f Strich von x», Steigung der Tangente at x, and f' is itself a function. Tangente: Gerade that touches the graph at a place and has the same Steigung there.
- Mitte of A(−4|1), B(4|11): (0|6); A(−4|1), B(2|9): (−1|5); A(−3|4), B(3|12): (0|8). Add and halve, never subtract.
### Trainer B59-1 (3/3) (day 23) – block B59-1 complete
- sin(45°+60°)=0,9659. tanα=2, tanβ=5 → tan(α+β)=−7/9. sinα=5/7, cosβ=2/5 (spitz) → cosα=√24/7, sinβ=√21/5 → cos(α+β)=−0,3747.
## B61-1 Goniometrische Gleichungen, "Die Uhr mit den vielen Runden" (days 23–24, scenes 1–2)
- Hauptwert = the one value that arcsin, arccos or arctan gives. The calculator shows only this one; all further solutions you must find yourself. Goal: find the Hauptwert with arcsin/arccos/arctan.
- sin z=0,8 → arcsin0,8≈0,927. sin z=0,6 → 0,64 (calculator on RAD, otherwise it shows 36,87). cos z=0,4 → arccos0,4≈1,159, one solution, there are more.
- Zwilling beim Sinus: z2=π−z1 (both equally far from π/2, same height). sin z=0,8: z2=π−0,927≈2,214. Exact: sin(π/6)=½, sin(π/4)=√2/2, sin(π/3)=√3/2, twin also π−z1. Between π and 2π the Sinus is negative.
### B61-1 scenes 3–8 (day 24) – story complete 8/8; exercise, exam and trainer open
(The block's real title is "Grundgleichungen: sin z = c, cos z = c, tan z = c"; the title "Goniometrische Gleichungen" in my heading above was my own wording.)
- Sinus twin exact: sin z=½: π/6 and 5π/6. sin z=0,6: 0,6435 and 2,50. sin z=√2/2: 45° and 135° (315° is wrong, Sinus negative there).
- Zwilling beim Kosinus: z2=2π−z1 (in degrees 360°−z1; the curve is mirrored at π). cos z=½: π/3, 5π/3. cos z=−0,5: 2π/3, 4π/3 (120°, 240°). cos z=0,3: 1,266 and 5,017. cos z=0,8: 0,6435 and 5,64. 135° → 225°. π−z1 is only for the Sinus.
- Tangens: no twin; period π (180°), one solution per period: z1, then z1+π. tan z=1,423: 54,9°, 234,9°. tan z=2: 1,107 and 4,249. tan z=4: 1,326 and 4,47. 30° → 210°.
- Steigungswinkel: tanα = Steigung (12 % → tanα=0,12 → 6,8°; 8 % → 4,6°), calculator on DEG, key tan⁻¹. Sonnenwinkel: tanα=Höhe/Schatten (2 m, 5 m → arctan0,4≈21,8°; tree 8 m, shadow 10 m → tanα=8/10). For an acute angle in a triangle the Hauptwert is enough.
- Without an interval: infinitely many solutions (if solvable). Sinus and Kosinus: z1+2kπ or z2+2kπ (k·360°); Tangens: z1+kπ (k·180°); k∈Z = any whole number, also negative. sin z=0,8: 0,927+2kπ or 2,214+2kπ; k=1 → 7,210. cos, 100°, k=2 → 820°. sin, 40°, twin 140°, k=−1 → −220°. tan z=1: 45°, k=−1 → −135°.
- Counting: |c|<1 → sin z=c and cos z=c have exactly 2 solutions per period 2π (a negative c changes nothing); Tangens 1 per period π. cos z=0,4 in [0,6π): 3·2=6. cos z=0,7 in [0,8π): 8. sin z=−0,6 in [0,10π): 10. tan z=5 in [0,3π): 3. tan z=−3 in [0,6π): 6.
- |sin z|≤1, |cos z|≤1: |c|>1 → no solution. tan z=c has a solution for every real c. Largest c for the Sinus: 1 (at z=90°). First divide: 3cos z=−2 → −2/3, solvable; 5sin z=7 (1,4), 2cos z=−3 (−1,5), 4sin z=5 (1,25) → no solution.
### Review day 24 (09:15), 5/5
- (∛x)'=⅓x^(−2/3); (e^x+x²)'=e^x+2x; (x⁹−3x⁴)'=9x⁸−12x³. Deviations from the Mittelwert add up to 0: −3; 1,5; −0,5; x → x=2. n=9, Quadratsumme 50: s²=50/8=6,25, s=2,5.
### B61-1 exercise (3/3), exam passed (18/18), trainer (3/3) (day 24) – block B61-1 complete
- Exercise "Find the mistake", always the same mistake: only the Hauptwert written, second solution in [0,2π) missing. 2cos x=2·√2/2 → cos x=√2/2 → x=π/4 or 7π/4. 4cos x=4·½ → π/3 or 5π/3. 2tan x=2 → tan x=1 → π/4 or 5π/4 (x1+π).
- Exam numbers (3 decimals, rad): sin z=0,9: 1,120; 2,022. sin z=0,7: 0,775; 2,366. tan z=3,5: 1,292; 4,434. cos z=−0,4: 1,982; 4,301 (arccos of a negative number is already between π/2 and π, twin 2π−z1). sin z=√3/2: π/3, 2π/3, 7π/3 fit, 4π/3 does not. tan z=1,423: negative solution 54,9°−180°=−125,1°. sin z=0,3 in [0,4π): 4 solutions. cos z=−0,5 all: 2π/3+2kπ or 4π/3+2kπ.
- Trainer: cos z=0,2: 1,369; 4,914. sin z=0,1: 0,100; 3,041.
### Review day 24 (10:23), 5/5
- Constant function: waagrechte Gerade, slope 0. Tangent through (4|1) and (6|7): f'(4)=6/2=3. More strips → difference Obersumme/Untersumme gets smaller. A "at least 4" on 1–8: not A={1,2,3}. Deviation = value − mean: 4,2−7=−2,8.
### Review day 24 (10:34), 5/5
- Derivative 0 everywhere: constant like y=√5. f(5)=2, f'(5)=−3: height 2 at x=5, falling. More strips: U rises, O sinks, U≤O (U4=3,2, O4=4,0 → U8=3,4, O8=3,8 possible). Event and Gegenereignis cover everything without overlap: "mindestens 4" / "höchstens 3". 3, 5, 10: mean 6, sum of squares 9+1+16=26.
### Repetition B68-2 day 24 (10:40, guess then calculate), 3/3
- Drone 40 m east, 20 m north, 50 m up: √(1600+400+2500)=√4500≈67,1 m; the Luftlinie is longer than the longest part, shorter than all together. A(−4|5|4), B(6|2|0): (10;−3;−4) → √125≈11,2. A(1|2|4), B(−4|−1|−1): (−5;−3;−5) → √59≈7,7.
## B61-2 trig(ax + b) = c: Substitution, Rücksubstitution, Intervall (day 24, story complete 8/8 + 5/5; exercise and exam still open)
- Substitution: replace the whole argument ax+b by z. Rücksubstitution: x=(z−b)/a (first subtract b, then divide everything by a). sin(2x+40°)=1 → z=90° → x=25°. cos z=1 at z=0°: cos(3x−30°)=1 → x=10°.
- Period in x: sin(ax+b), cos(ax+b): 2π/a (360°/a); tan(ax+b): π/a. The shift b changes nothing. sin 3x: 2π/3; cos(5x+2): 2π/5; sin(5x+20°): 72°; tan 5x: π/5. Period π/3 for cos(ax) → a=6.
- Steps: 1) isolate the function (5cos(3x)=1 → cos(3x)=0,2; 2cos(2x−π)−√2=0 → cos=√2/2). 2) z1 = Hauptwert (arcsin, arccos, arctan or exact value). 3) twin z2 FIRST in z: Sinus 180°−z1 (π−z1), Kosinus 360°−z1 (2π−z1) or also −z1 (one round earlier); Tangens has only one basic solution. 4) back to x for both. 5) add the period in x (+k·2π/a, Tangens +k·π/a). 6) keep only what lies in the interval: same denominator (π=18π/18, π/2=9π/18) or decimals; larger than the right limit falls away.
- Factor 4, Kosinus: x2=(2π−z1)/4=π/2−z1/4 (divide the 2π too).
- Exact: sin30°=1/2, sin45°=√2/2, sin60°=√3/2.
- sin(3x)=0,5 in [0,π]: π/18, 5π/18, 13π/18, 17π/18 (four; period 12π/18).
- sin(3x+15°)=√2/2: x=10°+k·120° or 40°+k·120°; in 0°–180°: 10°, 40°, 130°, 160°.
- sin(2x+10°)=1/2 in [0°,180°): 10°; 70°. cos(4x)=1/2 in [0°,90°): 15°; 75°. cos(2x)=1/2 in [0°,360°): 30°, 150°, 210°, 330°. 2sin(2x−60°)−1=0 in [0°,180°): 45°; 105°. Basic 20° and 50°, period 90°, in [0°,180°]: largest 140°.
- 5cos(3x)=1 in [0,π/2]: x1≈0,4565; x2≈1,6379 >1,5708 falls away. 4cos(2x)=1 in [0,π): 0,66; 2,48. 3sin(2x)=2 in [0,1]: 0,36 (1,21 outside).
- cos(2x−π)=√2/2: u=π/4 → 5π/8; u=−π/4 → 3π/8; plus kπ. cos(3x−90°)=1/2 with z=−60° → x=10°.
- cos(2x+1)=0,3: z1≈1,2661, z2≈5,0171 → x≈0,1331; 2,0085. tan(2x−1)=3: z0≈1,2490 → x0≈1,1245. tan(4x+2)=c: x0=(z0−2)/4. sin(3x−1)=0,4: x1≈0,47. tan(3x+2)=5: x0≈−0,209 negative → plus π/3 → 0,84 (smallest positive).
- Number of solutions in [0,2π) without calculating: z=ax runs through a periods. For 0<|c|<1: sin(ax)=c and cos(ax)=c have 2a solutions (a=1,2,3,…). cos 2x=0,6: 4; cos 5x=0,1: 10; sin 6x=−0,3: 12. tan(4x)=2: z runs 0 to 8π = 8 Tangens periods, 8 solutions (1 each).
### Reviews day 24 (10:59, 11:20, 11:38), 15/15
- f=2x⁴−5x+1: f'(−1)=−13. ((2+h)³−8)/h=12+6h+h². f=12√x: f'=6/√x, f'(9)=2. (2cos x−sin x)'=−2sin x−cos x. f=x⁴−3x²: f''=12x²−6.
- μ known for sure (500 g) → divide by n (8), not n−1. s=1,5 m → variance 2,25 m². 48,50,52: sum of squares 8; 1,3,8: 26, B spreads more; size of the values does not matter.
- 14 of 40 win: Niete 0,65. Dice: opposite of "mindestens 3" = "höchstens 2". Cards 1–12 "gerade oder durch 3 teilbar": 6+4−2=8 → 2/3. O_3 for x² on [0,3]: 1+4+9=14.
- B61-2 end page: the periods 2π/a and π/a hold for a>0. In the interval: add OR SUBTRACT the period until the limits are passed. At the end check each solution with a Probe.
### B61-2 exercise (2/3), exam passed (18/18), trainer (3/3) (day 24) – block B61-2 complete
- Order of lines: sin z=c with z=ax+b → z1 → z2 (Sinus 180°−z1) → x1=(z1−b)/a → x2 → period 360°/a. Traps: 60°/2+30° (first remove the 30°, then divide all); 360°−z1 is right only for Kosinus; period 3·360° (factor 3 swings faster, the period gets SHORTER).
- sin(2x−30°)=√3/2: 45°, 75°, plus k·180°. sin(3x−30°)=√3/2: 30°, 50°, plus k·120°. sin(3x−15°)=√2/2: 20°, 50°, plus k·120°.
- Exam: sin(2x+40°)=1 in [180°,360°): 25°+180°=205°. tan(2x+3)=−1: x0=(−π/4−3)/2≈−1,8927. sin(3x)=0,1 in [0,2π/3): 0,0334; 1,0138. cos(2x)=c: x2=π−z1/2. cos(2x−2)=0,4: 1,5796; 3,5620. sin(4x)=0,3 in [0,2π): 8 solutions. sin(3x)=0,5 in [0,π/2]: only π/18, 5π/18. Period cos(4x+1): π/2; tan(3x+1): π/3; 2cos(2x−π)=√2: π.
- Trainer: period sin(5x−1): 2π/5. tan(3x+2)=4: x0≈−0,2247. sin(5x)=−0,7 in [0,2π): 10 solutions.
### Explain B59-1, review day 24 (12:29), 5/5
- Einheitskreis: with it the Additionstheoreme are derived geometrically for spitze Winkel. tan(α±β) needs cosα≠0 and cosβ≠0.
- Dirichlet on [2;7]: every O=5. Dice "gerade oder durch 3 teilbar": 1/2+1/3 counts the 6 twice → 2/3. ∫ from 1 to 3 of (3x²+2x)dx=34. P(A)=0,7, P(B)=0,5, P(A∪B)=0,9 → P(A∩B)=0,3. P(B)=0,7, P(A∩B)=0,3 → P(not A and B)=0,4.

## B69-1 Das Skalarprodukt: zwei Formen, ein Wert (day 24, story complete 9/9; exam still open) – see also B67-3
- Skalarprodukt = a number, not an arrow. Koordinatenform: a·b = a₁b₁+a₂b₂ (Ebene), +a₃b₃ (Raum). Both vectors need the same number of Komponenten (Ebene with Raum does not work, a partner is missing); a 0 as Komponente does no harm. (4;1;6)·(−1;0;3)=14; (−3;2;5)·(4;−1;2)=−4.
- Orthogonal (senkrecht) exactly when a·b=0; lengths play no role. (1;3)·(−6;2)=0. Missing Komponente: set 0 and solve: (5;k)·(2;−5)=10−5k=0, k=2. Another value required → on the right side: (4;−3)·(x;2)=14: 4x−6=14, x=5. (−2;x;1)·(3;4;2)=12 → x=4.
- Triangle, right angle at B: both vectors start at B, BA·BC=0. A(1|2),B(4|1),C(5|y): (−3;1)·(1;y−1)=y−4=0, y=4. A(2|0),B(4|3),C(7|y): (−2;−3)·(3;y−3)=3−3y=0, y=1.
- Trigonometrische Form: a·b=|a||b|cos φ, φ = Zwischenwinkel. Picture: only the part of b in the direction of a counts (Schatten, |b|·cos φ), times the length of a. |a|=5,|b|=3,60°: 7,5. 4 and 2,5, 50°: ≈6,43. Backwards: a·b=14,|a|=4,60° → |b|=7. If one is the Nullvektor, the product is 0.
- Values: cos0°=1, cos60°=1/2, cos90°=0, cos120°=−1/2, cos180°=−1.
- Sign: positive = spitz, 0 = 90°, negative = stumpf (Schatten points against a). 6, 7, 120° → −21. Negative does not mean near 180°: |a|=5,|b|=10,a·b=−1: cos=−0,02 → just above 90°.
- Largest value |a||b| at 0° (same direction), smallest −|a||b| at 180° (entgegengesetzt), not 0. |a|=7,|b|=3: smallest −21. |a|=3,|b|=4,a·b=−12: entgegengesetzt. |a|=5,|b|=4,a·b=20: 0°.
- Winkel: cos φ=a·b/(|a||b|), then cos⁻¹; φ always between 0° and 180°. Length = root of the sum of the squares. (1;2;3),(−7;8;9): 36/(√14·√194)≈0,691 → 46,3°. (1;0),(1;1): 45°. (1;2;2),(2;−1;2): 4/9 → 63,6°. a·b=−9, lengths 3 and 6: 120°. a·b=−10, lengths 4 and 5: cos=−1/2.
- a·a=|a|²≥0, so |a|=√(a·a); 0 only for the Nullvektor; a·0→=0 always. (3;4;−2): √29≈5,39. (2;1;−2): 3. (6;−2;3): 7.
- Rules: a·b=b·a (kommutativ); (ra)·b=r(a·b)=a·(rb); a·(b+c)=a·b+a·c (Distributivgesetz). a·b=5,a·c=2: a·(b−3c)=−1. a·b=3,a·c=4: a·(2b+c)=10. a·b=−2,a·c=5: a·(3b−c)=−11.
- Two brackets: (a−b)·(a−b)=|a|²−2a·b+|b|²; with plus: +2a·b. (a+b)·(a−b)=|a|²−|b|². Square the lengths! |a|=2,|b|=3,a·b=5: (a−2b)·(3a+b)=3·4−5·5−2·9=−31. |a|=3,|b|=2,a·b=−1: (a−b)·(a−b)=9+2+4=15 (−2·(−1)=+2).
### Repetition B102-1 (guess then calculate, 3/3), B69-1 exercise (3/3) and exam passed (18/19) (day 24) – trainer still open
- Birthday months: 6 people, at least two in the same month: 1−(12·11·10·9·8·7)/12⁶ ≈ 77,7 % (6 people already make 15 pairs); 5 people: 61,8 % (10 pairs). At least one six in 9 throws: 1−(5/6)⁹ ≈ 80,6 %. "Mindestens ein" → the Gegenereignis is nearly always the shortest way.
- Angle, estimate first by the sign (positive spitz, negative stumpf, 0 right angle), then calculate: (−4;−1;−2),(−3;0;5): 2/(√21·√34) → 85,7°. (−1;4;−4),(−1;3;3): 1/(√33·√19) → 87,7°. (−2;1;2),(1;2;5): 10/(3·√30) → 52,5°.
- Exam: (4;1),(1;−2) → 77,5°; (2;−8;−1),(8;−3;5) → 64,8°; |a|=5,|b|=1,120° → −2,5; a·b=4,a·c=−1: a·(b+2c)=2; (2;k)⊥(3;−1): k=6.
- Orthogonal with k as the first Komponente: (1;−6) and (k;3): 1·k−18=0, k=18. (−6;6) and (k;2): −6k+12=0, k=2.
### Trainer B69-1 (3/3) (day 25) – block B69-1 complete
- Angle in the plane: (−1;1),(1;−2): −3/√10 → 161,57°. In space: (−4;−3;−2),(−6;6;−2): 10/(√29·√76) → 77,70°.
### Reviews day 25 (09:09, 09:37, 09:55), 15/15
- s(t)=1,5t² → v(t)=s'(t)=3t, v(8)=24 m/s. Scheitel of x²−8x+3: y'=2x−8=0 → x=4. f=¼x⁸ → 2x⁷, f'(−1)=−2. k=2f+g: k'(3)=2·4+(−9)=−1. −2x⁵ → −10x⁴. 7x−2x⁴ → 7−8x³.
- (u·v)'(3)=u'v+uv'=5·4+2·(−1)=18 (not u'·v'). x²·x⁴ → 6x⁵ (check: x⁶).
- Sinussatz: every side over the sine of the opposite angle. a=8, sin α=0,5, sin β=0,75: 16·0,75, b=12.
- Biquadratisch: only x⁴, x² and a constant; 3x⁴=7x²−2 is (order it first), x⁴+2x−3=0 is not.
- √(2x+10) defined for x≥−5; √(12−3x) for x≤4.
## B70-1 Winkel aus Skalarprodukt und Beträgen (day 25, story complete 7/7; exercise, exam, trainer open)
- Skalarprodukt: multiply components in pairs and add: a₁b₁+a₂b₂(+a₃b₃). Not crosswise. (2;3)·(4;−1)=5; (3;2)·(1;4)=11; (4;−2;1)·(−3;5;6)=−16; (−2;3)·(5;−4)=−22.
- Betrag = length = root of the sum of the squares, in space the third component goes under the root too; just adding the components is wrong. (2;3): √13; (−2;1;5): √30≈5,48; (8;−1;4): 9.
- Winkelformel: cos φ = a·b/(|a|·|b|). Top Skalarprodukt, bottom the PRODUCT of the Beträge (not the sum): (0;3;4),(2;−1;2): 5·3=15.
- Four steps: Skalarprodukt, Beträge, einsetzen, cos⁻¹ (= arccos, always gives an angle between 0° and 180°). φ is between the arrows when both start at the same point.
- (1;2),(3;1): 5/√50=1/√2 → exactly 45°. (3;2),(1;4): 11/(√13·√17)≈0,740 → 42,3°. (2;5),(3;1): 11/(√29·√10)≈0,646 → 49,8°. a·b=7, lengths 4 and 5: 0,35 → 69,5°.
- Sign: a·b>0 spitz (<90°), =0 right angle, <0 stumpf (>90°). (1;−2;4),(3;0;−1): −1 → 94,0°. Stumpf for (k;1),(2;−6): 2k−6<0, so k=2 works, k=3 gives 0 = right angle.
- Minus in front of the cosine: 180° minus the acute angle. cos30°=√3/2 → cos150°=−√3/2. cos40°≈0,766 → −0,766 belongs to 140°.
- Right angle: Skalarprodukt 0, then φ=90° without calculating Beträge ((3;−9),(6;2): 18−18). In the plane: swap components, change one sign: (1;2),(2;−1).
- Missing k: set the Skalarprodukt = 0. (k;1;2),(3;4;1): 3k+6=0, k=−2. (2;k),(3;−6): 6−6k=0, k=1. (5;k;−2),(2;−3;−1): 10−3k+2=0, k=4.
- Rearranged: a·b=|a|·|b|·cos φ. 4, 2, 120° → −4 (60° → +4). 6, 2, 150° → −10,4.
- Ungleichung von Cauchy-Schwarz: |a·b| ≤ |a|·|b|: the numerator is never greater than the denominator, so the cosine always lies between −1 and 1. cos φ=1,3 shows a calculation mistake. |a|=3,|b|=5: 16 impossible, −15 and 0 possible.
- Grenzfall: formula only if both vectors are not the Nullvektor (Betrag 0 → 0 in the denominator, and it has no direction). Single zeros do no harm: (0;0;1),(1;0;0) → 90°.
### B70-1 exercise (3/3), exam passed (19/19) (day 25) – trainer still open
- Find the mistake: the denominator is the product of the Beträge. (5;12),(3;4): 63/(13·5)=63/65, not 63/(13+5). A cosine of 7/2 cannot be right.
- Every component with its sign: (6;−1;1)·(1;4;2)=6−4+2=4.
- Exam examples: (1;1),(−1;0) → 135°. (−1;−4),(−3;4): −13/(√17·5) → 129,1°. (3;4),(4;3): 24/25=0,96. (2;3),(4;−1) → 70,3°. (1;−3;2),(0;2;4) → 83,1°. (−2;1;5),(4;0;−3) → 147,1°. (1;6),(k;4) orthogonal: k=−24.
### Review day 25 (11:00), 5/5
- Produktregel: (2x+5)(x−1) → 2(x−1)+(2x+5)·1 = 4x+3. Height on c: h = b·sin α (10·sin 40°≈6,43).
- √(x+4)+2=7: isolate first, √(x+4)=5, x=21, Probe. Replacing x² by z is called Substitution.
- Die: "durch 3 teilbar" and "gerade": 1/3·1/2=1/6=P({6}), so independent.
### Explain B61-1, trainer B70-1 (3/3), reviews day 25 (11:19, 11:32, 12:01, 12:26), 20/20 – block B70-1 complete
- arcsin = Umkehrfunktion des Sinus, gives the Hauptwert z1 with sin z1=c. Periode = length after which the function repeats: 2π Sinus and Kosinus, π Tangens.
- Trainer: |(0;2;−4)|=√20≈4,472. (−1;1),(1;4) → 59,04°. (2;4;−2),(0;4;0) → 35,26°.
- (u/v)'=(u'v−uv')/v²: u=2, u'=3, v=4, v'=5 → 1/8 (wrong order gives −1/8). (5x+1)/(x+2): y'=9/(x+2)², y'(1)=1. (10/x)'=−10/x².
- x⁴=36x²: factor out, never divide by x² (x=0 would be lost): −6; 0; 6. x⁴−29x²+100=0 → ±2, ±5. √(x+6)=−x: candidates 3, −2; Probe → −2 (negative candidates are not always wrong).
- Unabhängig? Take P(A∩B) directly from the common results, then compare with P(A)·P(B); works with loaded dice too. {4,5,6},{2,4,6}: 1/3≠1/4, abhängig.
- α=70°, β2=130° falls away, because the sum is over 180°. Additionsverfahren: coefficients to the kgV: 4 and −12 → first equation times 3.
## B73-1 Parameterform, Richtungsvektor und Steigung (day 25, story complete 10/10 and last questions; exercise, exam, trainer open)
- Direction between two points: Ziel minus Start, AB=B−A. A(−3|2), B(1|3): (4;1). A(1|1), B(4|7): (3;6). Backwards: B=A+AB: (−1|4)+(3;−6)=(2|−2).
- Parameterform: x=a+λ·u. a = Stützvektor (Ortsvektor from the Ursprung to a point of the line), u = Richtungsvektor (along the line), λ = Parameter. Each λ gives exactly one point. Line through A and B: x=a+λ·AB; λ=0 is A, λ=1 is B, negative λ = backwards from A. A(2|−1), B(5|3), λ=2: (8|7).
- Punktprobe: put the point in, calculate λ from each line. Same λ: on the line. Different λ: not on it. g: (−3;2)+λ(4;1): C(−5|1,5) λ=−1/2; D(5|4) λ=2, both on g. Find points: put in numbers, λ=3 → (9|5).
- Cut with the y-Achse: set x=0, get λ, then y. (4;−1)+λ(−2;3): λ=2, y=5. P(10|−10) there: λ=−3.
- Not eindeutig: any point of the line may be Stützpunkt, any multiple of u (not 0 times) may be the direction. u must not be the Nullvektor. (6;−9) ~ (−2;3) (factor −1/3). (5;−2) ~ (t;6): factor −3, t=−15. Same line? 1) directions multiples, 2) Stützpunkt of one lies on the other: (0;1)+λ(2;3) = (4;7)+λ(−4;−6).
- In space the same form, with a third row for the height.
- Steigung m=u_y/u_x (u_x≠0). (4;1): 1/4. (2;−6): −3. (−4;6): −1,5. Right and down = negative. Slope → direction: denominator on top, numerator below: −5/4 → (4;−5); 2 → (1;2). m=0,4, (10;y): y=4.
- Parameterform → function: m=u_y/u_x, then Punktsteigungsform y−y0=m(x−x0). (2;5)+λ(2;8): m=4, y−5=4(x−2), y=4x−3. (3;1)+λ(2;−4): y=−2x+7. (1;1)+λ(1;−3): y=−3x+4.
- Function → Parameterform: x=0 gives the Stützpunkt (0|n), m gives the direction. y=4x−3: (0;−3)+λ(1;4). y=−½x+3: (0;3)+λ(2;−1).
- Parallel lines: same slope, same direction, another Stützpunkt. Parallel through (6|1): (6;1)+t(1;4). The name of the parameter (λ, t) does not matter.
- Slope from two points: m=(yB−yA)/(xB−xA). A(1|2), B(5|5): 3/4. Then put a point into y=mx+q: 2=0,75·1+q, q=1,25 = place on the y-Achse; q is also called n or t. m=2 through (3|1): q=−5.
- Angle with the x-Achse: tan α=m (Gegenkathete/Ankathete in the Steigungsdreieck), α=tan⁻¹(m), Arkustangens, calculator on DEG. 0,75 → 36,9°; 0,5 → 26,6°; 1,5 → 56,3°. m=1 is 45°, smaller slope = smaller angle. Falling line: use the Betrag: m=−2 → 63,4°, downwards. 30° → m≈0,58. tan α=1,2: 5 to the right, 6 up.
- u_x=0, e.g. (0;5): parallel to the y-Achse, NO slope m (division by zero), e.g. through (3|−1),(3|6). u_y=0, e.g. (4;0): parallel to the x-Achse, slope 0 (exists).

### B73-1 exercise (3/3), exam passed (18/18) (day 25) – trainer still open
- To the form y=mx+q in 2 steps: 1) ausmultiplizieren, 2) move the number: y−2=−4(x−1) → y−2=−4x+4 → y=−4x+6. y−6=−2(x+1) → y=−2x+4. y+2=−4(x−1) → y=−4x+2. Then the slope can be read directly.
- Exam examples: (−4;−2)+λ(2;−6): m=−3, n=−14. (1;2)+λ(2;3): y=1,5x+0,5. P(−7|−11) on (1;−5)+λ(−4;−3): λ=2 in both lines. Parallel to y=−2x+5 through (1|4): (1;4)+t(1;−2). y=3x−2: (0;−2)+t(1;3).
### Repetition B102-2 (3/3), review day 25 (12:58), 5/5
- Proof A, B unabhängig → A, B̄ unabhängig, reasons: P(A)=P(A∩B)+P(A∩B̄) (two parts, no overlap, so ADD, not multiply); solve for P(A∩B̄); put in the Unabhängigkeit; P(A) ausklammern; 1−P(B)=P(B̄). Wrong: P(A)−P(B) (only the part of B inside A is subtracted). In the same way for Ā and B, and Ā and B̄.
- z²−4z+9=0: under the root (p/2)²−q = 4−9 = −5 → no real solution. (x²−5)·√x: Produktregel, both factors contain x.
### Trainer B73-1 (3/3) (day 25) – block B73-1 complete
- A(−3|0), B(−1|1): m=1/2. (−2;0)+λ(3;9): m=3, n=0−3·(−2)=6. (3;1)+λ(2;−4): y=−2x+7, n=7.

## B73-2 Normalenform, Normalenvektor und Koordinatenform, "Das Laserschwert im Labor" (day 25, story complete 6/6; exercise, exam, trainer open)
- Normalenvektor n = vector that stands senkrecht on the line. From the direction (d1;d2): swap the components and change ONE sign: (d2;−d1) (turns the arrow by 90°). (2;3) → (3;−2), check with Skalarprodukt 2·3+3·(−2)=0. (4;1) → (1;−4). Also −n and every other multiple except the zero vector is senkrecht.
- Missing component: direction (−3;5), n=(10;k): −30+5k=0, k=6 (= 2·(5;3)).
- Normalenform: n·(x−p)=0. P = Aufpunkt (Stützpunkt). Why 0: if X lies on the line, x−p points along the line, so it is senkrecht to n.
- Punktprobe: n·(q−p)=0 → Q is on the line; any other value → not. P(3|1), n=(2;1), Q(1|4): (−2;3) → −4+3=−1, not on it.
- Koordinatenform: ax+by=c with n=(a;b), c=a·x0+b·y0 (put P in). P(2|3), n=(−1;1): −x+y=1. P(3|4), n=(−4;1): c=−8. P(−2|5), n=(3;2): c=4. Punktprobe here: put x and y in and compare both sides. P(4|k) on 3x−2y=16: 12−2k=16, k=−2.
- From two points A(x1|y1), B(x2|y2): n=(y2−y1; −(x2−x1)), then put A in for c, check with B. A(1|2), B(4|−1): d=(3;−3), n=(−3;−3), −3x−3y=−9; the whole equation may be divided by a number: x+y=3. A(1|3), B(4|5): 2x−3y=−7.
- Reading ax+by=c: the numbers before x and y are the NORMALENVEKTOR (a;b), not the direction. Direction (b;−a). Slope m=−a/b if b≠0 (mind the minus). 2x+5y=10: n=(2;5), direction (5;−2), m=−2/5. 3x−2y=−1: m=3/2. 5x+2y=8: m=−2,5.
- To y=mx+q: solve for y, divide EVERY term. 2x+5y=10 → 5y=−2x+10 → y=−(2/5)x+2. −6x+3y=12 → 3y=6x+12 → y=2x+4. 3x−4y=20 → −4y=−3x+20 → y=(3/4)x−5.
- Parameterform → Koordinatenform: normal from the direction, put the Stützpunkt in. (4;1)+t(1;5): n=(5;−1), 5·4−1·1=19, 5x−y=19. (2;−1)+t(3;4): 4x−3y=11.
- Koordinatenform → Parameterform: x=0 gives a point, direction (b;−a). 3x+4y=12: (0|3), (0;3)+t(4;−3).
- Function → Koordinatenform: x and y on one side. y=5x+2 → −5x+y=2, n=(−5;1). y=−3x+4 → 3x+y=4, n=(3;1).
- Slope from n: first make the direction, then divide. n=(6;−2): direction (−2;−6), m=3. n=(8;4): direction (4;−8), m=−2 (0,5 would be the slope of the normal itself).
- In space (R³): infinitely many directions are senkrecht to a line, they form a whole Ebene. So no unique Normalenvektor and NO Normalenform for a line in space, only in the plane (R²). Direction (0,0,1): (1,0,0) and (0,1,0) are both senkrecht and not multiples of each other.

### Reviews day 25 (13:32, 13:42, 14:11), 15/15
- P(A)=0,6, P(B)=0,3, P(A∪B)=0,8: Schnitt = 0,6+0,3−0,8=0,1, product 0,18, not equal → abhängig. Storks and births: a relation in numbers does not prove a cause, a third thing (size of the village) can be behind both.
- Same coefficient with the same sign → subtract the equations; opposite sign → add. Three equations with 3x, 4x, 6x: kgV 12, multiply 4x by 3. II'−I': 6z−(−2z)=8z. Multiply every term, also the right side.
- Fraction bar acts like a bracket: (2x+6)/4=x−1 → 2x+6=4x−4 → x=5. x/3−2=5 times 3: x−6=15, x=21. Squaring both sides can change the Lösungsmenge: x=−1 → x²=1 has two solutions.
### B73-2 exercise (3/3), exam passed (18/18) (day 26) – trainer still open
- Parameterform → Koordinatenform in 4 lines: 1) n: swap the components, change ONE sign; 2) Normalenform n·(x−p)=0; 3) Skalarprodukt ausrechnen: ax+by−(a·x0+b·y0)=0; 4) move the number to the right side (sign changes). Probe: put the Stützpunkt in. (−5;4)+λ(−1;5): n=(5;1), 5x+y=−21. (1;2)+λ(1;3): n=(3;−1), 3x−y=1. (6;−1)+λ(−2;−3): n=(−3;2), −3x+2y=−20.
- Typical mistakes: Richtungsvektor put into the Normalenform instead of the Normalenvektor; wrong sign in n (check: Skalarprodukt with the direction must be 0); sign of the number not changed when moving it.
- Exam examples: (−4;5)+t(4;1): x−4y=−24. y=2x+1: n=(−2;1). 2x+5y=10: (0;2)+t(5;−2). −4x−2y=2: m=−2. P(−4|−5), n=(−2;5): c=−17. A(−1|3), B(0|−1), n=(−4;−1): −4x−y=1, m=−4.
### Reviews day 26 (09:11, 09:33), 10/10; explain B73-1; repetition B05-1 (3/3)
- sin z=0,6: Hauptwert 0,64 in Bogenmass (calculator on RAD; on DEG it shows 36,87).
- sin60°+sin30°≈1,37 but sin90°=1: the sine of a sum is not the sum of the sines.
- Sinussatz c=6, γ=25°, β=100°: α=55°, a=6·sin55°/sin25°≈11,63.
- √(x+9)=x−3: x=0 or 7, Probe leaves 7. (x+1)/(x²−16): ±4 excluded, the numerator does not matter.
- Biquadratisch: z=x², two brackets, read z, back to x²=…, roots with ±. x⁴−29x²+100=0: z=4 or 25, x=±2, ±5. x⁴−25x²+144=0: ±3, ±4. x⁴−34x²+225=0: ±3, ±5. Two positive z give four solutions for x.
### Trainer B73-2 (3/3) (day 26) – block B73-2 complete
- P(−2|−2), n=(−1;−5): c=2+10=12. −2x+y=3: m=2. A(−3|5), B(1|0), n=(−5;−4): c=−5, m=−5/4.
### Reviews day 26 (10:04, 10:22, 10:44, 11:20), 20/20; repetition B05-3 (3/3); explain B70-1
- sin(α+β)≠sinα+sinβ, counterexample 45° and 45° (1 against 1,41); if one angle is 0° it is true by chance. The Summenformel holds for all angles, also 150° and 80°. sin(β−α)=−sin(α−β).
- a/sin α = 2R. Kosinussatz: a=6, b=9, γ=50°: c≈6,90 (do not forget the root); b=4, c=7, α=110°: cos negative, so it is added, a≈9,17. Correction part 2ab·cos γ (4, 5, 60°: 20); at 90° it is 0.
- Bruchgleichung: isolate the fraction, then times denominator (allowed because the value that makes it 0 is excluded), then solve. 54/(x−5)−3=6: x=11. 3+24/x=6: x=8. −2−36/x=2: x=−9. 15/(x+2)−1=4: x=1. If you multiply at once, EVERY term gets the factor: 6/x−4=1 → 6−4x=x. x−12/x=4 → x²−4x−12=0 → −2; 6.
- (x−5)/(2x+6): D=R\{−3}; numerator 0 is allowed.
- √(x+1)=x−5: x=3 wrong because the right side is −2, a root is never negative.
- Integer candidates of a cubic equation: all divisors of the constant term, also negative. x³+x²−8x−12=0: x=3. (x³+2x²−5x−6):(x−2)=x²+4x+3.
- 120 persons, 20 and 8 Franken, 1920: 20·I−II → 12y=480, 40 children.
## B76-1 Die Kreisgleichung aufstellen und lesen, "Der Brunnen im Schulpark" (day 26, story complete 9/9; exercise, exam, trainer open)
- Circle = all points with distance r from the Mittelpunkt M. Mittelpunktsform: (x−x_M)²+(y−y_M)²=r². Reason: Pythagoras, Katheten x−x_M and y−y_M, Hypotenuse r. M(2|−3), r=5: (x−2)²+(y+3)²=25. M(−1|2), r=3: (x+1)²+(y−2)²=9.
- Right side is r², not r: 36 → r=6; 2,25 → r=1,5.
- Reading M: turn the sign in the bracket: (x+6)² → x_M=−6; (y+9)² → y_M=−9; only x² → x_M=0. Einheitskreis: circle around the Ursprung with radius 1: x²+y²=1.
- Allgemeine Form: x²+y²+ax+by+c=0 (multiply out, everything to the left). a=−2x_M, b=−2y_M, c=x_M²+y_M²−r². M(2|−3), r=5: x²+y²−4x+6y−12=0. M(1|−2), r=4: c=−11. M(−3|5): b=−10. M(−2|4), r=3: c=11.
- Way back: x_M=−a/2, y_M=−b/2, r²=x_M²+y_M²−c; a missing part is 0. x²+y²+4x−10y+13=0: M(−2|5), r²=4+25−13=16, r=4. −6x+2y−6: M(3|−1), r=4. −10x+4y+20: M(5|−2), r=3.
- r known, c wanted: same equation solved for c. x²+y²−4y+c=0, r=5: M(0|2), 25=4−c, c=−21. x²+y²+8x+c=0, r=2: 4=16−c, c=12.
- Quadratische Ergänzung (without formula): 1) order, number to the right: x²+6x+y²−4y=12. 2) take the number before x, halve it (3), square it (9): x²+6x+9=(x+3)²; the same for y (−2, 4). 3) add both numbers ALSO on the right: 12+9+4=25. 4) (x+3)²+(y−2)²=25 → M(−3|2), r=5. x²−8x: 16, (x−4)². y²+12y: 36, (y+6)². x²−6x+y²+10y=2: right side 2+9+25=36. x²+y²−2x+10y=10: +1+25=36, r=6.
- Picture: square with side x plus two strips 3·x; in the corner a small square 3·3=9 is missing, then the big square with side x+3 is full. Strips 5·x: corner 25.
- M and a point P on the edge: r²=squared distance: put P into the left side. M(2|−1), P(7|11): 25+144=169, (x−2)²+(y+1)²=169, r=13. In the brackets stands M, not P. M(0|2), P(6|10): x²+(y−2)²=100. M(−1|4), P(2|−1): right side 34. M(4|−3) through the Ursprung: (x−4)²+(y+3)²=25.
- Two ends A, B of a Durchmesser: M = middle (average of the x, average of the y), r = half of AB. A(−1|2), B(7|8): M(3|5), AB=√(8²+6²)=10, r=5, (x−3)²+(y−5)²=25; Probe with A: 16+9=25. A(1|4), B(5|10): M(3|7). A(−2|3), B(6|−3): r=5. Other end: A(−4|1), M(1|3): (−4+x_B)/2=1 → x_B=6, B(6|5).
- Position of a point: put it into the left side, compare with r² (not with r): smaller = innerhalb, equal = auf dem Kreis, greater = ausserhalb. (x−2)²+(y+3)²=25, P(5|−8): 9+25=34>25, ausserhalb. (x−1)²+(y−5)²=25, P(4|1): 9+16=25, on it. (x+1)²+(y−3)²=4, P(1|2): 5>4, ausserhalb.
- Missing coordinate of a point on the circle: put in, root with ±, two values. P(5|k), (x−2)²+(y−1)²=25: 9+(k−1)²=25, k−1=±4, k=5 or −3.
### Repetition B55-1 (3/3), B76-1 exercise (3/3), exam passed (18/18), trainer (3/3) (day 26) – block B76-1 complete
- Rearranging: a²+b²=c² → a=√(c²−b²). Isosceles triangle with height h on c: s²=h²+¼c² → h=√(s²−¼c²); c=√(4s²−4h²) (first −h², then ·4, then root). Work from the outside inwards; the opposite of the square is the root.
- Circle: M(0|−5), r=√2: x²+(y+5)²=2. x²+y²−8x+6y=0: M(4|−3), r=5 (c=0). M(−3|4), r=6: x²+y²+6x−8y−11=0. x²+y²−2x+c=0, r=3: c=1−9=−8.
### Review day 26 (12:13), 5/5
- sin15°=sin(60°−45°)=(√6−√2)/4≈0,2588. Height on a in the Kosinussatz picture: h=b·sin γ, floor piece x=b·cos γ (b=6, 30°: 3 and 3√3). Hauptnenner of 3/(4x)+x/6: 12x. Three equations: eliminate x from I/II and also with III, then two equations with y and z.
### Review day 26 (12:25), 5/5
- cos(α−β) has Plus: 0,6·0,8+0,8·0,6=0,96. a=3, b=5, γ=120°: c²=34+15=49, c=7. 1/x+1/3=5/6, ·6x: 6+2x=5x, x=2. (3x³−7x²+4x−4):(x−2)=3x²−x+2.
### Explain B69-1 (day 26); reviews day 26 (12:51, 13:22), 10/10
- Zwischenwinkel φ = angle between two vectors, always 0° to 180°. Skalarprodukt = a link of two vectors whose result is a real number.
- cos(60°+30°)=√3/4−√3/4=0 (Minus with cosine of a sum). cos γ negative: γ stumpf (90° to 180°).
- x+15/x=8, ·x: x²−8x+15=0, x=3 or 5. x+9/x=6: only x=3. 2x³−x²−5x−2=0 with solution 2: rest 2x²+3x+1, x=−1/2, −1. (x³−4x+a):(x−3) without rest: put in 3: 27−12+a=0, a=−15.
- 3x−2y=4, 6x+ky=5: no solution for k=−4 (parallel, 0=3). x+3y=4, 2x+6y=10: 0=−2, no solution. Three equations: a triple must fulfil all three, x+y+z=4 alone is not enough.
## B76-2 Tangenten an den Kreis, "Die Schleuder" (day 26, story complete 7/7; exercise, exam, trainer open)
- Tangente touches the circle: exactly one common point, the Berührpunkt B. There it stands senkrecht (orthogonal) to the radius MB. So MB→ is a Normalenvektor of the tangent (vector perpendicular to a line). A stone let go in B flies along the tangent.
- Direction of the tangent: swap the components of MB→, change one sign: (3;−1) → (1;3), check 3·1+(−1)·3=0. (6;8) → (8;−6), shortened (4;−3), slope −3/4.
- Circle around the Ursprung x²+y²=r²: tangent in B: x_B·x+y_B·y=r². x²+y²=25, B(3|4): 3x+4y=25, y=−¾x+25/4. Backwards: 5x−12y=169 → B(5|−12) on x²+y²=169; Probe that B is on the circle: 25+144=169. 8x+15y=289, B(8|15): r²=289, r=17.
- Cut with the y-axis: x=0. x+3y=10: y=10/3. x²+y²=100, B(−6|8): −6x+8y=100, y=12,5.
- Shifted circle, M(2|1), r=10, B(8|9), MB→=(6;8): 6(x−2)+8(y−1)=100 → 6x+8y=120, y=−¾x+15. (Components of MB in front, M in the brackets, r² on the right.) M(1|1), r=5, B(4|5): 3(x−1)+4(y−1)=25, 3x+4y=32, k=−3/4. M(2|−1), r=5, B(5|3): 3x+4y=c, put B in: 15+12=27.
- Or by slope: k_MB = y difference / x difference, tangent k=−1/k_MB (Kehrwert, change the sign), then c=y_B−k·x_B. M(2|1), B(8|9): k_MB=4/3, k=−3/4, c=9+6=15. M(−1|2), B(4|4): k_MB=2/5, k=−2,5.
- How many tangents through a point: ausserhalb two, on the circle exactly one, innerhalb none (every line through it cuts the circle twice). x²+y²=25, Q(3|4): on it, one.
- Construction from Q outside: Thaleskreis over MQ (Durchmesser MQ; all points from which MQ is seen under a right angle). It cuts the circle in the two Berührpunkte, because the angle MBQ is 90°.
- Length of the tangent from Q to B (Pythagoras, right angle at B, MQ is the longest side): t²+r²=MQ², t=√(MQ²−r²). x²+y²=25, Q(10|5): √(125−25)=10. x²+y²=9, Q(4|3): √(25−9)=4. M(1|2), r=4, Q(9|3): √(65−16)=7.
- Radius from a tangent = Abstand of M to it. M(2|1): waagrecht y=5: r=4; senkrecht x=−1: r=3. Slanted ax+by+c=0: r=|a·x_M+b·y_M+c|/√(a²+b²). M(2|1), 3x+4y+10=0: 20/5=4. M(1|−2), 5x+12y−7=0: |5−24−7|/13=2.
- Polare: put a point Q OUTSIDE the circle (= Pol) into the tangent formula: you get not a tangent but the line through both Berührpunkte. M(2|−3), r=5, Q(5|−8): 3(x−2)−5(y+3)=25 → 3x−5y=46. Q(q|0), circle around the origin: q·x=r², a vertical line; Q(10|0), r=5: x=2,5. x²+y²=16, Q(4|6): 4x+6y=16; at x=1: y=2.
- Tangents from Q, by calculation: 1) Polare. 2) solve it for x or y, put into the circle equation, solve the quadratic: two Berührpunkte. 3) for each one the tangent (tangent formula with B, or line through B and Q). x²+y²=25, Q(5|10): x=5−2y, 5y²−20y=0, y=0 or 4: B(5|0) and B(−3|4); tangents x=5 and −3x+4y=25. Q(7|1): y=25−7x, 50x²−350x+600=0, x²−7x+12=0: (3|4) and (4|−3).
- Same x in B and Q: tangent senkrecht, x=number. Same y: waagrecht, y=number: Q(7|1), B(−2|1): y=1. Slope through Q(7|1), B(3|4): 3/(−4)=−0,75.
- General formula (summary page of B76-2): tangent in B: (x−x_M)(x_B−x_M)+(y−y_M)(y_B−y_M)=r². With Q instead of B: the Polare.
### B76-2 exercise (3/3), exam passed (19/19) (day 26) – trainer still open
- Circle from centre and a vertical tangent: r = |x of the tangent − x_M|, because a Tangente has exactly the Abstand r from M. M(4|−3), x=1: r=3, (x−4)²+(y+3)²=9. M(1|2), x=6: r=5. M(−4|1), x=−5: r=1.
- Exam examples: (x+1)²+(y+1)²=26, B(−6|0): k_MB=−1/5, k=5, c=30. x²+y²=13, B(−2|3): k=2/3, c=13/3. x²+y²=50, B(−5|5): y=x+10. Polare M(−1|3), r=4, Q(−4|0): −3(x+1)−3(y−3)=16 → −3x−3y=10. x²+(y−5)²=25, B(3|1): 3x−4y=5. 4x−3y=25 touches x²+y²=25 in B(4|−3). Q(5|−8), B(2|−8): y=−8.
### Review day 26 (14:14), 5/5
- 2x³=18x: bring all to one side, 2x(x²−9)=0: −3; 0; 3. Dividing by x loses the 0. Staircase system: solve from below (3z=9, then y, then x). Taxi: price per km = slope, Grundgebühr = Achsenabschnitt: 3,5x+6. 2·(−3)⁴=162. Pythagoras only with a rechten Winkel.
### Trainer B76-2 (3/3) (day 27) – block B76-2 complete
- x²+y²=52, B(−4|−6): −4x−6y=52 → k=−2/3, c=−26/3. (x+3)²+(y+3)²=10, B(0|−2): k=−3, c=−2. Polare M(−3|3), r=3, Q(−6|0): −3(x+3)−3(y−3)=9 → −3x−3y=9 (d = r² plus what the brackets bring to the other side).
### Review day 27 (09:08), 5/5; repetition B05-2 (find the mistake, 3/3)
- Angle (1;2;2),(2;−1;2): 4/(3·3), 63,6°. (2;k)⊥(3;−1): k=6. sin z=0,6: z₂=π−0,6435≈2,50. a·b=4, a·c=−1: a·(b+2c)=2. Distance (1|0|2),(3|3|8): √(4+9+36)=7.
- √(x+21)=x+1: x²+x−20=0 → 4, −5; Probe: only 4. √(x+31)=x+1: only 5. √(4x−20)+6=8: first isolate, √=2, 4x−20=4, x=6; never square a sum term by term.
## B82-1 Gerade in Parameterform aus zwei Punkten (3D), "Die neue Seilbahn" (day 27, story complete 7/7, 25/25, last questions 5/5; exercise, exam, trainer open)
- Line = Startpunkt + Pfeil (direction): x=a+λ·u, λ∈ℝ (also negative). a = Stützvektor (Ortsvektor of the Aufpunkt), u = Richtungsvektor (stands at the parameter), λ = Parameter. Each λ gives exactly one point; λ=0 is the Aufpunkt.
- Line through A and B: a=OA, u=AB=B−A (Spitze minus Fuss). A−B points back from B to A (typical mistake); mind the signs: 0−(−1)=+1. A(−1|1|−3), B(0|3|4): AB=(1;2;7), h: x=(−1;1;−3)+λ(1;2;7). λ=−2: (−3|−3|−17). A(2|0|1), B(5|4|−1): AB=(3;4;−2).
- Ortsvektor OB: from the Ursprung O to B, same numbers as the point; usually does not point from A to B, so not a direction. B=A+AB: (1|4|−2)+(3;−2;5)=(4|2|3).
- Punktprobe: put the point in, λ from one row, check in the other rows. On the line only if ONE λ (same sign too) fits all rows; one wrong row is enough for "not on it". P(1|5|11) on h: λ=2, yes. Q(2|7|17): λ=3 gives z=18, no.
- The form is not unique: every point of the line may be the Aufpunkt. Same Richtungsvektor + Aufpunkt lying on the line (Punktprobe) = same line. Do not swap Stütz- and Richtungsvektor. (2;−1;4)+λ(−3;2;1) = (8;a;2)+λ(−3;2;1): λ=−2, a=−5.
- Only one coordinate known: λ from that row, put it into the others. h, y=11: λ=5, (4|11|32). (2;0;1)+λ(3;4;−2), z=−5: λ=3, x=11. Boden: z=0: (1;2;6)+λ(2;1;−3): λ=2, y=4.
- In the Ebene: two rows. A 0 in the direction is allowed: that coordinate stays constant. A(4|1), B(4|6): (4;1)+λ(0;5), x is always 4. A line needs one Richtungsvektor, an Ebene (plane) two, because it is a surface.
### Reviews day 27 (09:41, 09:55), 10/10
- sin z=√2/2: 45° and 180°−45°=135° (315° wrong, sine negative there). Steigung 8 %: tan α=0,08, α≈4,6°. cos(3x−30°)=1: inside 0°, x=10°. Skalarprodukt needs equally many components. lim x→0 (5eˣ−2)=3. |x| at the tip: stetig, not differenzierbar. Both sides → 4 but f(5)=3: Grenzwert 4, unstetig.
### Explain B76-1 (day 27)
- Radius: Abstand jedes Kreispunkts vom Mittelpunkt. Allgemeine Form: ausmultiplizierte Kreisgleichung x²+y²+ax+by+c=0.
### B82-1 exercise "find the mistake" (3/3), exam passed (19/19), trainer (3/3) (day 27) – block B82-1 complete
- AB: Endpunkt minus Anfangspunkt, negative coordinates in Klammern: A(6|−2), B(2|5): x=2−6=−4, y=5−(−2)=7 (typical mistake 5−2=3).
- Point with given x on line AB: first u=AB, then λ from the x-row. A(4|2|0), B(5|−1|−2), x=6: u=(1;−3;−2), λ=2, P(6|−4|−4). λ=−1 means one arrow backwards: (1;3;3)−(4;−1;−2)=(−3|4|5).
- Punktprobe with two different λ: R(3|1) on (−3;2)+λ(4;1): x gives 1,5, y gives −1, no. A(2|5), B(2|−1): u=(0;−6).
### Reviews day 27 (10:51, 11:03), 10/10
- sin z=c, z1=40°, twin 140°, with k=−1: 140°−360°=−220°. sin z=−0,6 in [0,10π): 5 periods, 2 each, 10 solutions. Period of sin(5x+20°): 360°:5=72° (the shift changes nothing). cos(ax) with period π/3: 2π/a=π/3, a=6.
- Right angle at B: BA·BC=0; A(2|0), B(4|3), C(7|y): −6−3(y−3)=0, y=1.
- Limit: the value at the place itself does not count; not defined at 2 says nothing about the limit there. Jump: f=x² for x≤2, 3x+1 for x>2: 7−4=3. Check every seam: values left and right equal = stetig.
## B82-2 Ebene in Parameterform aus drei Punkten, "Das schräge Grundstück" (day 27, story complete 10/10; exercise, exam, trainer open)
- Three points fix an Ebene (like a table with 3 legs), if they are not on one line. AB = B − A, "Spitze minus Fuss", each coordinate. A(1|0|3), B(0|2|1), C(2|2|4): AB=(−1;2;−2), AC=(1;2;1). Back: C = A + AC: (2|5|−1)+(−3;1;4) = (−1|6|3).
- Parameterform: x = p + s·u + t·v, s and t any real numbers. p = Stützvektor (Ortsvektor OA, from the Ursprung to the Aufpunkt), u=AB and v=AC = zwei Richtungsvektoren (Spannvektoren idea: they span the surface). Aufpunkt Q: take QP and QR (both start at Q), not the Ortsvektoren OP, OR. If A is the Ursprung, p is the Nullvektor and is left out. s=t=0 gives the Aufpunkt.
- Example E: x=(1;0;3)+s(−1;2;−2)+t(1;2;1).
- Point for given s, t: row by row. (2;0;1)+s(1;3;−1)+t(−2;1;4), s=2, t=−1: z=1−2−4=−5.
- u and v must not be kollinear (no Vielfache), otherwise they span only a Gerade. Points on one line: AC=k·AB in all rows, also negative or fractional k → no Ebene. A(0|1|2), B(1|3|3), C(4|9|6): k=4. A(2|0|1), B(4|−1|4), C(8|y|10) on a line: AB=(2;−1;3), k=3, y=−3. With (0|0|0),(1|2|3): (2|4|5) gives an Ebene; (3|6|9), (−1|−2|−3), (0,5|1|1,5) do not.
- Kreuzprodukt (two vectors in space → a third): u×v = (u2v3−u3v2 ; u3v1−u1v3 ; u1v2−u2v1). Not the Nullvektor → they span an Ebene = linear unabhängig. = Nullvektor → kollinear (same or opposite direction), no Ebene. (−1;2;−2)×(1;2;1) = (2+4; −2+1; −2−2) = (6;−1;−4). Third component of (1;2;0)×(3;1;2) = 1·1−2·3 = −5.
- Kürzen: only Richtungsvektoren, all entries by the same number, NEVER the Stützvektor (it leads to a fixed place). (−20;−20;10):10=(−2;−2;1). (15;10;20):5=(3;2;4). (−18;30;12): ggT 6 → (−3;5;2). An Ebene has many Parameterformen (other Aufpunkt, other directions); often you cannot see without calculating whether two are the same. (10;20;30)+s(10;0;20)+t(0;5;5) = (10;20;30)+s(1;0;2)+t(0;1;1).
- Punktprobe: 3 equations, 2 unknowns. Two rows give s and t, the third is the Kontrolle. Left the row of the Ebene, right the coordinate of the point. P(2|6|3) in E: 1−s+t=2, 2s+2t=6, 3−2s+t=3 → t−s=1, s+t=3, add: 2t=4, t=2, s=1; z: 3−2+2=3 ok, P is in E. Q(2|6|4): z gives 3, not 4: Widerspruch, not in E.
- Coordinate missing: P(3|6|z) in (1;0;2)+s(1;1;0)+t(0;2;1): s=2, t=2, z=4.
- Two rows can say the same (s−t=1 and 3s−3t=3; one is a multiple of the other): not enough, take the third row: s+t=5 → s=3, t=2.
- Only a piece (parallelogram/rectangle): s,t in [0;1]. Corners: (0,0)=A, (1,0)=B, (0,1)=C, (1,1)=D the 4th corner. Middle: s=t=0,5. s=1,2, t=0,4: in the Ebene but beside the Grundstück. A(15|12|0), B(90|12|0), C(15|72|2): E: (15;12;0)+s(75;0;0)+t(0;60;2); D(90|72|2); s=0,2, t=1: (30|72|2).
### Reviews day 27 (11:29, 11:49), 10/10
- cos z=c, |c|<1: two solutions per period, z1 and 2π−z1. sin(2x+10°)=1/2 in [0°,180°): 10°, 70°. |(6;−2;3)|=7. ax+2 (x≤3), x+8 (x>3) stetig: 3a+2=11, a=3. Different formulas do not disturb the Grenzwert, only different arrival values do. Pol: Nenner 0, Zähler not 0, no finite limit.
- Correction to B82-2: the word "Spannvektoren" above did not stand on the screen; the app says only Richtungsvektoren, they "spannen die Ebene auf".
### Repetition B26-1 find the mistake (3/3); B82-2 exercise put in order (3/3) (day 27)
- lim x→6 (x²−36)/(x−6): x²−36=(x−6)(x+6), NOT (x−6)². Kürzen → x+6 → 12. (x²−25)/(x−5), x→5: 10.
- Order for the Ebene: 1. Stützvektor p=OA, 2. first Spannvektor u=AB, 3. second Spannvektor v=AC, 4. check u×v ≠ 0 (not parallel), 5. put all into the Parameterform. Spannvektoren = the two Richtungsvektoren u, v; Stützpunkt = Aufpunkt. Mistakes: coordinates added instead of subtracted; Ortsvektoren of B and C used instead of AB, AC. A(5|−4|−4), B(3|2|6), C(−3|0|4): AB=(−2;6;10), AC=(−8;4;8). s=1,t=0 → B; s=0,t=1 → C.
### Review day 27 (12:39), 5/5; B82-2 exam passed (19/19) (day 27) – trainer still open
- 3 sin(2x)=2 in [0;1]: sin(2x)=2/3, z1=0,730, x1=0,36; twin x2=(π−z1)/2=1,21 is outside. (x²−49)/(x+7), x→−7: x−7 → −14. f→6, g→−2: f·g−g → −12+2=−10. f stetig, f(1)=−3, f(5)=4: at least one Nullstelle (could be three), nothing more is sure. f(x)=12: no Nullstelle.
- Exam examples: A(4|1|1), B(3|4|4), C(7|−8|−8): AC=−3·AB → no Ebene. Aufpunkt = Ursprung: Stützvektor may be left out. The Richtungsvektoren need not be senkrecht. (−2;−4;3)+2(−3;−3;1)+1(−1;2;3)=(−9;−8;8).
### Explain B73-2, trainer B82-2 (3/3) (day 27) – block B82-2 complete; reviews day 27 (13:24, 13:34, 13:54, 14:18), 20/20
- 2sin(2x−60°)=1 in [0°,180°): z=30° → 45°, z=150° → 105°. 1/(x−2) at 2: links −∞, rechts +∞. −4/x²: both sides −∞. stetig on [a,b]: surely a largest and a smallest value (Knicke allowed, no Nullstelle needed).
- ε-δ idea: tolerance ε in the height is given, you look for the tolerance δ at x (how near x must be). x·sin(1/x) near 0 cannot be drawn, only the exact definition helps.
- f(x)=mx, no number at the end: proportional (Proportionalität). Steigung (−2|1),(4|−8): −9/6=−1,5. −x⁷ has Wertebereich ℝ (odd exponent, also with a minus). Pythagoras proof: big square side a+b, inner one side c; 5,12,13: 17 and 13. Normalenvektor is never the zero vector.
- Trainer: E: (2;2;−3)+s(0;3;1)+t(−3;1;0), s=t=−1: (5;−2;−4). A(1|−2|3), B(2|0|5), C(3|2|7): AC=2·AB → on one line, no Ebene. P(4|5|7) in (4;−1;−1)+s(−1;2;3)+t(−1;−1;−1): −s−t=0, 2s−t=6 → s=2, t=−2, check z: 7.
## B74-1 Lage zweier Geraden in der Form y = mx + t, "Die Karte der Kreuzungen" (day 27, story scenes 1–6 of 12 so far)
- y=mx+t: m = Steigung (the number before x, wherever it stands: 3−2x has m=−2), t = y-Achsenabschnitt (here t, elsewhere n or q): at x=0, y=t.
- Same m, different t: echt parallel, no common point (2x+1 and 2x−3). Different m: exactly one Schnittpunkt S. Goal of the block: identisch, parallel or schneidend from m and t.
- Schnittpunkt: 1. f(x)=g(x) (at S both have the same y). 2. all x on one side, numbers on the other, divide by the number before x. 3. put x in one of the two equations (either one) → y. 4. Probe with the other equation: must give the same y; if not (7 and 8), x is wrong. 5. write S(x|y). 3x+2=2x+5: x=3, y=11, S(3|11). 3x−9=−3x+6: x=2,5, y=−1,5. 2x+5=−x−1: x=−2, y=1.
- Fractions: multiply the WHOLE equation by the Nenner, also the numbers without a fraction. −(2/5)x+4/5=3x−6, times 5: −2x+4=15x−30, 34=17x, x=2, S(2|0). (1/2)x+1=2x−5: x=4. (2/3)x−1=−x+9, times 3: 2x−3=−3x+27, x=6.
- Formula: x_S=(t2−t1)/(m1−m2): on top 2 minus 1, below 1 minus 2 (reversed order). Only if m1≠m2, otherwise division by zero. y_S by putting x_S in. 5x−4, 3x+6: 10/2=5, y=21. 3x+1, −x+9: 8/4=2. 6x+2, 2x−10: −12/4=−3.
### B74-1 scenes 7–12, story complete (day 28), 37/37, last 5/5; review 09:13 5/5
- Same t, different m: they cross on the y-Achse at (0|t), x_S=0. 4x+2, −x+2: (0|2). 7x−3, −2x−3: y=−3.
- Gleichsetzen, x falls out: true statement (4=4) → identisch, unendlich viele common points (same m, same t). False statement (2=7) → no Schnittpunkt, echt parallel. 4x+1 and 2a·x+1 identisch: 2a=4, a=2.
- Parallel to a line through P: take the same m, put P in to find t. Parallel to −2x+5 through (3|1): 1=−6+t, t=7. To 4x−1 through (2|3): t=−5. To −3x+1 through (−2|4): 4=6+t, t=−2.
- Missing slope: the Schnittpunkt lies on both. t=−3, crosses y=x+1 at x=2: y=3, 3=2m−3, m=3. t=−1, crosses 2x+1 at x=1: S(1|3), m=4.
- Bring to y=mx+t: take the x-term to the other side, divide EVERY Summand. 4x+2y=10: y=−2x+5. 6x+3y=12: y=−2x+4. Brackets first: y−4=3(x+2) → y=3x+10.
- Prices are lines: A 3 per trip, B 20 Abo + 1 per trip: 3x=20+x, x=10 the same; after it the Abo is cheaper (12: B 32, A 36). 5x=24+2x: x=8.
- Review: 3x−4y=20: y=(3/4)x−5. Normal (8;4): direction (4;−8), m=−2. lim x→3 (x²+x−12)/(x²−2x−3)=(x+4)/(x+1)=7/4.
### Repetition B96-1 (guess, 3/3), explain B82-1 (2/2) (day 28); B74-1 exercise, exam, trainer still open
- Kreisdiagramm: part : whole · 360° (1 % = 3,6°). 574 of 1400 = 41 % → 147,6°; 432 of 800 = 54 % → 194,4°; 756 of 1200 = 63 % → 226,8°.
- Verbindungsvektor AB = B − A, the arrow from A to B. Richtungsvektor u gives the direction of the line, e.g. AB.
### B74-1 exercise guess (3/3), trainer B65-1 (3/3), B74-1 exam passed (19/19) (day 28); trainer B74-1 still open
- Abo/Jahreskarte: visits until both cost the same = price of the card : price difference per visit (each visit saves the difference). 18 per visit or 200 + 8 per visit: 200/10=20. 190/(12−7)=38. 324/(16−7)=36.
- 2a − b with a=(4;−5), b=(1;0): (7;−10), Betrag √149=12,207.
### Review day 28 (10:34), 5/5; trainer B74-1 (3/3) – block B74-1 complete
- Review: (4;−2;1)·(−3;5;6)=−12−10+6=−16. AB from A(2|−5) to B(−4|3)=(−6;8). lim x→−2 (x²+9x+14)/(x+2)=x+7=5. Huge numbers in a Wertetabelle test a Grenzwert at infinity.
- Trainer: 3x+6, −4x−1: S(−1|3). (1/2)x+1, −x−2: S(−2|0). Formula x−7, 3x+3: x=10/(−2)=−5, y=−12.
### Reviews day 28 (10:47, 11:01, 11:20, 11:44, 12:06, 12:22), 30/30; repetition B30-2 (hit the curve, 3/3), explain B82-2 (2/2)
- Hyperbel from (px+q)/(x−u): u = Nennernullstelle, v = number before x (top : bottom), a from one value, e.g. f(1). (−2x+2)/(x+1): u=−1, v=−2, f(1)=0 → 4/(x+1)−2; Probe −2(x+1)+4 = Zähler. (−3x+3)/(x−2) = −3/(x−2)−3.
- Gebrochenrational: polynomials above and below, x below (eˣ above: no). Leitkoeffizient = number before the highest power, whatever the order (5x²+3−8x³: −8). Nennergrad of 4x−7x⁵+2: 5. Definitionslücken x²+3x−18=(x+6)(x−3): −6; 3. (x²−36)/(x−6) = line y=x+6 without the point (6|12).
- (−2;3)·(5;−4)=−22. |(8;−1;4)|=9. Nenner of the Winkelformel = product of the Beträge (5·3=15); it fails with the Nullvektor. Skalarprodukt positive: angle under 90°.
- ax+by=c: c by putting a point in; P(−2|5), n=(3;2): 4. Slope m=−a/b: 5x+2y=8: −2,5. Line x=a+λu cuts the y-Achse: set x=0: (4;−1)+λ(−2;3): λ=2, y=5.
- Limits: x³ → −∞ for x→−∞; 7−4eˣ → 7 for x→−∞; 100−2eˣ → −∞ for x→+∞; (5x²+2x)/(4x²+8) → 1,25. Strongest for big x: x in the exponent, weakest: x under a Wurzel.
- Road: 15 % = 15 m up per 100 m waagrecht, m=0,15=tan α. Identität: m=1, n=0. (−2)⁻³=−1/8.
- Ebene: Parameter = the two real numbers s and t, each pair gives one point; Spannvektoren u, v span the plane.
## B74-2 Lage zweier Geraden in Parameterform, "Im Kontrollturm" (day 28, story complete, 13 scenes, all right, last 5/5; exercise, exam, trainer still open)
- x→ = p→ + s·u→: Stützvektor p (from the Ursprung to a point of the line), Richtungsvektor u (where it runs), Parameter s. s multiplies only u: (4;0)+s(1;3), s=2: (6|6).
- ALWAYS first: are the Richtungsvektoren kollinear (one a multiple of the other, the SAME k in every row)? (−4;−2)=−2(2;1) yes. (1;3),(2;5): 2 and 5/3, no. (6;−9)=k(−2;3): k=−3.
- Missing number: k from the complete row first (in the other row k and a are both unknown). (3;a),(6;10): k=2, 2a=10, a=5. (4;a),(−6;9): k=−1,5, a=−6.
- Kollinear → identisch or echt parallel, decided by the Punktprobe: put a point of g into h. Same t in every row → on it → identisch. Different t → contradiction → echt parallel. g=(1;2)+s(2;1), h=(5;4)+t(4;2): t=−1, −1 → identisch. h=t(−4;−2): t=−1/4, −1 → parallel. (0|1) in (2;5)+t(2;8): −1; −0,5 → not on it. (−4|−13) on (2;−1)+t(3;6): t=−2.
- Identisch wanted, number missing: the point must lie on g. g=(0;3)+s(1;−2), point (2|q): s=2, q=−1. Parallel to (0;1)+s(1;2): (1;4)+t(2;4); but (3;7)+t(2;4) is identisch (s=3).
- Not kollinear, in the plane: exactly one Schnittpunkt, no Punktprobe needed. In space: they cut or are windschief (neither parallel nor cutting); windschief never in the plane.
- Schnittpunkt: 1) Gleichsetzen, one equation per coordinate, parameters with different names s, t. 2) solve the LGS. 3) put s into g (or t into h) → point. 4) Kontrolle with the other one. (1;2)+s(2;1), (3;6)+t(1;−1): 1+2s=3+t, 2+s=6−t, add: s=2, t=2, S(5|4). (1;0)+s(1;2), (4;0)+t(−1;1): s=1, t=2. (2;1)+s(3;1), (5;9)+t(1;−2): s=2, t=3. (−2;3)+s(3;−1), (1;−5)+t(1;2): s=2, S(4|1).
- LGS by Addition: order (s, t left, numbers right), multiply so that one parameter falls out, add/subtract. 2s−t=3, s+3t=5: first times 3, add: 7s=14, s=2, t=1. Both times something: 2s+5t=1 (·3), 3s+2t=7 (·2): 11t=−11, t=−1, s=3. s+t=5, 3s−2t=5: s=3, t=2. Probe in the other equation.
- By Einsetzen: s=5−3t into the other: 2(5−3t)−t=3, 10−7t=3, t=1. The factor multiplies the whole bracket: 3(1+2t)+t=3+7t.
- Same Stützvektor: this point is surely common; identisch only if the directions are kollinear too, otherwise they cut there. (2;3)+s(1;4), (2;3)+t(2;9): factors 2 and 2,25 → cut in (2|3).
- Linearkombination s·a+t·b=z: row by row an LGS. a=(2;1), b=(−1;3): z=(4;9): t=2s−4, 7s=21, s=3, t=2. z=(1;11): s=2, t=3. a, b not kollinear → every target in the plane, in exactly one way. Kollinear → only multiples of a: (2;1),(−6;−3): (8;4)=4a yes, (4;9) no (factors 2 and 9). (3;−1),(−9;3), target (12;y): factor 4, y=−4.
### B74-2 exercise "route" (3/3), exam passed (19/19) (day 28) – trainer still open
- Two kollineare Vektoren only lead back and forth on one line: a target beside it has no Linearkombination. a=(1;1), b=(−3;−3), k=−3: (4;5) not reachable.
- g=(−1;2)+s(−1;−2), h=(−1;4)+t(−2;−4): kollinear, Stützpunkt of g not on h → parallel. P(6|−3) on (−3;0)+λ(3;−1): λ=3 in every row → on it; λ=−3 gives (−12|3).
- Exam examples: (−2;3)+s(3;−1), (1;−5)+t(1;2): S(4|1). (0;5)+s(2;−4), (20;1)+t(4;1): s=2, t=−4. (4;3)+s(3;−1), (−5;7)+t(2;−1): s=−1, t=3, S(1|4). (1;2)+s(2;1) and t(−4;−2): echt parallel. (3;−6)=−3·(−1;2). s=−1 in (3;0)+s(2;5): S(1|−5). In the plane the LGS has two equations.
### Repetition B29-1 (3/3), explain B76-2 (2/2) (day 28)
- (x²+x−2)/(x−1) for x→1: cancel to x+2, limit 3, the graph has a hole there. (x²−x−6)/(x+2) for x→−2: x−3, limit −5. Left −1, right −3: no limit, f not stetig there.
- k_MB = (y_B−y_M)/(x_B−x_M), slope of the line through M and B (here the slope is called k, not m). M(0|0), B(3|4): 4/3.
### Review day 28 (13:24), 5/5
- cos φ of (3;4),(4;3): 24/25=0,96. Slope 0,4, direction (10;y): y=4. lim x→−∞ (4x−7)/(2x+1)=2 (divide by x). 0/0 when putting in = sign that you can cancel: (x²−9)/(x−3) at 3. √(2x−10): x≥5.
### Trainer B74-2 (3/3) (day 28) – block B74-2 complete
- Kollinear (−2;3)=k·(2;−3): k=−1. Punktprobe: (4|4) on (−8;12)+t(6;−4): t=2 in both rows. (−7;9)+s(3;−2), (11;−1)+t(−4;2): 3s+4t=18, s+t=5 → s=2, t=3.
### Review day 28 (13:36), 5/5; repetition B65-2 find the mistake (3/3)
- Hole of 3x/(x(x+6)) at 0: cancel to 3/(x+6), height 0,5. |x|=−x for x<0: x is negative, the minus makes it positive. Square of side 3+7 minus 4 triangles (3,7): 100−42=58=3²+7². Triangle 5,12,13: tan β (opposite 12)=12/5. Each number of a Spaltenvektor = Komponente.
- 4a−5b with a=(3;2), b=(6;−3): v2 = 8+15 = 23, not 8−15 (minus mal minus gibt plus, also when subtracting a negative Komponente).
### Review day 28 (13:58), 5/5
- (x²−9)/(x²+6x+9) = (x−3)(x+3)/(x+3)² = (x−3)/(x+3): below one factor (x+3) stays, it changes sign → Polstelle mit Vorzeichenwechsel at −3 (no hole). |x−4|=7: 11 and −3 (distance 7 from 4). 9,40,41 rechtwinklig (81+1600=1681). Leiter 12 m, 50° to the ground: height 12·sin 50°=9,19 m. 3 left, 5 up = (−3;5).

## B83-1 Das räumliche Koordinatensystem und Punkte, "Die Raumkarte" (day 28, story scenes 1–6 of 8; 7–8, exercise, exam, trainer open)
- Three axes x₁, x₂, x₃, meeting in the Ursprung (0|0|0). Drawing: x₂ waagrecht to the right, x₃ up, x₁ diagonal through the corners of the squares, from bottom left to top right (45° to x₂ on paper). In reality all axes are paarweise senkrecht (90°). Picture: corner of a room: x₁, x₂ = edges of the floor, x₃ = edge between the two walls.
- Point A(2|3|4): from the origin 2 along x₁ ("nach vorne", in arrow direction), 3 to the right, 4 up. Order of the coordinates always x₁, x₂, x₃, however you walk: 5 right, 2 forward, 3 up = (2|5|3). Third coordinate = height. B 3 higher and 1 further forward than (2|5|1): (3|5|4).
- Minus = against the arrow: x₁ zurück (hinten), x₂ left, x₃ down. (−1|−4|2) = 1 back, 4 left, 2 up. 4 back, 2 right, 5 down = (−4|2|−5). Exactly reversed way of (5|1|2): (−5|−1|−2).
- Massstab: often 1 Einheit = 1 cm, not a must. It holds on every axis; on x₁ one diagonal step = one unit. Length in the drawing = coordinate · cm per unit: 3 cm, p₂=4 → 12 cm; 2,5 cm, p₂=6 → 15 cm. Back: 10 cm down with 2 cm per unit → p₃=−5 (sign from the direction).
- Special places: floor = x₁x₂-Ebene, x₃=0, e.g. (3|2|0) (the name holds the two axes that lie in it). On an axis only that one coordinate is not 0: (5|0|0) on x₁, (0|4|0) on x₂, (0|0|7) on x₃. Straight below (2|3|4) on the floor: (2|3|0) (set the height to 0).
- Vektor = arrow in space: how far and where to (a shift), entries in the order forward, right, up; has no fixed place, may start at any point. A point is a fixed place. (4;−1;0) = 4 forward, 1 left, no height. Start + arrow = target, coordinate by coordinate: (2|5|1)+(4;−1;0) = (6|4|1); (3|0|2)+(1;2;−2) = (4|2|0). Backwards subtract the arrow: target (6|2|0), arrow (4;−3;−5): x₂ of the start 2+3=5.
### B83-1 scenes 7–8, story complete (day 29), 29/29, last 5/5
- Distance of two points in space = length of the Verbindungsvektor: AB = Ende minus Anfang (B − A). |AB| = sqrt(a²+b²+c²) (Pythagoras twice: floor, then height). This length is called Betrag. A(2|1|3), B(4|7|6): AB=(2;6;3), sqrt(4+36+9)=7. Entries 1,4,8 → sqrt(81)=9 (not just add them up).
- Negative coordinates: put brackets: from −1 to 3 = 3−(−1)=4. A minus in the vector does not matter: (−3)²=9. A(1|0|−2), B(3|−3|4): (2;−3;6) → 7. A(−1|2|0), B(3|−2|7): (4;−4;7) → 9. Drone 20 m east, 30 m north, 60 m up: sqrt(4900)=70 m.
### B83-1 exercise "route" (3/3), exam (day 29)
- Walk a vector from A in unit steps along the axes: end B = A + AB. The point straight below/at P on the x₁x₂-Ebene: same x₁, x₂, and x₃=0. P(−1|−3|2) → (−1|−3|0).
- Vector (1;0;−2) = 1 nach vorne, 2 nach unten. A(1|1|1) + (2;3;4) = (3|4|5). Drawing starts with a 2D system of x₂ and x₃, then x₁ diagonal.
### Review day 29 (09:17), 5/5; trainer B83-1 (3/3) – block B83-1 complete
- Same vector = same shift: (0|0)→(3|1) equals (2|5)→(5|6); reversed arrow = wrong direction. AB = Ziel minus Start. Tangente at B(5|3), M(2|−1), r=5: 3(x−2)+4(y+1)=25 → 3x+4y=27 (or put B in). Tangent length from Q: t = sqrt(MQ²−r²): 65−16=49 → 7. Middle of the parallelogram = 0,5(a+c).

## B83-2 Geraden und Ebenen über Spurpunkte zeichnen, "Der Laserstrahl" (day 29, story complete 34/34, last 5/5)
(Vectors in rows here: (a;b;c).)
- Spurpunkt einer Geraden = its Schnittpunkt with a Koordinatenebene (floor x₁x₂, walls x₁x₃ and x₂x₃). The index names the plane: S₁₂ lies in the x₁x₂-Ebene. The coordinate MISSING in the index is 0: S₁₂: x₃=0; S₁₃: x₂=0; S₂₃: x₁=0. So (5|0|−2) is S₁₃.
- Method: 1) set the missing coordinate = 0, 2) solve for t (t may be negative), 3) put t into the line equation for the other two coordinates (t alone is not the point).
  g: x=(1;2;4)+t(1;1;−2): 4−2t=0, t=2, S₁₂(3|4|0). (2;1;6)+t(1;0;−3): t=2, S₁₂(4|1|0). (4;2;3)+t(2;1;1,5): t=−2. (1;6;−4)+t(3;−1;2): t=2, x₂=4. (3;−2;10)+t(−1;2;−5): t=2, (1|2|0).
  (−2;−10;9)+t(2;5;−3): S₁₃: −10+5t=0, t=2, (2|0|3); S₂₃: t=1, x₃=6. (4;6;1)+t(1;−2;3): S₁₃: t=3, x₃=10.
- Not all three must exist: u₃=0 and height not 0 → line parallel to the floor, no S₁₂ (3+0·t=0 unsolvable), e.g. (1;2;3)+t(1;−1;0). u₂=0: S₁₃ can be missing; u₁=0: S₂₃ can be missing. S₁₂ exists only if u₃≠0 (same for the others). Vertical line (4;1;6)+t(0;0;−2): only 1 Spurpunkt, S₁₂(4|1|0).
- Ebene: infinitely big, you only show its position. Spurpunkte einer Ebene = Schnittpunkte with the ACHSEN: S₁(a|0|0), S₂(0|b|0), S₃(0|0|c). Spurgeraden = Schnittgeraden with the Koordinatenebenen. Drawing: mark the three Spurpunkte on the axes, join them to a triangle; each side lies on a Spurgerade.
- g₁₂ goes through S₁ and S₂ and lies on the floor (x₃=0); g₁₃ through S₁, S₃ (x₂=0); g₂₃ through S₂, S₃ (x₁=0). Point (2|3|0) on a Spurgerade → g₁₂.
- Equation of a Spurgerade: Aufpunkt one of the Spurpunkte, direction = Ziel minus Start. S₁(7|0|0), S₃(0|0|8): g₁₃: x=(7;0;0)+t(−7;0;8); every multiple works too, (14;0;−16). S₂(0|6|0)→S₃(0|0|8): (0;−6;8). S₁(5|0|0)→S₂(0|−3|0): (−5;−3;0). S₂(0|4|0), S₃(0|0|6): (0;−4;6) or (0;2;−3), not (0;4;6).
- Spurpunkte from the Parameterform: on an axis the TWO other coordinates are 0 → 2 equations for t and s, solve, put both in. S₁: x₂=0 and x₃=0. S₂: x₁=0 and x₃=0. S₃: x₁=0 and x₂=0. Only x₂=0 would give the whole x₁x₃-Ebene.
  E: x=(3;2;−2)+t(−3;2;0)+s(−3;0;4): S₁: 2+2t=0, t=−1; −2+4s=0, s=0,5; x₁=3+3−1,5=4,5 → S₁(4,5|0|0). S₃: t=−1, 3+3−3s=0, s=2, x₃=−2+8=6 → S₃(0|0|6).
  (4;3;−2)+t(1;−3;0)+s(2;0;1): t=1, s=2, S₁: x₁=9. (2;1;−3)+t(0;2;1)+s(−1;0;1): S₂: s=2, t=1, x₂=3.
- Plane parallel to a Koordinatenebene: only 1 Spurpunkt and 2 Spurgeraden (not a mistake). All x₁=3: only S₁(3|0|0); S₂, S₃ missing (on those axes x₁=0, never 3). All x₃=2: only S₃(0|0|2). All x₂=4: 2 Spurgeraden (with x₃=0 and x₁=0).
- System without a unique solution → no unique Spurpunkt on that axis. (0;0;3)+t(1;0;0)+s(0;2;1): S₁ needs 2s=0 and 3+s=0, contradiction → S₁ missing; S₂(0|−6|0), S₃(0|0|3) exist.
### Reviews day 29 (10:10, 10:24, 10:47), 15/15
- Circle (x−1)²+(y+9)²=4: y_M=−9. r²=2,25 → r=1,5. In x²+y²+ax+by+c=0: b=−2·y_M, M(−3|5) → b=−10. MB=(3;−1): tangent direction (1;3) (dot product 0). x²+y²=100, B(−6|8): −6x+8y=100, x=0 → y=12,5.
- lim x→∞ (10x²−3)/(4x²+x)=2,5; same degree = quotient of the leading coefficients; Zählergrad < Nennergrad → y=0. Slope (−1|6),(5|−3)=−1,5. Mean rate x²+3x on [1;4]=(28−4)/3=8. Tripel (5,12,13)·3=(15,36,39).

### B83-2 exercise "route" (3/3), exam passed (20/20) (day 29)
- g: (−3;−2;0)+t(0;1;−1): S₁₃: −2+t=0, t=2, (−3|0|−2). u₁=0 and x₁=2: a step with u does not change x₁, line parallel to the plane, no S₂₃.
- (−3;−7;−1)+t(−1;2;1): S₁₂: t=1, (−4|−5|0). (4;1;2)+t(−2;1;1): S₂₃: t=2, (0|3|4). (3;4;−2)+t(1;2;1): S₁₂: t=2, (5|8|0). (−9;−3;1)+t(−3;−1;0): S₂₃: t=−3, (0|0|1). (3;−3;2)+t(−2;3;1): S₁₃: t=1, (1|0|3).
- S₁(3|0|0)→S₃(0|0|1): (−3;0;1). S₁(7|0|0), S₂(0|6|0): direction (14;−12;0) also right (multiple).

### Reviews day 29 (11:34, 11:47), 10/10; trainer B83-2 (3/3) – block B83-2 complete
- c in x²+y²+ax+by+c=0: c=x_M²+y_M²−r². M(−2|4), r=3: 4+16−9=11. M(4|−3) through the origin: r²=25, (x−4)²+(y+3)²=25.
- 8x+15y=289 tangent at B(8|15), centre origin: right side = r² → r=17. M(−1|2), B(4|4): slope MB 2/5 → tangent −5/2=−2,5.
- (8x−3x²)/(x²+4): y=−3 (coefficient of the highest power, not the first number). (x−5)(x+1)/((x−5)(x−8)): at x=5 hebbare Definitionslücke (factor cancels), Polstelle at 8.
- Mean rate 0 on [2;6] only says f(2)=f(6) (Sekante horizontal), nothing about what is between. 500 m at km 2, 900 m at km 6: 100 m pro km.
- View from height h over a lake: right angle at the touching point, Hypotenuse R+h, s=√((R+h)²−R²)=√(2Rh+h²); h=3 km: 6374 km. Rope 20 m, 65° at the ground: distance from the mast 20·cos65°=8,45 m (sin gives the height).
- Trainer: (−1;−2;−1)+t(0;2;1): t=1, S₁₂(−1|0|0). (−6;5;1)+t(−3;2;2): t=−2, S₂₃(0|1|−3). Plane (−1;1;5)+t(1;−1;0)+s(1;0;5): S₃: x₂: 1−t=0, t=1; x₁: −1+1+s=0, s=0; x₃=5.

## B71-3 Das Kreuzprodukt (Vektorprodukt) berechnen, "Licht im 3D-Spiel" (day 29) – story complete (8/8 scenes, 21/21, last 5/5); exercise and exam still open
- Result of a×b is a VECTOR (not a number), perpendicular (senkrecht) to a and to b.
- Merkschema: write a and b as columns side by side, repeat the first two rows underneath (5 rows: 1,2,3,1,2). First component from rows 2 and 3, second one row lower (3 and 1), third again one lower (rows 4 and 5 = 1 and 2). Each time: top left · bottom right − bottom left · top right. The own row never appears in the own component (second component: only first and third row).
- Formula: a×b = (a₂b₃−a₃b₂ ; a₃b₁−a₁b₃ ; a₁b₂−a₂b₁). Most mistakes in the second component: a₃b₁ comes FIRST; swapped = wrong sign.
- Flat on the floor (third component 0 in both): only the third component is not 0. (3,1,0)×(−1,1,0)=(0,0,4), arrow up; (1,2,0)×(3,1,0)=(0,0,−5), arrow down. (2,3,0),(4,−1,0): −14.
- Examples: (4,2,−5)×(0,4,6)=(32,−24,16). (2,1,1)×(1,0,3)=(3,−5,−1). (3,1,2)×(2,4,−1)=(−9,7,10). (5,0,−2),(1,3,4): second = −2·1−5·4=−22.
- Probe: Skalarprodukt of the result with a AND with b must be 0; if one is not 0, the result is wrong. (32,−24,16)·(4,2,−5)=128−48−80=0. Multiples stay perpendicular: (4,−3,2) too. Missing number: a=(1,2,−3), result (4,k,2): 4+2k−6=0, k=1. Perpendicular to (1,2,0) and (0,1,1): (2,−1,1) or the multiple (−4,2,−2).
- Length: |a×b| = |a|·|b|·sin φ = area of the Parallelogramm from a and b (base |a|, height |b|·sin φ). sin 0°=0, 30°=0,5, 90°=1, 180°=0 → longest at the right angle (rectangle, area |a|·|b|). 2·√2·sin45°=2; 4·5·sin30°=10; 6·3·sin40°≈11,6.
- Dreieck: A = ½|a×b|. (1,2,0)×(0,1,2)=(4,−2,1), length √21≈4,58, triangle ≈2,29. a×b=(0,6,8): length 10, triangle 5.
- Three corners: AB and AC from the same corner (Ziel minus Start), cross product, length, half. A(1|1|1), B(3|1|2), C(1|4|1): (2,0,1)×(0,3,0)=(−3,0,6), ½√45≈3,35.
- Kollinear (multiples) → a×b = Nullvektor, no Parallelogramm, area 0; also a×a and a×(5a). (1,−2,3)×(−2,4,−6)=0, factor −2. Missing t through the factor: (1,4,2),(3,12,t): t=6. (−1,2,5),(4,t,−20): factor −4, t=−8.
- Swapping: b×a = −(a×b): opposite direction, same length, still perpendicular. a×b=(2,−7,3) → b×a=(−2,7,−3).
- Rechte Hand: Daumen = a, Zeigefinger = b, abgespreizter Mittelfinger = a×b. Left hand gives the opposite direction.
### Review day 29 (12:15), 5/5
- Diameter A(−2|3), B(6|−3): AB=√(64+36)=10, r=5. Thaleskreis = circle over a segment as diameter, from it the segment is seen at a right angle; finds the Berührpunkte. (x+1)/(x²−49): vertical asymptotes ±7 (Zähler there 8 and −6, not 0). Tangente touches, Sekante cuts in two points. c=17, a=8: Ankathete √(289−64)=15, cos α=15/17≈0,88.
- (Correction: B71-3 story was 27/27 right, not 21/21.)
### B71-3 exercise "find the mistake" (3/3), exam passed (19/19), trainer (3/3) (day 29) – block B71-3 complete
- Every component is a difference: over the cross, then subtract (never plus). Second component runs the other way: a₃b₁−a₁b₃. (2,5,4)×(2,1,1): second = 4·2−2·1.
- (0,1,2)×(3,0,1)=(1,6,−3). (1,4,−3)×(−2,3,4)=(25,2,11). (−4,−3,1)×(2,−1,3)=(−8,14,10). (2,0,4)×(4,1,−1)=(−4,18,2). (2,−1,3)×(1,4,−2)=(−10,7,9). Perpendicular to (1,0,0) and (0,1,0): (0,0,5). |a|=8, |b|=7, 30°: 28.
### Review day 29 (13:22), 5/5
- P(5|k) on (x−2)²+(y−1)²=25: (k−1)²=16, k=5 or −3. lim x→−4 (x²−16)/(x+4)=−8. Hypotenuse 14, α=60°: Ankathete 7. Upright line P(3|7) = Punkt; (3; 7) = Vektor. Zählergrad = Nennergrad+1: schiefe Asymptote.
### Review day 29 (13:32), 5/5
- Einheitskreis x²+y²=1. (5x²+x−3):(x−1): first 5x, 6x−3 remains. (x−1) may be cancelled for x→1, because x never equals 1; 0/0 is not defined. Degrees: calculator in DEG mode. Ortsvektor (0;−6): P(0|−6) on the y-axis, 6 below the origin.
## B71-1 Parallelogramm und Dreieck im Raum mit dem Kreuzprodukt, "Das Segel der Werft" (day 29, scenes 1–6)
- Parallelogramm spanned by a and b: A_P = |a×b|. Components: a₂b₃−a₃b₂, a₃b₁−a₁b₃, a₁b₂−a₂b₁. (1,0,0)×(0,2,0)=(0,0,2), area 2. (2,1,0),(1,3,0): (0,0,5), 5. (3,1,0),(1,4,0): 11. (1,0,2)×(0,3,1)=(−6,−1,3).
- Dreieck = exactly half (the diagonal splits it): A_D = ½|a×b|. Backwards: triangle 7,5 → Parallelogramm 15. (4,1,0),(2,3,0): 10, half 5. Halving is easily forgotten; the length alone is the Parallelogramm.
- In space: (2,4,7)×(3,8,1)=(−52,19,4), length √3081≈55,51. Cross (6,−2,3): length 7, triangle 3,5. (2,1,2)×(1,0,3)=(3,−4,−1), ½√26≈2,55.
- Three corners: 1. AB=B−A and AC=C−A from the same corner; 2. cross product; 3. length; 4. half. A(1|1|1), B(2|3|4), C(4|3|2): AB=(1,2,3), AC=(3,2,1), AC×AB=(4,−8,4), √96=4√6, area 2√6≈4,90 FE. A(2|1|0), B(4|1|0), C(2|1|5): 5. A(1|0|1), B(3|1|1), C(1|2|2): (1,−2,4), ½√21≈2,29.
- a×b is a vector, not a number (its length is the area); perpendicular to a and to b; exists only in 3D, not in the plane. b×a=−(a×b): all signs turn, length and area stay. (0,3,−4) → (0,−3,4), length 5.
- |a×b| = |a|·|b|·sin θ. Kreuzprodukt with Sinus, Skalarprodukt with Kosinus. 6, 5, 30°: 15.
- Parallel vectors: cross product Nullvektor, area 0, the points lie on one line = kollinear. A(2|−1|3), B(1|1|2), C(0|3|1): AB=(−1,2,−1), AC=2·AB. A(0|1|2), B(1|3|2), C(3|7|2): AC=3·AB, area 0. Test by factor: (1,3,5) ∥ (3,9,t): t=15; (2,−1,4) ∥ (−6,3,t): factor −3, t=−12.
### Review day 29 (13:49), 5/5
- (3x²+7x−2)/(x+1): schiefe Asymptote y=3x+4 (rest −6). ((4+h)²−16)/h = 8+h. c=10, α=40°: b=10·cos40°≈7,66. A(4|−2), B(1|3): AB=(−3,5). Parabel n-ter Ordnung = graph of xⁿ, n natural.
### B71-1 scene 7, story complete (day 30), 28/28, last 5/5
- Two sides and the angle between them known (no coordinates): A_D = ½·|b|·|c|·sin α, because the height is h=|b|·sin α (Gegenkathete of α), base |c|. sin 30°=0,5, sin 90°=1 (right angle: half the product of the two sides). 4, 5, 30°: 5. 7, 4, 50°: 14·0,766≈10,7.
- Backwards: area 12, sides 8 and 6: 12=24·sin α, sin α=0,5, α=30° (acute).
- Remember: three steps: Kreuzprodukt, Betrag, times ½ (only for the triangle). Both edges from the same corner.
### Review day 30 (09:18), 5/5
- (k₁+k₂)a = k₁a+k₂a, k₁(k₂a) = (k₁k₂)a, only factor 1 leaves a vector unchanged (except Nullvektor). 2(3a)−a = 5a. (12;y),(8;−6) kollinear: 12:8=1,5, y=−9. Vector + Gegenvektor = Nullvektor. Arrows with same length and direction are the same vector; other length or direction = another vector. (2;−5)+(x;3)=(7;−2): x=5.
### B71-1 exercise guess (3/3), exam passed (19/19), trainer (3/3) (day 30) – block B71-1 complete
- Triangles from two vectors: (3,3,3),(0,1,−3): (−12,9,3), ½√234≈7,6. (5,−2,1),(3,4,1): (−6,−2,26), ≈13,4. (5,−1,4),(−1,1,1): (−5,−9,4), ≈5,5.
- Three points: A(0|−1|1), B(3|−3|−3), C(4|2|3): (8,−22,17), ½√837≈14,47. A(1|0|2), B(4|1|2), C(2|3|5): (3,−9,8), ½√154. A(3|4|1), B(3|2|0), C(2|3|−1): (3,1,−2), ½√14≈1,87.
- Angle: 2, 9, 30°: 4,5. 8, 3, 90°: 12.
- Seitenvektor = Ziel minus Start. (1,2,3) ∥ (2,4,t): t=6. (4,−8,4) turned round: (−4,8,−4).
## B71-2 Dreieck und Parallelogramm in der Ebene mit der Determinante, "Der Gartenplan" (day 30), story complete 28/28, last 5/5
- In the plane there is no Kreuzprodukt; use the Determinante, written det. Rows of the determinant = two Seitenvektoren from the same corner: AB=B−A=(u₁,u₂), AC=C−A=(v₁,v₂).
- det = u₁v₂ − u₂v₁ (über Kreuz multiplizieren, subtrahieren). Mistake: Spalte mal Spalte (3·4−2·5 for rows (3,2),(4,5)); right: 3·5−2·4=7. (5,2),(3,4): 14.
- Dreieck: A_D = ½·|det|. Parallelogramm: A_P = |det|, NOT halved. Parallelogramm ABCD: sides from A, AB and AD; if A=(0|0), these are just the coordinates of B and D. A diagonal cuts it into two triangles, each half: (3,−2),(4,6): det=18+8=26, one triangle 13.
- Steps: 1. AB and AC, 2. det, 3. Betrag, 4. halve (only triangle). A(1|1), B(5|2), C(2|4): (4,1),(1,3), det 11, 5,5. A(2|1), B(6|4), C(1|5): (4,3),(−1,4), 19, 9,5. Parallelogramm A(1|2), B(5|3), D(2|6): (4,1),(1,4): 15.
- Negative det is no mistake: the sign only shows the Drehsinn. Minus: corners A, B, C im Uhrzeigersinn (negativer Drehsinn); plus: Gegenuhrzeigersinn. Area = Betrag. (12,−5),(−4,−3): −36−20=−56, area 28. A(1|5), B(4|1), C(−1|2): −17, 8,5. Order A,C,B instead of A,B,C: sign of det turns, area stays (−14 → 14, area 7).
- det=0: vectors parallel, no area, the three points lie on one line = kollinear. A(0|1), B(2|2), C(6|4): 2·3−1·6=0. Find a missing coordinate: set det=0: A(1|1), B(3|4), C(7|y): 2(y−1)−18=0, y=10. A(0|2), B(3|3), C(9|6): det=3 ≠ 0, not on a line (narrow triangle).
- Koordinatenformel (check, same area): A_D = ½·|x_A(y_B−y_C) + x_B(y_C−y_A) + x_C(y_A−y_B)|. Each x times the difference of the two other y. A(1|1), B(5|2), C(2|4): −2+15−2=11, 5,5. A(2|1), B(6|2), C(3|5): −6+24−3=15 (before halving). A(−1|3), B(4|0), C(2|6): 6+12+6=24, area 12.
- Area given, coordinate wanted: write det with k, ½·|det|=area, solve. A(0|0), B(8|0), C(3|k), k>0, area 20: det=8k, 4k=20, k=5. Base on the x-axis: x of C plays no role, only the height counts: B(9|0), C(−5|k), 27: k=6. B(10|0), 15: k=3. Without a condition the Betrag gives two values: A(0|0), B(4|2), C(k|0), area 7: det=−2k, |k|=7, k=7 or −7.
### Reviews day 30 (10:23, 10:41, 11:00), 15/15
- y=mx+t: t = y-Achsenabschnitt. Vector from O to B = Ortsvektor of B. AB = Spitze minus Fuss; B = A+AB: (1|4|−2)+(3,−2,5)=(4|2|3). (2x²−5x+1):(x−3)=2x+1, rest 4. s=2t², from 2 to 5: 14 m/s. y=3−2x and y=−2x+8 echt parallel; different slopes = exactly one common point. Secant of x² through (2|4),(4|16): 6. ∫₋₂⁶ 3 dx = 8·3 = 24.
- bestimmt divergent: f(x) grows over every Schranke (Grenzwert +∞) or falls under every Schranke (−∞). Gebrochenrationale Funktion: term is a fraction of two Polynome, x in the Nenner. λ = Parameter, p in x=p+su+tv = Stützvektor.
### Repetition B29-2 find the mistake (3/3); B71-2 exercise "put in order" (2/3), exam passed (18/18), trainer (3/3) (day 30) – block B71-2 complete
- Limit x→∞ of a fraction: divide EVERY summand by the highest power: bx becomes b/x, not b. Then fractions with x in the Nenner → 0. (7x²+5x)/(5x²+4) → 7/5 (not (7+5)/(5+4)); (9x²+6x)/(5x²+8) → 9/5; (5x²+4x)/(2x²+1) → 5/2.
- Triangle in the plane, order of lines: vector AB, vector AC, determinant u₁v₂−u₂v₁, half Betrag. A(−2|0), B(4|−4), C(5|5): (6,−4),(7,5), 30+28=58, area 29. A(−4|0), B(1|−2), C(1|1): (5,−2),(5,1), 5+10=15, 7,5. A(4|3), B(0|2), C(3|5): (−4,−1),(−1,2), −8−1=−9, 4,5.
- Usual slips: adding coordinates instead of Spitze minus Fuss; plus instead of minus between the products; forgetting the half (that is the Parallelogramm). The sign shows only the Umlaufsinn (Drehsinn), the area is positive: det=−40 → triangle 20; det=−18 → 9.
- The Determinante replaces the Kreuzprodukt in the plane, because the Kreuzprodukt exists only in space.
- Trainer: O(0|0), B(5|2), C(−1|7): 37, 18,5. Parallelogramm A(−3|−5), B(7|7), D(5|4): (10,12),(8,9), 90−96=−6, area 6. A(0|0), B(6|0), C(2|k), k>0, area 15: 3k=15, k=5.
### Review day 30 (11:58), 5/5
- 5x−4=2x+11 → x=5. Point on a Gerade: λ=−2 put in: 2+(−2)(−3)=8. Plane, z for s=2, t=−1: 1−2−4=−5. Finite limit of the Differenzenquotient at a place → ableitbar (differenzierbar) there. ∫₁^b 5 dx=30 → b=7.
### Review day 30 (12:09), 5/5
- −x+7=5x−2 → 9=6x, x=1,5. λ from a point: one line, 2−3λ=−7 → λ=3, check in the other two lines. Punktprobe in a plane: left the line of E, right the coordinate of the point: 1−s+t=4; three equations, two unknowns: two give s and t, the third is the check. x² at 5, h=0,1: 10,1 = 2·5+h is still a Sekantensteigung, not the Ableitung 10. ∫₁⁴: 1 untere, 4 obere Grenze.
## B106-1 Den Baum zeichnen und mit Pfadregeln rechnen, "Der Baum im Spielzimmer" (day 30), story complete 51/51, last 5/5
- Baumdiagramm = picture of a mehrstufiges Zufallsexperiment. Each step = Stufe (Verzweigungsebene), each single line = Ast (its Wahrscheinlichkeit is written on it), whole way from start to end = Pfad = one Ergebnis (2 Stufen: pair (Kopf; Zahl); 3 Stufen: 3-Tupel; k Stufen: k-Tupel).
- Drawing: first count the Stufen, then the results per Stufe; at every end the next Äste. Number of Pfade = multiply: 2 coin throws 2·2 = 4; wheel with 3 colours 3 times 3·3·3 = 27 (not 9).
- 1. Pfadregel = Produktregel: along ONE Pfad multiply (UND). KK = 0,5·0,5 = 0,25; ZZZ = 0,125; wheel red 0,7, blue 0,3: R–B–R = 0,7·0,3·0,7 = 0,147.
- 2. Pfadregel = Summenregel: P(Ereignis) = sum of all Pfade that fit (ODER). Exactly one Kopf in 2 throws: 0,25+0,25 = 0,5; exactly one red in 2 spins: 0,21+0,21 = 0,42; at least one Zahl: 3 Pfade, 0,75.
- Verzweigungsregel: all Äste from the same point add up to 1 (check at every point!). 3/8 and 4/8 = mistake (7/8). Missing Ast = 1 − rest: 1−0,35−0,2 = 0,45. All Pfade of a complete tree together also give 1.
- Urne OHNE Zurücklegen: Nenner sinks by 1 at every Zug; Zähler sinks only for the colour that was drawn. The Äste depend on the Zug before. 2 blue, 8 red: red 8/10, then red 7/9, blue 2/9; after blue: blue 1/9. 6 green 4 yellow, first green: green 5/9. 4 red 3 blue, first blue: red 4/6, blue 2/6.
- MIT Zurücklegen: Äste stay the same in each Stufe. 3 yellow of 5: 3/5·3/5 = 9/25; 4 of 10 twice: 0,16.
- Long Pfad: one Ast per Zug, count anew, multiply all. 2 blue 8 red (scene: only red left after two blue, Ast 1): blue, blue, red = 2/10·1/9·1 = 1/45. 4 yellow 3 green, three yellow: 4/7·3/6·2/5 = 4/35. 5 black 4 white, three white: 4/9·3/8·2/7 = 1/21. 5 red 3 blue, r r b: 5/8·4/7·3/6 (blue not drawn yet, so still 3).
- Exactly one of a colour in 2 Züge: 2 Pfade. 4 yellow 3 green, exactly one green: 12/42+12/42 = 4/7; 3 red 2 blue: 3/10+3/10 = 3/5; 2 green 4 red: 8/30+8/30 = 8/15.
- In 3 Züge: it can stand at place 1, 2 or 3 = 3 Pfade, same Zähler and Nenner in other order: work out one Pfad, times 3. 4 yellow 3 green: 3·6/35 = 18/35; 5 red 3 blue, exactly one blue: 3·5/28 = 15/28.
- «mindestens ein Treffer» = 1 − P(kein Treffer) (only one Pfad doesn't fit): 1 − (1−p)ⁿ. p=1/3, 4 throws: 1−(2/3)⁴ = 65/81 ≈ 0,80; p=1/5, 3: 1−(4/5)³; p=1/4, 3: 1−27/64 = 37/64 ≈ 0,58. Mistake: 1−pⁿ or n·p.
- «mindestens zwei haben dieselbe» = 1 − alle verschieden. 4 children, numbers 1–8: 8/8·7/8·6/8·5/8 ≈ 0,410, so 0,590. 2 children: 1/8. Birth months: Nenner 12; 3 people: 1−12/12·11/12·10/12 ≈ 0,24.
- Totale Wahrscheinlichkeit: first Stufe chooses the case (coin → urn, weather), add ALL ways to the goal. Urn 1: 3 of 5 red, urn 2: 1 of 4: ½·3/5+½·1/4 = 3/10+1/8 = 17/40. 2/5 and 3/4: 0,575. Rain 0,4 (many guests 0,2), no rain 0,6 (0,7): 0,08+0,42 = 0,50. Train strike 0,1 (late 0,8), else late 0,1: 0,08+0,09 = 0,17.
- «beide gleich» = r r + b b; «verschieden» = the rest (or r b + b r). 5 red 2 blue: 20/42+2/42 = 11/21, verschieden 10/21. Only 1 blue ball: b b has 0. 6 black 2 white, verschieden: 12/56+12/56 = 3/7.
- Tischtennis auf zwei Gewinnsätze (first to 2 sets wins), Pfade of different length: A wins with (A;A), (A;B;A), (B;A;A); B with (B;B), (B;A;B), (A;B;B). Next Ast depends on the set BEFORE. A: first set 0,40 (B 0,60); after A's set A 0,44 (B 0,56); after B's set A 0,46 (B 0,54). (A;B;B) = 0,40·0,56·0,54 = 0,12096.
- Mia 0,6 first, after own set 0,7, after Jan's 0,4: (M;M) 0,42 + (M;J;M) 0,6·0,3·0,4 = 0,072 + (J;M;M) 0,4·0,4·0,7 = 0,112 → 0,604.
- Already 1:0: only the Teilbaum from there, the first Ast is no longer multiplied. Mia leads: 0,7+0,3·0,4 = 0,82. At 0:1 Axel needs two sets: 0,46·0,44.
### Reviews day 30 (12:36, 12:52, 13:14, 13:32), 20/20
- Punktprobe: λ the same in ALL lines, also the sign; one wrong line is enough. Plane (1,0,2)+s(1,1,0)+t(0,2,1), P(3|6|z): s=2, t=2, z=4. Points on one line: AC = 3·AB. In a plane check a Widerspruch = not in the plane.
- x² at −3 with h: −6+h. 2x² at 1: 4+2h. Ableitung of a Gerade = its slope m, everywhere. x²−8x: f'(3) = −2. Obersumme O₃ of x² on [0,6]: 2·(4+16+36) = 112; falling function: Obersumme takes the left Rand. ∫₋₁⁴(−3)dx = −15. ∫5t dt: Integrand 5t, Variable t.
- A(2|5), B(2|−1): direction (0,−6). Distance (−1|3),(7|−3): 10. K(−5|3) to the origin: (5,−3). 2a+3b, 3a−2b: component by component.
### Repetition B30-1 lines (3/3), explain B83-1 (2/2), B106-1 exercise guess (3/3), review (14:24, 5/5) (day 30)
- (x²−x−12)/(x²−9) = (x+3)(x−4)/((x+3)(x−3)) = (x−4)/(x−3): x=3, y=1. (x²−4)/(x²−3x−10) = (x−2)/(x−5): x=5, y=1 (x=2 is only a Nullstelle of f). Always cancel first, else you take a Loch for an Asymptote. (x²−6x)/(7x²+9) → 1/7.
- 3 dark 6 light, both the same colour: 6/72+30/72 = 50 %. 5 people, birth months, at least two the same: 1−12·11·10·9·8/12⁵ ≈ 61,8 % (5 people = 10 pairs). Rain 0,7 (late 0,8), else late 0,5: 0,56+0,15 = 71 %; the total lies between the two values, nearer to the more frequent case.
- 1/x has slope −1/25 at x=5 AND x=−5. Value 5 on [0,2], −2 on [2,6]: integral 10−8 = 2. z=4a−b: −3z = −12a+3b. Grundgesamtheit = the objects themselves (all Velos of the town), not their age and not their owners.
### B106-1 exam passed (19/19) (day 31); trainer "3 in a row right" still open
- 2 blue 8 red without Zurücklegen: r r 28/45; exactly one blue in 2 Züge 16/45; r r r 7/15; exactly one blue in 3 Züge 7/15. 6 red 8 blue, r r: 15/91. 4 red 8 blue, exactly one red: 16/33. With Zurücklegen 2 red 6 blue, r r: 1/16.
- Axel/Bernd: (B;B) = 0,6·0,54 = 0,324; (A;B;A) = 0,4·0,56·0,46 = 0,10304. Axel already 1:0: 0,44+0,56·0,46 = 0,6976. Axel wins the match: 0,4·0,6976 + 0,6·0,46·0,44 = 0,40048. Pfade of a tree need not have the same length.
### Review day 31 (09:30), 5/5; trainer B106-1 (3/3) – block B106-1 complete
- Edge between the two walls = x₃-Achse. Gleichsetzen leaves 6=6: identical, unendlich viele common points. x² up to 3, then mx−9: slopes equal m=6, heights then fit too.
- 2 red 7 blue with Zurücklegen r r 4/81; 9 red 5 blue without: r r 36/91; 7 red 2 blue, r r r: 5/12.
### Reviews day 31 (09:41, 09:55, 10:11, 10:36, 10:54), 25/25
- 4x+1 and 2ax+1 identical: a=2. 5x=24+2x: x=8. (4;a) and (−6;9) kollinear: k=−1,5, a=−6. Height at 10 cm down, 2 cm per unit: p₃=−5. 3x+1 up to 2, then x²+c, stetig: c=3. 12/x: g'(2)=−3. √5 is a constant, Ableitung 0.
- f(5)=2, f'(5)=−3: height 2, falling. Tangente through (4|1),(6|7): f'(4)=3. More Streifen: U may not sink, O not rise, U≤O. 1+…+50 = 50·51/2 = 1275. x⁹−3x⁴ → 9x⁸−12x³.
- (0;3)+s(1;−2) and (2;q)+t(−2;4) identical: s=2, q=−1. Probe of a Linearkombination: ALL lines must fit. Population: sachlich, räumlich, zeitlich abgegrenzt (was, wo, wann).
## B104-1 Bedingte Wahrscheinlichkeit: Definition und Berechnung (day 31), story complete 53/53, last 5/5
- Bedingte (= konditionale) Wahrscheinlichkeit P_B(A) or P(A|B): Wahrscheinlichkeit of A when B has already happened. The small letter below (or behind the line) = the Bedingung. B makes the set of possible results smaller: B is das neue Ganze, everything outside fällt weg. First find the new whole, then divide.
- Definition: P_B(A) = P(A∩B)/P(B), only for P(B) > 0 (never divide by 0). Schnitt on top, Bedingung below. 0,3/0,4 = 0,75. P(A∩B)=0,27, P(A)=0,9, P(B)=0,6: 0,45 (P(A) is not needed).
- Gleichverteilung (Laplace) ONLY: count, P_B(A) = |A∩B|/|B|. Die, «4, 5 oder 6», even: 2/3. «höchstens 5», even: 2/5. 12 sides, B durch 3 teilbar {3,6,9,12}, A > 5: 3/4. All results must be gleich wahrscheinlich.
- Gezinkt (unfair): do not count, add the probabilities. P(1..4)=0,1;0,2;0,3;0,4: B={2;3}, A={3}: 0,3/0,5=0,6; B={3;4}, A={4}: 4/7. P=0,4;0,1;0,2;0,3: B={1;2;4}, A={4}: 0,3/0,8=0,375; B={1;3}, A={1}: 0,4/0,6=2/3 (not 1/2).
- P_B(A) and P_A(B) are mostly different. A={6}, B=even: P_B(A)=1/3, P_A(B)=1. A={5;6}, B=even: P_A(B)=1/2, P_B(A)=1/3. Empty Schnitt → 0.
- Find the Bedingung: P(B) = P(A∩B)/P_B(A): 0,1/0,2=0,5; 12 % girls and Volleyball, 25 % of the girls play: 0,12/0,25 = 48 % girls.
- Vierfeldertafel: the row or column of the Bedingung is the new whole: cell A∩B divided by the row sum (A given) or column sum (B given); the total is not needed. Row A 40, cell 10: P_A(B)=0,25. Fields A,B 18; A,B̄ 12; Ā,B 42; ĀB̄ 48: P_B(A)=18/60=0,3. 50 smokers, 80 cough, 20 both: share of the smokers who cough 20/50; share of smokers among the coughing 20/80. «der Raucher», «von den …» shows the Bedingung.
- Same Bedingung: P_B(A)+P_B(Ā)=1 (starts in the cold 0,87 → not 0,13). With different Bedingungen (B and B̄) NOT. From P_B(A)=0,7 only P_B(Ā)=0,3 follows, nothing about P(Ā), P_A(B), P_B̄(A).
- Unabhängig: P_B(A)=P(A), the Bedingung changes nothing. «höchstens 4», even: still 1/2. Check: P(A)·P(B)=P(A∩B) (Produktregel; only then may you multiply directly): 0,35·0,6=0,21. P(A)=0,3, P_B(A)=0,5: abhängig.
- Square with area 1 (rows X, X̄; columns Y, Ȳ): P(X)=0,6, P(Y)=0,5, Schnitt 0,2 → X∩Ȳ=0,4, X̄∩Y=0,3, rest 0,1. 0,7/0,4/0,3: X̄∩Y = 0,1. Oder = three fields: P(X∪Y)=P(X)+P(Y)−P(X∩Y) (Schnitt is in both, so take it off once): 0,6+0,5−0,2=0,9; 0,55+0,35−0,15=0,75. Neither: 1 − oder (70 %, 40 %, both 30 %: 20 %). P_Y(X)=0,2/0,5=0,4; P_X(Y)=0,2/0,6=1/3.
- Field = row times Bedingte: P(M∩K)=P(M)·P_M(K). Lea tired 0,3, coffee when tired 0,9, else 0,2: fields 0,27; 0,03; 0,7·0,2=0,14; 0,7·0,8=0,56; sum 1.
- Totale Wahrscheinlichkeit = add all ways: P(K)=0,27+0,14=0,41. Rain 0,25 (bus 0,8), else 0,4: 0,2+0,3=0,5.
- Backwards = Satz von Bayes: P_T(K) = P(K)·P_K(T)/P(T) = günstiger Weg / all ways to T. Steps: 1. translate the numbers (P(K), P_K(T), P_K̄(T)), 2. P(K̄)=1−P(K), 3. both products, 4. add = P(T), 5. divide. Coffee → tired: 0,27/0,41≈0,66. Machine 1 60 % (5 % defekt), machine 2 40 % (10 %): defekt 0,07, from machine 1: 0,03/0,07≈0,43.
- Test: ill 5 %, positive if ill 80 %, positive if healthy 10 %: 0,04 and 0,095, P(T)=0,135, P_T(K)≈0,30. Ill 2 %, 90 %, 5 %: 0,018/0,067≈0,27. Denominator = ALL positives, ill and healthy. Rare illness: many more healthy people, so most positive tests come from them (false alarms), even if the test finds 99 % of the ill. P_K̄(T)=0,1 = 10 % of the healthy are positive (not of all, not of the positives).
### B104-1 exercise "find the mistake" (3/3), exam passed (19/19) (day 31)
- Typical mistake: P(A|B) divided by P(A). Behind the line stands the Bedingung, divide by ITS probability: 100 people, A 30, B 50, both 5: 0,05/0,5 = 1/10. A 60, B 40, both 10: 0,1/0,4 = 1/4. A 50, B 25, both 20: 0,2/0,25 = 4/5.
### Trainer B104-1 not seen yet; reviews day 31 (11:49, 12:02), 10/10; trainer B26-2 again (3/3); explain B83-2 (2/2)
- O_n of x on [0;1] = 1/2 + 1/(2n) (O_25 = 0,52); gap O_n − U_n = 1/n (0,02 → n=50). (2+h)³ = 8+12h+6h²+h³, so ((2+h)³−8)/h = 12+6h+h².
- Parallelogramm: vector to the crossing of the Diagonalen m=0,5(a+c) → c=2m−a: m=(5;3), a=(4;1): c=(6;5).
- Kollineare Richtungen and Punktprobe with different t → parallel (point not on the line). Abgrenzung sachlich (who/what), räumlich (where), zeitlich (when). Hochzeiten of a year = Bewegungsmasse.
- Stetig at the join: 5x up to 3, then x+q: q=12.
### Trainer B104-1 (3/3) – block B104-1 complete (day 31)
- Backwards to the Bedingung: P(B) = P(A∩B)/P_B(A): 0,32/0,4 = 0,8. Die, B = at least 4, A = gerade: P_B(A) = 2/3.

## B104-2 Multiplikationssatz und totale Wahrscheinlichkeit, "Lars und die drei Tetraeder" (day 31, story complete, exam open)
- Zweistufig: the second Stufe often depends on the first. Ast from B to A carries P_B(A) = P of A unter der Bedingung B (B has already happened). Rain R, then Stau S: Ast R→S is P_R(S); P(R∩S) belongs to the whole Pfad.
- Multiplikationssatz = erste Pfadregel: P(A∩B) = P(B)·P_B(A), for P(B)>0 (from the definition of the bedingte Wahrscheinlichkeit, both sides times P(B)). 70 % Menü, of them 30 % Dessert: 21 % of all.
- Lars's gezinkte Tetraeder: blau P(1..4) = 0,1; 0,2; 0,3; 0,4. gelb 0,3; 0,4; 0,1; 0,2. First throw blau; ungerade → then gelb, gerade → blau again. First 1 and then (gelb) 1: 0,1·0,3 = 0,03. P(B)=P(ungerade)=0,1+0,3=0,4.
- Possibilities of ONE throw: add (1 or 3, never both). Steps one after the other: multiply.
- Satz der totalen Wahrscheinlichkeit = zweite Pfadregel: P(A) = P(B)·P_B(A) + P(B̄)·P_B̄(A), with P(B̄)=1−P(B). Multiply each Pfad to A, then add. Use it for "A, no matter which first case" (bus late in any weather). A = second throw 1 or 2: 0,4·0,7+0,6·0,3 = 0,28+0,18 = 0,46. 0,7/0,2/0,6: 0,14+0,18 = 0,32. Rain 0,3, late 0,4, else 0,1: 0,19. Mistakes: mean of the two Äste; P(B) for the second Pfad too; 1−0,9 instead of the given P_B̄(A).
- More cases: P(A) = Σ P(B_i)·P_Bi(A), i=1..n, if B_1..B_n are a Zerlegung of Ω: no overlap, together everything (sum of P = 1). B and B̄ always are one. Die: {1;2} and {3;4;5;6} yes; {1;2;3} and {5;6} no (4 missing); 2 in both: no. P(B3)=1−0,45−0,35=0,2.
- 3 Säckchen 0,5/0,3/0,2 with win 0,1/0,2/0,5: 0,05+0,06+0,1 = 0,21; no win 1−0,21 = 0,79. Machines 50/30/20 %, defekt 2/5/10 %: 0,01+0,015+0,02 = 4,5 %.
- Ohne Zurücklegen: on the second Ast numerator and denominator both sink. 4 rot, 3 blau: rot-rot 4/7·3/6 = 2/7. 2 rot of 5: 2/5·1/4. 5 rot 3 blau, both blau: 3/8·2/7 = 3/28. Gleiche Farbe = two Pfade: 4/7·3/6 + 3/7·2/6 = 18/42 = 3/7; 4 grün 5 gelb: 12/72+20/72 = 4/9. Verschiedene Farben = rot-blau AND blau-rot.
- Coin chooses the Urne: first Äste 1/2 each. Rot 1/4 and 2/3: 1/8+1/3 = 11/24. Rot 1/2 and 1/4: 3/8.
- Backwards: P_A(B) = P(A∩B)/P(A) = Pfad over B / sum of all Pfade to A = Satz von Bayes. Not the same as P_B(A): 0,28/0,46 = 14/23 ≈ 0,609 (forwards 0,7). P(B)=0,5, P_B(A)=0,8, P(A)=0,64: 0,4/0,64 = 0,625. 0,3/0,6/0,1: 0,18/0,25 = 0,72. 0,6/0,2/0,7: 0,12/0,40 = 0,3. Cards 25 % (pass 80 %), others 40 %; passed → without cards 0,3/0,5 = 0,6.
- Words: "nur 30 % der Alarme sind echt" = P_A(E)=0,3 (the whole = the Alarme = Bedingung). P_E(A) = how often the Alarm goes when it is a real Einbruch.
- Baum mit Lücken: Pfad = first Ast · second Ast, so missing Ast = Pfad : other Ast (0,24:0,6 = 0,4; 0,15:0,3 = 0,5; 0,21:0,35 = 0,6). P(A) known: solve the equation: 0,4 = 0,5·0,6+0,5x → x = 0,2; 0,46 = 0,4·0,7+0,6x → x = 0,3.
- Rauchmelder: Brand 1 %, piept then 95 %, without Brand 3 %: 0,0095 + 0,99·0,03 = 0,0297 → P(A)=0,0392; P_A(B) ≈ 0,242. Brände are selten, so most Alarme come from the many nights without Brand. More Brände, same Melder: P_A(B) gets bigger. Same with illness and test: 2 % ill, healthy positive 5 %: path healthy and positive 0,98·0,05 = 0,049. Spam 20 %, "gratis" 60 % / 5 %: 0,12/0,16 = 0,75.
### Reviews day 31 (12:33, 12:49, 13:12, 13:26), 20/20
- (12√x)' at 9 = 2. (∛x)' = 1/3·x^(−2/3). (2cos x − sin x)' = −2sin x − cos x. (e^x+x²)' = e^x+2x. O_3 of x² on [0;3] = 14. (−6;−3) = −3·(2;1): kollinear, entgegengesetzt.
- 35 % of 240 = 84. Compare Gemeinden only with relative Häufigkeiten (Grösse der Population needed). P=0,02: possible but unlikely; P=0: unmöglich.
### Repetition B49-1 area (3/3); B104-2 exercise guess (3/3), exam passed (19/19), trainer (3/3) – block B104-2 complete (day 32)
- Integral as area with sign (under the x-axis negative): ∫ from −3 to 4 of (2x−2): Dreiecke −16 and 9, sum −7. ∫ from 2 to 5 of (2x+4): Rechteck 24 + Dreieck 9 = 33; with F(b)−F(a) the same. Obersumme O_3 of x²+3 on [0;3]: 4+7+12 = 23; the Integral is a bit smaller, narrower Streifen come closer.
- Rare illness 0,5 %, test finds 95 %, 8 % of the healthy positive: P(ill if positive) = 0,00475/0,08435 ≈ 5,6 %: many positive tests come from the many healthy people.
- Rain 60 %, bus late 55 % / else 25 %: 0,33+0,10 = 43 %. The total always lies between the two values, nearer to that of the more frequent case.
- 3 dark, 5 light Pralinen, two without Zurücklegen, same colour: 6/56+20/56 = 46,4 %. With about equal numbers of both kinds, same colours are a bit rarer than different ones.
- Exam types: missing Ast (0,42−0,3)/0,4 = 0,3; blau, B={2;3}, Pfad 0,3: second Ast 0,3/0,5 = 0,6; blau 2 then blau 4: 0,2·0,4 = 0,08; P(Ā) = 1−0,46 = 0,54; P_A(B) = 0,56/0,66 ≈ 0,848; trainer 0,35/0,56 = 0,625.
### Review day 31 (14:11), 5/5
- x⁴−3x²: f'' = 12x²−6. n = 80, relative Häufigkeit 0,15: 12 times. Two coin throws in order: Ω={KK;KZ;ZK;ZZ}. Glücksrad 1/2, 1/4, 1/4: no Laplace (not equally likely). Zug 8 of 40 = 0,2.

### Reviews day 32 (09:06, 09:35, 09:57, 10:19), 20/20
- Point (3|−1|2): 3 along x₁, 1 left, 2 up. Spurpunkt = where a Gerade meets a Koordinatenebene; the index leaves out the coordinate that is 0: (5|0|−2) is S₁₃. (4;6;1)+t(1;−2;3): S₁₃ with 6−2t=0, t=3, x₃=10. (3;−2;10)+t(−1;2;−5) meets the floor x₃=0 at t=2: (1|2|0). Negative t is allowed. S₂(0|4|0), S₃(0|0|6): Richtung (0;−4;6) ∥ (0;2;−3).
- Kreuzprodukt: 1st comp. a₂b₃−a₃b₂, 2nd a₃b₁−a₁b₃ (only rows 1 and 3), 3rd a₁b₂−a₂b₁. (3;1;0)×(1;4;0): Parallelogramm 11. Dreieck = half the Betrag: (4;1;0),(2;3;0) → 5. (1;0;2)×(0;3;1) = (−6;−1;3). (3;1;2)×(2;4;−1) = (−9;7;10).
- (x⁹)'=9x⁸; (−2x⁵)'=−10x⁴; ¼x⁸ at −1: 2x⁷ = −2. Produktregel u'v+uv': 5·4+2·(−1)=18; x²·x⁴ → 6x⁵ (not u'·v'); (2x+5)(x−1) → 4x+3.

## B36-1 Ableiten mit der Definition: die h-Methode, "Die Rampe im Skatepark" (day 32, story complete, exam open)
- Differenzenquotient (f(x+h)−f(x))/h = Steigung of the Sekante (the board from x to x+h), still without Grenzwert. Differentialquotient = Ableitung f'(x) = lim h→0 of it = Steigung of the Tangente. Example: height 4 to 10, h=2 → 3 (don't forget to divide by h). x² from 2 to 2,5: 2,25/0,5 = 4,5 (Tangente at 2: 4).
- Two ways of writing: h = x−x₀, x = x₀+h, same Grenzwert. x₀=4, x=4,3: Nenner h=0,3.
- Method: 1. write (f(x+h)−f(x))/h. 2. expand (binomische Formel), subtract; everything without h drops out. 3. factor out h and cancel. 4. only then h→0. h=0 too early gives 0/0 (dividing by zero not allowed), the most frequent mistake. If an h is still there at the end (8x+4h), the Grenzwert was forgotten: that is still the Sekantensteigung.
- x²: (2xh+h²)/h = 2x+h → 2x. At 3: 6+h → 6. At 5: 10+h. At −6: −12+h → −12. lim (10h−h²)/h = 10.
- Gerade mx+q: Steigung m everywhere (5x−2 → 5; 3x+7 → 3; 8−2x → −2). Constant c: 0/h = 0, Ableitung 0 (not "undefined": only zero in the Nenner would be).
- Sums: treat each part on its own, then add (with minus: subtract). x²+3x at 2: 4h+h²+3h → 7+h → 7. x²+2x: f(3+h)−f(3)=8h+h². x²+7x at 1: 9. x²−4x at 3: 2+h → 2. x²−6x at 4: 2+h. Factor in front stays: 5x² at −1: 5(−2+h) → −10. 3x²−5x at 2: 7+3h → 7.
- General: 3x²+4x+1: h(6x+3h+4)/h → 6x+4, the 1 drops out. 4x²: 8x+4h → 8x. 2x²−6x+9: 4x+2h−6 before the Grenzwert → 4x−6. The rules are faster; h-Methode when the task says "mit der Definition".
- Hoch drei: (x+h)³ = x³+3x²h+3xh²+h³ (numbers 1,3,3,1; don't forget the Mischglieder). (1+h)³−1 = 3h+3h²+h³. (2+h)³ = 8+12h+6h²+h³. x³: 3x²+3xh+h² → 3x². At 5: 75+15h+h² → 75. At −1: 3−3h+h² → 3. 2x³ at 2: 2(12+6h+h²) → 24.
- Bruch 4/x: (1/h)·(4/(x+h)−4/x); common Nenner x(x+h): (4x−4(x+h))/(x(x+h)) = −4h/(x(x+h)); cancel h: −4/(x(x+h)) → f'(x) = −4/x² (falls everywhere). 7/(x+h)−7/x = −7h/(x(x+h)). 6/x at −2: −1,5. 5/x at 1: −5/(1+h) → −5.
- Wurzel √x: extend top and bottom with the sum N=√(x+h)+√x; third binomische Formel (a−b)(a+b)=a²−b² gives (x+h)−x = h on top; cancel: 1/(√(x+h)+√x) → f'(x)=1/(2√x) for x>0. At 25: 1/10, at 16: 1/8.
- Geschwindigkeit: average = way/time = (s(t+h)−s(t))/h, momentan v(t)=s'(t) (h→0). s=3t² at 2: 12+3h; between 2 and 3 (h=1): 15 m/s; at the moment 2: 12 m/s. s=kt² → v=2kt; the average from the start (s(2)/2=6) is only half as big, because he starts from standing. 6t² at 5: 60. 2t²+3t at 2: 11+2h → 11. 2t² at 4: 16, average of the first 4 s 8, difference 8.
- Remember box B36-1: x₀ form f'(x₀) = lim x→x₀ (f(x)−f(x₀))/(x−x₀); h form f'(x₀) = lim h→0 (f(x₀+h)−f(x₀))/h, h = x−x₀.
### Explain B104-1 (2/2); B36-1 exercise "find the mistake" (3/3), exam passed (18/18) (day 32)
- Vierfeldertafel: table with the four combinations of A, Ā and B, B̄, with sums.
- Typical mistake h-Methode: (2+h)² written as 4+h² (Mischglied forgotten, gives f'=0). Right: (a+h)²=a²+2ah+h². (6+h)²=36+12h+h² → 12. 4(5+h)² = 100+40h+4h² → 40.
### Reviews day 32 (11:17, 11:27), 10/10; trainer B36-1 (3/3) – block B36-1 complete (day 32)
- Dreieck = half the Parallelogramm: triangle 7,5 → 15. a×b=(6;−2;3): Betrag 7, triangle 3,5.
- 2nd component a₃b₁−a₁b₃: (5;0;−2)×(1;3;4) → −22 (swapped gives wrongly +22). Senkrecht to two vectors: every multiple of the Kreuzprodukt, check both Skalarprodukte = 0: (1;2;0),(0;1;1) → (2;−1;1) or (−4;2;−2).
- Spurpunkte: E: (0;0;3)+t(1;0;0)+s(0;2;1): S₁ missing (2s=0 and 3+s=0 contradict), S₂(0|−6|0), S₃(0|0|3).
- (2f+g)' = 2f'+g': 2·4−9=−1. s=1,5t² → v=3t, at 8: 24 m/s. (x²−3)·4x → 12x²−12. u=2,u'=3,v=4,v'=5: (u/v)'=(12−10)/16=1/8.
- Sinussatz: every side over the sine of the angle opposite it: p/sin δ = r/sin ε.
- Trainer h-Methode: 7x+4 → 7; −2x²−x at 0: −1; x³ at 2: 12.
## B36-2 Ableitungsregeln und Kettenregel, "Der Ableitungs-Escape-Room" (day 32, story complete 11/11 + 5 last; exercise, exam, trainer open)
- Potenzregel (xⁿ)' = n·xⁿ⁻¹; Faktor bleibt; Summe Glied für Glied; Konstante fällt weg. 4x³−2x²+7 → 12x²−4x. 2x⁵+3x → 10x⁴+3. −x⁴+6x²−11x+2 → −4x³+12x−11. 3x⁵−10x: f'(−1)=15−10=5.
- Kettenregel: äussere Ableitung mal innere Ableitung; in die äussere Ableitung setzt man die innere Funktion wieder ein. Innere Funktion v = was zuerst ausgerechnet wird (sin(4x²): innen 4x², aussen sin). Two steps one after the other, each changes the slope by its factor → multiply.
- (2x+1)³: v=2x+1, v'=2, u=v³, u'=3v² → 6(2x+1)². (4x−3)² → 8(4x−3). (2x−5)⁴ → 8(2x−5)³, at 3: 8. (3x−4)⁵ → 15(3x−4)⁴.
- Most frequent mistake: forgetting the innere Ableitung. sin(4x²) → 8x·cos(4x²), not cos(4x²). (cos v)' = −sin v (times v'): cos(5x) → −5sin(5x); cos(x³) → −3x²sin(x³) (the inside stays x³). sin(6x) → 6cos(6x). −4sin(2x)+3 → −8cos(2x), at 0: −8 (cos 0=1). Calculator on Bogenmass (RAD).
- e-Funktion: (e^v)' = v'·e^v. e^(5x⁴) → 20x³e^(5x⁴). 5e^(−2x) → −10e^(−2x), at 0: −10 (e⁰=1). e^(3x) → 3e^(3x). 2e^(x²) → 4x·e^(x²).
- "Wie viele kommen gerade pro Stunde dazu?" = Ableitung. B=400e^(0,3t): B'=120e^(0,3t), B'(2)=120e^0,6≈219 pro Stunde. B=250e^(0,4t): B'=100e^(0,4t), B'(3)=100e^1,2≈332.
- Logarithmus: (ln v)' = v'/v (unten das ganze Innere, oben seine Ableitung). ln(x²+6) → 2x/(x²+6). ln(9x−1) → 9/(9x−1). ln(x²+1): f'(3)=6/10=0,6.
- Wurzel: (√v)' = v'/(2√v), kürzen immer am Schluss. √(x²+7) → x/√(x²+7). √(6x+1) → 3/√(6x+1). √(x²+9): f'(4)=4/5=0,8.
- Quotientenregel (g/h)' = (g'h − gh')/h², NAZ minus ZAN. x/(x+1) → 1/(x+1)². x/(x+2) → 2/(x+2)². 4x/(x+3) → 12/(x+3)². (x−1)/(x²+1): Zähler 1·(x²+1)−(x−1)·2x, f'(1)=2/4=0,5.
- Produkt mit Kette: first Produktregel (g·h)'=g'h+gh', then Kettenregel in the factor that needs it. (x²+1)sin(3x) → 2x sin(3x)+(x²+1)·3cos(3x). x·cos(2x) → cos(2x)−2x sin(2x). (x+2)(3x−1)² → (3x−1)²+(x+2)·2(3x−1)·3, at 1: 4+36=40.
- With e and ln: x³ln x → 3x²ln x+x² (x³·1/x=x²). x ln x → ln x+1. x²e^(4x) → e^(4x)(2x+4x²) (ausklammern). x·e^(5x) → e^(5x)(1+5x). x³e^(2x): f'(1)=5e²≈36,95.
- Zwiebel (several layers): schälen von aussen nach innen, each layer gives exactly one factor, multiply all. ((2x+1)²+3)⁵ → 5(…)⁴·2(2x+1)·2 = 20(2x+1)((2x+1)²+3)⁴. ((5x+2)³−1)²: innermost 5x+2 (calculated first, derived last, factor 5). (x²+4)⁵ → 10x(x²+4)⁴. (x³+1)⁴ → 12x²(x³+1)³. ((x+1)²+1)³: f'(0)=3·4·2=24.
- Höchster Wert von c(t)=8t·e^(−t/2): c'(t)=0. c'=8e^(−t/2)+8t·(−½)e^(−t/2)=8e^(−t/2)(1−t/2). e^(…) nie null → Klammer 0 → t=2; before it rises, after it falls. Height from c, not c': c(2)=16e^(−1)≈5,89 mg/l. 2t·e^(−t/4) → 2e^(−t/4)(1−t/4). 3t·e^(−t/7): highest at t=7. 6t·e^(−t/3): t=3, 18/e≈6,62. c'=5e^(−t/4)(1−t/4) at t=6: Klammer −0,5 → c'<0 → fällt (max at 4).
### Reviews day 32 (11:56, 12:12, 12:38), 15/15
- |a×b| = |a||b|sin φ: 6·5·sin30°=15. Parallel: (2;−1;4),(−6;3;t): factor −3 → t=−12. Triangle (0|1|2),(1|3|2),(3|7|2): AC=3·AB, kollinear, area 0. (1;4;−3)×(−2;3;4)=(25;2;11).
- Rechte Hand: Daumen a, Zeigefinger b, Mittelfinger a×b (linke Hand = Gegenrichtung).
- Scheitel x²−8x+3: 2x−8=0 → x=4. 10/x at 5: −0,4. (5x+1)/(x+2) at 1: 1. 7x−2x⁴ → 7−8x³. (x²−5)·√x → Produktregel.
- Sinussatz: a=8, sin α=0,5, sin β=0,75 → b=12. Höhe auf c = b·sin α: 10·sin40°≈6,43. a=9, α=30°: 2R=18, R=9.
- Tetraeder twice: Augensumme 6 has 3 Ergebnisse (2;4),(3;3),(4;2); mindestens eine 4: 7/16.
- Remember box B36-2: Kettenregel f(x)=u(v(x)) → f'(x)=u'(v(x))·v'(x). Faktorregel (a·g)'=a·g'. (g±h)'=g'±h'. Quotientenregel only where h(x)≠0. Produkt mit Verkettung: zuerst Produktregel, then in each part the Kettenregel.
### Repetition B32-2 guess (3/3); B36-2 exercise "find the mistake" (3/3), exam passed (20/20); review 5/5; explain B106-1 (2/2) (day 32); trainer B36-2 still open
- s(t)=1,5t² at t=5: 15 m/s; 3t² at 7: 42 m/s. Gleichmässige Beschleunigung aus dem Stand: final speed = double the average.
- √198 with the Tangente in (196|14): 14+2/28≈14,071 (tangent lies almost on the curve near the Berührpunkt).
- Mistakes: (5x+2)/(2x+5): order u'v − uv' because of the minus → 21/(2x+5)² (not −21). x² sin x → 2x sin x + x² cos x (not 2x·cos x). (2x−1)² → 4(2x−1), f'(−1)=−12 (innere Ableitung!).
- Exam: √(5x+3) → 5/(2√(5x+3)). (x²+1)³ → 6x(x²+1)². x²ln x → 2x ln x + x. ln(5x+2) → 5/(5x+2). ((3x−1)²+5)⁴ → 24(3x−1)((3x−1)²+5)³. e^(5x⁴) → 20x³e^(5x⁴). √(4x+1) → 2/√(4x+1). (−3x+8)⁶ → −18(−3x+8)⁵. √(x²−3) → x/√(x²−3). In u'(v(x)) the innere Funktion is put back in.
- Review: Sinussatz a=7, b=4, α=65° → sin β=4 sin65°/7≈0,518, β≈31,19°. 3 Münzwürfe: 2·2·2=8 Elementarereignisse. Tetraeder twice: Summe 5 most likely (4 Paare). Kreisdiagramm 12 % → 12·3,6°=43,2°. Klasse [10,20): 10 counts, 20 not.
- 2. Pfadregel: P(Ereignis) = Summe aller zugehörigen Pfade. Verzweigungsregel: Äste vom selben Punkt together 1.
### Review day 32 (13:47), 5/5; trainer B36-2 (3/3) – block B36-2 complete (day 32); review (14:06), 5/5
- Sinussatz: α=70°, β1=50°: β2=130° fällt weg, denn 70°+130°>180° (stumpfe Winkel sind sonst erlaubt). Ergebnismenge Ω als Ereignis = das sichere Ereignis. 9 von 24 → 135° im Kreisdiagramm. «50 bis unter 75» = [50,75). 5x²−3=2x²+4x → 3x²−4x−3=0, b=−4.
- Tetraeder twice: «Augensumme höchstens 8» ist sicher. Mehrfachnennungen (zusammen 140 %) → kein Kreisdiagramm, Stabdiagramm geht. Klassenmitte 12 bis unter 20: 16. 6−x²+4x=0: a=−1, b=4, c=6. x²+3x−18=0 → −6; 3.
- Trainer: (−x−4)⁴ → −4(−x−4)³. sin(x²) → 2x cos(x²). x²e^(4x) → 2x e^(4x)+4x² e^(4x).
## B44-1 Tangentengleichung in vier Schritten, "Die Skater-Rampe" (scenes 1–4, day 32)
- Tangente = line that touches the curve at a point (like a board lying on it, or riding straight on when you hold the handlebar straight). Berührpunkt P(x0|f(x0)): there curve and Tangente have the same Höhe AND the same Steigung. m = f'(x0).
- Method: (1) Höhe y0=f(x0) → P. If the point is given, skip this. (2) derive f'(x). (3) m=f'(x0). (4) put P and m into y=mx+b, find b, write t(x)=mx+b.
- Do not mix: f(x0) = Höhe, f'(x0) = Steigung. From t(x)=5x−3 at x0=2: f(2)=t(2)=7, f'(2)=5.
- Examples: x² at 3: P(3|9), m=6, 9=18+b → y=6x−9 (meets the y-axis at −9). x²+1 at 2: P(2|5), m=4 → 4x−3. x²+3x at 1: P(1|4), m=5 → 5x−1. m=2 through (3|10): b=4.
- x³−4x at −3: Höhe −15. 2x²−5 at 1: P(1|−3), slope 4. x⁴−2x³+5 → 4x³−6x². 3x²−8x at 1: m=−2, Höhe −5.
### B44-1 scenes 5–15, story complete (day 33), 49/49, last 5/5 (exercise, exam, trainer still open)
- Negative numbers always in Klammern: b = y0 − m·x0. P(−1|1), m=−5: b=1−(−5)(−1)=−4 → y=−5x−4. (−2|1), m=−3: b=−5. x²+5x at −2: P(−2|−6), m=1 → x−4.
- Higher powers the same: x³+2x at 1: 5x−2. x³+x at 2: m=13 (10 is only the Höhe). x³−4x at 2: f=0, m=8, b=−16.
- Punkt-Steigungs-Form (fast way): y = f'(x0)(x−x0)+f(x0), then simplify. Before the Klammer always the slope, at the end always the Höhe. (x−x0) = horizontal distance from the Berührstelle; per step of 1 the height changes by m. Same line as with y=mx+b (b is often called q).
- x³−6x²+9x+1 at 2: f=3, f'=−3 → −3(x−2)+3=−3x+9; meets y-axis at 9 (x=0), x-axis at 3 (y=0). y=2(x−5)+7 at x=6: 9. f(4)=1, f'(4)=−2 → −2x+9.
- Negative x0: x−(−2)=x+2. y−4=3(x+2) → y=3x+10. x0=−3, Höhe 1, m=2 → 2x+7. Read off y=4(x+3)−5: x0=−3, f(−3)=−5, f'(−3)=4.
- Backwards (line given, where does it touch?): f'(x) = slope of the line, solve, check the point in the line. 8x−16 at x²: 2x=8, x=4, (4|16). 6x+c at x²+2x: x=2. 2x−9 at x²−4x: x=3 (check −3=−3).
- Tangente meets the x-axis: put y=0. x² at 3: 6x−9=0 → x=1,5.
- Estimate roots: f=√x, f'(x)=1/(2√x), x0 = nearest Quadratzahl: t(x)=√x0+(x−x0)/(2√x0). √52: 7+3/14≈7,214 (exact ≈7,211). √27: 5+2/10=5,2. √102: 10,1. √15: 4−1/8=3,875 (left of 16 → subtract).
- Newton-Verfahren, when f(x)=0 cannot be solved: use the Tangente instead of the curve. Start with an estimate x_n; where the Tangente t(x)=f(x_n)+f'(x_n)(x−x_n) meets the x-axis is the better estimate: x_(n+1) = x_n − f(x_n)/f'(x_n). (From 0=f(x_n)+f'(x_n)(x_(n+1)−x_n).) Does not work if f'(x_n)=0: Tangente flat, never meets the axis, dividing by null.
- x_n=5, f=6, f'=3 → 3. x²−3: start 2 → 1,75 (√3≈1,732); start 1 → 1−(−2)/2=2. x²−7, start 3: 3−2/6≈2,67 (√7≈2,65).
- Waagrechte Tangente: f'(x0)=0, equation y=y0 (only the height; x=x0 would be vertical). At Hochpunkt, Tiefpunkt and Sattelpunkt. x²−4x+7: x=2, y=3. x²−10x+30: x=5, y=5. x³−27x: 3x²=27, x=−3 and 3.
- Typical mistake: taking f(x0) as the slope. It is always f'(x0).
### Review "What do you still know?" day 33 (09:10), 5/5
- 5 red, 3 blue, three draws ohne Zurücklegen, exactly one blue: 3·(3·5·4)/(8·7·6)=15/28. Münze chooses urn (2/5 or 3/4 red): 0,2+0,375=0,575. Glücksrad 3 colours, 3 times: 27 Pfade. a/sin α = 2R. c=6, γ=25°, β=100°: α=55°, a=6 sin55°/sin25°≈11,63.
### B44-1 exercise (3/3), exam passed (20/20) (day 33); trainer still open
- Exercise "set m and q so that the line touches": x²/2+x−5/2 in P(−2|−2,5): f'=x+1, m=−1, y=−x−4,5. −x²/2−x+1/2 at 0: m=−1, y=−x+0,5. x²/2+x−1/2 in P(1|1): y=2x−1.
- Exam types: −x²+4x at 3: P(3|3), m=−2, y=−2x+9, meets x-axis at 4,5. ½x² at 4: 4x−8. x³ at 1: 3x−2. x⁴ at 1: 4x−3. 2x²−x at −1: −5x−2. −2x² at 1: −4x+2. y=4x−4 touches x² at (2|4). −2x²−5x−3 at 3: m=−17, −17x+15. x²+2x−3: waagrechte Tangente y=−4. x³−5x²+3x+5 at 2: m=−5, −5x+9. P(−1|−6), m=−2: −2x−8.
- Mistake to spot: x²−3x at 1 written as −2(x−1)−1: slope and Höhe swapped; right: −1(x−1)−2 = −x−1.
### Repetition day 33: B32-1 (3/3), explain B36-1 (2/2), B49-2 lines (2/3), reviews (10:07, 10:29) 10/10
- 0,5|x²−1|+1: Betrag folds a piece of the parabola up, Knick at −1 and 1, no derivative there; slopes −2 at −2, 0 at 0, 2 at 2. 0,5|x+2|−2: Knick at −2 (left −0,5, right 0,5), stetig but not ableitbar.
- Stetig = draw without lifting the pen; differenzierbar = also without Knick. Differenzierbar → always stetig, not the other way round.
- ∫₀¹ x² dx with Obersummen: O_n = 1/n³·(1²+…+n²) = 1/n³·n(n+1)(2n+1)/6 = (2n²+3n+1)/(6n²) = 1/3+1/(2n)+1/(6n²) → 1/3. ∫₀¹ x dx: O_n = 1/n²·(1+…+n) = 1/n²·n(n+1)/2 = (n+1)/(2n) = 1/2+1/(2n) → 1/2 (triangle, base 1, height 1). Wrong: replacing the Klammer by n² (they are n different numbers).
- sin90°=1 but sin60°+sin30°≈1,37 and sin45°+sin45°≈1,41: sin(α+β) is not sinα+sinβ; with an angle 0° it fits by chance. arcsin0,6≈0,64 (RAD; 36,87 in DEG). arccos gives only one solution (Hauptwert), there are more. Triangle (2|1),(8|1),(2|5): det 24, area 12.
### Trainer B44-1 (3/3) – block B44-1 complete (day 33); reviews day 33 (11:01, 11:21, 11:45), 15/15
- Trainer: P(2|6), m=−3: −3x+12. 3x²+24x+51: waagrechte Tangente at x=−4, y=3. x³−6x²−x+5 at 2: m=−13, −13x+13.
- Paths: Rot 0,7: R–B–R = 0,7·0,3·0,7=0,147. Urn 2 green, 4 red, two draws ohne Zurücklegen, exactly one green: 8/30+8/30=8/15. "First to two Sätze" (0,6; after own win 0,7; after the other's win 0,4): MM 0,42 + MJM 0,072 + JMM 0,112 = 0,604.
- Triangle (2|1),(6|4),(1|5): det 19, area 9,5. det of (3,2),(4,5)=3·5−2·4=7 (über Kreuz). (0|2),(3|3),(9|6): det 3, not on one line.
- Height of the point at α+β on the Einheitskreis = Sinus. Summenformel holds for all angles (only the drawing needs spitze). sin(β−α)=−sin(α−β).
- Kosinussatz: a=6,b=9,γ=50°: c≈6,90. b=4,c=7,α=110°: cos negative, so it is added, a≈9,17. Korrekturteil 2ab·cos γ: 4, 5, 60° → 20; at 90° it is 0.
- Merkmal with real numbers as values = quantitativ (distances mean something). 20,5 % → 0,205·360°=73,8°.
## B45-1 Was ist eine Stammfunktion?, "Die Spur zurück" (day 33, scenes 1–6 of 15)
- Goal: go back from Geschwindigkeit to Weg = undo the Ableiten. Definition: F is a Stammfunktion of f if F'(x)=f(x). Test: always derive the big F and compare with f, never derive f.
- Examples: x⁴/4+5 for x³ (yes). x⁶−3 is NOT one of x⁵ (F'=6x⁵, six times too much; right 1/6·x⁶−3). x³ is not one of x² (3x²); 1/3·x³ is.
- Ableiten: exponent to the front as factor, exponent −1; factors stay, single numbers fall away, sums part by part. 2x³+5x²−4 → 6x²+10x. F=3x⁴−2x²+8 → f=12x³−4x. A term like +20x does not fall away (gives 20); 2x²+x is no Stammfunktion of 4x, 2x²−9 is.
- Constant never disturbs: 1/3·x³+1 and 1/3·x³−2 both have x². So there are unendlich viele Stammfunktionen: 1/3·x³+C for every C ∈ ℝ. Picture: same steepness at every x, only the height differs.
- Find a factor: F=a·x³ for 6x²: 3a=6, a=2.
- Satz: two Stammfunktionen F1, F2 of the same f differ only by a constant: (F2−F1)'=f−f=0, and a function with derivative 0 on a whole Intervall is konstant. x+4 and x for f=1: difference 4. (x⁴/4+5)−(x⁴/4−3)=8. x³+2 minus x³+c = 9 → c=−7.
- Why konstant: Mittelwertsatz: between a and b there is a place c with f(b)−f(a)=f'(c)·(b−a) (slope there = mittlere Steigung (f(b)−f(a))/(b−a)). If f' is 0 everywhere, the right side is 0, so f(b)=f(a) for all places.
- Mittelwertsatz with numbers: f(1)=4, f(5)=4 → f'(c)=0 at at least one place (f need not be konstant!). f(2)=1, f(6)=13 → f'(c)=12/4=3 somewhere between.
- Difference known at one place = known everywhere: F(2)=1, G(2)=4 → G(x)=F(x)+3. F(1)=6, G(1)=4 → G(9)−F(9)=−2. F(0)=−3, G(0)=5, F(10)=20 → G(10)=28.
### B45-1 scenes 7–15, story complete (day 33), 49/49, last 5/5
- Notation: ∫f(x)dx = F(x)+C = unbestimmtes Integral = Menge ALLER Stammfunktionen. f(x) = Integrand (between ∫ and dx), x (after the d) = Integrationsvariable, C = Integrationskonstante. ∫x²dx=1/3·x³+C; ∫5t³dt=5/4·t⁴+C (Integrand 5t³, variable t).
- Find F (rückwärts ableiten): exponent +1, then divide by the NEW exponent. Factors stay, sums part by part, a number gets an x. 5x³−2 → 5/4·x⁴−2x. 8x³+5 → 2x⁴+5x. 10x⁴−6x → 2x⁵−3x². Forgot to divide? Probe shows it: (5x⁴)'=20x³, four times too much.
- Sinus/Kosinus: (sin x)'=cos x, (cos x)'=−sin x. So Stammfunktion of cos x is sin x, of sin x is −cos x. 3sin x+10x → −3cos x+5x². 6cos x−sin x → 6sin x+cos x. 4sin x+3 → −4cos x+3x.
- Fix C with one point: 1. family F(x)+C, 2. insert the point, 3. solve for C. f=4x−1, F(2)=3: 2x²−x+C, 6+C=3, C=−3. f=2x, F(3)=5: C=−4. f=6x², F(1)=5: C=3. f=2x−5, F(4)=1: x²−5x+C, C=5, F(2)=−1. If all terms have an x: C=F(0).
- Falle: sin x·cos x has the Stammfunktionen ½sin²x and −½cos²x. Both right, but not equal: they differ by the constant ½ (½sin²x=−½cos²x+½). Leaving out C gives wrong conclusions. (x+1)² and x²+2x: difference 1. Two different looking answers: derive both, each must give f (values at 0 or Nullstellen say nothing).
- From the graph: height of f = slope of F. Area under f between two places = Änderung of F; below the x-Achse it counts negative (F falls). Area 5 below: F sinks by 5 (the value of F is not known from that).
- Rectangles: F(0)=1, height 2 from 0 to 3, −1 from 3 to 5: F(3)=7, F(5)=5. F(0)=2, height −3 from 0 to 4: −10. F(0)=4, height 5 on 0–2, −2 on 2–6: F(6)=4+10−8=6.
- Slanted f: Dreieck ½·g·h, Trapez = mittlere Höhe · Breite. Height 1 to 3, width 2: 4. Height 2 to 6, width 3: 12. f=x−2, F(0)=3: F(2)=1, F(4)=3. f=x+1, F(0)=2: F(4)=2+12=14.
- Which picture shows F: only the sign of f counts. f above the axis: F steigt (also if f itself falls); below: F fällt. f crosses the axis: F has an Extrempunkt: + to − Hochpunkt, − to + Tiefpunkt. x²−4: Hochpunkt −2, Tiefpunkt 2. x²−9: Hochpunkt −3, Tiefpunkt 3. Nullstellen of F say nothing (+C shifts up/down).
- Remember page: F Stammfunktion of f ⟺ F'(x)=f(x) for all x in the common Definitionsbereich. A function is konstant exactly when its derivative is 0 everywhere (Beweis: Mittelwertsatz).
### Review day 33 (12:17), 5/5; repetition B06-1 "Hit the curve" (2/3)
- Triangle (−1|3),(4|0),(2|6): det 5·3−(−3)·3=24, area 12. sin15°=sin(60°−45°)=(√6−√2)/4≈0,2588. Kosinussatz drawing: h=b·sin γ, piece on the ground x=b·cos γ (b=6, 30°: h=3, x=3√3). Klasse with Mitte 42, Breite 12: [36,48). 2x²+12x=14 → x²+6x=7, add 9.
- Cubic from Nullstellen + point: a(x−x₁)(x−x₂)(x−x₃), insert the point for a. Zeros −3, 0, 2 through (−2|8): a=1. Berührt at −2 (Klammer twice), schneidet at 2, through (0|−4): 0,5(x+2)²(x−2). Zeros −2, 0, 2, falling at the right end: −x(x+2)(x−2).
### B45-1 exercise "build F from f" (3/3), exam passed (19/19) (day 33); trainer still open
- Build F from the graph of f: start at F(0), add the area of each strip (below the x-Achse negative): F(b)−F(a)=∫_a^b f(x)dx. f = 3, −2, 3, 2, 0 at x=0…4 (straight pieces), F(0)=−2: strips 0,5; 0,5; 2,5; 1 → F = −1,5; −1; 1,5; 2,5. f constant 3, −3, −2, −1, F(0)=0: 3; 0; −2; −3. Where f is konstant, F rises or falls gleichmässig.
- f = Parabel open downwards with Nullstellen −2 and 0: F falls, has a Tiefpunkt at −2, rises, Hochpunkt at 0, falls. F and f do not have the same Nullstellen; f rising does not mean F rising.
- Exam: F(0)=2, G(0)=−8 → G(x)−F(x)=−10 everywhere. −3x³+x²+2 → −9x²+2x. 4x⁵−7 → 20x⁴. x⁴/4−19 belongs to x³. x²+3 and x² have the same f. Die Menge aller Stammfunktionen = unbestimmtes Integral. F2 is also one ⟺ F2=F1+C (not C·F1, not +Cx).
### Reviews day 33 (12:58, 13:30), 10/10; explain B36-2 (2/2)
- Triangle on the x-Achse (0|0),(9|0),(−5|k), area 27: ½·9·k → k=6 (only the height counts). (0|0),(4|2),(k|0), area 7: |k|=7 → k=±7.
- cos(α−β)=cosα cosβ + sinα sinβ (0,6·0,8+0,8·0,6=0,96); cos(α+β) has minus: cos(60°+30°)=0. a=3, b=5, γ=120°: c²=34+15=49, c=7. cos γ negative → γ stumpf.
- Histogramm 20 bis unter 50 with 9 persons: height 9/30=0,3. Data where every Zwischenwert is possible: stetig.
- 3x²+6x=−2 divided by 3: x²+2x=−2/3 (right side too). x²+8x−20=0 → (x+4)²=36 → x=2, −10.
- Summenregel: gliedweise ableiten, (g+h)'=g'+h'. Äussere Funktion u = applied to the result of the inner function.
### Trainer B45-1 (3/3) – block B45-1 complete (day 33); reviews day 33 (13:45, 14:13), 10/10
- Last angle in a triangle: Winkelsumme 180°. Automarken = categories → Säulendiagramm with gaps; Grösse, Zeit, Gewicht stetig → Histogramm. 2x²+20x=22 → x²+10x=11 → (x+5)²=36. Do not forget the root of D. 4x²−12x+9=0: D=0, x=−b/(2a)=1,5. 3x²+2x−8=0: D=100, x=4/3, −2. 4 books: 4!=24 orders. 24x³+36x²=12x²(2x+3).
- −x⁵+7 → −5x⁴; −4x³+4x²+4 → −12x²+8x.
- F1=x³+2, F2=x³+c, F1−F2=9 → 2−c=9, c=−7.
## B45-2 Stammfunktionen bilden und die Konstante bestimmen, "Die Werkstatt der Rückwärts-Regeln" (day 33, scenes 1–6 of 12)
- Potenzregel backwards: raise the exponent by 1, divide by the NEW exponent: x² → x³/3 + C; x⁴ → x⁵/5; x⁸ → x⁹/9 (dividing by 8 = typical mistake); x = x¹ → x²/2. Always do the Probe: differentiate F, you must get f.
- Faktorregel: a factor stays: 2x² → (2/3)x³; 4x³ → x⁴; 3x⁵ → x⁶/2; 10x³ → 2,5x⁴.
- Summenregel: gliedweise. x³+x⁵ → x⁴/4+x⁶/6. A single number gets an x (5=5x⁰ → 5x). 6x²+8x+5 → 2x³+4x²+5x; 4x−x⁶ → 2x²−x⁷/7; 12x³−6x+7 → 3x⁴−3x²+7x. 3x²+4, C=0: F(2)=8+8=16.
- Fractions: write as a negative power. 1/x⁵=x⁻⁵ → x⁻⁴/(−4) = −1/(4x⁴)+C (the minus comes from the new exponent). 1/x⁴ → −(1/3)x⁻³. 6/x³ → −3/x².
- Roots: exponent as a fraction. ⁴√x=x^(1/4) → new exponent 5/4, dividing by 5/4 = times 4/5: (4/5)x^(5/4)+C. ⁵√x: new exponent 6/5=1,2.
- Exception n=−1: the Potenzregel would divide by 0. ∫1/x dx = ln|x|+C (since (ln x)'=1/x for x>0). ∫(4/x+2x)dx = 4ln|x|+x²+C.
- e^(bx) → (1/b)e^(bx)+C: e^(3x) → (1/3)e^(3x); 7e^(2x) → (7/2)e^(2x); 10e^(5x) → 2e^(5x).
- sin x → −cos x + C (since (−cos x)'=sin x); cos x → sin x + C. Factors stay: 6sin x+2cos x → −6cos x+2sin x; 4cos x−3sin x → 4sin x+3cos x.
### B45-2 scenes 7–12, story complete (day 34), 42/42, last 5/5; exercise, exam, trainer still open
- A point fixes C (it changes nothing about f): 1. general F with +C, 2. insert the point F(x₀)=y₀, 3. solve for C, 4. write F, Probe. All curves F+C have the same derivative, only one goes through the point.
- f=2x+3 through (1|0): x²+3x+C, 1+3+C=0, C=−4. 2x²−x+C through (2|10): 8−2+C=10, C=4. 2x−6 through (3|1): 9−18+C=1 → x²−6x+10. 9x²+2x through (1|9): 3x³+x²+5. 6x² through (1|7): C=5.
- With e: e⁰=1, not 0! 6e^(2x), F(0)=1: 3e^(2x)+C, 3+C=1, C=−2. 8e^(4x), F(0)=0: 2e^(4x)−2. 10e^(5x), F(0)=7: C=5.
- Negative points: use Klammern. 6x²−1 through (−1|2): 2·(−1)³−(−1)+C=−1+C=2, C=3. 4x through (−2|5): 2·4+C=5, C=−3. x³−2x²+C through (−1|0): −1−2+C=0, C=3.
- Änderungsrate → Menge = integrate: V'(t)=30−t (Liter/min) → V(t)=30t−½t²+C. C = Anfangswert V(0): empty bath C=0, already 20 l: C=20. V(12)=360−72=288 l; rate·time (30·12) would be too much, because the flow gets weaker. V'=40−2t → 40t−t²+C. V'=20−t, empty: V(10)=200−50=150. V'=50−2t, 30 l at start: V(10)=500−100+30=430.
- Speed is the Änderungsrate of the Weg: s'(t)=6t, s(0)=0 → s=3t², s(5)=75 m (30·5 too much, it only gets faster).
- Remember page: ∫xⁿdx = 1/(n+1)·x^(n+1)+C, n≠−1; ∫1/x dx = ln|x|+C; ∫a·f(x)dx = a·∫f(x)dx; sums and differences gliedweise; ∫e^(bx)dx = (1/b)e^(bx)+C; ∫sin x dx = −cos x+C; ∫cos x dx = sin x+C.
### Review "What do you still know?" day 34 (09:11), 5/5
- Tangent f=x²−3x at 1: f(1)=−2 is the y-value, f'(1)=−1 the slope: y=−1(x−1)−2=−x−1; y=−2(x−1)−1 has them swapped. f=4x−x² at 1: y=2x+1. Waagrechte Tangenten at Hochpunkt, Tiefpunkt, Sattelpunkt (f'=0).
- b=4, c=7, α=110°: cos negative, so add: a²≈65+19,15, a≈9,17. Two Stammfunktionen of the same function differ only by a Konstante.
### B45-2 exercise "Which line follows?" (3/3), exam passed (19/19) (day 34); trainer still open
- Order: all F with +C → insert P → calculate → solve for C → C into F, then Probe F'=f. 3x²+5 through (3|37): 42+C=37, C=−5. 6x²+2 through (1|7): 2x³+2x+3. 6x²−4 through (−2|1): −8+C=1, C=9. Typical slips: not dividing by the new exponent, deriving instead of integrating, wrong sign when solving for C.
- 5e^(3x), F(0)=0: (5/3)e^(3x)−5/3. 1/x³ → −½x⁻²+C. ³√x → (3/4)x^(4/3)+C. 2/x+3/x² → 2ln|x|−3/x+C. 6x²−4x with F(2)=10: 2x³−2x²+2.
### Repetition day 34 (09:36): B36-2-type slope setting (3/3)
- Set f' point by point: f=−x⁴/8+x²−1 → f'=−x³/2+2x (the Konstante only shifts f). −x²/2−x−5/2 → −x−1 (parabola gives a Gerade, 0 at the Scheitel). x³/3−4x → x²−4; where f is waagrecht, f' has a Nullstelle.
### Review day 34 (10:15), 5/5; explain B45-1 (1.5/2)
- P_B(A) = P(A|B) = bedingte Wahrscheinlichkeit; the Bedingung B makes the Menge of possible results smaller. In the tree the Ast from B to A carries P_B(A).
- sin z=0,6: z₁≈0,6435, z₂=π−z₁≈2,50. sin(2x+40°): replace the whole argument by z = Substitution, undo at the end = Rücksubstitution. (−3;2;5)·(4;−1;2)=−12−2+10=−4.
- Integrieren = finding a Stammfunktion, colloquially «Aufleiten». Mittelwertsatz = theorem of the Differenzialrechnung that shows: f'(x)=0 everywhere → f konstant.
### Review day 34 (10:29), 4/4 answered; trainer B45-2 (3/3) – block B45-2 complete (day 34)
- Die at most 5: possible 1–5, even 2 and 4 → 2/5. Ast from R to S carries P_R(S); P(R∩S) belongs to the whole Pfad. sin z=√2/2: 45° and 135°. cos(3x−30°)=1: inside 0° → x=10°. Skalarprodukt needs two vectors with the same number of components.
- 10x → 5x². 2x−2 through (2|8): C=8. −3x²+6x through (−1|−8): −x³+3x²−12.
## B46-1 Grundintegrale: Stammfunktionen der elementaren Funktionen, "Der Rückwärts-Detektiv" (day 34, scenes 1–8)
- F is a Stammfunktion of f if F'(x)=f(x). Probe: always derive F, f must come out.
- xⁿ → x^(n+1)/(n+1) (n≠−1): exponent +1, divide by the NEW exponent. x⁵ → x⁶/6; x⁹ → x¹⁰/10.
- 1/x = x⁻¹: Potenzregel fails (division by 0). → ln|x|; a factor stays: 4/x → 4ln|x|; for x>0 no Betragsstriche needed.
- Disguised powers: 1/x² = x⁻² → −1/x (dividing by a negative number gives the minus). x⁻⁴ → −(1/3)x⁻³. 12/x⁵ → −3/x⁴. √x = x^(1/2) → (2/3)x^(3/2) (divide by 3/2 = times 2/3); 9√x → 6x^(3/2); 6√x → 4x^(3/2).
- eˣ → eˣ, factor stays (7eˣ → 7eˣ).
- aˣ → aˣ/ln a, because (aˣ)' = aˣ·ln a; 5ˣ → 5ˣ/ln 5; for eˣ not visible since ln e=1. Do not mix up: x⁶ (x below) → x⁷/7 Potenzregel; 6ˣ (x in the exponent) → 6ˣ/ln 6.
- sin x → −cos x; cos x → sin x (only sin gets the minus). 2sin x → −2cos x.
- Mixed: every part its own rule. 2eˣ+3cos x → 2eˣ+3sin x. −5sin x → +5cos x (double minus). cos x−sin x → sin x+cos x. 6cos x−7sin x → 6sin x+7cos x.
- F known, f wanted: derive. F=x³+2cos x → 3x²−2sin x; F=4eˣ−3cos x → 4eˣ+3sin x; F=x³/3+x² → x²+2x.
- Summenregel (term by term) and Faktorregel (factors stay): 6x²−4x+3 → 2x³−2x²+3x. 9x²+2x−5 → 3x³+x²−5x. 8x³−3x²+6 → 2x⁴−x³+6x. 12x²−2x+1 with C=0: F=4x³−x²+x, F(2)=30.
### Reviews day 34 (10:48, 11:12, 11:29), 15/15
- P_B(A)=P(A∩B)/P(B): 0,27/0,6=0,45; 0,3/0,5=0,6 (0,3/0,8 would be P_A(B)). 12-sided die, B divisible by 3, A >5: 3/4.
- Multiplikationssatz = first Pfadregel, comes from rearranging P_B(A). 70 % menu, 30 % of them dessert: 21 %. Coin chooses the urn: ½·½+½·¼=3/8.
- Slope 8 %: α=arctan 0,08≈4,6°. sin z=c with 40°: twin 140°, k=−1: −220°. sin z=−0,6 in [0,10π): 5 periods, 10 solutions.
- Period of sin(5x+20°)=360°:5=72°; cos(ax) period π/3: a=2π/(π/3)=6. sin(2x+10°)=½ in [0°,180°): 10° and 70°.
- Right angle at B: BA·BC=0; A(2|0), B(4|3), C(7|y): y=1. (−2;x;1)·(3;4;2)=12: x=4.
### B46-1 scenes 9–16, story complete (day 34), 53/53, last 5/5
- Konstante: x² and x²+10 have the same Ableitung 2x (same slope everywhere) → never eindeutig; with F also F+C. On an Intervall these are all Stammfunktionen.
- Find C with a point: 5sin x, F(0)=2: −5cos x+C, cos 0=1 → C=7. 3x²+2, F(1)=10: x³+2x+C, C=7. 2sin x, F(0)=3: C=5. 4cos x, F(0)=9: sin 0=0 → C=9. 6x²−2, F(2)=5: 2x³−2x, C=−7.
- Graph: f above the x-Achse → F rises; below → F falls; where f crosses the Achse → F has Hoch- or Tiefpunkt. Whether f itself rises does not matter; Nullstellen of F say nothing (+C shifts). f positive but getting smaller: F rises, slower and slower.
- Area: if f is not below the x-Achse from a to b: ∫_a^b f(x)dx = F(b)−F(a), upper minus lower limit, C drops out. F(2)=3, F(5)=11 → 8. x²/2 from 0 to 4: 64/6≈10,67. ∫₁³(3x²+2x)dx=36−2=34.
- ∫₀^b xⁿ dx = b^(n+1)/(n+1). Rectangle b·f(b): under x²/2 a third of it (32 → 10,67), under x³ a quarter (∫₀³x³=81/4=20,25 of 81).
- 5/x from 2 to 6: 5ln6−5ln2=5ln3≈5,49; only the ratio of the limits counts: ln b−ln a=ln(b/a). ∫₁⁴1/x=ln4≈1,39 (ln1=0). ∫₃¹²2/x=2ln4≈2,77.
- sin(ax) → −(1/a)cos(ax) (divide by a, don't multiply): 10sin(5x) → −2cos(5x). First Bogen of sin(ax) ends where ax=π: sin(3x) at π/3. RAD on the calculator! 4sin(2x), 0 to π/2: F=−2cos(2x), 2−(−2)=4. sin x, 0 to π: 2. 5sin x: 10. 6sin(3x), first Bogen: 4.
- Remember page: table above + Faktorregel a·f → a·F, Summenregel f+g → F+G; aˣ needs a>0.
### Review day 34 (11:56), 5/5
- P(M)=P(M∩V)/P_M(V)=0,12/0,25=48 %. P_A(B) from P_B(A): Schnitt 0,5·0,8=0,4, then /P(A)=0,64 → 0,625.
- cos z=c, |c|<1: two solutions per Periode, z₁ and 2π−z₁. Basislösungen 20°, 50°, Periode 90°: up to 180° also 110°, 140° (largest 140°).
- Angle between (1;2;2) and (2;−1;2): cos φ=4/9, 63,6°.
### Repetition day 34 (12:17): "find the mistake" Produkt-/Quotientenregel (3/3)
- 2x/(x+3): the Nenner must be squared: (2(x+3)−2x)/(x+3)² = 6/(x+3)². (2x−1)/(x+3): u'v first, then minus uv' → 7/(x+3)² (wrong order gives −7). x² sin x → 2x sin x + x² cos x, (uv)'=u'v+uv'.
### B46-1 exercise "build F from f" (3/3) (day 34)
- f=1−x² (Nullstellen −1, 1): F falls, rises between −1 and 1, falls again; at Nullstellen of f the F has Extrempunkte. Shift F up/down → still a Stammfunktion.
- f=−2sin x, F(0)=−1: F=2cos x−3 (0: −1, π/2: −3, π: −5, 3π/2: −3, 2π: −1). f=3x²−6, F(0)=−1: F=x³−6x−1 (−2: 3, −1: 4, 1: −6, 2: −5).
### B46-1 exam passed (18/18) (day 34); trainer still open
- F=x⁴−cos x belongs to f=4x³+sin x. 6x²+6x+1 → 2x³+3x²+x. x⁻³ → −½x⁻². 10ˣ → 10ˣ/ln 10. cos x is NOT a Stammfunktion of sin x (−cos x is). 3x²: x³, x³+5, x³−π yes, 3x³ no.
- 5/x+2eˣ → 5ln|x|+2eˣ. −8eˣ−7cos x → −8eˣ−7sin x. 2/x−sin x (x>0) → 2ln x+cos x. 4cos x−2sin x → 4sin x+2cos x. 3√x → 2x^(3/2). 6x²−4x+3 → 2x³−2x²+3x.
### Review day 34 (12:57), 5/5; trainer B46-1 (3/3) – block B46-1 complete (day 34)
- P(X)=0,6, P(Y)=0,5, Schnitt 0,2: P_X(Y)=0,2/0,6=1/3, P_Y(X)=0,4. Missing branch: 0,46=0,4·0,7+0,6·x → x=0,3.
- 3sin(2x)=2 in [0,1]: z≈0,730, x≈0,36 (Zwilling 1,21 outside). |(6;−2;3)|=√49=7. a and c with different signs → D always positive, two solutions (3x²−x−8=0).
- 12√x → 8x^(3/2). 2eˣ+7cos x → 2eˣ+7sin x. 6/x−8sin x (x>0) → 6ln x+8cos x.
## B46-2 Lineare Substitution: Stammfunktionen von f(ax+b), "Die Werkstatt der inneren Funktionen" (day 34, story complete 10/10, 38/38, last 5/5; exercise, exam, trainer open)
- Rule: ∫f(ax+b)dx = (1/a)·F(ax+b)+C, F Stammfunktion of f, a≠0. Steps: 1. outer function → its Stammfunktion, 2. inside ax+b stays unchanged, 3. divide by a (inner Ableitung).
- Why 1/a: deriving F(ax+b) gives the extra factor a (Kettenregel: (−cos 3x)'=3sin 3x), 1/a cancels it. b has no influence. a=1: no factor, sin(x+9) → −cos(x+9). Probe: derive with the Kettenregel, must give f(ax+b).
- sin(3x) → −⅓cos(3x). sin(x/2) → −2cos(x/2) (divide by ½ = times 2). F=−(1/7)cos(7x) belongs to f=sin(7x).
- Potenz: (2x−3)⁸ → ½·(1/9)(2x−3)⁹=(1/18)(2x−3)⁹. (3x+1)⁴ → (1/15)(3x+1)⁵. (4x+3)⁵ → (1/24)(4x+3)⁶. (2x+1)⁶ → (1/14)(2x+1)⁷ (mistake: forgetting the ½).
- e: e^(3x+7) → ⅓e^(3x+7); e^(2x+4) → ½e^(2x+4); e^(x/3) → 3e^(x/3). e^(3x) itself is wrong as its own Stammfunktion.
- a negative → factor negative: cos(−x−13) → −sin(−x−13); e^(−4x) → −¼e^(−4x); (7−x)² → −⅓(7−x)³ (sign of x counts, a=−1); sin(5−2x) → +½cos(5−2x) (two minus = plus); (1−2x)³ → −⅛(1−2x)⁴.
- 1/(ax+b): Potenzregel fails → (1/a)ln|ax+b| (natürlicher Logarithmus). Zähler stays as a factor: 15/(5x+2) → 3ln|5x+2|; 8/(4x−1) → 2ln|4x−1|; 12/(3x+7) → 4ln|3x+7|. Klammer positive: Betragsstriche may be left out.
- Vorfaktor stays, multiplied by 1/a: −5sin(3x−2) → (5/3)cos(3x−2); 6cos(2x+1) → 3sin(2x+1); ½(10x+1)² → ½·⅓·(1/10)=(1/60)(10x+1)³; ¼(6x−5)² → (1/72)(6x−5)³.
- C from F(0): 6cos(3x), F(0)=1: F=2sin(3x)+C, sin 0=0 → C=1. 4sin(2x), F(0)=3: F=−2cos(2x)+C, cos 0=1 → −2+C=3, C=5. 10sin(5x), F(0)=1: −2cos(5x)+3. 8cos(2x), F(0)=3: 4sin(2x)+3.
- ONLY for linear inner functions: only then the inner Ableitung is a fixed number. cos(x³), (x²+1)⁴, sin(√x) don't work; sin(x²)/(2x) is NOT a Stammfunktion of cos(x²). e^(6−5x) works (a=−5).
- Area of one Bogen (RAD): end where the inside = π, then F(b)−F(a). 5sin(4x): end π/4, F=−(5/4)cos(4x), area 2,5. sin(2x): 1. 6sin(3x): end π/3, 4. ∫₀¹e^(2x)dx=½e²−½≈3,19 (F(0)=½, not 0).
### Reviews day 34 (13:09, 13:37, 14:01), 15/15
- P(Schnitt)=row × conditional: 0,6·0,5=0,3. Bayes: 25 % Karten (80 % pass), others 40 %: P(pass)=0,5, without Karten 0,3/0,5=0,6. Spam 20 %, "gratis" 60 % / 5 %: 0,12/0,16=0,75. P_B(Ā)=1−P_B(A).
- 2sin(2x−60°)−1=0 in [0°,180°): z=30°, 150° → 45°, 105°. a·(b+2c)=a·b+2a·c=4−2=2. (2;k)⊥(3;−1): k=6.
- 3+2i: komplexe Zahlen. 4x²+4x−3=0: D=64, bigger solution ½. 2x²+8=9x+3 → a=2, b=−9, c=5. 15x³+10x²=5x²(3x+2). 4x²−4x=4x(x−1). x²+9x+20: −4, −5. 7x>6x−9 → x>−9 (subtracting keeps the sign).
### B46-2 exercise "find the mistake" (3/3) (day 35); exam and trainer still open
- Mistake shown: multiplying by the innere Ableitung, or forgetting it. Right: bei einer linearen inneren Funktion teilst du (zusätzlich) durch die innere Ableitung. 9e^(6x) → (3/2)e^(6x) (not 54e^(6x)). (4x−4)² → (4x−4)³/12, (4x+5)² → (4x+5)³/12 (not /3).
### Reviews day 35 (09:07, 09:20, 09:32, 09:44), 20/20
- Mittelwertsatz: theorem with which one shows: f'=0 everywhere → f konstant. Common point of Kurve and Tangente = Berührpunkt (same height, same slope). f=x⁴−2x³+5 → 4x³−6x². f=2x²−5 at x₀=1: Berührpunkt (1|−3) (4 would be the slope). f=x³−4x at −3: height −15.
- 6x−5=13: first |+5, then |:6, x=3. 4(x+2)=4x+8. Zusammenfassen on one side only is allowed (value stays the same).
- 2x+y=7, x−y=2 → (3;1). Same coefficient of x for 6x and 4x: kgV 12. 2 Äpfel and 5 Birnen for 9: 2x+5y=9.
- Three equations, all with the same coefficient of x: subtract I. x+y+z=6, x+3y+2z=11, x−y+3z=10: 2y+z=5, −2y+2z=4 → z=3. y−z=2, −3y+5z=2 → z=4.
- f=mx through (4|14): m=3,5, f(10)=35. Kerze −1,5x+18=0 → x=12 h. m=0: waagrecht. |x|: stetig but nicht differenzierbar at 0 (Spitze), W=ℝ₀⁺.
- Scheitel (−2|3): y=2(x+2)²+3. y=−4(x−6)²+9: highest point (6|9), a negative opens down.
### Repetition day 35: B63-1 "find the mistake" (3/3), explain B46-1 (2/2), B65-3 "Guess" (3/3)
- Sinussatz: b = a·sin β/sin α: the sine of the Gegenwinkel of the WANTED side stands in the Zähler. a=6, sin α=0,8, sin β=0,4 → 3; a=11, 0,4, 0,8 → 22.
- Stammfunktion: F with F'(x)=f(x). Integrationskonstante C: any reelle Zahl one may add to a Stammfunktion.
- Length in space = Pythagoras in three dimensions: √(30²+60²+10²)=67,8. A(0|−1|0), B(3|5|5): √70=8,4. A(4|6|0), B(−6|2|6): √152=12,3. Luftlinie: longer than the longest part, shorter than all together.
### Reviews day 35 (09:57, 10:14, 10:20, 10:31), 20/20
- x/3−2=x/4+1: Hauptnenner 12 → 4x−24=3x+12, x=36 (−2 and 1 are multiplied by 12 too). Never divide both sides by 0. 5x=2x: do not divide by x (x can be 0); |−2x: 3x=0, x=0. 18x=60+13x → 12.
- (2;1) and (1;−3) to (4|−5): 1-mal and 2-mal; both rows must fit. 3x+2y=16, 4x−3y=10: 3·I+2·II, 17x=68, x=4, y=2. Geraden aufeinander = identisch (true statement without Variablen). x−2y=3, −3x+6y=c: c=−9 gives unendlich viele Lösungen, any other c parallel.
- Three equations: line 0=k−4: only k=4 is not unlösbar. x+y+z=2 and 2x+2y+2z=6: no solution (0=2). Gauss-Verfahren: first row stays, build the Treppe row by row, then insert from bottom to top. b=c+1 in −4b+7c=8: −4c−4+7c=8.
- y-Achse −2, 4 right 3 up: 3/4·x−2. 12 % Steigung: tan⁻¹(0,12)=6,8° (not 12°). 30°: tan 30°=0,577, about 58 %. 12x=5x+63 → 9.
- 4|x+3|−2 at −10: left of the Spitze, slope −4. 3|x−2| left: −3(x−2)=−3x+6. V-Spitze: Knick, no Ableitung (left −a, right a). y=a√(x−u)+v begins at (u|v): 2√(x−4)+1 at (4|1).
### Repetition day 35: B63-2 (3/3), B34-3 h-Methode (2/3), B97-2 Histogramm (3/3), B02-1 (3/3)
- Solve a formula: take away from outside to inside what stands at the wanted letter. 90°: a²=c²−b² → b=√(c²−a²), c=√(a²+b²). A=½ab·sin α → ·2, :(b·sin α) → a=2A/(b·sin α).
- √x with h-Methode: einsetzen → erweitern with N=√(x+h)+√x → 3. binomische Formel in the Zähler: (x+h)−x → h/(h·N) → 1/(√(x+h)+√x) → h→0: 1/(2√x). √(x+h)−√x is not √h.
- x³: (x+h)³=x³+3x²h+3xh²+h³ → x³ falls out → h ausklammern → kürzen: 3x²+3xh+h² → 3x². 3xh contains h and goes to 0 completely.
- 2/x: einsetzen → gemeinsamer Nenner (2x−2(x+h))/(x(x+h)) → −2h/(x(x+h)) → h kürzen → −2/(x(x+h)) → −2/x². The function falls, so the Ableitung is negative.
- Histogramm: height = Häufigkeitsdichte, Anzahl = Fläche = height · width; total N = sum of the areas. A high narrow rectangle can count less than a flat wide one. 0–10 height 5: 50; 10–15 height 1: 5; 15–25 height 2: 20; N=75.
- Quadratische Ergänzung: divide first by the number at x²; constant to the other side; + square of half the number at x; als Quadrat schreiben; ±√. x²−10x−39=0: (x−5)²=64 → 13, −3. 4(x−3)²+6=70: do not expand, −6, :4, ±4 → 7, −1. 3x²+12x+9=0: :3, (x+2)²=1 → −1, −3.
### Reviews day 35 (10:47, 11:01, 11:15, 11:30), 20/20; explain B45-2 (2/2)
- Quadrieren can give Scheinlösungen: afterwards always insert into the Ausgangsgleichung. √(x²)=|x|, not simply x: √((−13)²)=13.
- 4x+y=5, 8x+3y=13: II−2·I gives y=3, x=½. x+2y+z=8, 3x+7y+5z=29, 2x+5y+6z=25: II−3·I y+2z=5, III−2·I y+4z=9, z=2. Abos 0,4x+20=0,9x+5: x=30, both 32 Franken.
- Platz 24 by 7: diagonal 25, saves 6 m. Distance A(−3|1), B(2|−11): 13; P(2|−1|5), Q(4|5|−4): √121=11. Sicht from height h: s=√(2Rh+h²), R=6371 km, h in km too: 100 m → 35,7 km.
- Height = Abstand·tan(angle): 30·tan 40°≈25,17 m. Schatten = height/tan(angle): 12/tan 35°≈17,14 m. Beam 8 up, 6 across: angle at the top (to the Senkrechte) arctan(6/8)=36,87°.
- Ziel = Start + Bewegung; Start = Ziel − Bewegung: 4−(−5)=9. k(6;−15)=(−4;10): k=−2/3, check both components. k(2;−1)+2(1;3)=(8;3): k=3.
- 2a→−5b→=0→: a→=2,5b→. Only r=s=0 → linear unabhängig. If in all vectors the first two components are equal, they are equal in every Linearkombination too: (7;c;4) → c=7.
- Faktorregel: ∫a·f dx = a·∫f dx. Differenzregel: ∫(f−g)dx = ∫f dx − ∫g dx (gliedweise).
### Repetition day 35: B02-2 "Do this on both sides" (3/3), B101-2 guess (3/3)
- 3x²−13=14: +13, :3, ±√ → ±3. 3x²+6x−24=0: first :3, +8, +1, (x+1)²=9, ±√, −1 → 2, −4. 4x²=32x: −32x, 4x(x−8)=0, Nullprodukt → 0, 8 (dividing by x would lose x=0).
- Lotto 6 of 49: 49·48·47·46·45·44/720 ≈ 14 Mio Tipps (720 = 6·5·4·3·2·1 orders); 6 of 45: ≈ 8,15 Mio. Two dice, sum at least 5: 1−6/36=30/36=83,3 %; the 7 is the most frequent sum.
### Repetition and reviews day 35 (11:38–12:29): Ausklammern (3/3), B101-1 match (5/5), B59-1 "find the mistake" (3/3), explain B104-2 (1,5/2), reviews 20/20
- 3x²=18x: −18x, 3x(x−6)=0, Nullprodukt → 0, 6. 5x²=25x → 0, 5. 5x²=35x → 0, 7.
- cos(α+β) needs MINUS: sinα=3/5, cosα=4/5, sinβ=5/13, cosβ=12/13: 48/65−15/65=33/65. sinα=4/5, sinβ=12/13: 15/65−48/65=−33/65. sinα=4/5, sinβ=5/13: 36/65−20/65=16/65.
- Baumdiagramm = Darstellung eines mehrstufigen Zufallsexperiments mit Ästen und Wahrscheinlichkeiten. Satz der totalen Wahrscheinlichkeit: do not forget the words "für eine Zerlegung B₁,…,Bₙ von Ω".
- Elementarereignis = Ereignis with exactly one Ergebnis, e.g. {e}. Unmögliches Ereignis = ∅, never happens. {1;2}∪{2;5}={1;2;5}, {1;2}∩{2;5}={2}.
- Pythagoras: Hypotenuse 25, Kathete 7 → √(625−49)=24. Gleichschenklig 10, 10, Grundseite 12: the height halves the Grundseite, √(100−36)=8. Kosinussatz 5, 8, 60°: c=7.
- Ladder: 6 m, 5 m high: arcsin(5/6)≈56,44°; 4 m, foot 1,2 m from the wall: arccos 0,3≈72,54°. sinα=0,96 (spitz) → cosα=√(1−0,9216)=0,28 (not 1−0,96). Hypotenuse 8, 45°: 4√2 (30°: 4; 60°: 4√3).
- Parallelogramm ABCD: AB→=DC→ (not CD→); D=A+BC→: A(2|1), B(7|2), C(9|6) → D(4|5). Two flights: add first, then the length: (7;−2)+(−2;14)=(5;12) → 13. |(8;y)|=17, y>0 → 15.
- AB→=(2;3), AC→=(6;9)=3·AB→: A, B, C lie on one Gerade (kollineare Punkte; a real question only from three points on). a→+x→=b→: x→=b→−a→.
### Repetition and reviews day 35 (12:31–13:21): B61-2 (3/3), B55-2 (3/3), B97-1 trainer (3/3), B04-2 (3/3), reviews 20/20
- sin(3x)=1/2, 0≤x<2π/3: 3x=π/6 or 5π/6 → x=π/18; 5π/18 (divide by 3, not multiply). cos(3x)=1/2: 3x=π/3 or 5π/3 → x=π/9; 5π/9. 4tan x=4, 0≤x<2π: tan x=1 → π/4 and π/4+π=5π/4 (Tangens: second solution x₁+π).
- A=½ab·sinα for a: ·2, then :(b sinα) → a=2A/(b sinα). a/sinα=b/sinβ for sinβ: ·sinβ, ·sinα, :a → sinβ=b·sinα/a. Undo from outside to inside.
- Kreisdiagramm: sectors sum 360° (130°, 180° → 50°). Angle → count: 192/360·30=16; angle → percent: 144/360=40 %; count → angle: 7/40·360°=63°.
- Linearfaktoren: 1. take out the number in front, 2. Vieta for the bracket: x₁·x₂=q, x₁+x₂=−p (opposite of the number before x), 3. fitting Teiler, 4. a(x−x₁)(x−x₂), front factor stays, signs turn. 3x²+15x−18=3(x+6)(x−1); 4x²+16x−48=4(x+6)(x−2); 4x²+16x−20=4(x+5)(x−1). Probe: put in a Nullstelle, one factor becomes 0.
- Pythagoras 2,5 and 6 → 6,5. sin=GK/HYP only with a right angle, otherwise Sinussatz/Kosinussatz. E(−1|4|2), F(3|−2|−5): EF→=(4;−6;−7). (2;5),(8;15): k=4 and 3 → not kollinear. k·a→=a→ only for k=1.
- Absolute Häufigkeiten add up to n; more than n → somebody counted twice. Negative values (Verluste) → no Sektor, use Stäbe.
- Histogramm: Breite=Anzahl/Höhe: 12/0,8=15. Relative Dichte=(18/60)/20=0,015. Relative Dichte·Breite=Anteil: 10·0,025=0,25, of 80 → 20 values.
- n Ergebnisse → 2ⁿ Ereignisse: 64 → n=6. When one Ergebnis comes up, exactly half of all Ereignisse occur (Tetraeder shows 3: 8 of 16). Several steps one after the other = mehrstufig.
- Two dice: sum 8 has 5 pairs; sum at most 4: 1+2+3=6 → 6/36=1/6. Urne 6 red, 4 blue, 5 green: P(not red)=9/15=3/5.
### Repetition and reviews day 35 (13:22–14:13): B07-2 trainer (3/3), explain B44-1 (2/2), B07-3 "find the mistake" (3/3), B61-1 "Which line follows?" (3/3), reviews 20/20
- x²−81<0 → −9<x<9. x²+6x+8≤0 → −4≤x≤−2. x²+14x≥3x−30: everything to one side, x²+11x+30≥0 → x≤−6 or x≥−5.
- 18/x>3: multiplying blindly (18>3x) is wrong; right: (18−3x)/x>0, or 0<x<6 (no negative x solves it). 32/x>4 → 0<x<8. |x−1|<2 → −2<x−1<2 → −1<x<3.
- cos z=√3/2: z₁=30°, z₂=360°−z₁=330°, both +k·360°. sin z=√3/2: 60°, z₂=180°−z₁=120°. cos z=−√2/2: 135°, 225°. Same Kosinus = same x-Koordinate (mirror at the x-axis); same Sinus = same Höhe (mirror at the y-axis). +k·180° only for the Tangens.
- Tangente = Gerade that touches the graph in one point and has the same Steigung there; Berührpunkt P(x₀|y₀), y₀=f(x₀).
- Prozentpunkte = difference of two percentages: 14/56=25 %, 12/30=40 % → 15 Prozentpunkte. For groups of different size compare the Anteil: 450/90 000=0,5 %, 200/25 000=0,8 %. Rest: 50−17−13−11=9 → 0,18.
- Sektor: 72° of 150 people → 72/360·150=30. 60° = 15 people → 6·15=90 in all.
- Histogramm: Höhe=8/5=1,6. Dichte 0,6 for the age = on average 0,6 people per year of age. The class with the fewest values can be the highest (4/5=0,8; 9/15=0,6; 15/30=0,5). Counts as heights only when all classes are gleich breit.
- Würfel "gerade oder grösser als 3": {2;4;5;6} → 2/3 (4 and 6 count once). 4 of 9 numbers: 9·8·7·6/(4·3·2·1)=126. Tripel of 2, 2, 6: 3 (three different numbers: 6). Three dice, sum 4: 3/216=1/72.
- Quadratische Ergänzung: x²−10x needs (−5)²=25 (half of the number before x, squared). Mitternachtsformel: −b is divided by 2a too. No root is left when D is a Quadratzahl (81; not 50, 20). Parabel completely above the x-axis: D<0.
### Reviews day 35 (14:14, 14:20), 10/10
- n=H/h: 18/0,24=75. Kreisdiagramm: from about 7 Sektoren on unübersichtlich → small ones to «Sonstige». Same Anzahl, three times the Breite → Höhe a third: 0,9:3=0,3. All probabilities add up to 1.
- 3(x+2)²−5=22 → (x+2)²=9 → x+2=±3 → −5; 1. (6±4√5)/2=3±2√5: divide both Summanden, the number under the root stays.
- (4x+1)(4x−1)=16x²−1. 4x²+12x+9=(2x+3)²: test the Mittelterm 2·2x·3. 3x²−48=3(x+4)(x−4).
- Abo A 45+2x cheaper than B 10+7x: 45+2x<10+7x → 35<5x → x>7.
### B46-2 exam passed (19/19) (day 36); trainer still open
- Exam: cos(−x−13): Korrekturfaktor −1. (5−x)⁴ → −(1/5)(5−x)⁵. (1/16)(40x−3,5)³ → (1/2560)(40x−3,5)⁴. (π/2)e^(7x) → (π/14)e^(7x). −8sin(4x+2) → 2cos(4x+2). Check: derive, ⅓e^(3x+7)·3=e^(3x+7).
### Reviews day 36 (09:40, 09:47, 09:53, 10:06, 10:12), 25/25; repetition B07-1 "find the mistake" (3/3)
- Totale Wahrscheinlichkeit: P(A)=Σ P(B_i)·P_{B_i}(A), for a Zerlegung B₁…B_n of Ω.
- x²+kx+64 is a Quadrat for k=16 (2·8). x²−12x+30: 36 would have to stand there. (5x−2)²=25x²−20x+4. x²−16x+64=(x−8)²; x²−16x−64 and x²+64 are not squares.
- ⁵√x=x^(1/5) → exponent of the Stammfunktion 1/5+1=1,2. F=x⁶−3 is not a Stammfunktion of x⁵ (F'=6x⁵); right: (1/6)x⁶−3. The Konstante never disturbs.
- x²+kx+16=0: no real solution for D=k²−64<0 → −8<k<8. 2x²−4x+5=0: D=−24, 0 solutions. x²−8x−9=0: (8±√(64+36))/2. −x²+6x−8=0: first times −1 → 2; 4. x²−11=0: ±√11. 4x²−10x=0: 0; 2,5.
- Scheitel of (x+2)²−5: (−2|−5). 3x²+10x+8=(3x+4)(x+2) (fields 6x and 4x). 6x²+15x=3x(2x+5). 4(x+¾)(x−1)=(4x+3)(x−1): the 4 goes into exactly one bracket, on both Summanden.
- Find a: Nullstellen −1, 4, through (3|12): 12=a·4·(−1) → a=−3. Nullstellen −1, 2, 4, through (0|4): 4=8a → a=0,5.
- Linear: 2x+9>6x−7 → x<4. 8≥x means x≤8 (swap sides: sign turns). −4x<20 → x>−5. 2(x+5)−3<5x−8 → x>5. Dividing by a negative number turns the sign: −5x≤−5 → x≥1; −5x<0 → x>0; −4x>24 → x<−6.
- ℝ∖[1,3]=(−∞,1)∪(3,∞). x²>49 → x<−7 or x>7.
### Reviews day 36 (10:19, 10:31, 10:37, 10:50, 11:08), 25/25; repetition B73-1 "find the mistake" (3/3), explain B71-3 (1.5/2), B70-1 "Which line follows?" (3/3)
- 5x²−10x−40=0: divide by 5 first: x²−2x−8=0, D=36 → −2; 4. x²+8x+16=0: D=0, one solution −4 (doppelt; the minus comes from −b).
- 5x²−45=5(x+3)(x−3). 3x²−24x+48=3(x²−8x+16)=3(x−4)²: only the last form is vollständig faktorisiert.
- x²+kx+36 is a Quadrat for k=±12 (D=k²−144=0). x²+8x+c has no reelle Linearfaktoren for c>16 (smallest whole number 17; c=16 still gives (x+4)²). y=x²−4x+7: D=−12, does not meet the x-axis.
- −3(2−x)=−6+3x. Smallest whole number with x>−2,5: −2. 3x−2≤16 → x≤6: numbers 1 to 6.
- (x+1)(x−4)<0: −1<x<4, whole numbers 0, 1, 2, 3. (x+6)(x−1)>0: x<−6 or x>1. x²−10<0: −3 to 3, 7 whole numbers. Parabel open upwards, Nullstellen −3, 4: f≥0 for x≤−3 or x≥4 (≥: Nullstellen belong to it). x²−2x+7>0: D=−24, no Grenzen, test x=0: 7>0 → L=ℝ.
- |2x−4|<x+1: case x≥2: x<5; case x<2: x>1 → 1<x<5. |x−3|<5: distance under 5 from 3 → −2<x<8. (x+5)/(x−1)<2, case x<1: sign turns, x<7, together with x<1 → x<1.
- Periode = 2π/b: 3sin(6x) → π/3 (3 is only the Amplitude). Highest 9, lowest 3, Periode π/2, rising at x=0: d=(9+3)/2=6, a=9−6=3, b=2π:(π/2)=4 → 3sin(4x)+6. 7sin(4x+π/2)=7cos(4x), at x=0: 7.
- 3e^(2x)=30 → e^(2x)=10 → x=ln10/2≈1,15. 5^x=12 → x=ln12/ln5≈1,54 (divide by the ln of the Basis). log_a(x)=ln x/ln a.
- Scheitel (−2|−7): (x+2)²−7. f(x)=2x²−x+5 moved 3 to the left: 2(x+3)²−(x+3)+5: +3 at EVERY x, the number 5 stays.
- Steigung through P(−4|0), Q(0|9): (9−0)/(0−(−4))=9/4 (y on top). AB = Endpunkt minus Anfangspunkt, negative coordinates in brackets: A(1|−6), B(5|6): (4;12). A(3|−2), B(7|7): (4;9).
- Komponenten a₁, a₂, a₃ = the three numbers of a vector in space; the small number below says which row. Betrag = length = √(a₁²+a₂²+a₃²).
- Winkel: 1. Skalarprodukt, 2. both lengths, 3. cos φ = Skalarprodukt : (product of the lengths), 4. arccos. Lengths are multiplied, not added; not upside down (cos is always between −1 and 1); Kosinus, not Sinus. Negative Skalarprodukt → stumpf. (4;4;−7),(−2;−6;3): −53/(9·7) → 147,3°. (6;−2;−3),(−1;2;2): −16/(7·3) → 139,6°. (4;0;−3),(−3;6;−2): −6/(5·7) → 99,9°.
### Trainer B46-2 (3/3) – block B46-2 complete (day 36)
- e^(8x−4) → (1/8)e^(8x−4). −12sin(4x−5) → 3cos(4x−5) (−12 · (−1) : 4). 15/(5x−3) → 3ln|5x−3|.
## B51-1 Stammfunktionen bilden, "Die Rückwärts-Werkstatt" (day 36, story complete 11/11, 39/39, last 5/5; exercise, exam, trainer open)
- F is a Stammfunktion of f if F'(x)=f(x). Probe: differentiate F, f must come out. There are infinitely many, they differ only by a constant (falls away when differentiating): x³, x³+7, x³−2 for 3x²; graph only moved up, same slope at each x. NOT 3x³ (gives 9x²).
- F given, f wanted: differentiate. F=5x²−3x+8 → f=10x−3. F=x⁴+5x → 4x³+5. F=x³+4, other Stammfunktion G with G(0)=9: G=x³+9, G(2)=17.
- Potenzregel: ∫xⁿdx=1/(n+1)·xⁿ⁺¹+C, n≠−1 (exponent +1, divide by the NEW exponent); for n<−1 also x≠0. x⁴ → x⁵/5; x⁶ → x⁷/7; x⁹ → x¹⁰/10; x³ → ¼x⁴ (3x² is the Ableitung).
- Faktorregel: ∫k·f dx = k·∫f dx. Summenregel: term by term. A number gets an x. 6x²−4x+5 → 2x³−2x²+5x; 9x²+4x → 3x³+2x²; 8x³−6x+1 → 2x⁴−3x²+x.
- Klammer²: multiply out first. (x+3)²=x²+6x+9 → ⅓x³+3x²+9x; (x−5)²=x²−10x+25 → ⅓x³−5x²+25x.
- Erweiterte Potenzregel (real exponent q≠−1, x>0): √x=x^(1/2) → (2/3)x^(3/2); 6√x → 4x^(3/2); 9√x → 6x^(3/2); x^(1/3) → ¾x^(4/3); x^(1/4) → (4/5)x^(5/4) (dividing by 5/4 = times 4/5).
- Fractions: 1/xⁿ=x⁻ⁿ (x≠0), Zähler stays as factor. 4/x³=4x⁻³ → −2x⁻²; 8/x² → −8/x; 1/x² → −1/x; 6/x⁴ → −2/x³; 10/x³ → −5/x².
- n=−1 (1/x, 2/x, 5/x, 1/(7x), 7x⁻¹): Potenzregel fails, n+1=0, division by 0; treated separately. 7/x² works (n=−2). No Potenzfunktion has the Ableitung 1/x.
- cos x → sin x; sin x → −cos x (because (cos x)'=−sin x); e^x → e^x; e^(ax) → (1/a)e^(ax). Factors stay: 12e^(4x) → 3e^(4x); −7cos x → −7sin x; 10e^(5x) → 2e^(5x); 6sin x → −6cos x; 9e^(3x)−2cos x → 3e^(3x)−2sin x.
- C from a point: 1. F with +C, 2. insert the point, 3. solve for C. 2x+5, F(1)=2: 1+5+C=2, C=−4 → x²+5x−4. 6x, F(1)=8: C=5. 6x²−4, F(2)=10: 16−8+C, C=2.
- Negative places in Klammern: 3x²+4, F(−2)=1: −8−8+C=1, C=17. 2x, F(−3)=4: 9+C=4, C=−5. At 0: cos 0=1, e⁰=1: sin x, F(0)=0: −1+C=0, C=1. 4e^(2x), F(0)=5: 2+C=5, C=3 (e⁰=0 is the typical mistake).
- Änderungsrate → Menge: V'=45−t (l/min) → V=45t−½t²+C, empty: C=0, V(20)=900−200=700 l. V'=12−t, empty: V(4)=48−8=40. V'=30−2t, 50 l at start (C=50): V(10)=300−100+50=250.
- Area between graph and x-axis from a to b, f not below the axis: ∫ₐᵇf(x)dx=F(b)−F(a) (Satz comes in more detail in the next block). x²/4, 0 to 6: F=x³/12, 216/12=18. x², 0 to 6: 72. x²/3, 0 to 6: x³/9, 24. ∫₀ᵇxⁿdx=bⁿ⁺¹/(n+1). Under x²: a third of the rectangle (72 = 216:3).
### Reviews day 36 (11:14–13:22), 45/45; repetition B69-1 "find the mistake" (3/3)
- −x²+6x−5>0: times −1 turns the sign: x²−6x+5<0 → 1<x<5. "Less than 4 away from 7": |x−7|<4. |2x+6|<8: −7<x<1. |x−2|≤3: −1 to 5, 7 whole numbers. |x+2|>5: x<−7 or x>3. |x−2|+|x+2|=10: x=±5 (between −2 and 2 the sum is always 4). |2x−10|=4: 3; 7.
- 5sin(2x+π/2)=5cos(2x). Slope of sin at 3π/2: cos=0, waagrecht. (4sin x−3cos x)'=4cos x+3sin x. 5sin x at π: slope −5. sin(π/6)+cos(π/3)=1. sin(2x−3) starts at x=1,5.
- ln5+ln8−ln10=ln4. ln x−ln3=ln5 → 15. log_a through (49|2): a=7. a·bˣ through (0|80), (1|60): b=0,75, at 3: 33,75. log with 0<a<1: streng fallend.
- V with Spitze (3|1) through (4|5): 4|x−3|+1. x²−6 with factor 0,5 in y: 0,5x²−3 (every term). 2·f: Nullstelle stays, Hochpunkt (1|6)→(1|12). 2x²−5, 4 right, 1 down: 2(x−4)²−6. x³−2x+1, 1 left, 3 down: g(1)=f(2)−3=2.
- Origin mirror −f(−x): x³−2x²+4 → x³+2x²−4; f(−5)=12 → g(5)=−12. Only even powers and a number → symmetrisch zur y-Achse. |f| has the same Nullstellen; Tiefpunkt −9 becomes 9. √(x+3)−4 mirrored at the y-axis: starts at (3|−4), runs left.
- 1000°=280°. cos α=5/13 in IV: tan=−12/5. IV. Quadrant (300°): sin negative, cos positive. cos γ=−20/29 in II: sin=21/29. tan=4: cos²=1/17. 1/cos²=26, spitz: tan=5. tan(−45°)=−1. sin240°≈−0,87. cos=√2/2: 45°, 315°. sin40°=sin140°. cos x=sin33°: 57°. −α: (0,8|0,6)→(0,8|−0,6). 3cos180°−2sin90°=−5.
- Angle (1;2),(4;3): 10/(5√5) → 26,6°. (3;−2)·(1;4)=−5: stumpf. (0,8;0;z) Einheitsvektor: z=0,6. (1,0,0),(0,1,0),(1,1,0) no Basis: third = sum of the first two.
- Skalarprodukt: each product with its sign: (5;−2;5)·(2;4;4)=10−8+20=22; (4;−4;5)·(5;2;4)=32; (5;−5;3)·(5;3;2)=16.
### Repetition B17-2 (3/3), explain B71-1 (2/2), B17-1 proof (3/3), reviews day 36 (13:41–14:17), 15/15
- y=a·bˣ from the graph: a at x=0, then b = value at 1 : a. (0|4), (1|6): 4·1,5ˣ. From (−1|1,2), (1|7,5): divide the y-values: 6,25=b² (two steps), b=2,5, a=3. 0<b<1, a>0: graph approaches the x-axis, never 0.
- y=log_b(x−u)+v: Asymptote x=u. One step beside it you read v (log_b 1=0), b steps beside it the value is 1 bigger (log_b b=1). Asymptote −1, (0|−2), (3|−1): log₄(x+1)−2.
- FE = Flächeneinheiten, used when no Masseinheit is given. Antikommutativ: a×b=−(b×a): direction turns, length stays.
- Proof sin²α+cos²α=1: a²+b²=c² → divide by c²: a²/c²+b²/c²=1 → (a/c)²+(b/c)²=1 → Gegenkathete/Hypotenuse, Ankathete/Hypotenuse. Slips: right side is divided too (1, not c²); no root of single terms of a sum. From sin you get cos up to the sign.
- cos negative between 90° and 270°. δ stumpf, sin=0,96: cos=−0,28. cos240°=−½. sin(−390°)=−½. (1−sin²)+(1−cos²)=1. (1−cos²α)/(sinα·cosα)=tanα. tan75°=tan255°. tan(90°−α)=1/tanα (0,4 → 2,5). −α: sin changes sign, cos stays.
- (2;−3;4)·(5;1;−2)=−1. A(2|1), B(5|3), C(3|y), right angle at B: BA·BC=0, y=6. (4;x)·(x;2)=18: x=3.
- (2;6) in Basis (1;1),(−1;1): (4;2). (8;6) in Basis (2;0),(0;3): (4;2); longer Basisvektoren → smaller coordinates. Independent: r=s=0 must be the ONLY solution of r·b₁+s·b₂=0 (it is a solution for every pair).
### B51-1 exercise "Hit the curve" (3/3) (day 37); exam and trainer still open
- F=ax²+bx+C through a point; all Stammfunktionen have the same a and b, only the point fixes C. −x+3, F(0)=−4: −0,5x²+3x−4. −x+1, F(0)=−2: −0,5x²+x−2. 4x−2, F(2)=1: 8−4+C=1, C=−3: 2x²−2x−3. With F(0) given, C is that value.
### B51-1 exam passed (18/18) (day 37); trainer still open. Review day 37 (09:07), 5/5
- −5/x² → 5/x; −8x → −4x²; 2√x → (4/3)x^(3/2); x⁻⁵ → −¼x⁻⁴; 7 → 7x; −16x³ → −4x⁴.
- Ungleichung times x²+1 needs no Fallunterscheidung (always positive). 3sin(2x)−5: biggest value −2 (−5+3; the 2 changes only the Periode). f(−x) of x³−4x²+x: −x³−4x²−x.
### Trainer B51-1 (3/3) – block B51-1 complete (day 37); reviews day 37 (09:37–09:55), 15/15
- −4x → −2x²; 9x²−6x+2 → 3x³−3x²+2x; −4/x² → 4/x.
- sin(90°−α)−cos(180°−α)=cosα−(−cosα)=2cosα. (a+2b)·(2a−b)=2|a|²+3a·b−2|b|² (|a|=2, |b|=3, a·b=1: −7).
- Coordinates (2;−3) in Basis (3;1),(1;2): 2b₁−3b₂=(3;−4). Coordinates (0;−2) = twice backwards along b₂ (not along the y-axis). (4,1,−2) in (1,0,0),(1,1,0),(1,1,1): from below: z=−2, y=3, x=3.
- (1;0),(0,6;0,8): both length 1, but Skalarprodukt 0,6≠0: neither ONB nor Orthogonalbasis. In an ONB: coordinate = v·bᵢ: (5;10)·(0,6;0,8)=11; (5;5;−4)·(0,6;0,8;0)=7.
- Schwerpunkt: average of the 3 corners, zeros count too (0,0,6 → 2). C=3S−A−B; S(1|4), A(−2|3), B(6|5): C(−1|4). B=2M−A: M(2|−3), A(−4|1): B(8|−7).
- |k·v|=|k|·|v|: 5 → 20: k=±4. |a+b|≤|a|+|b|: Dreiecksungleichung.
- One of 5 values 30 bigger: Mittelwert +6, Median stays (10 → 40 at the end). Numbers as names for categories (Hund=1 …): Mittelwert has no meaning, only the Modus works.
## B51-2 Bestimmte Integrale mit dem Hauptsatz berechnen, "Der Tresor mit zwei Schlössern" (story day 37, complete, 52/52, last 5/5; exercise, exam, trainer still open)
- Hauptsatz der Differenzial- und Integralrechnung (= Fundamentalsatz der Analysis): ∫_a^b f(x)dx = F(b) − F(a), IF f is stetig on [a;b] and F is a Stammfunktion of f. Stetig: graph has no Sprung and no Lücke on [a;b].
- Steps: 1) Stammfunktion, 2) put in both Grenzen, 3) obere minus untere. Notation [F(x)]_a^b = F(b)−F(a). [x²+3x]_1^2=10−4=6; [x²−5x]_2^6=6−(−6)=12. Result is a number, never a formula with x; it may be negative: F(2)=3, F(7)=−4 → −7.
- Reminder: power: exponent +1, divide by the new one; factors stay; k → kx. ∫_0^1 x²=1/3, ∫_0^3 x²=9, ∫_0^4 x³=64, ∫_2^3 6x²=54−16=38 (lower limit not 0: subtract F(2)!).
- C may be left out: (F(b)+C)−(F(a)+C): C hebt sich auf. Any Stammfunktion gives the same value; the difference is the same for every one: F(4)−F(1)=10, G(1)=3 → G(4)=13.
- Sums: ∫_1^3 (x³−2x)=11,25−(−0,75)=12; ∫_0^2 (6x²−4x+5)=18; ∫_0^2 (4x³−6x+2)=8.
- Änderungsrate integrated gives the Menge: V'(t)=35−t l/min, empty at the start (V(0)=0, C=0): V(10)=350−50=300 l = ∫_0^10 (35−t)dt. V'=20−2t, minute 2 to 6: [20t−t²]=84−36=48.
- Negative limit: watch the signs. Even power: −1 and 1 same value ((−1)⁴=1), odd not ((−1)³=−1). ∫_−1^2 (2x³+1)=10−(−1/2)=10,5; ∫_−2^1 (3x²−2x)=0−(−12)=12; ∫_−2^2 5x⁴=32−(−32)=64 (not 0).
- Root: √x → (2/3)x^(3/2); x^(3/2)=x·√x: 9^(3/2)=27, 3^(3/2)=3√3 (stays). ∫_1^9 √x=18−2/3=52/3; ∫_4^9 3√x=2·27−2·8=38. 1/x²=x⁻² → −1/x: ∫_1^5=4/5, ∫_1^10=9/10; ∫_2^4 8/x²=−2−(−4)=2.
- Without Stammfunktion, straight line: area = Rechteck (Breite × lower height) + Dreieck (½·Breite·height difference). ∫_1^5 (x+2)=12+8=20; heights 2 and 5, width 6: 12+9=21; ∫_2^6 (x−1)=4+8=12.
- Orientierte Fläche: parts under the x-axis count negative. ∫_−1^4 2x=−1+16=15; ∫_−2^2 x=0; ∫_0^5 (x−3)=−4,5+2=−2,5.
- Sinus (calculator RAD): sin(ax) → −(1/a)cos(ax). A Bogen from 0 ends where the inside is π: ax=π, x=π/a. cosπ=−1, cos0=1. 6sin(2x): end π/2, F=−3cos(2x), area 3−(−3)=6. 10sin(5x): end π/5, area 4. sin(4x): end π/4.
- 1/x: power rule fails, F=ln|x|. ∫_2^10 4/x=4ln10−4ln2=4ln5≈6,44; ∫_3^12 1/x=ln4; ∫_3^6 5/x=5ln2≈3,47. Only the Verhältnis of the limits counts.
- Unknown limit: calculate with t, then solve; do not forget the lower limit. ∫_0^t 2x=16 (t>0): t²=16, t=4; ∫_0^t 4x=50: 2t²=50, t=5; ∫_1^t 2x=48: t²−1=48, t=7; ∫_0^t 6x²=128: 2t³=128, t=4 (dritte Wurzel).
- Unknown factor k stays as a number: ∫_0^4 kx=8k=24, k=3; ∫_0^1 kx=k/2=7, k=14; ∫_0^3 kx²=9k=36, k=4.
- Integralfunktion Φ(x)=∫_a^x f(t)dt: upper limit moves, Φ measures the area up to x. Small step = thin Streifen with height f(x), so for stetiges f: Φ'(x)=f(x). Φ is itself a Stammfunktion; Ableiten and Integrieren are Umkehrungen. Φ=∫_1^x t²dt: Φ'(3)=9.
- f above the axis: I rises; below: I falls. I(b)=∫_0^b (−2x+4)dx=−b²+4b: 3, 4, 3, 0 for b=1..4. −2x+10: rises until b=5. ∫_0^b (6−2x)=b(6−b): zero again at b=6 (area below = area above).
- Only counting areas: F(b)=F(a)+∫_a^b f(x)dx. Under a straight line: mittlere Höhe × Breite. F(0)=1, f from 4 (x=0) to −2 (x=3): 1·3=3, F(3)=4. F(2)=6, f from 3 (x=2) to −5 (x=6): −1·4, F(6)=2. Where f cuts the axis, F has an Extrempunkt.
### Reviews day 37 (10:01–12:13), 60/60
- T with AT=λ·TB: x_T=(x_A+λ·x_B)/(1+λ): A 2, B 10, λ=3 → 8. λ = first piece : second piece (6:4=1,5), not by the whole.
- Coordinates in ONB (v·bᵢ); with axes not of length 1 the Skalarprodukt is wrong. Same direction, length 10: (3;4) → normieren, times 10 → (6;8).
- P(A∩B) can't be bigger than the smaller of both. Exactly one of two unabhängige: 0,9·0,8+0,1·0,2=0,74. At least one hit in 5, p=0,2: 1−0,8⁵=0,672. P(A∩B̄)=P(A)−P(A∩B).
- (x²−17)²=64: x²=25 or 9: ±5, ±3. 1/x+1/(x−3)=1/2: times 2x(x−3): x²−7x+6=0: 1; 6. s̃²=360:5−8²=8.
### B51-2 "Remember" page (day 37)
- Second form of the Hauptsatz: d/dx ∫_a^x f(s)ds = f(x). A bestimmtes Integral is a number, not a function.
### Repetition B76-1 "Which line follows?" (3/3), reviews (12:32, 12:46), 9 right, the 10th skipped by mistake; B51-2 exercise "find the mistake" (3/3) (day 37)
- Kreisgleichung lesen: 1) order x and y, number to the right; 2) quadratisch ergänzen, add the same numbers on BOTH sides; 3) write as Quadrate von Klammern (in the bracket: half of the number before x and y); 4) read: sign turns round (x−x_M), right side is r², so take the root. x²+y²+12x+12y+68=0: +36+36 → (x+6)²+(y+6)²=4 → M(−6|−6), r=2. x²+y²−6x+4y−12=0 → (x−3)²+(y+2)²=25 → M(3|−2), r=5. x²+y²−6x−10y+18=0 → M(3|5), r=4.
- Five people, all in different birth months: 12/12·11/12·10/12·9/12·8/12≈0,382. 8 Lampen, all work, 0,95 each: 0,95⁸≈0,663.
- x⁴+3x²+5=0 has no solution: left side is at least 5. √(x+5)=1+√x: square → 2√x=4, x=4 (Probe 3=1+2). (2+√x)²=4+4√x+x, a root stays, so square again.
- x+7/x=2: x²−2x+7=0, D<0, empty L. x+6/(x−3)=2x/(x−3): x=2 (3 is forbidden). e^x=7: natürlicher Logarithmus, x=ln7.
- Polynomdivision: missing power with 0: x³+5x²+0x−6.
- Integral mistakes: F(1)=−3 subtracted: ∫_1^3 (2x−4)=−3−(−3)=−3+3=0 (two minus become plus). Obere minus untere: ∫_0^1 (3x²+4)=5−0=5; ∫_1^3 (6x²+2)=60−4=56.
### B51-2 exam passed (19/19) (day 37); trainer still open
### Reviews day 37 (13:18–14:01), 30/30; explain B46-2 (2/2); repetition B56-1 Riesenrad "guess" (3/3)
- Bruchgleichung: times Hauptnenner, solve, then strike forbidden values. (x²−x)/(x−4)=12/(x−4): 4 and −3, 4 forbidden → −3. 3x/(x+2)=x: x(x−1)=0 → 0; 1 (only −2 forbidden, 0 counts). Hauptnenner of 1/(x−3) and x/(x²−9): x²−9 (x−3 is already in it).
- 3. Grades: guessed 5, rest x²−16=0 → −4; 4; 5. Guessed 2, rest (x−3)²=0 → two different solutions. Rest 6 after :(x−4): 4 is no solution, look for another candidate (whether −4 fits is still open). (x³+ax−10):(x+2) without rest: put in x=−2: −8−2a−10=0, a=−9. x³−4x²+x+6=0: 3 fits (1 gives 4, −2 gives −20).
- Division im Feld: under x² stands −3x², needed −x² → +2x² missing, next Glied on top 2x.
- Grenzwerte: (x²−36)/(x+6) at −6 → −12. (x²+2x−24)/(x−4) at 4 → 10. (x−4)/(x²−16) at 4 → 1/8 (after kürzen 1 stays on top). (x²−5x+6)/(x²−4) at 2 → −1/4. You may kürzen (x−3) because x is only near 3, never exactly there. 5sin x/x at 0 → 5 (Bogenmass).
- (x²−16)/(x−4): set f(4)=8, then stetig. f=x+1, f(2)=5: hebbar, set f(2)=3. Stetig at a place: the Ableitung can exist or be missing (Knick). Sums and products of stetige functions: put in: e⁰+cos 0=2; (x²+3)cos x at 0 → 3.
- Polstelle: only the Nenner is 0, not the Zähler: (x+1)/(x−4) at 4.
- Hyperbel a/(x−u)+v: Asymptoten x=u, y=v. 3/(x−4)+1: x=4, y=1. Asymptoten x=−1, y=4 through (1|1): 1=a/2+4, a=−6. x⁵−eˣ → −∞ for x→+∞ (eˣ beats every power).
- Sekante of x² from 2 to 2,5: (6,25−4)/0,5=4,5 (Tangente at 2: 4).
- Innere Ableitung = derivative of the inner function; for ax+b it is a. The Kettenregel is the Probe for the lineare Substitution.
- Riesenrad h=r−r·cos α: r=20, 2 of 6 min: 120°, 30 m. r=50, 1,5 of 6 min: 90°, 50 m. r=20, 3 of 10 min: 108°, 26,2 m. Height changes least at bottom and top, fastest at half height.
### Review day 37 (14:10), 5/5
- (x+2)(x²−3x+4)=x³−x²−2x+8. Slope at the place: from 10+h stays 10 for h→0. cos x/x at 0: Nenner 0, Pol, do not just put in (ln x/x at 1 and x·sin x at 0: just put in).
- (3x+10)/(x+2)=a/(x+2)+v: v=3; with x=0: 5=a/2+3, a=4.
### Trainer B51-2 (3/3) – block B51-2 complete (day 38)
- ∫_0^4 6x² = 2·64 = 128. ∫_−2^3 (3x²−4x+3) = 18−(−22) = 40. ∫_0^t 6x = 48: 3t²=48, t=4 (t>0).
### Reviews day 38 (09:06, 09:21, 09:27, 09:44), 20/20
- Nur der Nullvektor has Betrag 0. Gegenereignis of "mindestens 3" (dice): "höchstens 2". Smallest cos: −1. tan(90°−α)=1/tan α (2/3 → 3/2).
- 4x²−7 at −2: slope −16. Stetig at 2: 4x−1 | x²+q: 7=4+q, q=3. 3/(x−2) at 1,99: −300. 9x²−7=x²(9−7/x²). (−6x+1)/(4x−5) → −1,5, for +∞ and −∞.
- Definitionsbereich always before kürzen: (x²−49)/(x−7): ℝ\{7}. (x²−4x)/(x(x−4)(2x+5)): Polstelle only −2,5. Both null: hole or Polstelle shows only after Kürzen.
- x=7 is no function (one x, endless y). Sekante x² from 2 to 2,1: 4,1. Nahtstelle: same height = stetig; slopes 2 and 5 = Knick, nicht ableitbar. |x²−4|: Knick at −2 and 2 (where the part under the x-Achse is folded up).
## B77-1 Punkt und Gerade gegenüber einem Kreis, "Die Leine des Hofhunds" (day 38, scenes 1–6 of 11)
- Point: put it into the left side, compare with r²: smaller = innerhalb, equal = auf dem Kreis, greater = ausserhalb. x²+y²=25: P(3|4) on it, G(4|4) 32 outside, W(1|2) 5 inside, H(6|1) 37 outside. The sum of squares counts, not each coordinate alone: (−3|−3), r²=16: 18, outside.
- P(6|k), k>0, on x²+y²=100: k=8. Circle around the Ursprung through (−5|2): r²=29. P(x|2) inside r²=25: x²<21, greatest whole x: 4.
- Line and circle: put the line into the circle equation → quadratic equation; each solution = x of a common point. y=x+1, r²=25: x²+x−12=0, x=3 and −4 → (3|4), (−4|−3). y=x−1: x=4, −3. y=2x, r²=20: ±2.
- y always from the line equation (the circle gives two values ±). Then Probe in the circle.
- Two solutions = Sekante (two Schnittpunkte), one = Tangente (touches), none = Passante. 3x+4y=25, r=5: (x−3)²=0, Tangente in B(3|4), senkrecht to MB. y=x+4, r²=8: (x+2)²=0, Berührpunkt x=−2. x²+10x+25=0 → Tangente.
- By distance d of M to the line: d<r Sekante, d=r Tangente, d>r Passante. y=7 with r=5: Passante. y=c touches x²+y²=49: c=7. r=5, d=4,9: Sekante (even if close).
### B77-1 continued, scenes 7–11: story complete (day 38); exercise, exam, trainer open
- Diskriminante of x²+px+q=0: p²−4q, x=(−p±√(p²−4q))/2. Positive: two solutions (Sekante); 0: one (Tangente); negative: no reelle Lösung (Passante). y=x+9, r²=25: x²+9x+28=0 (divided by 2), 81−112=−31, Passante. x²+4x+7: −12, none. x²−6x+10: −4. x²+8x+q exactly one solution: 64−4q=0, q=16.
- Shifted circle M(2|3), r=5: (x−2)²+(y−3)²=25; turn the signs, right side r². Horizontal line y=c: d=|c−y_M| (x_M plays no role). y=6: d=3<5, Sekante. Horizontal Tangenten: c=y_M±r (8 and −2). M(4|1), r=2, y=4: d=3, Passante. M(−1|4), r=3: c=1; 7.
- Schnittpunkte with the shifted circle: y=6: (x−2)²+9=25, (x−2)²=16, x−2=±4, x=6 or −2 (root with both signs!). Slanted y=x+4: put the term in the bracket too: (x−2)²+(x+4−3)²=25 → x²−x−10=0. y=x+5 in (y−2)² → (x+3)². y=5 and (x−3)²+(y−1)²=25: x=0; 6.
- Slanted line: first ax+by+c=0, then d=|a·x_P+b·y_P+c|/√(a²+b²), measured senkrecht to the line. 3x+4y−25=0 from (0|0): 5=r, Tangente. M(2|3), 3x+4y+2=0: 20/5=4<5, Sekante; it would be a Tangente with r=d=4. P(1|2), 4x−3y+12=0: 2. M(1|−2), 5x−12y+10=0: 39/13=3. M(2|1), r=2, 4x+3y−6=0: d=1, Sekante (do not forget the division by the root).
- Circle around M through a point: r = distance to the point: M(2|3), P(5|7): 5.
- Length of the Tangente from P outside to the Berührpunkt B: right angle in B, PM is the longest side: t=√(PM²−r²). P(6|5), r=5: 61−25=36, t=6. P(8|4), r=4: 80−16, t=8. P(7|−6), r=6: 7. M(1|2), r=5, P(14|2): 13²−5², t=12. (Not PM−r, not plus r².)
- Remember page: Einsetzungsverfahren: solve the line for x or y, put it into the circle, solve the quadratic equation, second coordinate from the line. d<r Sekante, d=r Tangente (senkrecht to the radius), d>r Passante.
### Reviews day 38 (09:59, 10:05, 10:20, 10:26, 10:43), 25/25
- (2−5x²)/(10x²+x) → −0,5 (numbers before x², not the first number). x⁴/x³ at 0: Loch (0|0). Hyperbel links oben/rechts unten: a<0. The value the Sekantensteigungen approach = Grenzwert. f of two lines: f' two waagrechte pieces, at the Knick f' jumps.
- (x²−25)/(x+5): Loch at height −10. (x²−3x−10)/(x²−25): senkrechte Asymptote only −5. (x²−2x)/(x²−4): x=−2, y=1 (2 is a Loch). (x+3)/(x²+8x+15): Loch −3, Pol −5. (5x−2)/(x+4): x=−4, y=5. Schiefe Asymptote: Zählergrad exactly 1 greater. 5/(x−4)² at 3,9: 500.
- f'=−2x+6: Scheitel x=3. √x at 0: Differenzenquotient 1/√x, at 0,0004: 50 → senkrechte Tangente, not ableitbar. x³ at 1: Sekanten → 3. T'(2)=3: after 2 hours rising 3 degrees per hour. Momentane Änderungsrate belongs to one Stelle.
- Untersumme x²: [0;6], 3 strips: 2·(0+4+16)=40; [1;3], 4 strips: 0,5·13,5=6,75. ∫_2^6 (x+1)=12+8=20 (rectangle + triangle). ∫_0^4 (3x−3)=−1,5+13,5=12.
### B77-1 exercise "Find the mistake" (3/3), exam passed (19/19) (day 38); trainer still open
- y=x+2 in x²+y²=100: the bracket (x+2)² needs the doppelte Produkt: x²+x²+4x+4=100 (not x²+x²+4) → x=6 or −8. y=x+7, r²=169: x²+x²+14x+49=169 → x=5 or −12.
### Reviews day 38 (11:09, 11:14, 11:43, 11:49), 20/20
- (x³−2x+6)/x → y=x²−2. s=4t²: v(3)=8·3=24 m/s (path : time is only the average, 12). ∛x between 0 and −0,008: −0,2/−0,008=25 (positive from the left too, grows near 0).
- Estimate of an integral: (b−a)·m ≤ ∫ ≤ (b−a)·M. ∫_3^5 x²: lower bound 2·9=18. f between 2 and 7 on [1;4]: between 6 and 21, 24 impossible. U_4 of 2x+1 on [0;4]: 1+3+5+7=16 (O=24). ∫_2^6 x dx=18−2=16.
- U_n → 2 and O_n → 3: not integrierbar (never take the middle). Dirichlet: 1 for rationale numbers.
- 6/x²: f'=−12/x³, f'(2)=−1,5. 3e^x+2ln x: f'(1)=3e+2≈10,15. (cos x)'=−sin x. x²+9 and x²−100: same derivative.
- c(t)=5t·e^(−t/2): c'=5e^(−t/2)(1−t/2)=0 → greatest at t=2 (6t·e^(−t/4): t=4). c' before positive, after negative: Maximum. Quotientenregel: Minus in the Zähler, NAZ minus ZAN, do not swap.
### Trainer B77-1 (3/3) – block B77-1 complete (day 38)
- Waagrechte Gerade: d = difference of the y-values. M(5|4), r=5, y=1: d=3<5 → 2 points. (x+2)²+(y+4)²=25 with y=−1: (x+2)²=16 → x=2 or −6. x²+y²=26 with y=x−6: x=1 or 5.
## B77-2 Zwei Kreise: Lage und Schnittpunkte, "Zwei Antennen über dem Tal" (day 38, story complete 8/8; exercise, exam, trainer open)
- First the distance of the Mittelpunkte: d=√(Δx²+Δy²) (watch the signs: 7−(−1)=8). M1(1|2), M2(7|10): d=10. M1(−2|3), M2(3|−9): d=√(25+144)=13. Then compare d with TWO limits, r1+r2 and |r1−r2|:
  - d>r1+r2: each circle outside the other, no common point (d=10, r 6 and 3).
  - d=r1+r2: Berührung von aussen, exactly 1 point (r 4,5 and 2,5: d=7).
  - |r1−r2|<d<r1+r2: two Schnittpunkte (r 7 and 4, d=10: 3<10<11; r 9 and 4: 5<d<13).
  - d=|r1−r2|: Berührung von innen, 1 point (r 3 and 11: d=8; 14 belongs to aussen).
  - d<|r1−r2|: small circle completely inside the big one, no point (r 8 and 2, d=1; M1(2|1), r=7, M2(5|5), r=1: d=5<6).
  - Same Mittelpunkt (d=0): konzentrisch. Radii equal too: identisch. Two different circles have at most two common points.
- "d smaller than r1+r2" alone is not enough, check the lower limit too. M1(1|1), r=5, M2(4|5), r=3: d=5, 2<5<8 → two points. M1(−1|4), r=6, M2(7|−2), r=4: d=10 → Berührung von aussen.
- Berührpunkt (aussen) lies on the Strecke M1M2, r1 away from M1: M1(0|0), r=4, M2(9|0), r=5 → (4|0). The middle is right only for equal radii.
- Passender Radius r2 for given d and r1: aussen r2=d−r1; innen |r1−r2|=d, keep only positive r2.
  - d=13, r1=5: aussen 8, innen 18 (new circle encloses the old one). d=15, r1=6: 9 and 21. d=9, r1=2: innen 11 (7 is aussen).
  - If d<r1, there are two radii for innen: d=4, r1=9 → 5 and 13.
- Potenzgerade: subtract the two Kreisgleichungen; the Quadrate of x and y fall away, a Gerade is left. It goes through the Schnittpunkte of both circles.
  - x²+y²=25 and (x−6)²+y²=25: 12x−36=0 → x=3. x²+y²=20 and (x−6)²+y²=8: 12x−36=20−8=12 → x=4 (the right side need not be 0).
- Formula for M1(x1|y1), M2(x2|y2): 2(x2−x1)x + 2(y2−y1)y = r1² − x1² − y1² − r2² + x2² + y2². Radii SQUARED.
  - M1(0|0), r=6, M2(5|0), r=4: 10x=36−16+25=45. M1(0|0), r=5, M2(3|1), r=3: 6x+2y=25−9+9+1=26.
- Schnittpunkte of two circles: 1) subtract → Potenzgerade; 2) solve it for x or y; 3) put it into ONE circle, solve the quadratic equation; 4) second coordinate from the Potenzgerade.
  - x=3 in x²+y²=25: y²=16 → (3|4), (3|−4). x²+y²=41 with x=4: y=±5.
  - x²+y²=10 and (x−4)²+(y−2)²=10: 8x+4y=20, y=5−2x, x²+(5−2x)²=10 → 5x²−20x+15=0 → x²−4x+3=0 → x=1, 3 → (1|3), (3|−1).
  - x²+y²=25 with y=7−x: 2x²−14x+24=0 → x=3, 4.
  - Only one solution (x=5 in x²+y²=25: y²=0) → the circles touch, in (5|0).
### Reviews day 38 (11:55, 12:10, 12:27, 12:34, 12:53, 12:59, 13:19), 35/35
- ∫_1^2 (8x³−3): F=2x⁴−3x, 26−(−1)=27. I(b)=∫_0^b (2x−6)=b²−6b: smallest at the Nullstelle x=3: −9. 1²+…+20²=20·21·41/6=2870.
- B=500e^(0,2t): B'(4)=100e^0,8≈223. cos x: f''(0)=−1. s=2t³: s''(3)=36 m/s² (Beschleunigung). s=3t²: 30 m/s at t=5. 5x²: Differenzenquotient 10x+5h.
- x³−5x: slope 22 at x=3. (f+3)'=f'. (x²+1)/(x+3): Zähler x²+6x−1. x²e^x: f'(1)=3e≈8,15. 1/(x²+1): −2x/(x²+1)². (x²+1)/7: only Faktor- und Summenregel, 2x/7. 2x/(x³+3x) at 1: −4/16=−1/4.
- Sinussatz needs a pair side + Gegenwinkel; two angles given: third by Winkelsumme. a=6, b=8, α=40° (sSW, angle opposite the smaller side): two triangles, β≈59° or 121°. Fläche ½·8·11·sin40°≈28,28; A=30, b=12, c=10: sin α=0,5, α=30°.
- Kosinussatz: 4, 5, 6: cos γ=0,125, γ≈82,8°. 7, 8, 9: greatest angle opposite 9, cos=32/112, 73,4°. γ=90°: c²=a²+b².
- sin α=8/17, sin β=3/5 (spitz): sin(α+β)=77/85, cos(α−β)=84/85. tan z=−3 in [0;6π): 6 solutions. cos z=0,8: z2=2π−0,6435≈5,64 (π−z1 only for sin). cos(3x−90°)=½, z=−60°: x=10°. sin(3x−1)=0,4: x=(0,412+1)/3≈0,47.
### B77-2 exercise "Which line follows?" (3/3), exam passed (19/19) (day 39); trainer still open
- Order: expand the second bracket → subtract the equations (Quadrate fall away) → solve for x → put into the first Kreisgleichung → root with BOTH signs. When x² goes to the other side its sign changes: y²=225−9², not +. Do not forget the mixed term (−42x) when expanding.
  - x²+y²=225 and (x−25)²+y²=400: 50x−625=−175, x=9, y=±12. x²+y²=100 and (x−21)²+y²=289: 42x−441=−189, x=6, y=±8.
  - Mittelpunkte on the x-axis: the Schnittpunkte (9|12), (9|−12) lie symmetrical to the Verbindung of the Mittelpunkte.
- Exam: M1(0|0), r1=5, M2(4|0), r2=3: 8x=32, x=4, y=±3. x²+y²=25 and (x−7)²+(y−1)²=25: 14x+2y=50 → (3|4), (4|−3); d=√50<10: two Schnittpunkte. M1(5|−3), r=8, M2(11|5), r=2: d=10, 1 point.
### Reviews day 39 (09:10, 09:16), 10/10
- |(−5|2)|=√(25+4). (t|2t) with Betrag √45: 5t²=45, t=3. Einheitsvektor of (8|−15): first component 8/17. |(−7|24)|=25. √52=2√13.
- b=10, β=40°, γ=70°: c=10·sin70°/sin40°≈14,62. 5, 6, 8 is stumpf (25+36−64<0). tan α=4, tan β=3: tan(α−β)=1/13. sin z=c: c at most 1. tan(3x+2)=5: x0≈−0,209 is negative, plus period π/3: 0,84.
### Review day 39 (09:47), 5/5
- a=5, b=16, c=19: cos γ=(25+256−361)/160=−0,5, γ=120°. tan α=1/4, tan β=3/5: tan(α+β)=(17/20)/(17/20)=1, 45°. 3cos z=−2 has a solution (−2/3), 5sin z=7 has none. sin(6x)=−0,3 in [0;2π): 6 periods · 2 = 12. |a|=4, |b|=2,5, φ=50°: a·b=10·cos50°≈6,43.
### Trainer B77-2 (3/3) – block B77-2 complete (day 39)
- M1(−4|5), r1=7, M2(−10|5), r2=3: d=6, 4<6<10: 2 points. x²+y²=25 and (x−4)²+(y−4)²=25: Potenzgerade 8x+8y=32. x²+y²=13 and (x−4)²+y²=13 (equal radii): x=2 (the middle), y=±3.
### Reviews day 39 (09:54, 10:01), 10/10
- a=10, b=7, α=80°: sin β=0,7·sin80°, β≈43,6°, γ≈56,4°. c=9, γ=65°, β=50°: b=9·sin50°/sin65°≈7,61. sin α=0,8, sin β=0,28: sin(α−β)=0,768−0,168=0,6. cos α=0,9: cos2α=2·0,81−1=0,62.
- cos z=c with z1=135°: z2=225°. tan(4x)=2 in [0;2π): 8 solutions. tan z=4: second solution arctan4+π≈4,47. cos(4x)=½ in [0°;90°): 15°, 75°. a·a=0: a is the Nullvektor. a·b=14, |a|=4, φ=60°: |b|=7.
## B75-1 Zwischenwinkel zweier Geraden, "Die Kreuzungs-Inspektorin" (day 39); story complete (27/27), exercise, exam, trainer open
- Two Geraden form four angles: opposite ones are equal, Nebenwinkel add up to 180°. Schnittwinkel = the SMALLER one, 0°<α≤90°. Stumpf measured (125°): 180°−125°=55°. 143° → 37°. Schnittwinkel 48°: the two stumpfe are 132° each.
- Steigungsformel: tan α = |(m1−m2)/(1+m1·m2)|, valid for m1·m2≠−1. Always the Betrag, else tan α can be negative and no spitzer Winkel comes out. Then α=tan⁻¹(…) (= arctan).
  - m=3 and −2: |5/(−5)|=1, 45°. m=2 and 0,5: 1,5/2=0,75, α≈36,87°. m=1 and −3: |4/(−2)|=2. y=4x and y=0,5x+3: 3,5/3≈1,167, α≈49,4°.
  - Calculator on DEG: tan⁻¹(1) must show 45. Shows it 0,785: it is on Bogenmass.
- Second way, Steigungswinkel: tan β=m for each Gerade, take the difference; if stumpf, 180° minus it. m=3: 71,6°, m=−2: −63,4°, difference 135° → 45°. 80° and −30°: 110° → 70°.
- Rechtwinklig: m1·m2=−1 (Nenner of the formula is 0: a signal, not a mistake), α=90°. Senkrechte: Kehrwert AND turn the sign: 5 → −1/5; −1/3 → 3; 0,4 → −2,5; 2/3 → −3/2. Only Kehrwert or only minus is not enough (2/3 and 3/2: product 1; 2 and −2: −4).
- Vektorformel with the Richtungsvektoren: cos α = |a·b|/(|a|·|b|), α=cos⁻¹(…). Also valid im Raum (three coordinates).
  - (1,2),(3,1): 5/√50, 45°. (4,1),(1,1): 5/(√17·√2)≈0,857, 31,0°. (1,4),(1,0): 1/√17≈0,243, 76°. (3,1),(−2,1): |−5|/√50, 45° (not 135°).
  - Raum: (1,2,2),(4,0,3): 10/(3·5)=2/3, 48,2°. (1,1,0),(0,1,1): 1/2, 60°. (2,−2,1),(3,0,−4): 2/15, 82,3°. (1,1,1),(−2,0,0): 2/(√3·2), 54,7° (without Betrag 125,3°).
- Betragsfalle: (2,−1),(1,3): Skalarprodukt −1; without Betrag 98,13°, right is 81,87°=180°−98,13°. Betrag forgotten: Schnittwinkel = 180° minus the stumpfe Winkel (152,4° → 27,6°).
- Ablauf: read off Steigungen or Richtungsvektoren → put into the formula → tan⁻¹ or cos⁻¹.
### Reviews day 39 (10:15, 10:33, 10:48, 11:08, 11:15, 11:21), 30/30
- Triangle a=12, b=10, γ=60°: Höhe from A cuts a into b·cosγ=5 and 7. sin α=5/13 (spitz): sin2α=120/169. sin50cos20−cos50sin20=sin30=½. cos z=c, z=100°, k=2: 820°. cos z=−0,5: 120°, 240°. cos(2x)=½ in [0°;360°): 30°, 150°, 210°, 330°. 4cos(2x)=1 in [0;π): 0,66; 2,48.
- a·b=−2, a·c=5: a·(3b−c)=−11. |a|=6, |b|=7, 120°: −21. |a|=3, |b|=2, a·b=−1: (a−b)·(a−b)=9+2+4=15. |a|=5, |b|=10, a·b=−1: just over 90°. |a|=7, |b|=3: smallest a·b=−21 (180°). 6, 2, 150°: −10,4. (5,k,−2)⊥(2,−3,−1): k=4. (3,−9)⊥(6,2). No angle with the Nullvektor; single zeros are fine. Cauchy-Schwarz: |a·b|≤|a|·|b|.
- y=−½x+3: (0|3)+λ(2,−1) (Nenner on top, Zähler below). m=tan30°≈0,58. Slope 2 through (3|1): q=−5. Gerade through (3|−1),(3|6): no slope (ux=0); waagrecht: slope 0.
- (2|−1)+t(3,4): 4x−3y=11. P(4|k) on 3x−2y=16: k=−2. In space all directions senkrecht to a Gerade form an Ebene, so no unique Normale; (0,0,1): (1,0,0) and (0,1,0).
- Quadratische Ergänzung as picture: strips 5·x, corner 25. x²+y²−10x+4y+20=0: M(5|−2), r=3. x²+y²+8x+c=0 with r=2: c=12. Durchmesser A(−4|1), M(1|3): B(6|5). Tangente 5x+12y−7=0, M(1|−2): r=26/13=2.
### B75-1 exercise "Which line follows?" (3/3), exam passed (19/19) (day 39); trainer still open
- Order: read off m1, m2 → put into the formula → work out Zähler and Nenner → Arkustangens (tan⁻¹). y=5x−5, y=−4x+4: |9/(−19)|, 25,3°. m=−3, −1: |−2/4|, 26,6°. m=4, −2: |6/(−7)|, 40,6°. Mistakes: 1−m1m2 in the Nenner; Zähler and Nenner swapped; only the difference without dividing by 1+m1m2.
### Reviews day 39 (11:48, 11:58, 12:13, 12:27), 20/20; repetition B73-2 lines (3/3); explain B77-1 (2/2)
- (2,5),(3,1): 11/(√29·√10)≈0,646, 49,8°. a·b=7, |a|=4, |b|=5: 0,35, 69,5°. cos40°≈0,766, so −0,766 belongs to 180°−40°=140°.
- u=(4,0): parallel to the x-Achse, slope 0. (5,−2) and (t,6): Faktor −3, t=−15. u=(−4,6): m=−1,5. P(3|4) on (1,2)+λ(1,1): λ=2. In space (0,3,1)+λ(2,−1,4): (2|2|5) (λ=1) is also a valid Aufpunkt; Stütz- and Richtungsvektor may not be swapped.
- y=2x+1 ⇔ −2x+y=1: n=(−2,1). 2x+5y=10: point (0|2), direction (5,−2). (1,2)+t(2,3): 3x−2y=−1. P(3|4), n=(−4,1): −4x+y=−8. −6x+2y=6 → 2y=6x+6 → y=3x+3; 8x+2y=4 → y=−4x+2; −9x+3y=−18 → y=3x−6.
- P(1|2), (x+1)²+(y−3)²=4: 5>4, outside (compare with r², not r). y²+12y: +36. x²+y²−2x+10y=10: (x−1)²+(y+5)²=36, r=6.
- Pol = the point Q outside to which the Polare belongs; Pol in the Tangentenformel gives the Polare through both Berührpunkte. x²+y²=16, Q(4|6): 4x+6y=16, at x=1 y=2. x²+y²=25, Q(7|1): 7x+y=25, y=25−7x, x²−7x+12=0: (3|4), (4|−3). Tangente through Q(7|1), B(3|4): slope −0,75 (Radius 4/3).
- Radius: Abstand of every Kreispunkt from the Mittelpunkt. Einsetzungsverfahren: solve one equation for a variable, put it into the other.
### Reviews day 39 (12:59, 13:06), 10/10
- Q(3|4) lies on x²+y²=25: exactly one Tangente (two only from outside). To find B1, B2: cut the Polare with the Kreis.
- (1,2,6)+λ(2,1,−3) reaches z=0 at λ=2, y=4. A(−2|3), B(5|3): direction (7,0), y stays 3 for every λ.
- Punktprobe Ebene: s=2, t=−1 from two rows, third row s+3t=1 gives −1: Widerspruch, point not in the Ebene. A(2|0|1), B(4|−1|4), C(8|y|10) on one Gerade: Faktor 3, y=−3.
- ½x+1=2x−5: times 2, x=4. Parallel to y=−3x+1 through (−2|4): t=−2.
- In the plane: directions not kollinear → the Geraden always cut in exactly one point, no Punktprobe needed. s−2t=1, 3s+t=10: s=1+2t in: 3+7t=10 (the 3 multiplies the whole bracket).
### Trainer B75-1 (3/3) – block B75-1 complete (day 40)
- y=2x, y=x+5: tan α=1/3. y=5x−2, y=3x−6: 2/16=0,125, 7,1°. (−4,4),(2,5): 12/(√32·√29)≈0,394, 66,8°.
## B75-2 Abstand Punkt–Gerade und Winkelhalbierende, "Die Vermesserin am Fluss" (day 40); scenes 1–6 of 12
- ax+by+c=0: (a,b) is a Normalenvektor, length √(a²+b²). Hessesche Normalform: divide the whole equation by √(a²+b²) (normieren), the c too, but c does not go under the root. Left side = Hesse-Term. 3x+4y−6=0: by 5. 5x−12y+26=0: by 13, constant 2. 8x−6y+3=0: by 10.
- Abstand (measured senkrecht) = Betrag of the Hesse-Term with the point put in: d=|ax+by+c|/√(a²+b²), never negative.
  - 3x+4y−6=0: Q(1|2): 1; R(6|2): 4. 5x−12y+12=0, P(3|−1): 39/13=3. 8x+6y−8=0, P(2|−3): |−10|/10=1.
- Sign of the Hesse-Term = the side: positive: side to which the Normaleneinheitsvektor (3/5,4/5) points; negative: other side (no mistake). Same sign = same side. −1 and −3: same side, second is further away. Ursprung: d=|c|/√(a²+b²); 6x−8y+35=0: 3,5.
- Steigungsform y=mx+d → mx−y+d=0: a=m, b=−1, c=d. y=2x+1: P(4|2): 7/√5; S(0|6): 5/√5=√5≈2,24. y=−x+6, P(3|1): 2/√2≈1,41. y=0,75x−2, P(4|6): 5/1,25=4.
- Points with fixed Abstand: put y=0 (x-Achse) or x=0 (y-Achse) in, a Betrag has two cases (+ and −), one point on each side. 4x+3y−2=0, d=2 on the x-Achse: |4x−2|=10, x=3 or −2; d=1 on the y-Achse: 7/3 or −1. 3x−4y+6=0, d=3: x=3, −7. 3x+4y+c=0 with Abstand 2 from the Ursprung: c=±10.
- Lot = shortest way, senkrecht to the Gerade; meets it in the Lotfusspunkt F; its length is the Abstand. Senkrechte slope = Kehrwert with turned sign; step from P until the equation of the Gerade is right. P(4|−1), y=2x+1: slope −½, F(0|1). P(5|5), y=−x+2: slope 1, F(1|1).
### Reviews day 40 (09:07, 09:25, 09:31, 09:49, 09:55), 25/25
- A(2|−1), B(5|3), λ=2: y=7. (4,−1)+λ(−2,3): y-Achse at λ=2, y=5; (10|−10): λ=−3. Skalarprodukt positive → spitzer Winkel. Nullvektor: angle formula fails.
- Tangente in B: Normalenvektor is MB (as vector). Direction of a Gerade is AB=B−A, not the Ortsvektor OB.
- Two rows that say the same (s+2t=4, 2s+4t=8) do not fix s and t: take the third row. B(1|2|3), A=0: C(2|4|5) gives an Ebene, multiples (also negative, fractions) do not.
- Rectangle p+su+tv, s,t∈[0;1]: middle s=t=0,5; s=1,2, t=0,4: in the Ebene but beside the field.
- ⅔x−1=−x+9: x=6. 6x+3y=12: y=−2x+4. Formula xS=(t2−t1)/(m1−m2): 6x+2, 2x−10: −3. Slope missing: t=−1, crosses y=2x+1 at x=1: S(1|3), m=4.
- Same Stützvektor, directions not kollinear: they cut there. Kollinear + point not on g: echt parallel; point on g: identisch. Not parallel and no Schnittpunkt in space: windschief.
- Space: x1 vorne/zurück, x2 rechts/links, x3 oben/unten: 4 back, 2 right, 5 down = (−4|2|−5).
### B75-2 continued, scenes 7–12: story complete (40/40, last 5/5) (day 40); exercise, exam, trainer open
- Lotfusspunkt berechnen: Lot from P in direction of the Normalenvektor (a,b): (px+a·t | py+b·t); put into ax+by+c=0, solve for t, t back in gives F. P(4|−1), 2x−y+1=0: (4+2t|−1−t), 8+4t+1+t+1=0, 5t=−10, t=−2, F(0|1). P(3|1), n=(1,2): (3+t|1+2t). P(1|6), y=½x+½: slope −2, F(3|2).
- Kontrolle: Abstand = length of PF (Pythagoras). P(4|−1), F(0|1): √(4²+2²)=√20≈4,47 = 10/√5 with Hesse. P(6|5), F(2|1,5): √(4²+3,5²).
- Winkelhalbierende = all points with the same Abstand from both Geraden. Normieren BOTH, then set the Hesse-Terme equal with ±: (a1x+b1y+c1)/√(a1²+b1²) = ±(a2x+b2y+c2)/√(a2²+b2²). Gives two Geraden, which stand senkrecht on each other (slopes product −1).
  - P(4|1): 3x+4y−6=10 → 10/5=2; x−2=2 → 2/1=2: same Abstand (compare after normieren).
  - y=0 and 4x−3y=0: y=±(4x−3y)/5; +: x−2y=0; −: 2x+y=0. Axes: y=x and y=−x. P(k|2), k>0, y=0 and 3x−4y=0, term positive: (3k−8)/5=2, k=6.
  - Equal Nenner fall away. 3x+4y−6=0 and 4x−3y+2=0 (both 5): +: x−7y+8=0; − (turn ALL signs on the right): 7x+y−4=0. 2x+y−3=x−2y+1: x+3y−4=0. 6x+8y−5=0 and 8x−6y+1=0, +: x−7y+3=0.
  - Probe: take a point of the Winkelhalbierende, both Abstände must be equal: P(0|4): |16−6|/5=2 and |−12+2|/5=2. Hesse-Terme 2,4 and −2,4: P lies on a Winkelhalbierende (the one with minus).
- "Remember" page: Hesse form, Abstand formula, y=mx+d → a=m, b=−1, c=d, Ursprung |c|/√(a²+b²), Winkelhalbierende with ± (two, senkrecht).
### Reviews day 40 (10:11, 10:17, 10:30, 10:46), 20/20
- AB=B−A (Spitze minus Fuss). u×v not the Nullvektor: linear unabhängig. a×(5a)=Nullvektor. b×a=−(a×b): (2,−7,3) → (−2,7,−3). (1,2,0)×(3,1,2): third 1·1−2·3=−5.
- 2x+5=−x−1: x=−2, y=1. Probe f(2)=7, g(2)=8: the x is wrong. s(2,1)+t(−1,3)=(1,11): s=2, t=3. (3,−1),(−9,3) kollinear: only multiples, (12|y): y=−4.
- A(−1|2|0), B(3|−2|7): Abstand √81=9. (0|4|0) lies on the x2-Achse. Vektor = arrow (Verschiebung), Punkt = fixed place. 2,5 cm per unit, 6: 15 cm.
- Spurpunkte: S1: x2=0 and x3=0. (4,3,−2)+t(1,−3,0)+s(2,0,1): t=1, s=2, x1=9. S2: x1=0 and x3=0. (2,1,−3)+t(0,2,1)+s(−1,0,1): s=2, t=1, x2=3. S1(5|0|0), S2(0|−3|0): (−5,−3,0).
- Dreieck (2,1,2),(1,0,3): ½√26≈2,55. 7, 4, 50°: ½·7·4·sin50°≈10,7. A(1|1),B(3|4),C(7|y) on one Gerade: det=2(y−1)−18=0, y=10. Koordinatenformel A(2|1),B(6|2),C(3|5): 2(2−5)+6(5−1)+3(1−2)=15 (then halve).
### Reviews day 40 (11:12, 11:25, 11:36, 11:49), 20/20; repetitions B82-1 (3/3), B74-1 "Your next line" (3/3), B82-2 "Find the mistake" (3/3), B76-2 (3/3); explain B77-2 (2/2) – B75-2 exercise, exam, trainer still open
- B82-1: λ for a point: P(−3|0|6), g: (3;3;3)+λ(2;1;−1): λ=−3 = 3 times the direction, backwards from the Stützpunkt. Punktprobe: all rows must give the same λ. P(8|−4), (2;1)+λ(−3;2): row 1 gives λ=−2, row 2 would be −3 → P not on g.
- B74-1 solve for y: −8x+4y=4 → 4y=8x+4 → y=2x+1. 4x+2y=6 → y=−2x+3. −8x+4y=−16 → y=2x−4.
- B82-2 AB = Endpunkt minus Anfangspunkt, negative coordinates in brackets: A(2|−6), B(1|3): y=3−(−6)=9, x=−1.
- B76-2 Tangente in B: MB is its Normalenvektor; Richtungsvektor = swap MB, change one sign; c = put B in. M(−1|−1), B(1|3): MB=(2;4), direction (2;−1), 2x+4y=14. M(1|2), B(4|−1): (3;−3), (1;1), 3x−3y=15. M(−2|1), B(−6|0): (−4;−1), (1;−4), −4x−y=24.
- B77-2 (model answers): Berührung von aussen = exactly one common point at d=r1+r2. Konzentrisch = same Mittelpunkt, M1=M2.
- Spurpunkte: Spurgerade = Schnittgerade of an Ebene with a Koordinatenebene (floor or wall); with the axes only Spurpunkte. All x2=4: 2 Spurgeraden (with x3=0 and x1=0). u3=0 and height not 0: parallel to the floor, S12 missing. (4,1,6)+t(0,0,−2): only 1 Spurpunkt, S12(4|1|0).
- Kreuzprodukt: smeared component by the Probe a·(a×b)=0: a=(1,2,−3), (4,k,2): 4+2k−6=0, k=1. Length |a|·|b|·sinφ: 6·3·sin40°≈11,6. (−1,2,5)×(4,t,−20)=0: factor −4, t=−8. b×a: every Vorzeichen turns, length and area stay.
- Dreieck in space: ½|AB×AC|. A(1|1|1),B(3|1|2),C(1|4|1): (−3,0,6), ½√45≈3,35. A(1|0|1),B(3|1|1),C(1|2|2): (1,−2,4), ½√21≈2,29. A(2|1|0),B(4|1|0),C(2|1|5): 5. Area 12, sides 8 and 6: sinα=0,5, α=30°.
- Determinante: A(1|5),B(4|1),C(−1|2): det −17, area 8,5. Parallelogramm A(1|2),B(5|3),D(2|6): 15 (not halved). (3,−2),(4,6): 26, one triangle 13. Other order A,C,B: det changes sign, area stays.
- Pfadregeln "mindestens einmal" = 1 − Gegenteil: hit ¼, 3 throws: 1−(3/4)³=37/64≈0,58. Coin twice, at least one Zahl: 0,25·3=0,75. 3 people, at least two with same Geburtsmonat: 1−(12/12·11/12·10/12)≈0,24. Ursprung (0|0|0).
### B75-2 exercise "Vector route" (3/3), exam passed (19/19) (day 40); trainer open
- Read F from the drawing: slope of the Gerade, Lot slope = Kehrwert with turned sign, step from P until the Gerade is hit; d = length of FP (Pythagoras). P(−3|−6), slope −3: F(0|−5), √10. P(−1|−6), slope −3: F(5|−4), √40. P(6|−1), slope −2/3: F(4|−4), √13. FP is a Normalenvektor of the Gerade.
- Exam: P(0|−3), y=4x−1: 2/√17≈0,49. P(−5|4), −x−2y−5=0: 8/√5≈3,58. P(6|−1), 3x+4y+6=0: 4. 3x+4y+5=0 and 4x−3y+4=0: w1 y=(x−1)/7, w2 y=−7x−9.
### Reviews day 40 (12:10, 12:15), 10/10
- Point with x3=0 on a Spurgerade: on g12 (floor). det=−40: Dreieck 20, Parallelogramm 40. Urne 6 green 4 yellow: without putting back, after green: 5/9; with putting back, twice yellow 0,16. Independent: P(A∩B)=0,35·0,6=0,21. 70 % Velo, 40 % Trottinett, 30 % both: none = 100−(70+40−30)=20 %. Different results of one throw: add (0,25+0,2=0,45). 4 green 5 yellow, two without putting back, same colour: 12/72+20/72=4/9. Grenzwert of the Differenzenquotient for h→0 = Differentialquotient.
### Review day 40 (12:50), 5/5
- Zug streikt 0,1, then late with 0,8, otherwise 0,1: 0,1·0,8+0,9·0,1=0,17. P(X oder Y)=0,55+0,35−0,15=0,75. One throw, 1 or 3: add (0,1+0,3=0,4); multiply only for steps one after the other. h=x−x0: 4,3−4=0,3 is the Nenner of the Differenzenquotient. f=(x−1)/(x²+1): f'(1)=(1·2−0)/4=0,5.
### Reviews day 40 (12:57, 13:04), 10/10
- Urne 6 black 2 white, two without putting back, different colours: 12/56+12/56=3/7. 5 black 4 white, three times white: 24/504=1/21.
- Gezinkter Tetraeder 0,4/0,1/0,2/0,3: B={1;2;4}, A={4}: 0,3/0,8=0,375. B={1;3}, A={1}: 0,4/0,6=2/3; counting (1/2) only works with Gleichverteilung.
- "30 % of the alarms are real": P_A(E)=0,3 (the alarms are the whole). P(A)=0,7·0,2+0,3·0,6=0,32.
- (2+h)³=8+12h+6h²+h³. lim (10h−h²)/h=10. (x·cos(2x))'=cos(2x)−2x·sin(2x). −x⁴+6x²−11x+2 → −4x³+12x−11.
### Trainer B75-2 (3/3) – block B75-2 complete (day 41)
- P(6|−5), 3x+4y+5=0: 3/5=0,6. P(0|4), y=3x−3 (3x−y−3=0): |−7|/√10≈2,21. 3x+4y−6=0 and 4x−3y−5=0 (both 5): + y=(x+1)/7; − y=−7x+11.
### Reviews day 41 (09:07, 09:23, 09:38, 09:44, 09:57, 10:10, 10:23), 35/35
- S13 means x2=0: (4,6,1)+t(1,−2,3): t=3, x3=10. Circles touch from outside: d=r1+r2. y=mx+t: t = y-Achsenabschnitt; different slopes = exactly one Schnittpunkt.
- Maschine 1 60 % (5 % defekt), Maschine 2 40 % (10 %): defekt 0,07; from M1: 0,03/0,07≈0,43. First Ast = Pfad : second Ast = 0,21:0,35=0,6. Fair dice, A={5;6}, B even: P_A(B)=½, P_B(A)=⅓. P_K̄(T)=0,1: of the healthy 10 % positive.
- h-Methode: x³ at −1: 3−3h+h². x² at 5: 10+h. 5/x at 1: −5/(1+h) → −5. (6/x)'(−2)=−1,5.
- (x+2)(3x−1)²: f'(1)=4+36=40. sin(6x) → 6cos(6x). x·ln x → ln x+1. x³e^(2x): f'(1)=5e²≈36,95. cos(x³) → −3x²sin(x³).
- Tangente y=2x−9 at x²−4x: 2x−4=2, x=3. x² at 3: y=6x−9 cuts the x-Achse at 1,5.
- F=2x³+C, F(1)=5: C=3. 2x−5, F(4)=1: C=5, F(2)=−1. (x+1)² and x²+2x differ by 1. 2x−6 through (3|1): x²−6x+10. 6√x → 4x^(3/2). 6/x³ → −3/x². Check two Stammfunktionen: derive both, F'=f. Area under the axis 5: F sinks by 5. Mittelwertsatz f(2)=1, f(6)=13: f'(c)=3 somewhere.
## B41-1 Fahrplan, Definitionsbereich, Achsen, Symmetrie, Unendlich, "Die Kartografin der Kurven" (day 41); scenes 1–12 of 18
- Kurvendiskussion = you work through a checklist point by point and map an unknown curve.
- Definitionsbereich: Nenner never 0: set Nenner = 0, take those x out. (2x+3)/(x²−4): D=ℝ\{−2;2}, graph falls into three pieces. x²−7x=x(x−7): 0 and 7 (don't forget 0). 1/(x²+4): no gap (always ≥4). Wurzel: Radikand ≥0 (0 allowed): √(x−5): x≥5. Logarithmus: Argument >0 (0 forbidden): ln(x+3): x>−3. Polynome and e^x: all of ℝ.
- y-Achsenabschnitt: put x=0 in. 2x²−16x+12: 12. (x−2)e^x: −2. 3e^x−5: −2 (e⁰=1). Bruch: x=0 top and bottom: (x+6)/(x²−4): −3/2; (x+8)/(x−2): −4.
- Nullstellen: solve f(x)=0. Mitternachtsformel: 2x²−16x+12: 4±√10; x²−2x−15: 5, −3. Or divide by the number before x² first, then faktorisieren: 3x²−9x+6 → (x−1)(x−2); 2x²−10x+12 → 2 and 3.
- Bruch: set only the Zähler 0, then check that the Nenner is not 0 there. (x+6)/(x²−4): −6 (Nenner 32). (2x−10)/(x²−9): 5; ±3 are Definitionslücken.
- Product with e^x: e^x never 0 (always positive), only the other factor: (x+3)e^x: −3; (x²−9)e^x: ±3.
- Graph → equation: each Nullstelle gives a bracket with turned sign: −2, 1, 3: a(x+2)(x−1)(x−3). a = Streckfaktor from one more point: (0|3): 6a=3, a=½; (0|−12): a=−2. −1,2,4 through (0|16): 8a=16, a=2. Degree 3: a>0 right side goes up, a<0 down.
- Graph touches the axis and turns back: doppelte Nullstelle, bracket squared (Berührpunkt; einfach = Schnittpunkt). Touch 4, cut −1: a(x−4)²(x+1).
- Symmetrie: f(−x)=f(x): achsensymmetrisch zur y-Achse (Polynom: only even exponents, a number counts as even, 5=5x⁰): x⁴−x², x⁴−3x²+7. f(−x)=−f(x): punktsymmetrisch zum Ursprung (only odd exponents): 2x³+7x: f(−x)=−2x³−7x=−(2x³+7x). x³−2x too. f(3)=−8 punktsymmetrisch: f(−3)=8 (achsensymmetrisch: −8).
- Verhalten im Unendlichen = Grenzwerte for x→+∞ and x→−∞. e^x is faster than x: 2x·e^x: right +∞, left 0. 2x·e^(−x): right 0. 3x·e^(−x) left: −∞ (e^(−x) huge, 3x strongly negative). e^(−x)+4: right 4.
### B41-1 continued, scenes 13–18: story complete (57/57, last 5/5) (day 41); exercise, exam, trainer open
- Keine Symmetrie: f(−x) is neither f(x) nor −f(x). (x+1)e^x: f(−x)=(−x+1)e^(−x), none. e^x alone neither (left almost 0, right huge). Mixed even and odd exponents: none of the two: x³+x², x⁵+2 (2=2x⁰ is even). x³+ax²−5x punktsymmetrisch: a=0. f(2)=18, f(−2)=14: neither (achsen would need 18, punkt −18).
- e^x beats every Polynom. (x+5)e^x: right +∞, left 0 (f(−20)=−15e^(−20)≈−0,00000003). (x−9)e^x left: 0. (3−x)e^x right: −∞. x⁵e^x left: 0.
- Trap: Definitionsbereich first. (x−1)/(x−1): no Nullstelle, 1 is not in D. (x²−4)/(x−2): only −2. A solution of Zähler=0 counts only if it lies in the Definitionsbereich.
- Hyperbel a/(x−u)+v: x=u missing in D, senkrechte Asymptote x=u; far out the Bruch vanishes, waagrechte Asymptote y=v. Asymptote = Gerade the graph gets nearer and nearer to. 3/(x+5)+1: x=−5. 2/(x+4)−1: x=−4, y=−1. 5/(x−6)+2: x=6, y=2.
- Read the equation from the picture: u, v from the Asymptoten, a from a point. x=2, y=3, (3|7): a+3=7, a=4. x=−1, y=2, (2|4): a/3=2, a=6. a negative: branches links oben and rechts unten: x=4, y=1: −2/(x−4)+1.
- "Remember" page: D (Nenner ≠0, Radikand ≥0, ln-Argument >0); Nullstellen f(x)=0, y-Achsenabschnitt f(0); Bruch only Zähler 0 and in D; Symmetrie with f(−x) and with exponents; Unendlich: Grenzwerte for ±∞; e^x never 0. Berge and Täler (Ableitungen) come next.
### Reviews day 41 (10:38, 10:52, 10:58, 11:10), 20/20
- 4sin x+C, F(0)=9: C=9. 6x²−2, F(2)=5: C=−7. Bruch (f(x+h)−f(x))/h without Grenzwert = Differenzenquotient (Sekantensteigung). 3x⁵−10x: f'(−1)=5. Tangente 5x−3 at x0=2: f(2)=7, f'(2)=5.
- x² from 2 to 2,5: Sekante 4,5 (Tangente 4). x² at −6: −12. x²+2x: f(3+h)−f(3)=8h+h². (4x−3)² → 8(4x−3). (2x−5)⁴: f'(3)=8. 2e^(x²) → 4x·e^(x²).
- Tangenten: x²+3x at 1: 5x−1. x²+5x at −2: x−4. x³−4x at 2: 8x−16.
- Stammfunktionen: x⁸ → x⁹/9; 3x⁵ → x⁶/2; ax³ for 6x²: a=2; ax⁴ for 10x³: a=2,5; 4x: 2x²−9 (not 2x²+x). F=3x⁴−2x²+8 → f=12x³−4x.
### Reviews day 41 (11:28, 11:47, 11:54, 12:07), 20/20; repetition B74-2 "Which line follows?" (3/3)
- h-Methode with (√(x+h)−√x)/h: erweitern with the Summe der Wurzeln, dritte binomische Formel: Zähler (x+h)−x=h.
- B(t)=250e^(0,4t): B'(3)=100e^(1,2)≈332 per hour. ∫t²dt: t² Integrand, t (behind d) Integrationsvariable.
- Stammfunktionen: x⁹ → x¹⁰/10; 4sin x+3 → −4cos x+3x; 7/x → 7ln x; sin(x/2) → −2cos(x/2); −½e^x → −½e^x; F=−(1/7)cos(7x) → f=sin(7x). x^(−1): Potenzregel fails (new exponent 0, division by 0).
- 10e^(5x), F(0)=7: F=2e^(5x)+C, 2+C=7, C=5 (e⁰=1). Two Stammfunktionen differ by a constant: F=x³+4, G(0)=9: G=x³+9, G(2)=17.
- V'(t)=50−2t, 30 Liter at the start: V=50t−t²+30, V(10)=430; the start value is C. [x²−5x] from 2 to 6: 6−(−6)=12.
- Satz der totalen Wahrscheinlichkeit: P(A)=Σ P(B_i)·P_{B_i}(A) for a Zerlegung B_1…B_n of Ω. Mittelwertsatz: shows that f'=0 everywhere means f konstant.
- Schnittpunkt of two lines in Parameterform: gleichsetzen; first row → s; put into the second row; solve for t; t into h (t belongs to h, not to g); check with s in g. (5,10)+s(1,1) and (−2,5)+t(−3,−1): s=−7−3t, t=−1, S(1|6). (4,3)+s(1,2) and (−7,8)+t(−4,1): t=−3, S(5|5). (5,−10)+s(1,−4) and (8,−9)+t(4,−3): s=3+4t, t=−1, S(4|−6).
### B41-1 exercise "Hit the curve" (3/3), exam passed (19/19) (day 41); trainer open
- Degree 3 from a description: touches at −1 (double), cuts at 3, through (−2|2,5): a·(−1)²·(−5)=2,5, a=−0,5: −0,5(x+1)²(x−3). Read Nullstellen off the picture: −2, 0, 3: 0,5x(x+2)(x−3); in the brackets the sign is turned.
- Hyperbel: x=2, y=2, through (3|4): a+2=4: 2/(x−2)+2.
- Exam: (x−3)/(x²−9): no Nullstelle (3 is not in D). (x+2)/(x²−1): −2. −3x²−12x−9: −3 and −1. (x−9)/(x²−16): f(0)=9/16. (x+5)/(x²−16): D=ℝ\{−4;4}. (2x+3)/(x²−4): Nullstelle −3/2, f(0)=−3/4. (x−2)e^x: no symmetry, left 0, right +∞.
### Reviews day 41 (12:38, 12:44, 12:49, 13:01, 13:06), 25/25; explain B75-1 (2/2)
- Stammfunktionen: 6cos x−7sin x → 6sin x+7cos x; (1−2x)³ → −(1/8)(1−2x)⁴ (factor −2, therefore the minus); e^(x/3) → 3e^(x/3) (dividing by 1/3 = times 3); x^(−3) → −½x^(−2); 8x³−6x+1 → 2x⁴−3x²+x. sin(8x+5) → −(1/8)cos(8x+5).
- Dividing by the innere Ableitung is allowed only when it is a feste Zahl (only for ax+b). Potenzregel works for 7/x² (exponent −2), not for 7/x, 1/(7x) (exponent −1).
- Hauptsatz: F(2)=3, F(7)=−4: ∫ from 2 to 7 = −7. ∫₂³6x²dx=54−16=38. ∫₋₂²5x⁴dx=32−(−32)=64, not 0. V'(t)=20−2t from 2 to 6: 84−36=48 Liter. First Bogen of sin(3x) ends at π/3.
- Kreis: P(6|k) on x²+y²=100: k=8. (−3|−3) to x²+y²=16: 18>16, ausserhalb (the sum of the squares counts). Line put into the circle: x²+10x+25=(x+5)²=0 has one solution = Tangente.
- Zwei Kreise: M1(0|0), r=4 and M2(9|0), r=5 touch at (4|0): from M1 r1 far along M1M2; the middle only if the radii are equal. M1(−2|3), M2(3|−9): d=√(25+144)=13.
- Richtungsvektor: vector a in x=p+t·a, gives the direction of the Gerade. Scheitelwinkel: two opposite angles at the Schnittpunkt, gleich gross.
### Trainer B41-1 (3/3) – block B41-1 complete (day 42)
- (x−4)/(x²−25): not defined at −5, 5. 2x²+8x−24: divide by 2, x²+4x−12: −6, 2. (x−3)/(x²−16): Nullstelle 3.
### Warm-up day 42, 5/5; repetition B19-1 "Hit the curve" (3/3)
- Schnittpunkt (−2,3)+s(3,−1) and (1,−5)+t(1,2): s=2, t=3, S(4|1). (4,2)=2·(2,1): kollinear. p in x=p+s·u = Stützvektor.
- S2(0|4|0), S3(0|0|6): S3−S2=(0,−4,6), a multiple is (0,2,−3); (0,4,6) has a wrong sign.
- Betrag with Spitze (−2|−3), slope of the right Ast 0,5: 0,5|x+2|−3. Wave with Amplitude 2,5, Periode π, shifted right: 2,5sin(2x−π/4); shift is −c/b: plus in the bracket goes left. f=(x−2)²+1, g=f(x−1)+2: (x−3)²+3.
### Reviews day 42 (09:17, 09:30, 09:43, 09:54), 20/20
- Stammfunktion of (x+1)²: multiply out first, x²+2x+1 → ⅓x³+x²+x.
- Unknown upper limit: ∫₀ᵗ4x dx=2t²=50 → t=5. ∫₁ᵗ2x dx=t²−1=48 → t=7 (do not forget the lower limit).
- Kreis: x²−6x+10=0: p²−4q=36−40=−4, negative = Passante. M(2|1), r=2, 4x+3y−6=0: d=|8+3−6|/5=1<2 = Sekante (do not forget dividing by 5). Tangente senkrecht to the Radius in the Berührpunkt.
- Zwei Kreise: M1(−1|4), r=6, M2(7|−2), r=4: d=10=6+4, touch from outside. r 9 and 4: two Schnittpunkte for 5<d<13. (1|1), r=5 and (4|5), r=3: d=5, 2<5<8, two points. Touch from inside: d=|r1−r2|, 11−3=8.
- Schnittwinkel: 143° → 37°; Schnittwinkel 48° → obtuse ones 132°. Slopes 1 and −3: tan=|4/(−2)|=2. Steigungswinkel 80° and −30°: difference 110°, obtuse, so 70°.
- Skalarprodukt (4,−2,1)·(−3,5,6)=−16; (−2,3)·(5,−4)=−22. |(8,−1,4)|=9. Vector AB = Ziel minus Start: A(2|−5), B(−4|3): (−6,8). B = Start plus Richtung: (−1|4)+(3,−6)=(2|−2). Normalenvektor: swap the components of the direction, change one sign.
### Repetitions day 42: B71-2 guess (3/3), B83-1 guess (3/3), B57-1 trainer (3/3), explain B75-2 (2/2)
- Dreieck = half of |det|: A(−3|−2),B(3|1),C(−4|6): det 51, 25,5. A(−1|0),B(7|4),C(−1|4): 16. A(1|−1),B(7|0),C(4|2): det 15, 7,5.
- Distance in space (Pythagoras in three dimensions): 40, 30, 40 m: √4100≈64 (longer than the longest part, shorter than all together). (5|−4|4),(2|6|−2): √145≈12. (6|−4|−5),(5|−5|−4): √3≈1,7.
- sin=4/5 → cos=3/5. sin=3/8 → tan=3/√55≈0,404. tan=7 → cos=1/√50≈0,141.
- Winkelhalbierende: all points equally far from both Geraden, there are two. Abstand: |ax₀+by₀+c|/√(a²+b²).
### Reviews day 42 (10:08, 10:23, 10:34, 10:50, 10:55), 25/25
- Potenzgerade: x²+y²=20 minus (x−6)²+y²=8: 12x−36=12 → x=4 (right side stays 12, not 0).
- Schnittwinkel with Betrag of the Skalarprodukt: (3,1),(−2,1): 5/(√10·√5)=1/√2, 45° (not 135°). (2,−2,1),(3,0,−4): 2/15, 82,3°. (1,1,1),(−2,0,0): 0,577, 54,7° (without Betrag 125,3°). (1,0),(1,1): 45°. Nenner = product of the lengths, not the sum: (0,3,4),(2,−1,2): 5·3=15. (3,4),(4,3): cos=24/25=0,96.
- λ in x=a+λu = Parameter: each value gives exactly one point. Same Gerade: point lies on it and direction is a multiple: (0,1)+λ(2,3) = (4,7)+λ(−4,−6). m=0,4: direction (10,4). Ortsvektor of B = vector from O to B, same numbers as the point.
- Normalenvektor to direction (−3,5): (10,k): −30+5k=0, k=6. P(−2|5), n=(3,2): c=4. n·(q−p)=−1, not 0: Q not on the Gerade. A(1|3), B(4|5): 2x−3y=−7, check with B. 5x+2y=8: m=−a/b=−2,5.
- Kreis: (x−1)²+(y+9)²=4: y of M is −9. r²=2,25 → r=1,5. x²+y²+ax+by+c=0: b=−2·yM (M(−3|5): −10); c=xM²+yM²−r² (M(−2|4), r=3: 11). Berührpunkt = only common point of Kreis and Tangente; MB=(3,−1) → Tangente direction (1,3).
- y=3−2x and y=−2x+8: echt parallel (slope stands before x, wherever it is). 5x−4=2x+11: x=5.
### Repetitions day 42: B57-2 (3/3), B19-2 "Hit the curve" (3/3), B67-3 (3/3)
- Exact sin: write the angle with an acute one, put in, sign of the Quadrant, known value. sin 240°=sin(180°+60°)=−sin 60°=−√3/2 (3rd Quadrant). sin 315°=sin(360°−45°)=−√2/2; sin 330°=−sin 30°=−1/2 (4th). Sinus = y-Koordinate, Kosinus = x-Koordinate on the Einheitskreis.
- f=2|x−3|−2, f(−x)=2|x+3|−2 (minus at x: y-Achse, all x change sign). f=0,5(x+1)²+2, 2·f(x)=(x+1)²+4: every y times 2, also of the Scheitel, x stays. Wurzel from (2|1) to the right through (3|−1): −2√(x−2)+1; a minus under the root would mirror it horizontally.
- Angle between vectors: Skalarprodukt, lengths, Skalarprodukt / product of the lengths, Arkuskosinus. (−3,−6,−2),(−2,−1,−2): 16/21, 40,4°. (−2,3,6),(0,−3,4): 15/35, 64,6°. (−2,1,−2),(−6,3,2): 11/21, 58,4°. cos always between −1 and 1; positive Skalarprodukt = acute.
### Trainer B83-2 (3/3) – block B83-2 complete (day 42); reviews day 42 (11:07, 11:23, 11:29, 11:43), 20/20
- Trainer examples: S12 of (−4,1,3)+t(−1,−2,3): 3+3t=0, t=−1, S12(−3|3|0). S23 of (−9,−1,7)+t(3,0,−1): x1=0, t=3, S23(0|−1|4). S3 of (−5,−4,−4)+t(−5,−4,0)+s(−5,0,−4): x1=0 and x2=0: t=−1, s=0, x3=−4.
- 3x−4y=20 → y=0,75x−5 (divide by −4). Normalenvektor (8,4): direction (4,−8), m=−2 (0,5 would be the slope of n).
- Kreis: M(4|−3) through O: r²=16+9=25, (x−4)²+(y+3)²=25. Ends of a Durchmesser A(−2|3), B(6|−3): AB=10, r=5. P(5|k) on (x−2)²+(y−1)²=25: (k−1)²=16, k=−3 or 5. Einheitskreis x²+y²=1.
- Tangente: x²+y²=100 in B(−6|8): −6x+8y=100, y-Achse at 12,5. 8x+15y=289: r²=289, r=17. M(−1|2), B(4|4): slope of MB 2/5 → Tangente −2,5. M(2|−1), B(5|3): 3x+4y=27 (put B in).
- −x+7=5x−2: x=1,5. 6=6 left after Gleichsetzen: identisch, unendlich many common points. 4x+1 and 2a·x+1 identisch: a=2.
- B=A+AB: (1|4|−2)+(3,−2,5)=(4|2|3). λ from one coordinate, check with the others: 2−3λ=−7, λ=3.
### Repetitions day 42: B67-1 "Which line follows?" (3/3), explain B51-1 (2/2), trainer B67-2 (3/3)
- Linearkombination v=r·a+s·b: first row solved for r, second row written down, r put in, s, back into the first row; Probe in the second. r(1,−3)+s(2,2)=(−2,−10): r=−2−2s, s=−2, r=2. r(1,2)+s(−4,−4)=(−21,−22): s=5, r=−1. r and s = Koordinaten of v in the basis a, b.
- linear unabhängig: r·a+s·b=0 has only r=s=0: (1,−3),(2,2): r=−2s, 6s+2s=8s=0. A term changes its sign when it goes to the other side.
- Integrationskonstante C: any reelle Zahl; Stammfunktionen of the same function differ only by C. ∫(f±g)dx=∫f dx±∫g dx.
- ONB: (−2,3)·(2,−1)=−7, not senkrecht. v=(6,2) in the 45°-ONB: 8/√2≈5,657 and −4/√2≈−2,828. (2,1),(−1,2) divided by √5, v=(−1,−1): −3/√5≈−1,342 and −1/√5≈−0,447.
- Correction to the heading above "Trainer B83-2 … complete (day 42)": this was only a repetition of the trainer; block B83-2 was already complete on day 29.
### Reviews day 42 (11:55, 12:07, 12:20, 12:33), 20/20; repetitions B98-1 guess, B104-1 area, B106-1 and B98-2 "Find the mistake" (all 3/3)
- Punktprobe: every line must give exactly the same λ, with the same sign (2, 2, −2: not on the line). Richtungsvektor from A(2|5), B(2|−1): B−A=(0,−6). Ebene: put s and t into each line; to test a point: row of the plane = coordinate of the point, two equations give s and t, the third is the control.
- Identische Geraden: directions kollinear and the Stützpunkt of one lies on the other: (0,3)+s(1,−2) and (2,q)+t(−2,4): s=2, q=−1. (4,a) and (−6,9) kollinear: k=−1,5, a=−6.
- Tangentenlänge from Q: √(MQ²−r²): M(1|2), r=4, Q(9|3): √(65−16)=7.
- The x1-Achse is only drawn at 45°; in the space all axes are senkrecht to each other. Corner of a room: x3 = edge between the two walls.
- Kreuzprodukt, second Komponente a3b1−a1b3 (only lines 1 and 3). (3,1,0)×(1,4,0)=(0,0,11): Parallelogramm 11. (1,0,2)×(0,3,1)=(−6,−1,3).
- One Ausreisser pulls the Mittelwert up, the Median stays almost where it is: 35, 30, 40, 20, 40, 400: Mittelwert 94,17.
- P(A∪B)=P(A)+P(B)−P(A∩B), because the field A∩B is counted twice: 0,5+0,6−0,3=0,8. Bus and rain: fields 0,36; 0,04; 0,18; 0,42; P_B(R)=0,36/(0,36+0,18)=2/3.
- Ohne Zurücklegen: one ball less at the second draw, on top and below: 4 red of 7: 4/7·3/6=2/7. Mindestens ein Treffer = 1 − P(jedes Mal daneben): p=1/5, 2 tries: 1−(4/5)²=9/25; p=1/6, 3 tries: 1−(5/6)³=91/216 (not 1−(1/6)³).
- Standardabweichung (division by n): Mittelwert, squared Abweichungen, sum DIVIDED BY n = Varianz, then the root. 12, 18, 18, 20: x̄=17, 36/4=9, s̃=3. 18, 8, 8, 18: 100/4=25, s̃=5. Usual slips: root forgotten, division forgotten.
### Review day 42 (12:46), 5/5; explain B51-2 (1,5/2)
- Formel von Newton-Leibniz = other name for the Rechenformel of the Hauptsatz: ∫_a^b f(x)dx=[F(x)]_a^b=F(b)−F(a). Fundamentalsatz der Analysis = other name for the Hauptsatz; it connects Differenzial- and Integralrechnung.
- Punktprobe Ebene: a Widerspruch (third line does not fit) = point not in the plane. Two lines, kollineare directions, Punktprobe t=2 and t=−1: Widerspruch, so parallel.
- Raum: x1 = nach vorne, x2 = nach rechts, x3 = nach oben, whatever order you walk: 5 right, 2 front, 3 up = (2|5|3).
- Dreieck = half the Betrag of the Kreuzprodukt: (4,1,0)×(2,3,0)=(0,0,10): 5. Third Komponente a1b2−a2b1: (2,3,0)×(4,−1,0): −14 (arrow points down).
### Review day 42 (13:01), 5/5; repetition B68-1 "Vector route" (2/3)
- Three points on a line: AB=(1,2,3), AC=(3,6,9)=3·AB: collinear, no Ebene. Higher changes x3, nach vorne changes x1. Parallelogramm = 2·Dreieck (7,5 → 15). First Komponente a2b3−a3b2: (3,1,2)×(2,4,−1)=(−9,7,10).
- Spurpunkt = where a Gerade meets a Koordinatenebene.
- Mittelpunkt = Durchschnitt of the coordinates: (0|3),(4|−1): (2|1). B from A and M: b=2m−a, the same way again from M: A(−3|3), M(0|0): B(3|−3). Schwerpunkt s=⅓(a+b+c): (3|4),(3|2),(−3|0): (1|2). Seitenhalbierende 21 long: |AS|=⅔·21=14 (2:1).
## B41-2 Extrempunkte, Monotonie, Krümmung, Wendepunkte und der Graph, "Expedition durch das e-Tal" (day 43); scenes 1–6 of 17
- First the Ableitungen. Product with e^x: Produktregel, then factor out e^x: f=(x−2)e^x: f'=1·e^x+(x−2)e^x=(x−1)e^x, f''=x·e^x. (x+2)e^x → (x+3)e^x. (2x+6)e^x → (2x+8)e^x, null at −4 (e^x never 0).
- Extremstellen: 1) f'(x)=0, 2) put the Stelle into f'': f''<0 Hochpunkt (Gipfel), f''>0 Tiefpunkt (Tal). (x−2)e^x at 1: f''(1)=e≈2,72>0: Tiefpunkt. x³−27x: x=±3, f''=6x: Hochpunkt at −3 (−18). −x²+10x at 5: f''=−2: Hochpunkt.
- f'(x)=0 is only the notwendige Bedingung (sure is only: slope null). Sattelpunkt: flat, f'=0, but f' does not change its sign, the curve goes on rising (or falling): x³ at 0.
- f''(x_E)=0 too: test undecided. Then look at the Vorzeichenwechsel of f': minus → plus Tiefpunkt, plus → minus Hochpunkt, no change Sattelpunkt. x⁴: f''(0)=0, f'=4x³ from − to +: Tiefpunkt.
- Degree 4 can have three Extrempunkte: x⁴−18x²: f'=4x(x²−9): 0, 3, −3; f''=12x²−36: f''(0)=−36 Hochpunkt, f''(±3)=72 two Tiefpunkte. x⁴−8x²: 0, ±2.
- Height of the point: put x into f, NOT into f'; negative numbers always in brackets: x²+4x−3: x=−2, 4−8−3=−7. (x−2)e^x: T(1|−e). x²+6x−1: x=−3, −10. x³−12x: Hochpunkt at −2, y=16.
### Reviews day 43 (09:13, 09:21, 09:35, 09:53, 09:59), 25/25
- Fläche with k: A(0|0), B(4|2), C(k|0): det=−2k, |k|=7: ±7. ONB 45°, v=(3,5): v2=2/√2≈1,41. x²−4x+1 six down: x²−4x−5.
- Hesse: divide by √(a²+b²): 8x−6y+3: 10; 5x−12y+26: by 13, also the last number (2). Distance P(3|−1) to 5x−12y+12: 39/13=3; P(2|−3) to 8x+6y−8: |−10|/10=1.
- Raum: 2 cm per unit, 10 cm down: x3=−5. Start = Ziel − Pfeil: 2−(−3)=5. (3|−1|2): 3 along x1, 1 left, 2 up. x3=0: x1x2-Ebene.
- Kreuzprodukt: a×b=(6,−2,3): Betrag 7, Dreieck 3,5. |a|=6, |b|=5, 30°: 30·sin30°=15 (Sinus!). Second Komponente a3b1−a1b3: (5,0,−2)×(1,3,4): −22; (1,4,−3)×(−2,3,4)=(25,2,11). Senkrecht to both: a Vielfaches of the Kreuzprodukt also works, test with two Skalarprodukte. Parallel: (2,−1,4), (−6,3,t): factor −3, t=−12. Kollineare points: area 0. Rechte Hand: Daumen a, Zeigefinger b, Mittelfinger a×b.
- Spurpunkt with the Boden: third row = 0, solve t, put in: (4,2,3)+t(2,1,1,5): t=−2. (1,6,−4)+t(3,−1,2): t=2, x2=4. (3,−2,10)+t(−1,2,−5): (1|2|0). (5|0|−2) is S13 (index = the two Koordinaten that are not forced to null).
### B41-2 continued, scenes 7–12 (day 43)
- Monotonie: between the Extremstellen test one value in f': f'<0 streng monoton fallend, f'>0 streng monoton steigend. (x−2)e^x: falls on (−∞;1), rises on (1;+∞). f'=(x−1)(x−5): falls on (1;5) (f'(3)=−4). x²−12x+5 rises from 6 on. Between Hochpunkt (left) and Tiefpunkt the curve falls. f' nowhere null and no gap: everywhere streng monoton.
- Krümmung: f''>0 linksgekrümmt (Tal, Schale), f''<0 rechtsgekrümmt (Gipfel, Hügel). f''(3)=−5 says nothing about falling (that is f') and is not yet a Hochpunkt (f'=0 needed).
- Wendepunkt: 1) f''(x)=0 (notwendig), 2) f'''(x_W)≠0: sure, 3) x_W into f. f'''>0: Rechts-Links-Wendestelle (from right- to left-curved), f'''<0: Links-Rechts. (x−2)e^x: f''=x·e^x, x=0, f'''(0)=1, W(0|−2).
- Wendetangente: m=f'(x_W), y=m(x−x_W)+y_W. (x−2)e^x: m=−1, y=−x−2. W(1|4), f'(1)=−2: y=−2x+6. x³−3x²+4: f''=6x−6, W(1|2), m=−3, y=−3x+5. x³−3x²: W(1|−2), y=−3x+1. x³−6x²: Wendestelle 2.
- Degree 3: divide f'=0 by the factor first. 2x³−9x²+12x+1: f'=6(x−1)(x−2), f''=12x−18: H at 1 (H(1|6)), Tief at 2. x³−9x²+24x: f'=3(x−2)(x−4), Hochpunkt (2|20).
- (x+a)e^x: every Ableitung makes the number in the bracket 1 bigger. (x+4)e^x: Nullstelle −4, Tiefpunkt at −5, Wendestelle −6. (x−5)e^x: Tief at 4. (x+1)e^x: −2. (x−7)e^x: Tief 6, Wende 5.
### Reviews day 43 (10:19, 10:25, 10:42, 11:00, 11:06), 25/25
- y=−x+6 → x+y−6=0, P(3|1): 2/√2≈1,41. Winkelhalbierende: normieren first (only then the terms are Abstände), then gleichsetzen with ±: always two. Axes: y=±x. 6x+8y−5 = 8x−6y+1 → x−7y+3=0.
- E=(0,0,3)+t(1,0,0)+s(0,2,1): no S1 (2s=0 and 3+s=0 contradict).
- Baum: single line = Ast, several = Pfad; 3 colours, 3 turns: 27 paths. Ast from B to A: P_B(A), A under the Bedingung B. Multiplikationssatz (first Pfadregel): P(A∩B)=P(B)·P_B(A): 0,7·0,3=21 %. P_B(A)=P(A∩B)/P(B): 0,27/0,6=0,45. Würfel ≤5, even: 2/5.
- Ohne Zurücklegen: 2 green 4 red, exactly one green: 8/15. 5 red 3 blue, three draws, exactly one blue: 3·5/28=15/28 (three places).
- det rows (u1,u2),(v1,v2): u1v2−u2v1 (über Kreuz): (5,2),(3,4): 14. Dreieck = ½|det|: A(2|1),B(6|4),C(1|5): 9,5. det=0 = points on one line.
### B41-2 continued, scenes 13–17 (day 43)
- Konzentration c(t)=a·t·e^(−t/k): Produktregel, (e^(kt))'=k·e^(kt): c'=a·e^(−t/k)(1−t/k), highest at t=k. 3t·e^(−t/2): t=2, c(2)=6e⁻¹≈2,21 mg/l. 7t·e^(−t/9): t=9. 10t·e^(−t/4): c(4)=40/e≈14,72.
- Schachtel without lid from a square Karton (side s): cut squares x at the corners: Boden s−2x, V=x(s−2x)². s=24: V'=(24−2x)²−4x(24−2x)=(24−2x)(24−6x)=0: x=12 leaves no Boden, so x=4, V=4·16²=1024 cm³. Best height always s/6: 48 → 8 cm; 36 → 6 cm, V=6·24²=3456.
- Drawing the graph: put in Nullstellen, y-Achsenabschnitt, Extrempunkte, Wendepunkte, Krümmung, behaviour far out. (x−2)e^x: N(2|0), T(1|−e), W(0|−2), left → 0 (x-Achse), right without limit. Wertebereich = all heights that occur: [−e; +∞[.
- Control with f': f waagrecht → f' Nullstelle; f rises → f' above the axis, f falls → f' below. At the Gipfel f' is null, not biggest. f'': below the axis where f is a Hügel, above where Schale; at the Wendepunkt null. f' below the axis from 1 to 4: f falls there.
### Reviews day 43 (11:23, 11:38), 10/10
- Totale Wahrscheinlichkeit with coin and two Urnen: ½·2/5+½·3/4=0,575; ½·½+½·¼=3/8. P(M)=P(M∩V)/P_M(V)=0,12/0,25=48 %. Turn the condition round: Schnitt P(B)·P_B(A)=0,5·0,8=0,4, divide by P(A)=0,64: 0,625.
- Best of three (first to two): add all paths: 0,6·0,7+0,6·0,3·0,4+0,4·0,4·0,7=0,604.
- Dreieck A(0|0), B(9|0), C(−5|k): only the height counts: 9k/2=27, k=6. Berührpunkt: same Höhe and same Steigung; x³−4x at −3: −15.
### B41-2 "Remember" page: story complete (56/56, last 5/5) (day 43); exercise, exam, trainer open
- Extremstelle: notwendig f'(x_E)=0; hinreichend in addition f''(x_E)<0 (Hoch) or >0 (Tief); f''(x_E)=0: Vorzeichenwechsel of f'. Wendepunkt: notwendig f''(x_W)=0, together with f'''(x_W)≠0 hinreichend. Wendetangente y=f'(x_W)·(x−x_W)+f(x_W).
- f has a Hochpunkt: graph of f' cuts the x-Achse from above to below (Tiefpunkt: f' from minus to plus). f'<0 says f falls, not that f is negative.
### Repetitions day 43: B36-1 h-Methode (3/3), explain B41-1 (2/2), B49-2 guess (3/3), B06-1 "Which line follows?" (3/3); reviews (12:07, 12:19, 12:31, 12:37), 20/20
- h-Methode with the field table: x² at −7: (−7+h)²=49−14h+h²; minus 49, divide by h: −14+h → f'(−7)=−14. x³: (4+h)³=(4+h)(16+8h+h²)=64+48h+12h²+h³ → f'(4)=48. (5+h)³=125+75h+15h²+h³ → f'(5)=75. Subtract the number, divide by h, then h→0.
- Achsensymmetrie to the y-Achse: f(−x)=f(x) for all x. Wertebereich W = Menge aller y-Werte, die die Funktion annimmt.
- Untersumme x²: [0;6], 3 strips: 40; [0;4], 4 strips: 0+1+4+9=14. x²/2 from 0 to 2: a third of the rectangle 2·2: 1,33.
- Gleichung 3. Grades: 1) put in a Teiler of the last number, 2) Polynomdivision by (x − Lösung), 3) split the quadratic factor, 4) each factor null. x³+3x²−6x−8=0: 2 fits, (x−2)(x²+5x+4) → 2; −1; −4. x³−7x²+14x−8=0: (x−1)(x²−6x+8) → 1; 2; 4. Mistakes: solution 2 gives factor x−2 (not x+2); going on only with x²+5x+4=0 loses the guessed solution. At most three solutions.
- Polynomdivision x³+6x²+9x+4 by x+1 (P(−1)=0): x²(x+1)=x³+x², subtract: 5x²+9x+4; 5x(x+1)=5x²+5x, subtract: 4x+4=4(x+1); so (x+1)(x²+5x+4). The minus before the Klammer turns both signs. A guessed Nullstelle → no Rest.
- Schnitt = Zeile mal Bedingte: 0,6·0,5=0,3. Missing Ast: 0,46=0,4·0,7+0,6x → x=0,3. Bus: 0,25·0,8+0,75·0,4=0,5; backwards "without cards, given passed": 0,3/0,5=0,6. Spam: 0,12/(0,12+0,04)=0,75. P_B(Ā)=1−P_B(A).
- Berührpunkt height = f(x₀): 2x²−5 at 1: (1|−3) (4 is the slope). Stammfunktion of x⁵: x⁶/6 + C. ⁵√x=x^(1/5) → exponent 1,2. x⁴−2x³+5 → 4x³−6x².
- 2x²+7=39 → x=±4. x²+2x−7=0: D=32, x=−1±2√2. x²−11x+24: 3 and 8. x²+px+q with 3 and −8: sum −5=−p, p=5. 36x²+kx+25: k=60. −(3x−2y+5)=−3x+2y−5.
- Linear inequality: no x², no x in the Nenner after simplifying. Two Grenzsteine cut the line in 3 open Intervalle + 2 single Stellen = 5 Teile.
### Reviews day 43 (12:53, 13:06), 10/10; repetition B36-2 slope setting (3/3)
- (x²−49)/(x−7) can be kürzen: Zähler (x+7)(x−7); single Summanden never. Nullstellen −6, 4: (x+6)(x−4). x²+x−12=(x+4)(x−3). x²+3x−20=8: first right side null: x²+3x−28=0 → 4; −7.
- x−6≥−2: x≥4. x+9>4: x>−5 (subtracting never turns the sign). x²−8x+12<0: test 4: −4<0 true, so (2;6) is L. Excluded: (x−7)/(2x−10): 5; 3/(x²+2x): 0 and −2.
- f=x³/6−x²+3x/2+1: f'=x²/2−2x+3/2 (at −1: 4; 0: 1,5; 1: 0; 2: −0,5; 3: 0). x⁴/8−x²: f'=x³/2−2x. cos(2x)−1: f'=−2sin(2x). Each Summand on its own, a Konstante disappears (it only shifts f).
- Einheitskreis: P(cos x|sin x): height = Sinus.
### Exercise B41-2 "Finde die Punkte auf der Kurve" (2/3) (day 44); exam, trainer open
- x⁴/4−3x²/2−2: f''=3x²−3=0 → Wendepunkte at ±1, height −3,25; f gerade → the points lie symmetrisch.
- −x³−6x²−9x−4: f'=−3(x+1)(x+3): T(−3|−4), H(−1|0), W(−2|−2). Between the two Extrempunkte the Krümmung changes once, at the Wendepunkt: linksgekrümmt (f''>0) on ]−∞;−2[ (the side of the Tiefpunkt).
- x³/9... type curve (right-curved left of 0, left-curved right of 0): f'' is a rising line through 0. Where f is waagrecht, f'=0 (not f'').
- (Correction to the line "x³/9 …" above: the formula was not on the screen, only the graph.)
### Warm-up and reviews day 44 (09:09, 09:24, 09:37), 15/15; repetitions B68-2 find the mistake (3/3), explain B71-2 (2/2)
- (x³+2x²−5x−6):(x−2)=x²+4x+3. x²−18x+81: D=0, double Nullstelle 9. 2x³−x²−5x−2=0 with 2: quotient 2x²+3x+1 → 2; −1/2; −1. 2x²−x−3=2(x−3/2)(x+1)=(2x−3)(x+1). 3x²=15x: 0 and 5 (dividing by x swallows the null). 2x²+18=2(x²+9), no further reell.
- f(2)=18, f(−2)=14: neither Symmetrie (would need 18 or −18). (x+3)/(x²−7x): 0 and 7 missing. 1/(x²+4): no gap, Nenner at least 4.
- −6x>18: x<−3. Two Grenzen → Testpunkte: one left, one between, one right. x²−6x+8≤0: [2;4] with the Grenzen (≤). Before multiplying with a Nenner know its Vorzeichen. (x+5)/(x−1)<2, case x>1: x>7. 20+4x<8x: A cheaper for x>5.
- Betrag: under the root the squares: (5;12) → 13, (8;−4;1): 64+16+1 → 9 (square of a negative is positive), (8;15) → 17.
- Dreieck in the plane: ½·|u₁v₂−u₂v₁|; Koordinatenformel ½·|x_A(y_B−y_C)+x_B(y_C−y_A)+x_C(y_A−y_B)|.
### B41-2 exam passed (19/19) (day 44); trainer (3 exercises in a row) open
- Hinreichend for a Wendepunkt: f'''(x_W)≠0. f'''=1>0: Rechts-Links. f''(x_E)=0 does not exclude an Extrempunkt (x⁴). y-Wert of a point: put into f.
- x³/3+x²/2−6x+5: f'=x²+x−6, falls on (−3;2), H(−3|18,5), T(2|−7/3). 2x³+6x²−48x+4: Extremstellen −4; 2. x³/6−x²+5x/2−4/3: W(2|1), m=1/2, Wendetangente y=x/2.
- (x−5)e^x: Tiefpunkt at 4; (x+1)e^x: Wendestelle −3; (x−2)e^x: linksgekrümmt on (0;+∞), Wertebereich [−e;+∞[.
### Reviews day 44 (09:43, 10:17, 10:22, 10:27), 20/20
- √(x−5): x≥5 (5 belongs to it, √0=0). ln(x+3): x>−3 (argument strictly >0). (2x−10)/(x²−9): Nullstelle 5, Lücken ±3. Curve only touches the x-Achse: Nullstelle heisst doppelt (Berührpunkt), einfache = Schnittpunkt.
- 6(4x−19)+95>−31+18x−2: x>−7/3. Usually the Lösungsmenge is a whole Bereich. x²≤6x: 0≤x≤6. x²+3>0 for all x, x²>0 fails at 0. The Lösungen of the zugehörige Gleichung are the possible Grenzen.
- (x²−7x+10)/(x−3) at 4: −2, so (3;5) is not in L for >0. (x+4)/(x−3)<0: −4<x<3. 8/(x−1)>2: (1;5), the case x<1 gives nothing.
- 2π/3=120°. cos π−sin(π/2)=−2. cos x=0,8 → sin²x=0,36. sin x=1,2: no solution (at most 1).
- a^x through (3|125): a=5 (third root). 2^x, 7 h against 4 h: 2³=8 times. Highest/lowest point of a Parabel: Scheitel. −f(x): every Summand changes its sign: −x³+4x−7 → x³−4x+7.
### Repetition day 44: B45-1 proof (3/3)
- Beweis F2=F1+C: D=F2−F1 → D ableiten: D'=F2'−F1' → =f−f=0 → D=C (Ableitung null on the whole Intervall = konstant) → F2=F1+C. Wrong: D=0 (Konstante need not be null), D'=C (D' is exactly 0), F2=C·F1 (C is Summand, not Faktor).
### Reviews day 44 (10:43, 10:49, 10:54), 15/15
- x³−2x: only odd exponents → punktsymmetrisch zum Ursprung, not achsensymmetrisch. Asymptote = line the graph comes beliebig nahe and never reaches (a^x: x-Achse).
- cos(11π)=−1 (full rounds away: 10π, π left); sin(25π/6)=sin(π/6)=0,5. sin has 5 Nullstellen in [−2π;2π] (edges and 0 count). Point P(0,28|0,96): cos=0,28, sin=0,96. Height 0,5 right above: x=√(1−0,25)≈0,87.
- 4^(−3)=1/64 (Kehrwert, positive). 5^(−x)=(1/5)^x falls, through (0|1).
- Scheitel of (x+7)²: x=−7. x³ 4 left: (x+4)³. x²−4x 1 left: every x becomes (x+1): x²−2x−3.
- Mirror x-Achse: points with y=0 stay, (5|0). Mirror y-Achse: g(3)=f(−3). −f(−x): both coordinates change sign: √(x−5)+1 starts (5|1) → (−5|−1).
### Trainer B41-2 (3/3) - block B41-2 complete (day 44)
- (x−2)e^x: Nullstelle 2 (e^x is never 0). (x−6)e^x: f''=(x−4)e^x, Wendestelle 4. 2x³−9x²+12x+1: f'=6(x−1)(x−2), Hochpunkt (1|6).
### Reviews day 44 (11:06, 11:11), 10/10
- log₇(x)=2 → 7²=49. a^x never negative: a^(−x)=1/a^x. Period of sin(bx): b=2π/Periode; 4π → 0,5 (long period, small b).
- y=a√(−(x−2))+1 through (−7|7): 6=3a, a=2. 0,5·f: only y times 0,5: (1|4) → (1|2). −2·f(x) with f(5)=−4: 8.
- Rad, angle from unten: h=r−r·cos α. r=20, 90°: 20 m (Nabe). 3 of 10 min: α=108°, h≈26,18 m.
- sin²α+cos²α=1 = trigonometrischer Pythagoras (a²+b²=c² divided by c²). sin²=0,3 → cos²=0,7.
### Repetition day 44: B102-1 find the mistake (3/3)
- P(A∪B)=P(A)+P(B)−P(A∩B); the Schnittmenge would be counted twice, take it off once. 0,6+0,2−0,1=0,7; 0,6+0,3−0,1=0,8; 0,4+0,4−0,1=0,7.

## B40-1 (story id "40-1") Extremwertaufgaben: optimieren mit der Ableitung, "Die Platzwartin von Mathematica" (day 44); scenes 1–12 of 19
- 5 steps: 1) Hauptbedingung = the Grösse that shall be maximal/minimal (A=l·b). 2) Nebenbedingung = equation from the text that links the variables (fixed fence length); you need one fewer than the Hauptbedingung has variables (3 variables: 2). 3) solve the Nebenbedingung for one variable, put it into the Hauptbedingung: Zielfunktion with only one variable. 4) first Ableitung = 0, check the kind with the second. 5) compare with the Ränder of the Definitionsbereich. Zielfunktion already given in the text: steps 1–3 fall away, derive directly.
- Weide, 4 sides, 50 m: 2l+2b=50, l=25−b, A(b)=−b²+25b, A'=−2b+25=0: b=12,5, A''=−2<0 Maximum; area 156,25 m². Fixed Umfang: the Quadrat always wins (80 m: side 20, 400 m²). Umfang 70: A=35b−b². Two positive numbers, Summe 14: P=x(14−x), x=7, Produkt at most 49.
- Weide at river/wall, only 3 sides, 60 m, b = away from the river: l+2b=60 (l once, b twice), A=60b−2b², A'=60−4b=0: b=15, l=30, A=450 m², A''=−4. The long side is always twice the Breite. 48 m: A=48b−2b². 20 m: b=5. 84 m: b=21, l=42, 882 m².
- Gewinn G(p)=−2p²+20p−12: G'=−4p+20=0: p=5 is only the price; biggest Gewinn G(5)=38 Franken. Read what is asked: Stelle or Wert.
- Kritische Stellen = Nullstellen of the first Ableitung, only candidates (Tangente waagrecht). Second Ableitung there: negative Maximum, positive Minimum. x³−12x: x=±2, f''=6x: Minimum at 2, Maximum at −2.
- Plakat (rectangle) under the Bogen f(x), corners at −x and x on the x-Achse: Breite 2x (not x!), Höhe f(x): A(x)=2x·f(x). f=−x²+12: A=−2x³+24x, A'=−6x²+24=0: x=2, A''(2)=−24 Maximum, area 32. −x²+20: A=−2x³+40x. −x²+27: x=3.
- Definitionsbereich throws out impossible values (negative lengths); its limits are the Ränder. Plakat: x>0 and Höhe>0: 0<x<√12; −x²+25: 0<x<5. x=−2 does not count: lengths are not negative (there A''=−12x is positive: a Minimum).
- Bogen with Vorfaktor, same way: −2x²+6: A=−4x³+12x, x=1, area 2·4=8. −5x²+15: A=−10x³+30x. −3x²+9: A=−6x³+18x, x=1, area 12.
### Reviews day 44 (11:23–13:10), 50/50
- |−3x+12|: Spitze of the V at the Nullstelle x=4. |x²+2| = same graph (nothing below the x-Achse). f(x−2)+1: 2 right, 1 up. 2sin(x)+5: lowest 5−2=3.
- Ray at 60° meets the Tangente x=1 at height tan60°=√3≈1,73. sin=20/29 spitz: cos=21/29; 3. Quadrant: both negative. sin=3/5 stumpf: tan=−3/4. (1−cosα)(1+cosα)=sin²α; 1+tan²α=1/cos²α.
- 13π/6 → π/6: 1/2. sin300°=−sin60°≈−0,87. tan160°=−tan20°. sin(180°−α)+cos(−α)=sinα+cosα. Rechtwinkliges Dreieck: cosβ=sinα.
- Senkrecht in 2D: swap Komponenten, change one sign: (7,−2) ⊥ (2,7). (t,2)⊥(t,−8): t=±4. a·a=|a|².
- Basis: neither is a Vielfaches of the other; two opposite directions reach only one Gerade; Raum: 3 vectors. Koordinaten are eindeutig because of linear unabhängig (not length 1, not senkrecht): compare factors. (9,8) in (1,2),(3,1): (3,2). Order of the Basis swapped: Koordinaten swap too.
- Coordinate in an ONB = Skalarprodukt with the Basisvektor: v=(2,4), b1=1/√10·(3,1): 10/√10=√10. Normieren: divide by the length: (−9,12):15 = (−0,6; 0,8).
- Mitte: add, then :2 (not subtract). Mittelwert of groups: weight with the number: (3·4+2·9):5=6. Varianz: Mittelwert is the first step.
(Correction: reviews day 44 11:23–13:10 were 11 rounds, 55/55.)
### B40-1 continued, scenes 13–16 (day 45)
- Popcorn-Schachtel: quadratischer Karton Seite a, at each Ecke cut a Quadrat with Seite x, fold up. Höhe x, Boden a−2x (missing on both sides). V(x)=x(a−2x)², 0<x<a/2. 40 cm, x=8: Boden 24.
- a=30: V=4x³−120x²+900x, V'=12x²−240x+900=0, :12: x²−20x+75=(x−5)(x−15)=0. x=15 falls away (no Boden left). x=5: V''=24x−240, V''(5)=−120<0 Maximum, V(5)=5·20²=2000 cm³. a=24: x=4, not 12.
- Always V'(x)=(a−2x)(a−6x): beste Höhe x=a/6. a=18: 3; a=42: 7; a=12: x=2, V=2·8²=128 cm³.
- Stadion, Laufbahn 400 m: 2 Geraden x + 2 Halbkreise with Durchmesser y (together one Kreis, Umfang πy). Nebenbedingung 2x+πy=400, x=200−πy/2. Feld (rectangle) A(y)=y(200−πy/2), A'(y)=200−πy=0: y=200/π, x=100 m. 300 m: πy=150, x=75. Given y=60: x=200−30π≈105,8.
- Nebenbedingung links the variables; Hauptbedingung names the Grösse that shall become extremal.
### B40-1 continued, scenes 17–18 (day 45)
- Ränder: absolute Extremum can lie at the Rand: compare the inner Maximum with the Randwerte (innen 7, Rand 9: absolut 9). Relatives Maximum = biggest only in its Umgebung; absolutes Maximum = biggest value in the whole Definitionsbereich, Ränder included.
- Stadion: 0≤y≤400/π (right end: x=0), area 0 at both Ränder, inside 20000/π≈6366 m²: inner Maximum is also the absolute.
- x³−3x on [0;3]: f'=3x²−3=0: x=1, f(1)=−2 Minimum; f(0)=0, f(3)=18: absolutes Maximum 18 at the Rand.
- Tablette: Konzentration c(t)=10t·e^(−t/5) (mg/l, t in h). Zielfunktion is given, so derive directly. (e^(kt))'=k·e^(kt). Produktregel u=10t, v=e^(−t/5), v'=−(1/5)e^(−t/5): c'=10e^(−t/5)−2t·e^(−t/5)=10e^(−t/5)(1−t/5). Same way 4t·e^(−t/2): c'=4e^(−t/2)(1−t/2). (e^(−t/10))'=−(1/10)e^(−t/10).
### Reviews day 45 (09:11, 09:29, 09:45, 09:51)
- x³+x²−8x−12=0: test Teiler of 12: 27+9−24−12=0, x=3. 2x³=18x: 2x(x²−9)=0: −3; 0; 3 (dividing by x loses the 0). Candidates of x³−3x+10: ±1, ±2, ±5, ±10.
- Niete with 14 of 40 Gewinne: 26/40=0,65. Dice «gerade oder durch 3»: 1/2+1/3 counts the 6 twice: 2/3. Cards 1–12, same event: (6+4−2)/12=2/3. Wheel 1–8, A «mindestens 4»: Gegenereignis {1;2;3}.
- r(1,1)+s(1,3)=(4,10): r+s=4, r+3s=10: s=3, r=1. Schwerpunkt: mean of the 3 corners, each coordinate; or A+⅔ of the way to M.
- Schnitt 4,75 from 4 marks: sum 19, minus 13,5 = 5,5. Five values mean 8, plus 14: 54:6=9. Modus = most frequent value, only read off.
- Abweichung = Wert minus Mittelwert (4,2−7=−2,8); all together 0 (−3; 1,5; −0,5; x: x=2). 3, 5, 10: sum of squares 26.
- Biquadratisch: only x⁴, x², Konstante, e.g. 3x⁴=7x²−2; not with x or x³.
### B40-1 scene 19 and "Remember" page: story complete (57/57, last 5/5) (day 45)
- Tablette c(t)=10t·e^(−t/5), c'=10e^(−t/5)(1−t/5): e^(…) is never null, so 1−t/5=0, t=5; before it rises, after it falls: Maximum. c(5)=50e^(−1)≈18,39 mg/l (calculator: 50·e^(−1), key e^x). Same way 12t·e^(−t/4): t=4, 48e^(−1)≈17,66. c'=4e^(−t/8)(1−t/8): t=8.
- Five steps: 1) Hauptbedingung: Grösse that shall become extremal, as Formel with all variables. 2) Nebenbedingung(en): one fewer than the Hauptbedingung has variables. 3) Nebenbedingung auflösen, einsetzen: Zielfunktion with one variable plus Definitionsbereich. 4) Ableiten, f'=0, f'' <0 Maximum, >0 Minimum. 5) Check Randwerte and compare with the relative Extremum. Zielfunktion already given: steps 1 and 2 fall away.
- Summe 14: Produkt x(14−x), x=7: 49. Rechteck under −3x²+9: A=18x−6x³, x=1, A=12. Weide at the river, 84 m: A=84b−2b², b=21, l=42, 882 m². Gewinn G(p)=−2p²+20p−12: p=5 is only the Preis, Gewinn G(5)=38.
### Guess exercise B40-1 (3/3) and exam B40-1 passed (19/19) (day 45)
- 6t·e^(−t/4): t=4, 24e^(−1)≈8,8 mg/l (first the factor t wins, later the Exponentialfunktion). Weide at the river, 116 m: b=29, l=58, 1682 m² (half of the fence goes into the long side). Schachtel from 54 cm: x=9, V=9·36²=11 664 cm³; best Schachtel is flat: Höhe = a quarter of the Breite.
- Exam: Umfang 36: 9×9, 81 cm². 20 m all 4 sides: b=5, A=25. A=−2x³+10x: A'=−6x²+10=0, x=√(5/3) Maximum; x=−√(5/3) Minimum (A''=−12x positive). Laufbahn 300 m: x=75, y=150/π≈47,7. 400 m: Radius of the Halbkreise 100/π, Feld 20000/π m².
### Review day 45 (10:17), 5/5
- Schwerpunkt = ⅓(a+b+c): sum (12;−9;6) gives (4;−3;2). 3, 8, 5, 3, 9, 8, 1 has two Modi: 3; 8. P(A∩B)=P(A)+P(B)−P(A∪B)=0,7+0,5−0,9=0,3.
- Varianz: the true Mittelwert μ of the Grundgesamtheit is known: divide by n (8 Packungen: 8), it need not be estimated from the data. x² replaced by z = Substitution, gives a quadratische Gleichung.
### Reviews day 45 (10:51, 10:56, 11:03), 15/15; trainer B40-1 (3/3) - block B40-1 complete
- Modi = number of values with the greatest Häufigkeit (Hund 7, Katze 9, Hamster 3, Fisch 9: 2 Modi). Median also of ordered Stufen: 4 Anfänger, 2 Mittlere, 5 Profis = 11, 6th place: Mittlere.
- P(Ā∩B)=P(B)−P(A∩B)=0,7−0,3=0,4. Quadratsumme 50, n=9: s²=50/8=6,25, s=2,5 (don't forget the root). s=1,5 → Varianz 2,25. The size of the values plays no role for the Streuung.
- 2x⁴−7x²=4 → 2z²−7z−4=0. x⁴−29x²+100=0: ±2, ±5. x⁴=36x²: 0, ±6. √(2x+10): x≥−5; √(12−3x): x≤4. √(x+4)+2=7: isolate, x=21. (x+1)/(x²−16): ±4 excluded, Zähler plays no role.
- Test unabhängig: take P(A∩B) directly from the common results, not from the product (that would compare it with itself).
- Rechteck under −x²+48: A=2x(48−x²), x=4, A=256. Under −3x²+144: x=4, A=768. A=−2x³+96x: x=4, A''=−12x=−48.
### Reviews day 45 (11:17, 11:22, 11:29), 15/15; repetition B46-1 "Which line follows?" (3/3)
- x⁴=49x²: don't divide by x² (x=0 would be lost), factor out: −7; 0; 7. z²−4z+9=0: under the root (p/2)²−q=4−9=−5, no reelle Lösung.
- √(3x)−2=x: isolate √(3x)=x+2, only then quadrieren. √(3x+10)=x → x²−3x−10=0. √(x+6)=−x, candidates 3 and −2: −2 is right (√4=2); negative candidates are not always wrong.
- P(A)=0,35, P(B)=0,4 unabhängig needs P(A∩B)=0,14. {4,5,6} and {2,4,6}: 1/3 ≠ 1/4 abhängig. Gezinkt can be tested too: P({2})=0,4 ≠ 0,5·0,5.
- Definitionsmenge (x−5)/(2x+6): R∖{−3} (Zähler null is allowed). 15/(x+2)−1=4: x=1. Multiply every Summand: 6/x−4=1 → 6−4x=x.
- (x³+3x²−4x−12):(x−2): after x² stands 3x²−(−2x²)=5x². (3x³−7x²+4x−4):(x−2)=3x²−x+2. (x³−4x+a):(x−3) without Rest: put in 3: 27−12+a=0, a=−15.
- Grenzwert = value f(x) comes as near as you like to when x moves to a place; lim x→x₀ f(x); behaviour near, not at the place.
- Stammfunktion through P: 1) F(x)+C, 2) put P in, 3) work out, 4) solve for C, 5) put C in; Probe F'=f and P. 9x²+1 through (1|1): 3x³+x−3. 3x²+5 through (−2|−10): x³+5x+8. 6x²−5 through (3|37): 2x³−5x−2. Traps: 6x+C is derived; 6x³ forgot to divide by the new Exponent; wrong sign when moving the number.
### Reviews day 45 (11:44, 11:50, 11:56, 12:09, 12:16, 12:21), 30/30; explain B41-2 (2/2); guess exercise B34-3 (3/3)
- √(x+9)=x−3: candidates 0 and 7, Probe at 0: 3=−3 wrong, so x=7. √(x+1)=x−5: x=3 is false, right side −2, a Wurzel is never negative (squared 4=4 is right).
- x−12/x=4: −2; 6. x+15/x=8: 3; 5. x+9/x=6: only 3. 1/x+1/3=5/6: times 6x, x=2. Kleinster Hauptnenner of 3/(4x) and x/6: kgV(4;6)=12, so 12x.
- Grenzwert: the value at the place itself does not count (2x+5 with f(1)=100: limit 7). Not defined at 2 says nothing yet about the Grenzwert. Different Formeln left/right do not matter, only different arrival values (3x | x+4 at 2: 6). x²≤3 | 2x+1: rechtsseitig 7, links 9: Sprung. 5e^x−2 at 0: 3. (x²−49)/(x+7) at −7: −14.
- Stetig needs Grenzwert = f(x₀): limit 4 from both sides but f(5)=3: unstetig. ax+2 | x+8 at 3: 3a+2=11, a=3. Zero of the Nenner only, values go to infinity: Pol (Polstelle).
- f→6, g→−2: f·g−g → −12+2=−10. x³ → −∞ for x→−∞ (minus stays). 7−4e^x → 7 for x→−∞. 0/0 at 3: (x²−9)/(x−3).
- Gebrochenrational: Polynom above and below, x in the Nenner; e^x is no Polynom.
- Streng monoton steigend: f'(x)>0 on an Intervall. Linksgekrümmt (konvex): f''(x)>0.
- B(t)=250e^(0,4t): B'(t)=100e^(0,4t), B'(5)=738,9 per h; exponential growth: change is always the same share of the Bestand. √181 with Tangente in (169|13): 13+12/26=13,462; √18 with (16|4): 4+2/8=4,25. The Tangente is near the curve only close to the Berührpunkt.
### Reviews day 45 (12:35, 12:41, 12:47), 15/15; guess exercise B45-2 (3/3)
- 1/(x−2) near 2: links −∞, rechts +∞. −4/x² at 0: both sides −∞. 100−2e^x → −∞ for x→+∞.
- x²−1 | 2x+q at 3: 8=6+q, q=2. (x²+9x+14)/(x+2) at −2: (x+2)(x+7), limit 5. (5x²+2x)/(4x²+8) → 1,25.
- Leitkoeffizient of 5x²+3−8x³: −8 (order does not matter). Nennergrad of (x⁶−1)/(4x−7x⁵+2): 5. Definitionslücken of (x+1)/(x²+3x−18): −6; 3.
- Rangliste for big x: strongest x in the Exponent, weakest x under a Wurzel. ε-δ: ε = Toleranz in the height, look for δ = how near x must be.
- x-Achse is waagrechte Asymptote only if Zählergrad < Nennergrad.
- Integrating an Änderungsrate gives the Menge: V'(t)=45−2t, empty at the start: V=45t−t², V(6)=234 l. V'=50−3t: V(14)=700−1,5·196=406. V'=25−2t: V(8)=136.
### Reviews day 45 (13:00, 13:05), 10/10
- Stetig in x₀: lim x→x₀ f(x)=f(x₀). (x²+x−12)/(x²−2x−3) at 3: (x+4)/(x+1)=7/4. (50x²+1)/(x³+4) → 0, factor 50 does not matter. (4x−7)/(2x+1) → 2, also for x→−∞.
- (x²−36)/(x−6): Gerade y=x+6 without the point (6|12). Definitionsbereich (x−6)/(x+1): R∖{−1}.
- Waagrechte Asymptote (9x²+1)/(6x²−5): 1,5; (8x−3x²)/(x²+4): −3 (Leitkoeffizient = before the highest Potenz).
- Steigung through (−1|6),(5|−3): −9/6=−1,5. Bestimmt divergent: f(x) grows over every Schranke (+∞) or falls under every one (−∞).
## B42-1 (story id "42-1") Wertebereich bestimmen: mit Extrempunkten und Grenzwerten
- Wertebereich W (= Wertemenge) = set of all y-Werte the function can take. Picture: Bergkette, from the deepest valley to the highest peak; smaller peaks do not matter. Zielmenge (mostly ℝ, in f: D→ℝ) contains W and may hold values that are never reached (x²: −4).
- Constant f=3: W={3}. Straight line with Steigung ≠0: W=ℝ.
- Klammer nach innen [: value belongs to it; nach aussen ]: not. At ±∞ always open.
- Scheitelform a(x−d)²+e, Scheitel (d|e): a>0 → W=[e;+∞[; a<0 → W=]−∞;e]. (x−1)²−4: [−4;+∞[. −(x−3)²+7: ]−∞;7]. −2(x+1)²+9: biggest value 9.
- ℝ₀⁺ = positive numbers with 0; ℝ⁺ without 0. x²: W=ℝ₀⁺ (value 0 at x=0 is reached).
- From the introduction: a·sin(x)+d, a>0: W=[d−a; d+a] (2sin x: [−2;2]; sin x+3: [2;4]). e^x: W=ℝ⁺; ln x: W=ℝ (Definitions- and Wertebereich swapped).
- No Scheitelform: 1) f'(x)=0 gives candidates, 2) f'' >0 Tiefpunkt (lower Grenze), <0 Hochpunkt (upper Grenze), 3) put x into f, brackets for negatives!, 4) write W. 2x²−16x+12: x=4, f=−20, W=[−20;+∞[. x²+6x+1: x=−3, −8. −2x²+8x−3: x=2, W=]−∞;5]. x²−6x+2: −7. x²+8x+3: −13. −3x²+12x−4: max 8.
- f'=0 and f''=0 but f'''≠0: Sattelpunkt, neither peak nor valley.
- Odd Grad: one side → +∞, the other → −∞, always W=ℝ; Hoch-/Tiefpunkt only local. ⅓x³+½x²−6x+5: H(−3|18,5), T(2|−7/3), still W=ℝ. Even Grad: both sides run the same way, W not ℝ.
### B42-1 continued, scenes 7–12 and "Remember" page: story complete (43/43, last 5/5) (day 46)
- On an Intervall [a;b]: 1) f'=0, keep only places INSIDE the Intervall, 2) values there, 3) Randwerte f(a), f(b), 4) smallest and biggest = Grenzen of W. The chain ⅓x³+½x²−6x+5 on [−4;3]: f(−4)=47/3≈15,67, f(3)=0,5, W=[−7/3; 37/2]. x³−3x on [−2;2]: W=[−2;2]. x² on [−1;3]: W=[0;9]. x³−12x on [−3;5]: min −16 (x=2), max 65 (Rand 5). x²−4x on [3;6]: Scheitel x=2 is outside, only Ränder: −3 and 12.
- Sinus: limits ±1, first times the Streckfaktor, then add the Verschiebung. 5sin x+2: [−3;7]. 4sin x+1: [−3;5]. 6sin x−2: max 4. Tangens: W=ℝ.
- Fourth power never negative: (x−1)⁴+6: [6;+∞[. −(x+3)⁴+1: ]−∞;1].
- Gebrochenrational: 1) Definitionslücken (Nenner=0), they cut the graph into parts (2 Lücken = 3 parts), 2) every part alone: Extrempunkte and Grenzwerte at its edges, 3) put together. 1/x²: near 0 → +∞, far out → 0, W=ℝ⁺. 1/x²+3: ]3;+∞[ (3 not reached).
- Gehege at the river, 100 m Zaun, x twice: A=x(100−2x), 0≤x≤50, A'=100−4x=0, x=25, A=1250 m², Ränder 0, W=[0;1250]. 40 m: x=10, 200 m². 72 m: x=18, 648 m². 60x−2x² on 0..30: W=[0;450].
- Tablette c(t)=4t·e^(−t/3): u'v+uv', (e^(kt))'=k·e^(kt): c'=4e^(−t/3)(1−t/3), e^… never null, t=3 (c' from + to −: Hochpunkt), c(3)=12/e≈4,41 mg/l, W=[0;12/e] for t≥0. 2t·e^(−t/5): t=5, 10/e≈3,68. 15t·e^(−t/2): t=2, 30/e≈11,04. 5t·e^(−t/4): t=4, W=[0;20/e]. (4 is the time, not the value.)
- 2x·e^x: f'=2e^x(1+x), Tiefpunkt x=−1, −2/e≈−0,74; x→−∞: 0 (lies above the Tiefpunkt, changes nothing), x→+∞: +∞; W=[−2/e;+∞[. 3x·e^x: min −3/e≈−1,10. e^x: W=ℝ⁺ (0 only approached). e^x−5: ]−5;+∞[.
- Remember page: one single x-value put in gives only one point of W. Grenzwerte for x→±∞ show whether the graph runs to ±∞ or comes near a value. y-value: put x_E into f.
### Reviews day 46 (09:13–11:09), 70/70
- (2+h)³−8 over h: 12+6h+h². (4+h)²−16 over h: 8+h. 2x² at 1: 4+2h. x² at −3: −6+h. x² at 5, h=0,1: 10,1 (=2x₀+h). At the Grenzwert you may cancel x−1 because x only comes near 1, never equals 1.
- (2x+6)e^x: f'=(2x+8)e^x, x=−4. x³−12x: H(−2|16). x³−27x: H at −3. −x²+10x at 5: f''=−2, Hochpunkt. Rechts-Links-Wendestelle: f'''>0.
- 3x/(x(x+6)): Loch at 0, height 1/2. (x+1)/(x²−49): senkrechte Asymptoten ±7. (x²−9)/(x²+6x+9) at −3: Polstelle with Vorzeichenwechsel (one factor (x+3) stays below). (3x²+7x−2)/(x+1): schiefe Asymptote 3x+4. (2x²−5x+1):(x−3)=2x+1, Rest 4. (5x²+x−3):(x−1): 5x, then 6x−3 stays.
- Mittlere Änderungsrate: x²+3x from 1 to 4: 8. s=2t² from 2 to 5: 14 m/s. Rate 0 only says both ends are equally high. Line through (1|2), slope 3: at 5 it is 14.
- 1/x has slope −1/25 at ±5. 12/x: g'(2)=−3. 12√x: f'(9)=2. ³√x: ⅓x^(−2/3). 2cos x−sin x: −2sin x−cos x. ¼x⁸: f'(−1)=−2. (uv)' with u=2,u'=5,v=4,v'=−1: 18. k=2f+g: k'=2f'+g'.
- Seam: 3x+1 | x²+c at 2: c=3 (heights equal). x² | mx−9 at 3: m=6 (slopes equal, heights fit too).
- Integral: constant 3 from −2 to 6: 24; −3 from −1 to 4: −15; 5 from 1 to b =30: b=7; 5 on [0,2], −2 on [2,6]: 2. Obersumme x² [0,6], 3 Streifen: 112; [0,3]: 14. Falling function: Obersumme at the linken Rand. f=x on [0,1]: O_n=1/2+1/(2n), O_25=0,52; O_n−U_n=1/n, 0,02 → n=50. More Streifen: U does not sink, O does not rise. 1+…+50=1275.
- Karton 30×30: V=x(30−2x)². Newton-Leibniz = other name for the Rechenformel of the Hauptsatz.
### Reviews day 46 (11:27–12:02), 18/18; repetitions B104-2 find the mistake (3/3), explain B40-1 (1,5/2), B44-1 proof (3/3), B102-2 guess (3/3)
- Dirichlet on [2;7]: O=5 (biggest value 1 in every Streifen times 7−2), U stays 0. ∫ from 1 to 3 of (3x²+2x)dx = [x³+x²] = 34.
- s=1,5t²: v=3t, v(8)=24 m/s. x²·x⁴: 2x·x⁴+x²·4x³=6x⁵ (not 2x·4x³). 7x−2x⁴ → 7−8x³. (2x+5)(x−1) → 4x+3. (x²−3)·4x → 12x²−12. Scheitel of x²−8x+3: y'=0, x=4. 10/x: y'(5)=−0,4. (x²−5)·√x: Produktregel, both factors contain x.
- Quotient u=2,u'=3,v=4,v'=5: (12−10)/16=1/8; order swapped gives −1/8. (5x+1)/(x+2): y'=9/(x+2)², y'(1)=1.
- Sinussatz: each side over the sine of the angle opposite it. a=8, sinα=0,5, sinβ=0,75: b=16·0,75=12. Höhe on c = b·sinα: 10·sin40°≈6,43. Umkreis: 2R=a/sinα: 9/sin30°=18, R=9 (18 is the Durchmesser). a=7, b=4, α=65°: β≈31,19°. Second solution 180°−β falls away if α+β₂>180° (70°+130°); stumpfe Winkel are otherwise allowed.
- Two red ohne Zurücklegen: 5 of 11: 5/11·4/10=2/11. 4 of 8: 4/8·3/7=3/14. 6 of 12: 6/12·5/11=5/22. Mistake: same fraction twice.
- Definitionsbereich in an Extremwertaufgabe = values of the variable that are possible in the Sachzusammenhang (e.g. no negative Längen). Relatives Extremum = Hoch- or Tiefpunkt im Inneren, found with f'(x)=0 and the Vorzeichen of f''(x).
- Newton-Verfahren, derivation in order: t(x)=f(x_n)+f'(x_n)(x−x_n); at x_(n+1) the Tangente meets the x-axis: 0=f(x_n)+f'(x_n)(x_(n+1)−x_n); −f(x_n)=f'(x_n)(x_(n+1)−x_n); divide by f'(x_n): −f(x_n)/f'(x_n)=x_(n+1)−x_n; add x_n: x_(n+1)=x_n−f(x_n)/f'(x_n). You divide by the slope, and the minus stays, otherwise you run away from the Nullstelle.
- Tangente at x₀=−1 to x²−2x−1: y₀=2, f'=2x−2, m=−4, 2=−4·(−1)+b, b=−2, y=−4x−2 (not b=6: m·x₀ is subtracted).
- Mindestens eine Sechs in 2 throws: 1−(5/6)²=11/36≈30,6 % ("mindestens ein" → Gegenereignis nearly always shortest). Lichterkette in Reihe, all must hold: 0,98^35≈49,3 %; 0,95^20≈35,8 %. Many nearly sure things one after the other are together not sure any more.
### Repetitions day 46 (12:20–13:09): B71-3 guess (3/3), B05-1 next line (3/3), B42-1 exercise (3/3), B05-3 find the mistake (3/3), B74-1 explain (2/2), B71-1 find the mistake (3/3), B05-2 proof (3/3)
- Dreieck = half the length of the Kreuzprodukt: (5,3,3)×(−4,5,−2)=(−21,−2,37): 21,3 FE. (3,−2,3)×(0,4,−3)=(−6,9,12): 8,1. (4,−4,−2)×(4,1,1)=(−2,−12,20): 11,7.
- 2nd component runs the other way round: a₃b₁−a₁b₃. (2,2,5),(5,1,3): 5·5−2·3. Every component is a difference (über Kreuz multiplizieren, abziehen), never plus.
- Biquadratisch: x⁴−25x²+144=0, u=x²: u²−25u+144=(u−9)(u−16)=0, u=9 or 16, x=±3, ±4.
- Wertebereich, order: first the Extrempunkt, then compare with the Ränder. x²−2x+3 on [−1;4]: TP(1|2), f(−1)=6, f(4)=11, W=[2;11]. x²−4x+6: TP(2|2), W=[2;+∞[. −x²+2: HP(0|2), W=]−∞;2].
- Bruchgleichung: the Nenner stays as a whole in a bracket: 30/(x+3)=3 → 30=3x+9, x=7. −24/(x−3)=3 → −24=3x−9, x=−5. Every Summand gets the x: 66/x−6=5 → 66−6x=5x, x=6.
- Echt parallel: gleiche Steigung, verschiedener Achsenabschnitt, kein gemeinsamer Punkt. Schnittpunkt S: der einzige gemeinsame Punkt zweier sich schneidender Geraden.
- Wurzelgleichung in order: isolate the root, square both sides, open the bracket (binomische Formel, middle term!), all on one side, solve, Probe. √(x+10)+2=x: x+10=(x−2)²=x²−4x+4, x²−5x−6=0, 6 or −1, only 6 (−1 Scheinlösung). √(x+17)+3=x: x²−7x−8=0, 8 or −1, only 8.
### Repetition day 46 (13:11): B26-1 Grenzwert with slider (3/3)
- f=−x²−x−1 at −1: slope of the Sekante → 1 = f'(−1), f'=−2x−1; never put h=0 in, look where it goes. (x²+x−6)/(x+3) at −3: kürzen = x−2 for x≠−3 → −5, Grenzwert exists although there is a Loch. Jump at −2: left → −1, right → 1: no Grenzwert, f there not stetig.
### B42-1 exam passed (19/19) (day 47)
- Exam values: −3x²+24x−42: x=4, max 6. x³−12x−1 on [−4;4]: W=[−17;15] (Extrema and Ränder give the same values). 5sin x+4: [−1;9]. (x−3)³+1: W=ℝ (odd Grad). 3sin x−1: [−4;2].
### Reviews day 47 (09:29, 09:36, 09:42), 15/15; trainer B42-1 (3/3) - block B42-1 complete
- A''=−12x: at x=2 → −24, Maximum; negative x → Minimum. Sum 14: biggest product 7·7=49. Umfang 70, Breite b: l=35−b, A(b)=35b−b². 80 m Zaun: Quadrat 20·20=400 m².
- (x−2)e^x: f''=x·e^x, linksgekrümmt for x>0. Wendepunkt notwendig: f''(x_W)=0. Differentialquotient = Grenzwert of the Differenzenquotient; Nenner h=x−x₀ (4,3−4=0,3).
- c=6, γ=25°, β=100°: α=55°, a=6·sin55°/sin25°≈11,63. a/sin α=2R.
- sin60°+sin30°≈1,37, not sin90°=1. Counterexample 45°+45° (1,41 against 1); with an angle 0° the wrong formula is true by accident. arcsin 0,6≈0,64 (RAD; DEG shows 36,87).
- Trainer: 4(x−1)²−5: Scheitelwert −5. 2x²−4x+2: x=1, value 0. x³−3x+5 on [−2;2]: values 3, 7, 3, 7, W=[3;7].
## B53-1 (story id "53-1") Fläche zwischen zwei Funktionsgraphen, "Die Zeltplane" (day 47, story complete 31/31, last 5/5; exam still open)
- Formel: Fläche zwischen f und g von x₁ bis x₂: A = |∫_{x₁}^{x₂} (f(x)−g(x)) dx|. Betrag: Fläche positiv, egal wer oben liegt.
- Steps: (1) Schnittstellen: f(x)=g(x), alles auf eine Seite, lösen (Mitternachtsformel, Faktorisieren, or no Zahl: x ausklammern) = Integrationsgrenzen. (2) Differenz f(x)−g(x), the subtracted function in Klammern: 5x−(x²−3x)=8x−x²; 2x+1−(x²−4x)=−x²+6x+1. Never add the functions. (3) Differenz integrieren, obere − untere Grenze, Betrag.
- Who is oben? Testwert between two Schnittstellen (easiest the Mitte). Between them the same function stays on top; they can change only at a Schnittstelle. Oben minus unten gives a positive Integral. Negative Integral of f−g = f liegt unten, take the Betrag. g−f instead of f−g only changes the sign.
- The x-Achse plays no role: also when the area lies partly or all below it, only the Differenz counts; Nullstellen of the single functions are not needed.
- More than two Schnittstellen: never integrate across a Schnittstelle; split at each one from the smallest to the biggest, Betrag of each Teilintegral, then add. 3 Schnittstellen → 2 Teilintegrale, 4 → 3. One integral over everything lets the parts cancel (x³−x from −1 to 1 gives 0, but the area is 1/4+1/4=1/2).
- Fester Rahmen (interval given, e.g. [0;3]): find Schnittstellen inside, split there, add Beträge. Two Geraden: Dreiecke are enough (½·Grundseite·Abstand am Rand).
- Gleichung not solvable by hand: Rechner gives a Näherung (x₁≈0,739). Same method, the area is then also only a Näherung; round only at the Schluss. Teilintegrale −0,384 and 0,623: 1,007≈1,01 (rounded too early 1,00).
- Examples: 0,5x+2 and −x²+x+5: x²−0,5x−3=0, −1,5 and 2; F=x³/3−x²/4−3x, F(2)=−13/3, F(−1,5)=45/16, difference −343/48, A=343/48≈7,15 FE. x²+x and 3x+8: −2; 4. x and x²: ∫_0^1(x−x²)dx = [x²/2−x³/3] (=1/6). 3x and x²: 0, 3 → 9/2. 2x²+1 and 4x+1: 2x(x−2)=0 → 0, 2, area 8/3. 6x−x² and x: 0, 5 → 125/6≈20,83. x² and 2x+3: −1, 3 → 32/3 (careful with signs at −1: 1−3+1/3=−5/3; 9−(−5/3)). x² and 4x−3: 1, 3 → 4/3. x² and 5x−4: 1, 4. x²+2 and x+4: ∫_{−1}^{2}(x²−x−2)dx.
- Two Bögen: −x²+1 and x²−1: ±1 → ∫(2−2x²)=8/3. −x²+9 and x²−9: ±3 → 72. x²−9 and −5: ±2 → ∫(4−x²)=32/3≈10,67.
- x²+4 and 3x+2: f−g=x²−3x+2, F=x³/3−3/2·x²+2x. x²−x−6 from −2 to 3: F(3)=−13,5, F(−2)=22/3 → −20,83.
- x³ and 9x: −3, 0, 3 → 2·20,25=40,5. Schnittstellen −2, 1, 3 with integrals 5 and −3 → area 8. Integral −8 between neighbours: g liegt oben, area 8.
- Rahmen: x² and 2x on [0;3]: split at 2, 4/3+4/3=8/3. x² and x on [0;3]: 1/6+14/3=29/6≈4,83. x and 3 from 1 to 4: 2+0,5=2,5 (one integral gives −1,5). x and 2 from 0 to 6: 2+8=10.
### Reviews day 47 (09:54, 10:00, 10:06, 10:27), 20/20
- Gewinn G=−2p²+20p−12: p=5, G=38 (5 is only the price). Rectangle under −x²+25: 0<x<5; under −3x²+9: A=2x·f(x)=−6x³+18x, x=1, area 12.
- sin(β−α)=−sin(α−β). sin15°=(√6−√2)/4≈0,2588. Summenformeln hold for all angles. cos(60°+30°): minus between the parts, 0.
- Kosinussatz: a=6, b=9, γ=50°: c≈6,90. b=4, c=7, α=110°: a≈9,17. a=3, b=5, γ=120°: c=7. Negative cos: angle stumpf. Proof: h=b·sinγ, x=b·cosγ. Case SWS.
### Repetitions day 47 (11:22–12:14): B46-2, B30-2, B29-1, B29-2, B30-1, B26-2 (each 3/3), explain B74-2 (2/2)
- F with F(0) given: 2sin(2x), F(0)=1: F=−cos(2x)+2 (values 1, 2, 3, 2, 1 at 0, π/4, π/2, 3π/4, π). 6cos(3x), F(0)=−2: 2sin(3x)−2. 3sin(3x), F(0)=−2: −cos(3x)−1. Divide by the innere Ableitung.
- Stützvektor p: Ortsvektor eines Punktes, der auf der Geraden liegt. Parameterform x=p+s·u: Stützpunkt plus Vielfaches des Richtungsvektors.
- Grenzwert 0/0, order of the lines: 1. put x in as a trial (Zähler und Nenner werden null), 2. Zähler faktorisieren, 3. gemeinsamen Faktor kürzen, 4. put x in. 0/0 ist kein Wert, sondern ein Zeichen: zuerst umformen. (x²−6x+8)/(x−2) at 2: x−4 → −2. (x²−5x−6)/(x+1) at −1: x−6 → −7. (x²+x−2)/(x−1) at 1: 3. (x²+9x+20)/(x+4) at −4: 1. The graph has a Loch at this height.
- All Asymptoten: 1. faktorisieren, 2. vollständig kürzen, 3. Nullstelle of the gekürzter Nenner = senkrechte, 4. same Grad: waagrechte = quotient of the leading numbers. (x²−3x−10)/(x²−x−6)=(x−5)/(x−3): x=3, y=1 (x=5 is only a Nullstelle). (x²+x)/(x²+6x+5)=x/(x+5): x=−5, y=1; x=−1 is a Loch. Kürzen first, or you take a Loch for an Asymptote.
- Hyperbel a/(x−u)+v: (−x+2)/(x−3): u=3, v=−1, a=−1. x=−2, y=2, through (−4|1): a=2. (−3x+7)/(x−1): u=1, v=−3, a=4; check −3(x−1)+4 = Zähler.
- x→∞ with fractions: divide EVERY Summand by the highest Potenz: 5x becomes 5/x, not 5. Fractions with x in the Nenner → 0. (5x²+5x)/(2x²+8) → 5/2; (9x²+x)/(2x²+8) → 9/2; (4x²+x)/(5x²+3) → 4/5.
- Stetig: draw without lifting. Differenzierbar: also without a Knick. Differenzierbar → always stetig, not the other way. Pieces of lines: f' is waagrecht on each, jumps at the Knick and is not defined there. Sprung (links 2, rechts 5): no Grenzwert, not stetig.
### Repetitions day 47 (12:15–13:07): explain B61-2 and B63-1 (2/2 each), B77-1, B49-1, B32-2, B01-1, B77-2 (3/3 each), trainer B32-1 (3/3)
- Lösungsmenge: Menge aller Lösungen; without an Intervall written with k∈ℤ. Periode in x: 2π/a (sin, cos), π/a (tan), a>0.
- Kreis from M and a Tangente: r = distance of M to the line. M(−3|−3), Tangente y=0: r=3, (x+3)²+(y+3)²=9. Kreis from M through a point: r = distance. M(0|−1) through (−3|3): √(9+16)=5; M(1|−1) through (−3|−4): 5.
- Zwei Kreise touch from outside: d=r1+r2, so r2=d−r1. M1(−2|4), r1=1, M2(−2|−1): d=5, r2=4. M1(0|−2), r1=2, M2(4|1): d=5, r2=3.
- Build F from the area under f: F(b)−F(a)=∫ₐᵇ f dx, step by step from F(0); areas under the x-axis count negative. Height of f = slope of F; f constant: F rises or falls evenly; f above the axis: F rises; f cuts the axis: F has an Extrempunkt. f=−1, 1, 0, 2 on the four strips, F(0)=1: F=0, 1, 1, 3. f from 1 straight to −2 over width 1: area −0,5.
- h-Methode: the doppeltes Produkt belongs to (a+h)²=a²+2ah+h². 4x² at 4: (64+32h+4h²−64)/h → 32 (forgotten 32h gives 0). x² at 5: 10. 3x² at 4: 24. 5x² at −3: −30. 2x−6: slope 2 everywhere.
- Knick: f=3|x+3| at −3: linksseitige Ableitung −3, rechtsseitige 3, different, so not ableitbar.
- Jahreskarte: number of visits = price of the card : saving per visit. 18 Fr. or 336 Fr. + 6 Fr.: 336/12=28. 460/10=46; 75/3=25.
- Umkreisradius R: radius of the circle through all three corners, a/sin α=2R. WSW/SWW: one side and two angles given, triangle eindeutig.
### Repetition day 47 (13:09–13:18): B01-2 Additionsverfahren, lines (3/3)
- Steps: multiply one Gleichung (also the right side!) so that one variable falls away, add, divide, put x into an original Gleichung, solve for y, Probe in the other Gleichung. 4x−3y=1, −2x+y=−3: II·3 → −6x+3y=−9, add: −2x=−8, x=4, y=5. 7x+3y=−47, −4x+y=16: II·(−3) → 12x−3y=−48, add: 19x=−95, x=−5, y=−4.
### Exercise find the mistake B53-1 (3/3) (day 48)
- ∫₂⁵(2x−10)dx=[x²−10x]: −25−(−16)=−25+16=−9 (minus a negative value = plus). f−g: put g in Klammern, the Minus turns EVERY sign: 5x−(x²−4x)=5x−x²+4x, F=−x³/3+9/2·x². x−(x²−2x)=−x²+3x, F=−x³/3+3/2·x².
### Exam B53-1 passed (19/19) (day 48); reviews day 48 (09:09, 09:15) 10/10
- Areas: x³, 4x: 8. x³, 16x: 128. x², 4x: 32/3. x², x+2: 9/2. x², −4x−3: −3, −1 → 4/3. −x²+16, x²−16: ±4 → 512/3. −x²+4, x²−4: 64/3. x², 2x: 4/3. x², x on [0;2]: 1/6+5/6=1. x², 3x on [0;4]: 9/2+11/6=19/3.
- Reviews: Dividing by the innere Ableitung is allowed only if it is a feste Zahl. Absolutes Maximum: compare Extrempunkte and Ränder (x³−3x on [0;3]: 18 at the Rand 3).
### Reviews day 48 (09:53–10:57), 30/30; trainer B53-1 (3/3), block B53-1 complete
- Highest value of c(t)=12t·e^(−t/4): c'=0 → 1−t/4=0, t=4, c(4)=48/e≈17,66 mg/l.
- h-Methode: Sekante of x² from 2 to 2,5: (6,25−4)/0,5=4,5 (Tangente at 2 only 4). x² at 5, after Kürzen: 10+h; at −6: −12+h → −12. x²+2x: f(3+h)−f(3)=8h+h². 5/x at 1: −5/(1+h) → −5. 6/x: f'=−6/x², f'(−2)=−1,5. Difference of roots: erweitern with the sum of the roots, dritte binomische Formel, Zähler becomes h.
- Ableiten: (4x−3)² → 8(4x−3). (2x−5)⁴ → 8(2x−5)³, f'(3)=8. 2e^(x²) → 4x·e^(x²).
- Tangenten: x²+3x at 1: 5x−1. x²+5x at −2: x−4. x³−4x at 2: 8x−16.
- Stammfunktion: F=3x⁴−2x²+8 → f=12x³−4x. ax³ for 6x²: a=2. ax⁴ for 10x³: a=2,5. 4x → 2x²−9 is one, 2x²+x is not (gives 4x+1). x⁸ → x⁹/9; x → x²/2; 3x⁵ → x⁶/2; x⁹ → x¹⁰/10; 7/x → 7 ln x (x>0). 4sin x+3 → −4cos x+3x. sin(x/2) → −2cos(x/2) (divide by 1/2 = mal 2). 2x−6 through (3|1): x²−6x+10. 10e^(5x), F(0)=7: 2e^(5x)+5 (e⁰=1). 2x³+C, F(1)=5: C=3. Potenzregel fails only at x^(−1) (new exponent 0, division by 0).
- Trainer areas: x² and 6x: 36. x² and 9x−20 (Schnittstellen 4, 5): 1/6. x³ and 4x: 8.
## B84-1 (story id "84-1") Punkt und Gerade, Gerade und Gerade (day 48, story scenes 1–2 of 8 done; rest of story, exercise, exam, trainer open)
- Scene 1, Punktprobe: set the point equal to the Geradengleichung (Stützpunkt + s·Richtungsvektor). Calculate s from one row, check in the other two. The same s in all three rows: point on the line; one row wrong: not on it. s = how many times you go the Richtungsvektor from the Stützpunkt (s=0 is the Stützpunkt). A negative s is allowed.
- g: (3|−3|0)+s(−2,2,2): Funkmast (−3|3|6): 3−2s=−3, s=3, rows 2 and 3 fit → on it. (1|−1|2): s=1. g: (2|1|−3)+s(1,−2,4): P(4|−3|z): s=2, z=5. Q(0|5|−10): s=−2 fits rows 1 and 2, row 3 gives −11 → not on it.
- Scene 2, two lines: ALWAYS test the Richtungsvektoren first. Kollinear = one is a multiple of the other, the factor the same in every component. Kollinear → identisch or parallel (the Punktprobe decides). Not kollinear → schneidend or windschief.
- (1,−1,−1)=−½·(−2,2,2): kollinear. (6,−9,3) and (−4,6,a): factor −2/3, a=−2. (2,−4,6): kollinear with (−1,2,−3), (−4,8,−12), (3,−6,9); not with (1,−2,4) (½, ½, but ⅔).
- Correction of the heading above: 7 review rounds 09:53–10:57, 35/35 (not 30/30).
### B84-1 continued, scenes 3–4 (day 48); reviews 10:58–11:36, 25/25
- Scene 3, kollinear directions: Punktprobe with the Stützpunkt of the other line. Not on it → parallel (no common point). On it → identisch (the same line). (3|−3|0) on (4|3|0)+t(1,−1,−1)? t=−1 from row 1, row 2 gives 4≠−3 → parallel.
- (1|2|0)+s(2,−1,3) and (5|0|a)+t(−4,2,−6) identisch: s=2, a=6. (0|1|2)+s(1,2,−1) and (3|7|−1)+t(−2,−4,2): factor −2, s=3 gives the point → identisch.
- Scene 4, not kollinear: gleichsetzen, each line with its OWN parameter s and t (the Schnittpunkt can belong to a different value on each line). Solve two rows as a system: (1|0|2)+s(1,2,1) and (4|3|6)+t(1,−1,2): s−t=3, 2s+t=3, add: 3s=6, s=2, t=−1. s+t=1, s−2t=7: subtract, 3t=−6, t=−2, s=3.
- Reviews: V'=40−2t → V=40t−t²+C. Start 30 l, V'=50−2t: V(10)=430 (C = start value). 6cos x−7sin x → 6sin x+7cos x. sin(8x+5) → −1/8 cos(8x+5). e^(x/3) → 3e^(x/3). (1−2x)³ → −1/8(1−2x)⁴. x^(−3) → −1/2 x^(−2). Two Stammfunktionen differ only by a constant. ∫ = F(top)−F(bottom), can be negative; ∫₂³6x²=38; ∫₀⁴x³=64. First arch of sin(3x) ends at π/3. Two circles touching from outside: Berührpunkt on M₁M₂, r₁ away from M₁ (r 4 and 5, M₂(9;0): (4;0)).
### B84-1 continued, scenes 5–6 (day 48; scenes 7–8, exercise, exam, trainer still open); review 11:44–11:49, 5/5
- Scene 5: row 3 is the check: put s and t in. It fits (exactly one solution) → the lines cut. It fails, directions not kollinear → windschief (no common point; parallel is impossible without kollinear directions). Schnittpunkt: put s in g₁; check with t in g₂, the same point must come out.
- Example of scene 4: s=2, t=−1: row 3 left 2+2=4, right 6−2=4, fits; S(1+2|0+4|2+2)=(3|4|4).
- (1|1|0)+s(1,0,2) and (0|3|5)+t(3,−2,−1): row 2: 1=3−2t, t=1; row 1: s=2; z=4, check 5−1=4. Start with the row that has only one unknown.
- Scene 6: einsetzen instead of adding: s=3+t into 2s=3−t: 3t=−3, t=−1, s=2. In the plane there is no row 3: two rows fix s and t exactly (directions not kollinear), no check row, windschief does not exist there.
- Reviews: Potenzregel works for 7/x²=7x^(−2), not for 7/x, 1/(7x) (exponent −1). V'=20−2t, minute 2 to 6: 84−36=48. (−3;−3) and x²+y²=16: 18>16, outside. Distance of (−2;3) and (3;−9): 13. sin z=c: second solution π−z₁ (z₁=0,6435 → 2,50).
### B84-1 continued, scenes 7–8 and "Remember" page: story complete (27/27, last questions 5/5) (day 48; exercise, exam, trainer still open)
- Scene 7, two planes: position at a value s = every component of the direction times s, plus the Stützpunkt. (20|−30|1200)+s(−100,225,−3) at s=2: (−180|420|1194). With (−2480|105|1167)+t(150,120,1): s=7, t=12, z of S: 1200−21=1179, check 1167+12=1179. The parameters may differ.
- (100|50|900)+s(−40,30,5): x at s=4: −60. Height z=950: s=10, so y=350 (find s from the known coordinate, then put it in).
- Scene 8, flying past: A (5|0|0)+s(−1,1,0), B (0|0|7)+t(1,4,−4): row 3: t=7/4, row 2: s=4t=7, row 1: 5−7=−2 ≠ 7/4 → contradiction, not kollinear → windschief: no common point AND not the same direction. On the map (from above) the paths seem to cross, but at different heights.
- Unknown a so that they cut (otherwise windschief): (1|2|0)+s(1,1,1), (3|0|a)+t(0,2,3): row 1 s=2, row 2 t=2, row 3: 2=a+6, a=−4.
- In space exactly four positions: identisch, parallel, schneidend, windschief.
- SCHEME: 1. Richtungsvektoren kollinear? 2a. Yes: Punktprobe with the Stützpunkt of g₁ on g₂: on it → identisch, else → parallel. 2b. No: gleichsetzen with two different parameters s and t. One solution → schneidend, S by putting in s or t. Contradiction → windschief.
- Last questions: Q(0|5|−10) on (2|1|−3)+s(1,−2,4)? s=−2 fits rows 1, 2, row 3 gives −11 → no (a negative s is allowed). (6,−9,3) and (−4,6,a) kollinear: factor −2/3, a=−2. (1,−2,4) is not kollinear to (2,−4,6): factor 1/2, 1/2, but 2/3.
### Reviews day 48 (11:50–12:37), 24/24; guess exercise B34-1 (3/3)
- 8x³ → 2x⁴. ∫₋₂²5x⁴=32−(−32)=64. Line put into circle: tangent = exactly one solution (x²+10x+25=0). sin z=√2/2: 45° and 135°. Slope 8 %: arctan 0,08=4,6°. sin z=c with 40°: twin 140°, k=−1: −220°. sin z=−0,6 in [0;10π): 5 periods, 10 solutions.
- Period of sin(5x+20°): 360°:5=72°. cos(ax) with period π/3: a=2π:(π/3)=6. sin(2x+10°)=1/2: 10°, 70°. 2sin(2x−60°)−1=0: 45°, 105°. 3sin(2x)=2 in [0;1]: 0,36 (twin 1,21 outside). cos(3x−30°)=1: x=10°. Basic solutions 20°, 50°, period 90°: 20, 110, 50, 140.
- Skalarprodukt: both vectors need the same number of components. a·(b+2c)=a·b+2a·c. Right angle at B: BA·BC=0 (A(2|0), B(4|3), C(7|y): y=1). Angle (1,2,2), (2,−1,2): cos=4/9, 63,6°. |(6,−2,3)|=√49=7. (2,k)⊥(3,−1): k=6.
- Speed at one moment = s'(t): s=3t², t=4: 24 m/s; s=2,5t², t=2: 10 m/s. From standing with even acceleration the speed at the end is double the average speed.
### Repetitions day 48 (12:43–13:09): explain B42-1 (2/2), guess B16-1 (3/3), which line follows B34-2 (3/3)
- Wertebereich = set of all y-Werte the function takes for the allowed x-Werte. Definitionslücke = x-Wert that is not allowed, e.g. a zero of the Nenner.
- Steigung 36 %: angle = arctan 0,36 = 19,8°. Roads feel steeper than they are: 20 % is only a bit over 11°.
- Jahreskarte: price of the card : saving per visit = number of visits with the same cost (117:(12−9)=39; 102:(12−6)=17).
- x²(5x−1): name u, v → derive both (u'=2x, v'=5) → u'v+uv' = 2x(5x−1)+x²·5 → 15x²−2x. Check: multiply out first (5x³−x²) and derive term by term, same result.
- Quotient: (u'v−uv')/v², Nenner squared, never swap in the Zähler. 3x/(x²+5) → (15−3x²)/(x²+5)². 7x/(x²+4) → (28−7x²)/(x²+4)².
### Exercise "Which line follows?" B84-1 (3/3), reviews 09:13–09:28 (15/15), exam B84-1 passed (19/19) (day 49; trainer with 3 in a row still open)
- Schnittpunkt in the plane, order: 1) gleichsetzen, 2) solve row 1 for s, 3) put it into row 2, 4) solve for t (watch the sign when dividing), 5) put t into the Geradengleichung of h (t belongs to h, not to g!), 6) check: s in g gives the same point.
- (6|−12)+s(1,−2), (18|−24)+t(−4,5): s=12−4t, t=4, S(2|−4), s=−4. (0|−8)+s(1,−4), (−5|1)+t(2,3): t=1, S(−3|4), s=−3. (−1|14)+s(1,−4), (18|−5)+t(5,−1): t=−3, S(3|−2), s=4.
- Exam: windschief = the LGS has no solution AND directions not kollinear. Exactly one solution → schneidend. (3|−3|0)+s(−2,2,2) and (−2|2|5)+t(3,−3,−3): t=5/3 fits all rows → identisch. (3|5|3)+s(−2,−2,3) and (7|9|−3)+t(4,4,−6): k=−2, t=−1 → identisch. (13|−9|−2)+s(3,−3,0) and (13|0|−11)+t(3,0,−3): s=−3 (row 2), t=−3 (row 3), S(4|0|−2). P(0|−2|−17) on (4|2|−5)+s(−1,−1,−3): s=4.
- Reviews: Stammfunktion of (x+1)²: multiply out first, x³/3+x²+x. ∫₀ᵗ4x=50: 2t²=50, t=5. ∫₁ᵗ2x=48: t²−1=48, t=7. Schnittwinkel = smaller angle: 143° → 37°; Nebenwinkel of 48°: 132°. x²−6x+10=0: Diskriminante −4 → Passante. M(2;1), r=2, 4x+3y−6=0: d=5/5=1<2 Sekante (divide by 5!). M₁(−1;4) r 6, M₂(7;−2) r 4: d=10=6+4, touch from outside. (x+5)²−2: W=[−2;+∞[.
### Reviews day 49 (09:58–10:15), 14/14; repetitions day 49 (10:15–10:49): guess B75-1 (3/3), explain B53-1 (2/2), which line follows B75-2 (3/3), find the mistake B63-2 (3/3), trainer B16-2 (3/3)
- Wertebereich of x² is ℝ₀⁺ (0 is reached at x=0), ℝ⁺ is without the zero. Brüche with x im Nenner = gebrochenrationale Funktionen, Definitionslücken where the Nenner is 0.
- Two circles: |r₁−r₂|<d<r₁+r₂ → two Schnittpunkte (9 and 4: 5<d<13). M₁(1;1) r 5, M₂(4;5) r 3: d=5, two points. Touch from inside: d=|r₁−r₂| (3 and 11: 8; the sum 14 is touching from outside). x²+y²=20 and (x−6)²+y²=8: subtract, 12x−36=12, Potenzgerade x=4 (right side stays 12, not 0).
- Tangente is senkrecht to the Radius in the Berührpunkt.
- Schnittwinkel with tan α=|(m₁−m₂)/(1+m₁m₂)|: 4 and −2: 6/7, 40,6°. 2 and 0,25: 1,75/1,5, 49,4°. 1 and 2: 1/3, 18,4°. Other way: arctan of both slopes, then subtract.
- Teilfläche = area between two neighbouring Schnittstellen, calculated one by one. Obere Funktion = the one with the bigger values in an interval between two Schnittstellen.
- Abstand Punkt–Gerade (Hessesche Normalenform) for ax+by+c=0: 1) put the point in, 2) |n|=√(a²+b²) (Pythagoras, NOT a+b), 3) d=|value|/|n|. (−4|2), 12x+5y+12=0: |−26|/13=2. (4|4), 12x−5y+24=0: 52/13=4. (4|4), 4x−3y+11=0: 15/5=3. d=0 only if the point lies on the line.
- Kosinussatz c²=a²+b²−2ab·cos γ, Punkt vor Strich: cos belongs only to 2ab. 14, 30, 60°: 1096−420=676, c=26 (wrong: 256·0,5). 7, 15, 60°: 274−105=169, c=13. Stumpf angle: cos negative, minus times minus = plus: 5, 16, 120°: 281+80=361, c=19.
- (−3)³=−27. |x−4|=3: x=1 or 7. √(x−9): smallest x is 9.
### Repetitions day 49 (10:51–11:39): trainer B01-3 (4/4), trainer B59-1 (3/3), explain B34-1 (2/2), set the heights B51-1 (3/3), guess B61-1 (3/3), areas B51-2 (3/3), hit the curve B73-1 (3/3)
- 3 equations: with a Stufenform start at the bottom (z, then y, then x). x+y+z=10, y+z=6, z=1 → (4;5;1). If x is already gone in two lines, subtract them: y+2z=−7, y−3z=13 → 5z=−20, z=−4, y=1, x=−4. Full system: x+y−3z=14, x+3y+3z=10, x−2y−2z=0: (II)−(III) 5y+5z=10, y+z=2, x=4; then y−3z=10, z=−2, y=4.
- sin3x cos2x+cos3x sin2x=sin5x. tanα=−2, tanβ=2: 0/(1+4)=0. Spitz, sinα=2/5, cosβ=1/3: cosα=√21/5, sinβ=√8/3, cos(α+β)=(√21−2√8)/15≈−0,0716.
- Ableitung: gives the Steigung of a function at every place, written f'(x) or y'. Faktorregel: (a·f)'=a·f'.
- Stammfunktion: Exponent plus 1, divide by the new Exponent; ableiten is the Probe. 3x²−9/2, F(0)=0: x³−9x/2 (at −2, −1, 1, 2: 1; 3,5; −3,5; −1). −2cos x, F(0)=0: −2sin x. 2x+3, F(0)=1: x²+3x+1 (F(0) fixes C).
- Sonnenwinkel tan=Höhe/Schatten: 1,8/4,6 → 21,4°. Shadow as long as you: 45°. In Switzerland the sun never gets above 68°. Steigung 22 % → 12,4°, 20 % → only a bit more than 11°, 8 % → 4,6°.
- Integral of a Gerade without Stammfunktion: as orientierte Fläche with triangles/rectangles, below the x-Achse negative. ∫₀⁵(−2x+4)dx: triangle +4 (0 to 2), triangle −9 (2 to 5) → −5. Above the axis: Rechteck below + Dreieck on top: ∫₁⁴(3x+2)dx: heights 5 and 14, 3·5+3·9/2=15+13,5=28,5. ∫₂⁴(3x+2)dx: 16+6=22. F(b)−F(a) gives the same.
- Parameterform → y=mx+q: m=u_y/u_x, then put in the Stützpunkt: (3;5)+λ(2;6): m=3, q=−4. Two points (−1|1,5),(3|−0,5): m=Δy/Δx=−0,5, q=1.
### Repetitions day 49 (11:40–12:32): guess B70-1 (3/3), explain B34-2 (2/2), areas B69-1 (3/3), guess B76-1 (3/3), which line follows B41-1 (3/3), find the mistake B55-1 (3/3), trainer B96-1 (3/3)
- Winkel zwischen Vektoren: cos φ = a·b/(|a||b|), then cos⁻¹. (−1;3;−2),(−3;−2;−3): 3/√(14·22) → 80,2°. (5;3;−1),(−4;−4;−1): −31/√(35·33) → 155,8°. (4;0;−2),(5;0;1): 18/√(20·26) → 37,9°. Skalarprodukt positiv: spitz, negativ: stumpf, null: rechter Winkel.
- Produktregel (u·v)'=u'·v+u·v'. NAZ-ZAN = Merkhilfe for the Zähler of the Quotientenregel: Nenner·Ableitung Zähler minus Zähler·Ableitung Nenner.
- Skalarprodukte multiply out like brackets, four fields, a·a=|a|². |a|=2,|b|=4,a·b=2: (a+b)·(2a−3b)=8−6+4−48=−42. 3, 5, 3: (a+b)·(3a+2b)=27+6+9+50=92. 5, 3, −2: (a+3b)·(3a+3b)=75−6−18+81=132.
- Kreis radius from the allgemeine Form: quadratisch ergänzen, only then Mittelpunkt and Radius can be seen. x²+y²−6x+4y=68: 68+9+4=81, r=9. x²+y²−12x+10y=60: 60+36+25=121, r=11. x²+y²−2x+12y=44: 44+1+36=81, r=9.
- Symmetrie: put in −x, simplify, compare with f(x). Only even Exponenten (the number without x counts as even): f(−x)=f(x), achsensymmetrisch zur y-Achse (x⁴−3x²−1; 2x⁴+5x²−6). Only odd: f(−x)=−f(x), punktsymmetrisch zum Ursprung: x³−6x → −x³+6x = −(x³−6x).
- Pythagoras: root of a sum is not the sum of the roots, add first: √(81+144)=15 (not 9+12), √(25+144)=13. For a Kathete subtract: b²=c²−a²: 289−64=225, b=15.
- Relative Häufigkeit = number/n: 8/20=0,4. Missing category: rest first, (50−12−4)/50=0,68. Compare groups in Prozentpunkten: 28/50=56 %, 95/100=95 % → A minus B = −39.
### Repetitions day 49 (12:33–12:46): explain B49-1 (2/2), find the mistake B65-1 (3/3)
- Obersumme O_n = sum of the rectangles whose height is the greatest function value in the strip. dx shows the variable of integration.
- v=2a−4b, a=(−4;6), b=(3;−3): v_1=−8−12=−20, v_2=12+12=24 (minus times minus gives plus, also when subtracting a negative Komponente). 5(3;2)−4(1;−2)=(11;18). 2(2;2)−3(6;−2)=(−14;10).
### Trainer B65-2 (3/3) (day 49)
- 3(2;−4)+1(−5;−4)=(1;−16). (−1;−2),(2;t) kollinear: same factor −2 → t=4. (10;−16)=r(4;−4)+s(3;0): second Komponente gives r=4, then 16+3s=10, s=−2.
### Trainer B84-1 (3/3): block complete (day 50)
- Punktprobe: P(6|3|0) on (4,3,−2)+s(2,0,2): s=1. A row with 0 in the direction only checks (3=3).
- Identisch: v=k·u (u = direction of g₁, v = of g₂). (2,−3,1)+s(−2,1,2), (−2,−1,5)+t(2,−1,−2): k=−1; Stützpunkt of g₁ on g₂: t=2, all rows fit → identisch.
- Schnittpunkt: (5,4,−3)+s(0,2,−2), (3,−2,1)+t(1,2,−1): row 1 has only t: t=2; row 2: s=−1; row 3 check −1=−1; S(5|2|−1).
## B84-2 (story id "84-2") Gerade und Ebene, Ebene und Ebene (day 50, story scenes 1–2 of 12 done; rest of story, exercise, exam, trainer open)
- Goal of the block: tell apart the three positions of Gerade and Ebene: trifft (cuts), läuft vorbei, liegt darin.
- Scene 1: Ebene in Parameterform = Stützvektor + two Spannvektoren. Gerade and Ebene gleichsetzen: LGS with 3 rows (x, y, z) and 3 unknowns: r (Gerade), t and s (Ebene). Then put r in the Gerade: all three coordinates of the Treffpunkt.
- Strahl (0|0|6,5)+r(10,9,−2), Platte (15|12|0)+t(75,0,0)+s(0,60,2): 10r=15+75t, 9r=12+60s, 6,5−2r=2s → r=3, t=1/5, s=1/4, Treffpunkt (30|27|0,5) (z=6,5−2r).
- (0|0|10)+r(4,3,−2) with (2|0|0)+t(1,0,0)+s(0,1,1): start with the rows without t: 3r=s, 10−2r=s → r=2 (s=6), row 1: t=6.
- A 0 in a direction: the parameter is missing in that row. (1|2|3)+r(4,0,−1) = (0|5|0)+t(2,1,0)+s(0,1,3): row 2: 2=5+t+s.
- Scene 2: a Platte is only a piece of the endless Ebene: t and s must both be in [0;1] (and r≥0 for a Strahl). All in the range → the Strahl hits the Platte. One outside (t=1,4 or s=−0,1) → it hits the Ebene but passes beside the Platte (exactly one solution, so not parallel).
- Platte (10|0|0)+t(40,0,0)+s(0,20,0), point (30|5|0): t=0,5, s=0,25 → Treffer.
### Reviews day 50 (09:09, 09:16, 09:35), 15/15
- Winkelhalbierende of the axes y=0, x=0: y=x and y=−x. Set the two Hesse-Terme equal with ±: always two Winkelhalbierende; normieren first. P(4|1): 3x+4y−6=10 → 10/5=2, x−2=2 → 2/1=2: same distance.
- Hesse: divide by √(a²+b²), the number at the end too, but it does not go under the root: 8x−6y+3: 10; 5x−12y+26: 13, leaves +2. Distances: P(3|−1) to 5x−12y+12=0: 39/13=3; P(2|−3) to 8x+6y−8=0: |−10|/10=1.
- Fläche between graphs: Schnittstellen, integrate f−g, Betrag. 6x−x² and x: 0 to 5, 62,5−125/3=20,83. x² and 4x−3: 1 to 3, 4/3. x²+x and 3x+8: −2; 4. x²+2 and x+4: ∫₋₁²(x²−x−2). Negative integral of f−g: g is on top (nothing to do with the x-Achse). Several pieces: add the Beträge: 5 and −3 → 8 (one integral over all gives only 2). 2x+1−(x²−4x)=−x²+6x+1 (bracket). Stammfunktion of x²−3x+2: x³/3−3x²/2+2x.
- Relatives Extremum: Hoch- or Tiefpunkt in the inside, found with f'(x)=0 and the sign of f''(x).
### B84-2 continued, scenes 3–12 and "Remember" page: story complete 12/12, last questions 5/5 (day 50; exercise, exam, trainer open)
- Scene 3, LGS by hand: write rows; express t and r through s (rows 1 and 2), put them into row 3, solve for s, put s into the Gerade → Durchstosspunkt. E: (1|0|2)+t(1,0,2)+r(0,1,−1), g: (1|−1|7)+s(1,1,−1): t=s; r=−1+s; 2+2s−(−1+s)=7−s → s=2, point (3|1|5).
- E: (0|1|2)+t(1,0,1)+r(0,1,1), g: (2|0|11)+s(1,2,−1): t=2+s, r=2s−1, 3+3s=11−s, s=2. (2|1|9)+s(1,3,−2), s=3: (5|10|3).
- Scene 4, point in Ebene? Rows 1 and 2 give t and r, row 3 is the Kontrolle. In E from scene 3: (2|3|1): t=1, r=3, 2+2−3=1 → in E. (2|0|5): t=1, r=0, row 3 gives 4, not 5 → no.
- Scene 5, Gauss-Verfahren: add multiples of the rows until unknowns drop out; the last row tells the case (one, no, infinitely many solutions). s+t=4, 2s−t=5: add both rows, 3s=9, s=3.
- Scene 6: exactly one solution → Gerade durchstösst Ebene in one point = Durchstosspunkt. Kontrolle: t and r in the Ebene must give the same point; if not, there is a Rechenfehler (a Gerade never cuts an Ebene in exactly two points). E: (−2|−1|5)+t(2,1,0)+r(−2,4,5), g: (4|2|−13)+s(1,−2,2): t=3, r=−2, s=4, D(8|−6|−5). (1|0|2)+t(2,1,0)+r(0,1,−1), t=1, r=3: (3|4|−1).
- Scene 7, Koordinatenform of an Ebene: one single equation without parameters, e.g. 2x₁+x₂−x₃=6. A point lies in E if its coordinates fulfil it. Cut with a Gerade: read each row (x₁=1+t, x₂=3t, x₃=4+t), put the terms in with brackets, solve for t, put t into the Gerade, Probe. (1|0|4)+t(1,3,1): −2+4t=6, t=2, (3|6|6). (1|2|0)+t(1,0,2) and x₁+x₂+x₃=9: 3+3t=9, t=2, (3|2|4).
- Scene 8, step by step: value of the left side at t=0, 1, 2: −2, 2, 6 (each step +4). Put the Richtung in the left side: gives 0 → the value never changes → no Durchstossen: start value = right side → Gerade lies in E, otherwise parallel. E 2x₁+x₂−x₃=6: Richtung (1,−1,1): 2−1−1=0; start (1|0|4) value −2 → parallel; start (3|0|0) value 6 → lies in E. Richtung (1,2,a): 2+2−a=0, a=4.
- Scene 9: a row like 0=1 or 0=4 = Widerspruch → no solution, no common point → Gerade parallel to Ebene. E: (0|0|1)+t(1,0,0)+r(0,1,1), g: (0|0|5)+s(1,2,2): t=s, r=2s, 1+2s=5+2s, 1=5 → parallel.
- Scene 10: 0=0, one parameter stays free → infinitely many solutions → Gerade lies in the Ebene. Same E, g: (1|2|3)+s(1,1,1): t=1+s, r=2+s, 3+s=3+s. g: (3|4|c)+s(2,1,1): 1+4+s=c+s, c=5. Careful: s=0 is ONE solution (cuts in the Stützpunkt), not 0=0. Gerade and Ebene are never windschief (only two Geraden can be).
- Scene 11, two Ebenen: identisch, parallel or schneidend. Gleichsetzen: Widerspruch → parallel (no common point); only 0=0, no Widerspruch → identisch. a(1,0,0)+b(0,1,0) and (0|0|2)+s(1,0,0)+t(0,1,0): 0=2 → parallel, height z=2. (0|0|4)+a(1,0,0)+b(0,1,0) and (2|5|c)+s(1,1,0)+t(1,−1,0): identisch only for c=4 (all z=4), else parallel.
- Scene 12: no Widerspruch and exactly ONE parameter free → schneidend in a Schnittgerade (never one single point). Put the fixed parameter into its Ebene, the free one stays as the parameter of the Gerade. Boden a(1,0,0)+b(0,1,0), Rückwand (0|3|0)+s(1,0,0)+t(0,0,1): a=s, b=3, t=0 → (0|3|0)+s(1,0,0). Decke (0|0|3)+a(1,0,0)+b(0,1,0), Wand (0|4|0)+s(1,0,0)+t(0,0,1): t=3, b=4, a=s. (2|0|0)+s(0,1,0)+t(0,0,1) with t=3: (2|0|3)+s(0,1,0).
- Remember: Gerade–Ebene: durchstossend (one solution, s into the Gerade), in der Ebene (infinitely many), parallel (Widerspruch). Ebene–Ebene: identisch, parallel, schneidend (Schnittgerade).
### Review day 50 (09:43–09:46), 3/3
- P(3|1) to y=−x+6: −x−y+6=0, 2/√2≈1,41. Hesse-Terme of 6x+8y−5=0 and 8x−6y+1=0 with +: both 10, −2x+14y−6=0, :(−2) → x−7y+3=0, c=3. Normieren before Gleichsetzen: only then the terms are real distances.
### Repetitions day 50 (10:39–11:27): both sides B73-2 (3/3), explain B63-2 (2/2), which line B82-1 (3/3), route B82-2 (3/3), which line B76-2 (3/3) and B41-2 (3/3)
- To y=mx+q: first take the x-term away, then divide EVERY Summand by the number before y: 2y+8x=−6 → 2y=−8x−6 → y=−4x−3. 4y+8x=−24 → y=−2x−6. 3y+6x=−3 → y=−2x−1.
- Eingeschlossener Winkel = angle between the two given sides. SSS = all three sides given.
- Punktprobe Gerade: λ from every row, all equal → P∈g; one row that does not fit is enough for P∉g. (0|−4|−5)+λ(5,−4,4), P(20|−20|7): 4, 4, 3 → no. (3|6|0)+λ(5,−2,5), P(−17|14|−20): λ=−4 → yes. (−2|−3|−3)+λ(5,1,5), P(−12|−5|−13): λ=−2 → yes.
- Punktprobe Ebene: P−A, two independent rows give s and t, the third is the Probe; each point of the Ebene has exactly one pair, the Stützpunkt has s=t=0. (1|1|2)+s(0,−2,2)+t(−1,1,−1), P(−2|−2|5): 3, 3. (3|2|2)+s(−2,0,−2)+t(−2,1,−1), P(−1|5|1): −1, 3. (0|−1|1)+s(−1,2,2)+t(0,2,−1), P(−2|5|4): 2, 1.
- Tangente at B: read M and r, vector MB→ (stands senkrecht on the Tangente), put into MB₁(x−xM)+MB₂(y−yM)=r² (r², not r), expand, numbers to the right. (x+1)²+(y+1)²=169, B(11|4): 12x+5y=152. (x+2)²+(y+2)²=25, B(−5|−6): −3x−4y=39. (x+2)²+(y+4)²=169, B(−14|−9): −12x−5y=213.
- Extrempunkte: f′, factorise, x₁, x₂, f″, sign (negative = Rechtskurve = Hochpunkt, positive = Tiefpunkt), y with f. x³−12x²+36x−2: H(2|30), T(6|−2).
- Wendepunkt: f′, f″=0, f‴≠0, y with f, slope of the Wendetangente with f′. x³−6x²+4x−5: W(2|−13), slope −8. x³+3x²+x+1: W(−1|2), slope −2. At the Wendepunkt f″ is 0, not f′.
- Repetition trainer B83-1 (day 50, 3/3): from the Ursprung −4 along x₁, 3 along x₂, −5 along x₃ → (−4|3|−5): the steps are the coordinates, with their signs.
### Repetitions day 50 (11:34–12:23): explain B49-2 (1,5/2), route B83-2 (3/3), find the mistake B40-1 (3/3), order the lines B104-1 (3/3), area B106-1 (3/3), trainer B68-1 (4/4), explain B05-3 (2/2)
- Verfeinerung = a Zerlegung with additional Teilungspunkte; the old points stay (I had left that out). Summe der Quadratzahlen: 1²+…+n² = n(n+1)(2n+1)/6.
- Spurpunkt of a Gerade: S₂₃ lies in the x₂x₃-Ebene, so x₁=0 (S₁₂: x₃=0). Putting it in gives one equation for t, then t into the Gerade. (−3|−1|1)+t(1,2,−1): t=3, S₂₃(0|5|−2). (−3|−1|−1)+t(−1,2,0): t=−3, S₂₃(0|−7|−1). (0|2|−2)+t(2,−2,1): t=2, S₁₂(4|−2|0).
- Rectangle at a wall, 64 m fence on three sides: A=x(64−2x)=64x−2x², A′=64−4x (not 64−2x, (2x²)′=4x), x=16 m. 88 m: 22 m; 80 m: 20 m.
- P_B(A)=P(A∩B):P(B). Divide by the condition B, not by A, never multiply (the condition makes the possibilities fewer). Die: B "greater than 2", A "odd": 2/6:4/6=1/2. B "even", A "greater than 4": 1/6:3/6=1/3. Check by counting inside B.
- Test: 1 % ill, positive 95 % (ill), 10 % (healthy): P(K∩T)=0,0095, P(K̄∩T)=0,99·0,1=0,099, totale Wahrscheinlichkeit P(T)=0,1085, Satz von Bayes P_T(K)=0,0095/0,1085≈0,088. Many positives are healthy because there are far more healthy people. Never simply add the rates (0,95+0,1).
- Along a path multiply (one field of the square), add different paths. 2 red 3 blue without putting back: 2/20, 6/20, 6/20, 6/20, two colours 12/20. 3 red 5 blue: 6/56, 15/56, 15/56, 20/56, two colours 30/56. Ill 0,05, test 0,95/0,2: fields 0,0475, 0,0025, 0,19, 0,76; P(T)=0,2375. The four fields together give 1.
- Schwerpunkt: mean of the three corners: A(−3|1), B(3|5), C(−3|−3): (−1|1). Missing corner C=3S−A−B: S(−2|−3), A(1|−1), B(4|−4): C(−11|−4). Mittelpunkt: mean of the two ends: (−3|−4|−7), (6|4|0): (1,5|0|−3,5). Missing end B=2M−A: M(−3|−1|2), A(0|−1|4): (−6|−1|0).
- Definitionslücke = excluded number where a Nenner becomes null. Satz vom Nullprodukt: a product is 0 exactly when a factor is 0: x(x−4)=0 → x=0 or x=4.
### B84-2 exercise "Route" (3/3), exam passed (19/19) (day 51); trainer still open
- Walking on g, the value of the left side of E changes by the same amount each step: g (3|0|1)+t(1,0,−2), E −2x₁−x₂−2x₃=−4: start −8, each step +2, t=2, common point (5|0|−3). Putting g into E gives one equation for t.
- Point in Ebene (Parameterform)? P−A = s·u+t·v: 3 equations, 2 unknowns; if one row contradicts, P is not in E. Every point of the Ebene has exactly one pair (s, t); the Stützpunkt has s=0, t=0. A(−1|−2|−1), u(−2,−1,0), v(2,−1,1), P(5|−3|1): s=−1, t=2. A the same, u(−1,−1,1), v(1,2,−2), P(−4|−7|5): rows 1, 2 give s=1, t=−2, row 3 gives 5, not 6 → not in E.
- Exam: E (−2|−1|5)+t(2,1,0)+r(−2,4,5): g (2|6|10)+s(2,−1,−2) lies in E (0=0); g (2|3|2)+s(2,−1,−2): Widerspruch → parallel. Same direction, only the Stützpunkt decides.
- E (3|0|3)+t(1,0,2)+r(0,1,−2), g (3|3|−4)+s(0,1,−3): t=0, r=3+s, s=−1, D(3|2|−1). E (−2|2|−1)+t(1,0,−1)+r(0,1,0), g (3|2|2)+s(−2,−1,−2): s=2, D(−1|0|−2). E (−2|0|−2)+t(1,0,0)+r(0,1,2), g (2|5|−1)+s(−1,−1,1): s=3, D(−1|2|2). E (3|−3|1)+t(1,0,1)+r(0,1,−2), g (−2|−5|−4)+s(−2,−2,−2): s=−1, D(0|−3|−2).
- Two Ebenen, last row 0=5: parallel. Schnittmenge of two schneidende Ebenen: a Gerade.
### Reviews day 51 (09:08, 09:14), 10/10
- (x+3)/(x²−7x): 0 and 7 missing. 1/(x²+4) has no Lücke (Nenner at least 4).
### Review 2 and repetitions day 51 (09:57–10:48): B65-3 trainer (3/3), B97-2 (3/3), mistake B02-1 (3/3), explain B84-1 (2/2), mistake B02-2 (3/3), B101-2 (3/3), both sides B04-1 (3/3), flashcards B101-1 (9/10)
- Definitionsbereich: root needs inside ≥0: √(x−5): x≥5, 5 included. ln needs argument >0 (strict): ln(x+3): x>−3. Zero of a fraction: Zähler=0 and check the Nenner: (2x−10)/(x²−9): x=5 (Nenner 16); ±3 are Definitionslücken.
- f(2)=18, f(−2)=14: neither symmetry (18 would be y-Achse, −18 Ursprung). x³−2x: only odd exponents → punktsymmetrisch.
- Ortsvektor of A = its coordinates. End point B=A+AB: (−8|5)+(−5;−6)=(−13|−1). Start point A=B−AB: (−3|1|−1)−(2;4;3)=(−5|−3|−4).
- Histogramm: 15·0,8=12 values. Relative Dichte: (3/30)/5=0,02. Widths 5, 20, 5, heights 4, 0,2, 4: 20+4+20=44.
- D of 2x²−6x−4: 36+32=68; of x²−7x−4: 49+16=65 (negative c makes −4ac a plus). x²+10x=144 → (x+5)²=169 → 8; −18 (add 25 on the right too).
- x²−9x+18=0: x=(9±3)/2 = 6; 3 (−b turns the sign of b). 4x²=−20x: never divide by x: 4x(x+5)=0 → 0; −5. 3x²−2=46: x²=16, x=4 or −4.
- 6x²=−30x: +30x, x ausklammern, Nullprodukt: 0; −5. 3x²=3x: 0; 1. 2x²=6x: 0; 3.
- Würfel P(mindestens 6)=1/6. Rad 11 fields, 10 win: P(kein Gewinn)=1/11. Two Tetraeder, Augensumme 6: 3/16.
- Ereignisraum = set of ALL Ereignisse (Potenzmenge of Ω); |Ω|=n gives 2ⁿ Ereignisse. Written A ⊆ Ω: every element of A lies in Ω too. A ∪ B: in A or B (or both); A ∩ B: in A and in B: {1;2}∪{2;5}={1;2;5}, ∩ = {2}.
- Richtungsvektor: gives the direction of a Gerade (u in x=p+s·u). windschief: neither common points nor the same direction.
### Repetitions day 51 (10:49–11:42): trainer B55-2 (3/3), explain B102-1 (2/2), mistake B97-1 (3/3), slope B36-1 (3/3), next line B04-2 (3/3), which line B07-2 (3/3), trainer B07-3 (3/3)
- Right triangle: α=40°, c=14: b=14·cos40°=10,72. a=15, b=5: α=arctan 3=71,57°. c=45, a=27: cos α=4/5, b=36.
- De Morgan and Ereignis (Teilmenge of Ω; tritt ein, if the result lies in it): as noted in B102-1 and B101-1.
- Kreisdiagramm: Anteil·360 (not ·100): 3 of 60 → 18°; 18 of 20 → 324°; 18 of 60 → 108°.
- h→0: x²/2+3x+2 at −2: 1; 2x²+x at −1: −3. Never put in h=0, look where it goes. A Parabel has a Gerade as Ableitung: −x²+2x → −2x+2; slope 0 at the Scheitel.
- 4x²=−8x → 4x(x+2)=0 → 0; −2. x²+12x+41=6 → (x+5)(x+7)=0 → −5; −7. x²−x+2=8 → (x−3)(x+2)=0 → 3; −2.
- Quadratische Ungleichung: Linearfaktoren → Nullstellen = Grenzen → Testpunkt between → Gebiet. x²−4x−12<0: −2<x<6. x²−10x+21>0: x<3 or x>7. x²−10x+24>0: x<4 or x>6. The Vorzeichen can only change at the Nullstellen: one Testpunkt per Gebiet.
- |x−4|<4: 0<x<8. |x+7|>1: x<−8 or x>−6. (x+13)/(x+3)<3: x>−3 gives x>2; x<−3 gives x<2, cut: x<−3. So x<−3 or x>2.
### Repetitions day 51 (11:43–12:09): explain B102-2 (2/2), find the mistake B06-1 (3/3), which line B36-2 (3/3)
- Paarweise unabhängig = every pair of the events fulfils the Produktregel (vollständig unabhängig needs the triple too).
- x³−4x²−7x+10=0 with x=1 guessed: (x−1)(x²−3x−10)=(x−1)(x−5)(x+2) → 1; 5; −2. x³+x²−14x−24=0 (−2): (x+2)(x²−x−12) → −2; −3; 4. x³+5x²−2x−24=0 (2): (x−2)(x²+7x+12) → 2; −4; −3. The guessed Nullstelle belongs to the Lösungsmenge: every Linearfaktor gives a solution.
- Kettenregel order: innere Funktion and its derivative, äussere Funktion and its derivative, multiply, kürzen. √(6x²+3): v'=12x, u'=1/(2√v) → 12x/(2√(6x²+3)) = 6x/√(6x²+3). √(2x²+9) → 2x/√(2x²+9). (2x+1)⁴ → 4(2x+1)³·2 = 8(2x+1)³. Aussen ableiten, innen stehen lassen, mal innere Ableitung (never 4·2³, never √(4x)).
### B84-2 trainer (3/3): block complete (day 52)
- Durchstosspunkt, always the same way: Spannvektoren (1,0,·) and (0,1,·) → row 1 gives t through s, row 2 gives r through s, put both in row 3, solve for s, s into the Gerade; Kontrolle with t and r in E.
- E (−3|−4|1)+t(1,0,−2)+r(0,1,−2), g (−6|−6|−3)+s(−2,−1,−1): t=−3−2s, r=−2−s, 11+6s=−3−s, s=−2, D(−2|−4|−1).
- E (0|0|3)+t(1,0,−1)+r(0,1,−2), g (−1|−2|6)+s(0,2,−2): t=−1, r=−2+2s, 8−4s=6−2s, s=1, D(−1|0|4).
- E (2|−4|−4)+t(1,0,1)+r(0,1,−2), g (−1|−4|−6)+s(1,−1,2): t=−3+s, r=−s, −7+3s=−6+2s, s=1, D(0|−5|−4).
