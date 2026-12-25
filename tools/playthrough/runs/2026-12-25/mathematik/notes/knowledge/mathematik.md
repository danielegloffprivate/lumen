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
