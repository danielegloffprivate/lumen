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
