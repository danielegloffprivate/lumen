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
