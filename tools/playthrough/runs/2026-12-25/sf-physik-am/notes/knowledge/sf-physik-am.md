# Knowledge SF Physik und AM (only from Lumen)

## 35-1 Population, Stichprobe, Zufallsauswahl
- Grundgesamtheit/Population = all elements I want a statement about (size N). Stichprobe = subset with n elements (Stichprobenumfang). Vollerhebung = everyone; too dear or impossible (destructive tests).
- Auswahlsatz a = n/N*100 %. n = a/100*N, N = n/a*100. Rough rule 10 %; elections <1 %, quality control sometimes >20 %.
- Willkürlich (convenience, volunteers, street) -> verzerrt (groups overrepresented); more people doesn't help (Literary Digest 1936, 2 Mio answers wrong).
- Zufallsauswahl: everyone same chance, needs a complete list. Repräsentativ = similar composition AND big enough. Disadvantage: dear, laborious.
- Quotenstichprobe: shares steered on purpose. Only random samples allow estimate/test methods (error can be calculated).

## 40-3 Exponentialfunktion, e, Logarithmus
- Exponential: N_n = N0*q^n (same factor each step); linear: same amount added. q=1+p/100 (loss: p negative; -15 % -> 0.85). q>1 grows, 0<q<1 shrinks.
- log_q(x)=y means q^y=x. ln: base e≈2.71828, lg: base 10. Only for x>0. ln(e^x)=x.
- Rules: ln(a^n)=n ln a; ln(ab)=ln a+ln b; ln(1/a)=-ln a; no rule for ln(a+b). Basiswechsel log_q(x)=ln x/ln q.
- Solving a*q^x + c = d: first clear c, then a, then x=ln(..)/ln q. Never merge 2*3^x to 6^x. Same base -> equal exponents. Base e: ln directly.
- e = lim (1+1/m)^m (Bernoulli interest); irrational. Slope of e^x = e^x; derivative of a*e^x+c is a*e^x.
- Half-life: (1/2)^(t/T). q^t=e^(λt), λ=ln q. Decay N0 e^(-t/τ): after τ 36.8 % left; t=-τ ln(N/N0); half after τ ln2.
- Curve y=a*b^x: a=y(0), b = ratio per step; k steps -> b^k. a<0 below x-axis. b<1 approaches x-axis.
- y=log_b(x): asymptote x=0, points (1|0),(b|1). Shifted: log_b(x-u)+v: asymptote x=u, 1 step beside value v, b steps beside v+1.

## 40-1 Zinsen
- i=p/100, q=1+i. Einfach: K_n=K0(1+n i), same interest each year, linear. i=(K_n/K0-1)/n. Two balances -> interest per year by difference/years.
- Zinseszins: K_n=K0 q^n. Different years: multiply factors. n=1 both same. i = nth root(K_n/K0)-1 = (..)^(1/n)-1. n=ln(K_n/K0)/ln q (doubling ln2/ln q).
- German method: 30 d/month, 360/y: Z=K0*i*t/360, months k/12. Gemischt: parts of year simple, whole years compound, multiply factors.
- Barwert K0=K_n/q^n (value today).
- (B40-3 explain) lim m→∞ = the value an expression gets closer and closer to. τ = time after which 1/e ≈36.8 % is left.

## 40-2 Unterjährig, effektiv, stetig
- m = periods/yr; i_rel=i_nom/m. Compound: K0(1+i_rel)^(n m+k), k extra periods. Simple: K0(1+(nm+k) i_rel).
- Effektiv i_eff=(1+i_nom/m)^m -1 (>nominal). Konformer Zins per period: (1+i_eff)^(1/m)-1. Compare offers by i_eff.
- Stetig: K0 e^(i n) = limit m→∞, biggest; i_eff=e^i-1; i=ln(K_n/K0)/n. Extra gain approx (m-1)/(2m) i² (shaky).

### Completed details from the screens (blocks 35-1, 40-3, 40-1, 40-2)
- 35-1: Freiwillige online = interested people overrepresented; street in the morning = working people missing, seniors too many. Phone book: people without entry have chance 0. Chance of each = n/N (30 of 1200 = 2,5 %). In representative sample shares are about the same (45 % of 160 = 72 expected). Elections: small a because of decades of experience; quality control lacks experience values. Random sample gives never exactly the Vollerhebung result. Exam-type formula: missing people = a·N − already asked.
- 40-3: doubling every T min: steps = time/T, N=N0·2^steps (300 bact., 80 min, T=20: 4800). Test exponential: quotients of neighbours equal; linear: differences equal. log_b(1)=0, log_b(b)=1. Same-base method: 3·2^(x+1)=48 -> 2^(x+1)=2^4 -> x=3. Time to reach: 800·1.05^n=2000 -> n=ln2.5/ln1.05=18.8. 2e^(3x+1)=10 -> x=(ln5−1)/3. After 2τ: e^-2=13.5 %. y=−4·0.5^x comes from below to x-axis. y(1)=6,y(3)=54 -> b²=9, b=3, a=2. "log" on the calculator = lg. Irrational = not a fraction of two integers. (1+1/2)²=2.25, m=4: 2.4414, daily 2.7146.
- 40-1: Two-balances example: after 2 y 848, after 7 y 968 -> 24/y -> K0=800, i=3 %. Why q^n: K1=K0+K0 i=K0 q, each year times q. Zinseszins lead grows each year; 2-year difference = K0·i² (interest on the interest). Barwert compare: 1000 in 3 y at 5 % = 864 < 900 now. 60 % in 8 years compound is less than 7.5 %/y (6.05 %). Doubling at 4 % 17.67 y, at 5 % 14.2 y, independent of K0.
- 40-2: 500 at 6 %, half-yearly, 3 y: 500·1.03^6=597.03. 6 % nominal monthly = 6.17 % eff., half-yearly 6.09 %. 4 % eff. monthly: konform 0.3274 % (<0.3333). Continuous 5 %: eff 5.13 %. Simple and compound per month equal after 1 month. Monthly to daily changes hardly anything.

## 46-1 Euklidischer Algorithmus (ggT)
- ggT = largest number dividing both without rest. Method: divide bigger by smaller with rest a=q·b+r (0<=r<b). Next line: old divisor becomes dividend, rest becomes divisor (b:r). Stop at rest 0. ggT = last rest ≠ 0 (not the last quotient). Ex. 132=4·28+20, 28=1·20+8, 20=2·8+4, 8=2·4+0 -> 4. 544,391 -> rests 153,85,68,17,0 -> 17.
- Why: whoever divides a and b also divides r=a−q·b and vice versa, so common divisors stay the same: ggT(a,b)=ggT(b,r). Rests get smaller, never negative -> must end. ggT(n,0)=n since every number divides 0.
- ggT=1: teilerfremd (need not be primes: 8 and 9).
- Euclid's original: subtract smaller from bigger until equal; more steps (division bundles q subtractions; 1000 and 3 is very slow).
- kgV(a,b)=a·b/ggT(a,b). Teilerfremd -> product. Buses every 18/30 min -> 90 min. Three numbers: ggT(ggT(a,b),c); third number never makes it bigger.
- Picture: tile a rectangle with largest squares.

## 08-3 Vektoren: Komponenten, Betrag, Zerlegung
- Vector = Betrag + Richtung (v, force), drawn as arrow, start place irrelevant. Skalar = number with unit (mass, time). Opposite directions: same Betrag, different vectors.
- AB = end minus start (components; minus = left/down). Target = start + vector. Betrag |v| = sqrt(vx²+vy²), never negative; distance PQ = |PQ|.
- From Betrag & angle β to horizontal: vx = v cosβ (Ankathete), vy = v sinβ (Gegenkathete). v = vy/sinβ. Pythagoras backwards: vy=±sqrt(v²−vx²), sign from text (sinking = −).
- tanβ=|vy|/|vx| (Gegenkathete/Ankathete), β=tan^-1; calculator in DEG (check tan^-1(1)=45).
- Ramp angle α: F_G = m g (g=9.81), Hangabtriebskraft F_H=F_G sinα, Normalkraft F_N=F_G cosα, F_G²=F_H²+F_N². Flat: F_H=0, F_N=F_G; steeper: F_N smaller. 200 N, 20°: 68.4 / 187.9 N.
- Add component by component = Pfeilkette. Ground speed = air speed + wind. Gegenvektor −v: all signs change, sum = zero vector. Difference = nachher minus vorher; arrow from tip v1 to tip v2. Mean acceleration a=Δv/Δt (m/s²), points in direction of the change, not of flight.
- |sum| <= sum of Beträge (only equal in same direction); between |F1−F2| and F1+F2; right angle: Pythagoras (30,40->50).
- Resultierende of slanted forces: 1 decompose (cos, sin), 2 add components, 3 Betrag. 40 N right + 20 N at 60° -> (50|17.3) -> 52.9 N.

## 08-4 Geradlinige Bewegung (gleichförmig, gleichmässig beschleunigt)
- s(t) = place at time t from a zero point (m); s0 = start place, v0 = start speed (rest: 0). Δ = nachher − vorher. km/h : 3.6 = m/s.
- Gleichförmig (v const): s=s0+v t. (Train s0=50, 20 m/s, 5 s -> 150 m.)
- v=Δs/Δt=ṡ = slope in s-t diagram (steeper = faster). a=Δv/Δt=v̇=s̈ = slope in v-t diagram, m/s² = m/s more per second. Dot = change per time at this moment (Ableitung nach der Zeit). a against v -> slower.
- a const: v=v0+a t; s=s0+v0 t+½ a t². Way = area under v-t line (rectangle v0 t + triangle ½ a t²) = mean speed (v0+v)/2 times t.
- Bremsen: a<0, stop at t=v0/|a|; 20 m/s, −5 -> 4 s, 40 m.
- Freier Fall, y up: y=y0+v0y t − g/2 t², vy=v0y − g t, g≈9.81 down, same for all bodies without air resistance. From rest height h: t=sqrt(2h/g). 5 m: 1.01 s, 9.9 m/s; 100 m: 4.52 s, 44.3 m/s.
- Area below the t axis (driving back) counts negative: place = plus areas − minus areas; driven distance adds both (18−8=10 m from start, driven 26 m). Falling s-t line: v negative. s0 backwards: v from two points, then s − v t.
- Stop: v(t)=0. Bremsweg s=v0²/(2|a|); double speed -> 4x. Reaktionsweg = v·t_reaction (double speed -> 2x). Anhalteweg = both (72 km/h, 8 m/s², 1 s: 20+25=45 m).
- Without time: v²=v0²+2 a s (t=(v−v0)/a put into s). From rest v=sqrt(2as), t=sqrt(2s/a); double way -> speed ×√2.
- Free fall from rest: v = g t at the bottom; 4x height -> 2x time. Mass plays no role; only air slows a feather (in a tube without air same time).
- Thrown up: top at t=v0y/g (vy=0), back at start after twice that. Acceleration at the top is still −g, only the speed is 0. Sign of vy: + rising, − falling. Example y0=2, 12 m/s, 2 s: 6.38 m, vy=−7.62.
- Uniform: s-t line straight, v-t line horizontal. Accelerated: v-t straight with slope a, s-t = Parabel; from rest: double time -> 4x way.
- Ableiten (recipe): t² -> 2t, t -> 1, lone number falls away. s=3t²+4 -> v=6t, a=6. s=20t−5t² -> v=20−10t, a=−10. Stands still where v=0. ÿ=−g: acceleration constantly −g.
- (08-3, from explain D3) sin β = Gegenkathete : Hypotenuse in the right triangle; so Gegenkathete = v sin β. β = angle between arrow and horizontal (x-axis).

## 08-1 Schiefer Wurf
- Without gravity straight; gravity pulls ball g/2·t² below that line (g≈10: 5 m, 20 m, 80 m after 1, 2, 4 s; triple time -> 9x). Without air: Wurfparabel, open downwards.
- v0x=v0 cosβ (Ankathete), v0y=v0 sinβ (Gegenkathete); v0=v0y/sinβ. Directions independent: x no acceleration, vx constant; y: vy=v0 sinβ − g t. Acceleration always g straight down.
- x=v0 t cosβ; y=v0 t sinβ − g/2 t². Speed v=sqrt(vx²+vy²). vy>0 rises, <0 falls. As column vectors: v0=(8|15), g=10 -> after 1 s (8|5), place (8|10); after 2 s (8|−5).
- Bahngleichung (t=x/(v0 cosβ) put into y): y=x tanβ − g/(2 v0² cos²β)·x² . g=0 -> straight line.
- vy=±sqrt(v²−vx²), minus when sinking. tanβ=|vy|/|vx|, β=tan^-1 (arctan), DEG; |vy|>|vx| -> steeper than 45°.
- Scheitel: vy=0, vx stays (ball not still, speed v0 cosβ). Steigzeit ts=v0 sinβ/g; height yS=v0² sin²β/(2g)=v0y²/(2g). Angle from height: sinβ=sqrt(2 g yS)/v0 (15 m/s, 3 m -> 0.511 -> 30.8°, sin^-1).
- Straight up: height v0²/(2g); up time = down time, back at throwing height with same speed after 2ts. Slanted: path symmetric to Scheitel, Scheitel at half the range (same landing height).
- Flugzeit (flat ground, y=0): t=2 v0 sinβ/g. Wurfweite R=v0²/g·sin(2β) (since 2 sinβ cosβ = sin2β, Formelsammlung). 3x speed -> 9x range. Max at 45° (only without start height; thrown from higher: best angle smaller). β and 90°−β give same R; the steep one is higher and longer in the air.
- Hit a target: sin(2β)=gR/v0², sin^-1, halve (!), second angle 90°−β. sin>1 -> too far. Minimum speed v0=sqrt(gR). 30 m, 20 m/s -> 23.7° / 66.3°.
- Wall halfway: compare Scheitel height with wall; elsewhere: put its distance as x into the Bahngleichung.
- Waagrechter Wurf (β=0): x=v0 t, y=−g/2 t², vy=−g t; fall time t=sqrt(2h/g) depends only on h (same as dropped ball). Backwards: h=½ g t², v0=x/t (3 s, 24 m, g=10 -> 45 m, 8 m/s).
- (46-1, explain D3) Index r_i: numbers the rests r1, r2, r3...; r_{i+1} is the rest right after r_i, r_{i-1} the one before.

## 08-2 Gleichförmige Kreisbewegung (scenes 1-6 of 14, rest on day 4)
- Constant speed (Betrag) but direction of v changes all the time -> v is a vector -> beschleunigt. Straight + constant speed is the only not accelerated case.
- Umlaufzeit T = time for one round. v=2πr/T, r=vT/(2π), T=2πr/v. Drehzahl n=1/T (rounds per second, s^-1), T=1/n, v=2πrn. Per minute: divide by 60 first. km and h give km/h. Same T, double v -> double r. (r=4 m, T=4 s: 6.28 m/s.)
- Winkelgeschwindigkeit ω=v/r=2πn=2π/T (s^-1), T=2π/ω, v=ωr. Full round = angle 2π in Bogenmass. ω counts angle, not rounds.
- v is tangential (perpendicular to the radius, in driving direction); acceleration points to the centre (Mittelpunkt), 90° to v -> only direction changes, not speed. String breaks -> ball flies off tangentially.
(08-2 continued, scenes 7-14, day 4)
- Zentripetalbeschleunigung a = v²/r = ω² r = v ω (swap with v=ωr), towards Mittelpunkt (Drehzentrum). F = m a -> Zentripetalkraft F = m v²/r = m ω² r = 4π² m r/T². Force only changes direction. 50 kg, π/2 s^-1, 4 m -> 493.5 N. T half -> F 4x.
- f in Hz = rounds per second (same as n): a=(2πf)² r. Rounds/min : 60. Radius = half diameter! 1200/min, 50 cm -> 3948 m/s² = 402 g (divide by 9.81).
- Same ω (carousel): a proportional to r, outside stronger. Same v (road): a ~ 1/r, tight curves need more; v 3x -> a 9x. Mass changes only the force, not a.
- Max speed v=sqrt(a r) (5 m/s², 20 m -> 10 m/s). Radius r = m v²/F. km/h : 3.6 first. 1500 kg, 72 km/h, 60 m -> 10000 N.
- Place (centre = origin, start (r|0), anticlockwise): x=r cos(ωt), y=r sin(ωt), angle φ=ωt=2πt/T in Bogenmass (calculator to RAD). π = half round = 180°, 2π/3 = 120°, π/3 = 60°. After quarter round x negative. r=2, T=6: 1 s -> (1|1.73); 2 s -> (−1|1.73).

## 28-2 Ableitungen bilden: Steigung, Änderungsrate, Regeln
- f'(x0) = slope of the Tangente in the point (x0|f(x0)) = momentary rate of change (Tachoanzeige; not the average). Push second point closer: Sekante becomes Tangente.
- Differenzenquotient (f(x+h)−f(x))/h = Sekantensteigung. h-Methode for x²: ((x+h)²−x²)/h = (2xh+h²)/h = 2x+h -> h→0 -> 2x. First cancel h, then let h→0 (else 0/0). For 3x²: 6x+3h -> 6x.
- Potenzregel (x^n)' = n x^(n−1); factor stays, constant falls away, (2x)'=2. (4x³−2x+9)'=12x²−2. Slope 0: solve f'(x)=0 (x³−12x -> x=±2).
- Tangente y=mx+b: point (x0|f(x0)), m=f'(x0), b=f(x0)−f'(x0)·x0 (where it cuts the y-axis). x²+2x at 1 -> y=4x−1. x³ at 2 -> b=−16.
- Notation: ẋ = dx/dt = velocity, ẍ = twice derived by time = acceleration; dy/dx (Leibniz, "dy nach dx") = y', a sign, not a normal fraction. v̇ = dv/dt.
- (e^x)'=e^x, e^0=1. Kettenregel: outer derivative times inner derivative. (e^(3x))'=3e^(3x); (5e^(−2x)+3)'=−10e^(−2x). ((x²+5)³)'=3(x²+5)²·2x=6x(x²+5)². Common mistake: forget the inner derivative.
- B=B0 e^(kt) -> B'=k·B: only the number in the exponent counts (rate proportional to stock). 300e^(0.2t): B'=0.2B, at t=5 about 163/h.
- (sin x)'=cos x, (cos x)'=−sin x (Minus!). (sin ωt)'=ω cos ωt. 5cos(3t) -> −15 sin(3t). cos0=1, sin0=0. sin/cos between −1 and 1 -> biggest speed of A sin(ωt) is A·ω (0.3cos5t -> 1.5 m/s). Slope of the sine curve = value of cosine (0 at the top).
- Second derivative = derive again. cos(ωt), sin(ωt): ẍ=−ω²x (−49x -> ω=7, amplitude plays no role). e^(kt): factor +k² (e^(−2t) -> +4). x^5−x² -> 20x³−2.
- s=2t²+5t -> v=4t+5, a=4 m/s².

## 28-1 Differentialgleichung (DGL), allgemeine Lösung, Anfangsbedingung
- DGL = equation in which a derivative of the wanted function occurs; the unknown is a whole function, not a number. Test: insert y and y' and compare both sides for all x (e^x solves y'=y; e^(2x), e^x+3 don't).
- Allgemeine Lösung contains a free constant C (y'=y: y=C e^x; infinitely many curves; C=0 gives y=0). e^(x+2)=e²·e^x; e^(x+ln3)=3e^x.
- Anfangsbedingung y(x0)=y0 fixes C. DGL + Anfangsbedingung = Anfangswertproblem (AWP). C is the start value only at x=0 (y(1)=6: C=6/e=2.21).
- y'=a y -> y=C e^(ax): number before y into the exponent, start value in front. Curve goes through (0|C); a<0 approaches x-axis, a>0 leaves it faster and faster; C<0 below the axis.
- Integrieren = backwards deriving: y'=g(x) -> y=G(x)+C. Powers: exponent +1, then divide by the new exponent (3x²+4 -> x³+4x+C). 1/(x−2)² -> −1/(x−2)+C. Put in the point to find C (y'=6x²−2, y(1)=3 -> y=2x³−2x+3). F = Stammfunktion of f.
- Ordnung of a DGL = highest derivative (powers don't count: y''+(y')³=y^5 is order 2). Order n -> n free constants -> n Anfangsbedingungen. Newton m r̈ = F: order 2, needs start place and start speed.
- y''=6, y(0)=2, y'(0)=−1: integrate twice y'=6x+C1, y=3x²+C1 x+C2 -> C2=y(0), C1=y'(0): 3x²−x+2. Ball h''=−10, h(0)=2, h'(0)=15 -> h=−5t²+15t+2.
- Satz von Picard-Lindelöf: under suitable conditions (not said which) an AWP has exactly one solution. Counterexample y'=3·cuberoot(y²), y(0)=0: solved by y=0 and y=x³ -> conditions violated.
- Abkühlung (tea): T'=−a(T−U); D=T−U gives D'=−aD -> T(t)=U+(T0−U)e^(−at). The difference decays exponentially, T goes to U. 75° soup, room 20°, a=0.2: 20+55e^(−0.2t).
- Richtungsfeld: DGL gives the slope in each point -> put point in, draw short line with it (y'=x−2y at (3|1): 1). Solution curve follows the lines; start point decides which. If x is missing on the right, all lines in one row (same y) are parallel; slope 0 = horizontal (y'=(4−y)/2 at y=4).
(28-1 exercise, day 5) Abkühlung derivation: D=T−U -> derive (U constant) D'=−aD -> D=C e^(−at) -> t=0: C=T0−U -> T=U+(T0−U)e^(−at). Not T decays but the difference. Mistake: 9x² integrates to 3x³ (divide by the new exponent). C is a factor, not a summand (y=2e^(−4x), not e^(−4x)+2). Probe = derive and compare. AWP 1. Ordnung: y'=f(t,y), y(t0)=y0.

## 29-1 Ist das eine Lösung? Die Probe
- DGL = equation with wanted function y and its derivatives. Probe: 1 derive, 2 insert y (in brackets!) and derivatives, 3 compare both sides; must agree for ALL x of the interval. One fitting place (or three) proves nothing; one place that differs disproves (y=t in y''=−y: t=0 fits, t=1: 0 vs −1).
- y=e^(kx) in y'=ay -> k=a; factor in front plays no role (2y'=10y -> k=5). y'=3y−6: y=C e^(3x)+2; general y=Ce^(ax)+b in y'=ay−c needs a b=c (y'=2y−10 -> b=5).
- Pendulum without damping y''=−c y: sin(ωt), cos(ωt) with c=ω² (5t -> 25; 4cos6t -> 36). Start slope: A sin(ωt) -> Aω; A cos(ωt) -> 0 (starts at the top, horizontal).
- Start slope from the DGL itself: y'=−4y, y(0)=3 -> y'(0)=−12, no solution needed.
- Constant: factor for y'=ay (C=0 allowed), summand for y'=g(x) (x²+5 also solves y'=2x; 2x² not). y+3 is again a solution only if y does not occur on the right.
- Order 2 -> two start values: y=C1e^t+C2e^(2t), y(0)=5,y'(0)=7: C1+C2=5, C1+2C2=7 -> subtract -> C2=2, C1=3. y=C1cos2t+C2 sin2t: C1=y(0), 2C2=y'(0).
- y''−3y'+2y=0 with y=e^(kt): (k²−3k+2)e^(kt)=0, e never 0 -> bracket 0 -> (k−1)(k−2) -> k=1,2. y''−7y'+10y: 2,5; y''+2y'−8y: 2,−4. Backwards: e^(2t) in y''+y'+qy=0 -> 4+2+q=0, q=−6; also 5e^(2t) solves.
- Example with Produktregel (rule not explained): y=t e^t -> y'=(1+t)e^t, y''=(2+t)e^t; solves y''−2y'+y=0.
- Rest-trick: all on one side, R must be 0 everywhere. x^n in x y'=a y -> n=a. x² in xy'−3y: R=−x².
(40-3, mistake exercise D5) ln a − ln b = ln(a/b) (not ln(a−b)). 6x=ln12 -> x=ln(12)/6 (divide the whole ln, not the number inside). 4·3^x=108 -> 3^x=27.

## 07-1 Vollkommen elastischer zentraler Stoss
- Impuls p = m·v (kg m/s), takes the sign of v; choose "right = positive", left negative. Gesamtimpuls = sum with signs (0.5·(−4)+0.3·5=−0.5).
- Zentral: centres of mass (Schwerpunkte) on the Stossnormale (line perpendicular to the touching surface); if both also move along it, all on one line.
- Elastisch: Gesamtimpuls AND total kinetic energy (½ m v²) same before and after. m1v1+m2v2=m1u1+m2u2; ½m1v1²+½m2v2²=½m1u1²+½m2u2² (u = after). 2 unknowns -> 2 equations.
- Conditions: closed system (abgeschlossen), no friction, height unchanged, bodies don't stick. Idealisation (you hear a click -> some energy lost). Clay = not elastic. Energy less after -> not elastic, though momentum same.
- Wall/very heavy m2 at rest: u1=−v1. Momentum change of ball = 2mv (0.1 kg, 5 m/s -> 1.0).
- v2=0: u1=(m1−m2)v1/(m1+m2), u2=2m1v1/(m1+m2). m1 heavier: rolls on slower; lighter: bounces back (1 kg,3 kg,4 m/s -> −2, 2).
- General: u1=[2m2v2+(m1−m2)v1]/(m1+m2); u2=[2m1v1+(m2−m1)v2]/(m1+m2). (1 kg 5 m/s against 3 kg −3 -> −7, 1.)
- Derivation: sort by bodies m1(v1−u1)=m2(u2−v2); m1(v1²−u1²)=m2(u2²−v2²); a²−b²=(a−b)(a+b); divide -> v1+u1=v2+u2 (without masses!). So v1−v2=u2−u1: approach speed = leaving speed. Check every result with it + momentum (+ energy).
- Equal masses: swap speeds (u1=v2, u2=v1); if 2 rested, 1 stands still (only then).
- Kugelstossapparat: n balls hit -> n fly off, same speed; 1 ball with 2v would fit momentum but has double energy.
(07-1 exercise) derivation order: Impulssatz sorted by masses -> Energiesatz sorted -> 3. binomische Formel -> divide -> v1+u1=u2+v2 -> v1−v2=u2−u1. v1²−u1² is not (v1−u1)². E of body 2 after: first u2, then ½m2u2² (2 kg 6 m/s on 1 kg -> 8 m/s, 32 J). Frontal 3 kg 1 m/s, 1 kg −7 -> −3, 5.

## 07-2 Vollkommen unelastischer zentraler Stoss 
- Unelastisch (= plastisch): part of kinetic energy -> innere Energie (Verformung, Wärme). Vollkommen unelastisch: bodies stick, same speed after; most kinetic energy possible converted. Dents but different speeds after: unelastisch, not vollkommen.
- Gesamtimpuls stays in EVERY collision (forces between the cars equal and opposite; outer forces neglected for the short moment). What one loses the other gains.
- v^N = (m1v1+m2v2)/(m1+m2) (also written u). 1000 kg 20 m/s on resting 1500 kg -> 8 m/s. Backwards: v1=((m1+m2)u − m2v2)/m1.
- ΔE = ½·m1m2/(m1+m2)·(v1−v2)², always positive; = E before − E after. Crash above: 120000 J. 1000 J = 1 kJ.
- Equal masses, one at rest: v^N=½v1, exactly half of the kinetic energy converted (share does not depend on speed; double speed -> 4x joules).
- Second at rest: share ΔE/E = m2/(m1+m2) (resting mass on top). 3 kg on 2 kg: 40 %. Light on very heavy: nearly all converted; heavy on light: little. Arrow 0.05 kg 60 m/s in 2.95 kg -> 1 m/s.
- Frontal: signs! 3 kg·4 + 1 kg·(−6)=6 -> 1.5 m/s. Both stand still if total momentum 0 (5·2=2·v -> 5 m/s). Mistake: forgetting the minus -> v^N too big. In ΔE v1−v2 also with sign: driving towards each other -> speeds add (2 kg 5, 3 kg −5: v^N=−1, ΔE=½·(6/5)·10²=60 J).
- (sc. 10-11) Same example with both speeds taken positive gives +5 instead of −1: too big. Negative v^N = pair slides left (not a calculation mistake). 1 kg 4 right, 3 kg 4 left: ΔE=½·¾·8²=24 J.
- Totalstillstand: equal masses, equal opposite speeds -> total momentum 0 -> v^N=0, ΔE=m v1² = the whole kinetic energy (2×1000 kg, 10 m/s -> 100 kJ). Different masses, same speed: slide in the direction of the heavier one.
- Equal masses, partner at rest: ΔE=¼ m v1². Resting partner: v1=(m1+m2)v^N/m1 (2 kg on 6 kg, 1.5 after -> 6 m/s).
- Difference: elastic keeps momentum AND kinetic energy; unelastic only momentum. Bullet 0.01 kg 400 m/s in 1.99 kg -> 2 m/s. Exam 19/19.

## 07-3 Impuls als Vektor: schiefe Stösse in der Ebene
- p⃗=m v⃗, same direction as v. px=m vx, py=m vy; |p|=√(px²+py²) (minus disappears when squaring). 0.5 kg, (5,−12) -> 6.5 kg m/s. From size and angle α to x-axis: px=|p|cosα, py=|p|sinα (8 at 40° -> py 5.14).
- Gesamtimpuls = vector sum: put arrows end to end; perpendicular -> Pythagoras (6 E + 8 N = 10, not 14). Sizes may only be added if same direction. Sizes 5 and 8: total between 3 and 13.
- Schiefer Stoss: Stosslinie = perpendicular to touching surface; momenta not parallel to it -> bodies fly off obliquely. Impulssatz holds for EACH component separately (x and y equation). Puck in x-direction on resting puck: y sum before 0 -> after p2y=−p1y; so one cannot fly obliquely while the other goes exactly in x.
- Method: x: m1v1=m1u1x+m2u2x; y: 0=m1u1y+m2u2y. (2 kg 6 m/s on 4 kg, u1=(2,3) -> u2=(2,−1.5).) Heavier body -> smaller speed. Both moving: total vector first, minus puck 1 = puck 2, then divide each component by m2.
- Crossing (vollkommen unelastisch): v⃗^N=(m1v⃗1+m2v⃗2)/(m1+m2) = Schwerpunktsgeschwindigkeit. px=m1v1, py=m2v2, size √, divide by total mass. 1500 kg 16 E + 1000 kg 18 N -> 30000 -> 12 m/s; components 9.6, 7.2. km/h may be used directly if all in km/h. Equal masses 40/30 km/h -> 25 km/h (halve components).
- Direction: tanθ=py/px (from East towards North), θ=tan⁻¹, calculator DEG. Take MOMENTA, not speeds (1000 kg 10 E, 2000 kg 8 N: tan=1.6 -> 58.0°). Nearer to the side with more momentum.
- Kinetic energy is a scalar: no components, no energy law for x and y; v²=vx²+vy². (2 kg, (2,3) -> 13 J.) Converted energy = E before (sum) − E after (½ M v^N²): 2×1000 kg 15/20 -> 312.5−156.25=156.25 kJ. 2×2 kg, 3 E/4 N -> 12.5 J.
- Billiard: elastic, equal masses, one at rest, hit obliquely -> fly apart at a right angle; v1²=u1²+u2² (10, 6 -> 8; 13, 5 -> 12). One 35° left -> other 55° right.
- Bande (fixed wall), elastic, no friction: component perpendicular to wall reverses, parallel stays. |Δp|=2 m v⊥ (0.3 kg, 4 perp., 6 parallel -> 2.4). Smooth oblique collision: component perpendicular to the Stosslinie stays; along it calculate like the central straight collision.
(29-1, explain exercise D6) x ∈ I, read "x Element I": x is an element of the set I, here lies in the interval I. 2 ∈ {1,2,3}. Anfangswertproblem = DGL + given values like y(x0)=y0 that fix the constants.

## 10-3 Das Integral: Fläche und Summe (scenes 1-14, day 6)
- ∫_a^b f(x)dx = Fläche zwischen Graph und x-Achse von a bis b = Grenzwert der Streifensummen f(x)·Δx für Δx→0 (dann dx statt Δx). Narrower strips -> more exact.
- Rising curve: height at left edge -> sum too small, right edge -> too big; falling curve the other way round. Example x from 0 to 2, 4 strips: left 1.5, right 2.5, true 2. x² the same, left: 1.75.
- Obersumme O_n (too big), Untersumme U_n (smallest height, too small); integral lies between. f=x on 0..1: O_n=(1/n²)(1+...+n), 1+...+n=n(n+1)/2 -> O_n=1/2+1/(2n) -> 1/2 (n=50: 0.51). x²: 1²+...+n²=n(n+1)(2n+1)/6, O_n=(2n²+3n+1)/(6n²)=1/3+1/(2n)+1/(6n²) -> 1/3. Parts with n below go to 0: (3n²+5n+2)/(4n²) -> 0.75.
- Stammfunktion F: F'=f. ∫_a^b f dx = F(b)−F(a). Rule x^n -> x^(n+1)/(n+1); factors stay, sums piece by piece, number 5 -> 5x. 6x²+5 -> 2x³+5x. ∫0..3 x²=9; ∫1..2 x³=3.75. Lower limit does not always give 0. Put brackets with minus: −20−(−14)=−6. ∫1..3(3x²−2)=22.
- Infinitely many Stammfunktionen, differ by constant C; C cancels in the definite integral. With given value: 2x+6, F(0)=4 -> x²+6x+4.
- Integral is orientiert: area below axis counts negative (∫−1..1 x dx=0; ∫0..3(2x−4)=−3). Sichtbare Fläche: split at the Nullstelle, count every piece positive (x from −2 to 2: 4; 2x−6 from 0 to 4: 9+1=10, integral −8).
- Straight line: rectangle + triangle (∫1..3(2x+1)=6+4=10).
- Moving upper limit: I(b)=∫_0^b f = F(b)−F(0), a new function (2x−4: b²−4b). f below axis -> F falls, above -> F rises; f is the slope of F. Where f crosses the axis F has an Extrempunkt: from above to below Hochpunkt, from below to above Tiefpunkt.
- F(b)=F(a)+orientierte Fläche; one start value needed (F(1)=3, +6, −2 -> F(6)=7).
(scenes 15-21)
- Area in force-extension diagram = Arbeit, W=∫F ds. Feder F=D s: W=½ D s² (400 N/m, 0.05 m -> 0.5 J). Already stretched: W=(D/2)(s2²−s1²), square first, then subtract (500 N/m, 0.04->0.10: 2.1 J). Second 0.1 m needs 3x the work of the first.
- Weg = ∫v dt; ∫a dt = Änderung der Geschwindigkeit (not way). Free fall v=g t -> (g/2)T² (2 s: 19.6 m). v=2t, 4 s -> 16 m; v=3t², 2 s -> 8 m; a=6t, 3 s -> 27 m/s. Not end speed·time.
- 1/x²=x^(−2) -> −1/x. ∫1..4 = 3/4; ∫2..5 6/x² = 1.8; ∫1..b = 1−1/b (never above 1; 0.9 -> b=10).
- e^(ax) -> (1/a)e^(ax); e^0=1 at the lower limit! ∫0..1 e^(4x)=(e⁴−1)/4; ∫0..2 e^(0.5x)=2e−2=3.44.
- Exception 1/x: ∫1/x dx = ln|x|+C (power rule would divide by 0). ln 1=0, key ln not log. ∫2..6 3/x = 3 ln 3 = 3.30.
- Points -> rod: Σm_i x_i -> ∫x dm, dm=λ dx, λ=Längendichte (kg/m), constant λ in front. Schwerpunkt x_s = ∫x dm / M. λ=2, 3 m: 9/6=1.5 m; homogeneous rod: the middle (1..5 m -> 3 m). λ=5, 0..4 m: ∫x dm=40 kg·m.
- (Remember) Hauptsatz = ∫_a^b f dx = F(b)−F(a). x^n rule for n ≠ −1.
(mistake exercise + exam 20/20, day 7) Always upper minus lower limit F(b)−F(a). −25−(−16)=−25+16=−9. Visible area of x³ on [−2;2]: 4+4=8. x² on 0..2, 2 strips, right edge: 5, exact 8/3. Rod 0..L: x_s=L/2. cm -> m first in W=½Ds² (400 N/m, 15 cm: 4.5 J).

## 10-4 Skalarprodukt und Kreuzprodukt (17 scenes, day 7)
- Skalarprodukt a·b = a b cosφ = ax bx + ay by + az bz (same components multiplied, then ADDED) = a number (Skalar), order irrelevant. (1,2,3)·(4,−5,6)=12; (2,3)·(4,5)=23.
- Arbeit W=F·s=F s cosφ: only the part of F along the way counts. 50 N, 60°, 6 m -> 150 J. F=W/(s cosφ). Flatter rope (smaller angle) -> more work. In components: (3,4,0)·(2,−1,5)=2 J.
- Sign: spitz +, 90° -> 0 (senkrecht, no work), stumpf −. Same direction greatest, opposite: cos180=−1. Negative work = force brakes (Reibung). Weight on level way: 0; lifting (1,2,0) with weight (0,−150,0): −300 J.
- Magnetischer Fluss Φ=B·A=B A cosφ in Wb (Weber); A = Flächenvektor, arrow perpendicular to the area. B in T. 0.2 T, 0.5 m², 0° -> 0.1 Wb; 60° -> 0.05 Wb.
- Betrag in space a=√(ax²+ay²+az²); (2,3,6) -> 7.
- Angle: cosφ=a·b/(a b), then cos^-1 (calculator DEG). Negative value -> stumpfer Winkel (cos^-1(−0.5)=120°). (2,1,2),(0,3,4): 11/15 -> 42.8°. By heart: cos30=√3/2, cos45=1/√2, cos60=1/2, sin30=1/2.
- Find component for senkrecht: a·b=0, solve ((t,3,0),(1,2,5): t=−6); other target value the same way. In the plane, perpendicular: swap components, change ONE sign: (3,5) -> (−5,3).
- Kreuzprodukt a×b = a vector, senkrecht to a and b, direction Rechte-Hand-Regel: curl fingers from a to b, thumb = a×b. ex×ey=ez, ey×ez=ex (order x,y,z goes in a circle). Antikommutativ: b×a=−a×b. (ex, ey, ez = Einheitsvektoren on the three axes.)
- |a×b|=a b sinφ = Fläche of the Parallelogramm; triangle = half (½·8·5·sin30=10 m²). 90° -> 20°: Skalarprodukt grows, |Kreuzprodukt| sinks.
- Kreuzprodukt 0 = parallel (or anti-parallel), Skalarprodukt 0 = senkrecht; both 0 -> at least one is the Nullvektor.
- Components: x: ay bz − az by; y: az bx − ax bz; z: ax by − ay bx. (1,2,3)×(4,5,6)=(−3,6,−3). (1,2,0)×(3,0,4)=(8,−4,−6). Typical mistake: order in y swapped.
- Drehmoment M=r×F in Nm, r from Drehpunkt to Angriffspunkt; Betrag M=r F sinφ; along the Drehachse (r on x, F in y -> M on z). 0.25 m, 80 N, 30° -> 10 Nm. Greatest: grip far outside, pull quer (90°). Pull along the wrench (parallel, also F=−3r) -> 0. Plane: Mz=rx Fy − ry Fx ((0.3,0,0),(10,40,0): 12 Nm). (2,0,1)×(0,3,0)=(−3,0,6).
(10-4 vector route, exam 20/20, trainer, day 7) b on a line y=3 with (−3,2)·b=−3: −3x+6=−3 -> x=3. ex×ez=(0,−1,0)=−ey. (−1,4,3)×(−2,1,−1)=(−7,−7,7). (1,1,0),(1,0,0): 45°. a=10, b=9, 60° -> 45.

## 10-1 Drehmoment und Hebelgesetz (10 scenes, day 7)
- Drehmoment M = r·F (perpendicular force) in Newtonmeter (Nm; never write Joule for it) = Drehwirkung. 0.5 m, 40 N -> 20 Nm. F=M/r, r=M/F. cm -> m first.
- Oblique: M = r F sinφ (φ between arm and force); only F sinφ (perpendicular to the arm) turns, F cosφ only pulls at the screw. 90° = maximum; half the maximum at 30° (not 45°). 0.4 m, 150 N, 60° -> 52.0 Nm.
- Wirklinie = the straight line on which the force lies. Wirksamer Hebelarm = senkrechter Abstand of the Wirklinie from the Drehpunkt = r sinφ (not the tool's length). Wirklinie through the Drehpunkt (φ=0° or 180°) -> arm 0 -> M=0. (50 N, line passes 0.10 m beside -> 5 Nm.)
- As vector M=r×F, perpendicular to both, along the Drehachse; its direction gives the Drehsinn.
- Hebelgesetz (Archimedes): Kraft·Kraftarm = Last·Lastarm, F1 r1 = F2 r2 (balance, perpendicular forces). Longer arm -> smaller force (3x arm, 1/3 force). Bigger force needs the shorter arm. Nageleisen 3000 N, 0.06 m, 1.2 m -> 150 N.
- Seesaw: m1 r1 = m2 r2 (g cancels); lighter child sits further out. Both moving in by the same distance breaks the balance (30·1.5 > 40·1.0).
- Rod length: l = F1 r1/F2 + r1 (90 N at 0.4 m, 30 N -> 1.2+0.4 = 1.6 m; do not forget to add r1).
- Zweiseitiger Hebel: force and load on different sides of the Drehpunkt (Wippe, Schere). Einseitiger: same side (Nussknacker, Schubkarre: wheel = Drehpunkt; both arms measured from the axle; 500 N, 0.4, 1.6 -> 125 N). Law the same.
- Several forces: signs, gegen den Uhrzeigersinn +, im Uhrzeigersinn −; Gleichgewicht: Σ M_i = 0. (50·0.3 − 20·0.9 = −3 Nm -> turns clockwise.) (30·0.4+20·0.8=28 Nm; 40 N -> 0.7 m.)
- Kräftepaar = two equal, opposite forces on parallel Wirklinien: sum 0, does not shift, only turns; M = F·r, F only ONE force, r distance between the lines; same for every Bezugspunkt. Steering wheel 40 cm diameter, 12 Nm -> 30 N per hand.
- Body at rest: Σ M = 0 around ANY point. Clever Bezugspunkt: where the lines of as many unknown forces as possible pass (their arm is 0, they drop out). One moment equation alone does not prove rest: also sum of all forces = 0. Beam on A and B, 1.2 m apart, 90 N at 0.4 m from A -> around A: F_B=30 N.
- (Remember) symbol M, rarely τ; r from Bezugspunkt to Angriffspunkt; 1 Nm = 1 kg m²/s².
- (07-1 explain exercise, D7) Abgeschlossenes System = System ohne äussere Einwirkung; condition for the Erhaltungssätze.

## 10-2 Schwerpunkt bestimmen und nutzen (12 scenes, day 8)
- Schwerpunkt = mean of all positions weighted with the mass. Punktmassen: xs = Σ m_i x_i / Σ m_i (two: (m1x1+m2x2)/(m1+m2)); same for ys, zs. Divide by the TOTAL mass, not by the number of bodies. A mass at the origin adds nothing on top but counts below. 2 kg at 0, 6 kg at 0.8 m -> 0.6 m.
- Lies nearer to the heavier mass (estimate first). Backwards: 4 kg at 0, m at 1 m, xs=0.2: 0.2(4+m)=m -> m=1 kg. Extra mass exactly at the Schwerpunkt: it stays, whatever the mass.
- Plane: calculate twice (x, y), each with the whole mass. 3 kg (1|2), 1 kg (5|0), 4 kg (0|3) -> ys=2.25.
- By experiment: hang body up, Lotlinie through the hanging point = Schwerlinie; at rest the Schwerpunkt is on it (vertically under the nail). Hang up at 2 points -> Schnittpunkt. Every axis through the Schwerpunkt = Schwerachse.
- Homogen = same density everywhere -> Schwerpunkt = geometric centre, on symmetry axes. It can lie outside the material (Bumerang, Ring, Hufeisen), only with holes/Einbuchtungen. Konvex (every line between two points of the body stays inside) -> never outside.
- Fingertrick (Besen, Hammer on two fingers pushed together): finger further from the Schwerpunkt carries less -> less Reibung -> slips there; alternates; they meet under the Schwerpunkt (near heavy head).
- Rod with Längendichte λ(x) (kg per m): M=∫λ(x)dx, xs=(1/M)∫x λ(x)dx. Thin slice has mass λ dx. λ=4x, 0..3 m: M=18 kg, integral 36, xs=2 m. λ=5x, 0..4: M=40 kg.
- λ=c·x, length a: M=ca²/2, ∫=ca³/3 -> xs=2/3 a from the thin end (c cancels), 1/3 a from the thick end.
- Auflagekräfte of a beam on A, B: replace homogeneous board by its weight in its middle. Moments around A (F_A has arm 0): F_B·L = sum(weight·distance from A). Around B for F_A (distances from B!). Check: F_A+F_B = whole weight (Kräftegleichgewicht). Support nearer the load carries more; load walks A->B: F_A sinks, F_B rises, sum same. 4 m, 20 kg, box 30 kg at 1 m from A: F_B=70·9.81/4=171.7 N. 5 m, 100 N, 200 N at 1 m -> F_B=90 N. 4 m, 160 N, 120 N at 1 m from A -> F_A=170 N. masses -> times g=9.81.
- Whole weight may be put in the Schwerpunkt (Massenmittelpunkt) if the Schwerefeld is homogen (near the earth), even if the body is not homogeneous. In an inhomogeneous field the point of attack = Gravizentrum, can differ from the Massenmittelpunkt. A force acting in the Schwerpunkt has no moment around it, doesn't change rotation.
- (10-2 guess game) Erde:Mond 81:1, 384 000 km apart: Schwerpunkt 384000·1/82 = 4680 km from the earth centre; both circle around this point.
- (10-2 exam 19/19, trainer 3 of 3) λ=9x, 0..2.1 m: M=19.845 kg, xs=1.4 m. 4 m board 30 kg, load 60 kg at 3 m from A: F_B=588.6 N, F_A=294.3 N. m1 much heavier -> xs almost at x1.

## 36-1 Box-Plot, Histogramm, Mittelwert und Streuung (13 scenes, day 8)
- Mittelwert = Summe : Anzahl (12,15,9,14 -> 12.5). Tricks with the sum: missing value = wanted mean·n − sum so far (4.5,5,4,5.5, mean 5 -> 6). Value added: 3 values mean 6, plus 10 -> 28:4=7. Value removed: 6 values mean 9 without 4 -> 50:5=10.
- Median = middle value of the SORTED data (sort first!); odd n: position (n+1):2; even n: mean of the two middle ones (3,5,8,9,11,14 -> 8.5). Median is robust: one Extremwert/Ausreisser hardly changes it, the Mittelwert is pulled strongly (18,20,21,22,60: median 21, mean 28.2) -> median describes the typical value better.
- Varianz = mean of the squared deviations from the Mittelwert (4,4,10,10: mean 7, 36:4=9). Bigger = more Streuung. Standardabweichung = √Varianz, same unit as the data (√9=3). Often divided by n−1 instead of n -> a bit bigger (√(36:3)=3.46); always say which factor. 2,6,6,10 -> √8=2.83 (1/n). 1,1,9,9 -> 4.
- Add 10 to all values: Mittelwert +10, Standardabweichung same.
- Quartile: Q1 = median of the lower half, Q3 = of the upper half; odd n: leave the median out when halving. 2,4,5,7,8,10,13 -> Q1=4, Q3=10. Interquartilsabstand = Q3−Q1. 3,5,6,8,9,11,12,14 -> 5.5, 11.5, distance 6.
- Box-Plot shows 5 values: Minimum, Q1, Median, Q3, Maximum. Box from Q1 to Q3 = middle 50% of the data (80 values -> about 40 in the box, whatever its length); box length = Interquartilsabstand; long box = middle half scatters much; says nothing about Mittelwert or number of Ausreisser.
- 1.5 rule: Antennen reach (by convention) to the extreme values or at most 1.5·(Q3−Q1) from the box; limits Q3+1.5·IQA and Q1−1.5·IQA; beyond = Ausreisser, single points. Q1=30,Q3=42 -> lower limit 12. Q1=10,Q3=16 -> 1 and 25. Box 10-20, max 33 -> limit 35, end of the antenna.
- Medianstrich far left in the box -> rechtsschief (right values stretched, e.g. Löhne); far right -> linksschief. Name = the stretched side.
- Histogramm: columns touch without gaps (Balkendiagramm has gaps). Height = Dichte = Häufigkeit : Breite; AREA = Häufigkeit. 15-40 min, 20 children -> 0.8. Backwards: count = height·width (0.4·15=6); width = count:height (12:0.3=40); all areas together = total number. Heights comparable directly only with equal class widths.
- (Remember page) x̄=(1/n)Σx_i; histogram height h_j = n_j/d_j (Häufigkeitsdichte), Fläche ∝ Häufigkeit. Standardabweichung = roughly the typical distance from the Mittelwert (guess game: 4,11,5,7,8 -> 2.45).
- (36-1 exam 16/16, trainer) Antennen do NOT always reach Min and Max (1.5 rule). 8,9,12,15,16,20,23,32 -> Q1=10.5, Q3=21.5, upper limit 38, 32 no Ausreisser. Histogram 10-30, height 0.6 -> 12.
- (40-2 repetition, D8, 3 of 3) K=K0 e^(in) -> :K0, ln, :n -> i=ln(K/K0)/n (Grösse im Exponenten -> Logarithmus). K=K0(1+i/2)² -> :K0, √, −1, ·2 -> i=2(√(K/K0)−1).

## 47-1 Greedy-Algorithmus für Stammbruchsummen und Zuteilungen (9 scenes, day 8)
- Stammbruch = fraction with 1 as numerator (after reducing: 3/12=1/4 yes, 2/9 no). Sums of Stammbrüche = ägyptische Brüche (Egyptians had own signs almost only for Stammbrüche, special signs for 2/3 and 3/4).
- Greedy ("gierig"): always take the biggest Stammbruch that still fits. For a/b: n = ⌈b/a⌉ (divide b:a, round UP; rounding down -> 1/n too big). Rest a/b − 1/n = (na−b)/(nb), reduce; repeat with the rest until the rest is a Stammbruch.
- Examples: 2/3=1/2+1/6; 3/4=1/2+1/4; 4/17 starts with 5; 2/7=1/4+1/28; 4/5=1/2+1/4+1/20; 7/9=1/2+1/4+1/36; 5/7: 1/2, then rest 3/14 -> 1/5; 9/20=1/3+1/9+1/180. Probe: common denominator (1/4+1/6=5/12; 1/p+1/q=(q+p)/(pq)).
- Sharing: 5 breads, 6 people: 5/6=1/2+1/3 -> each a half and a third; 6 halves = 3 breads, 6 thirds = 2 breads (pieces needed : pieces per bread). 5 pizzas, 8 people: 5/8=1/2+1/8 -> halve 4, one into eighths. 7/10=1/2+1/5.
- Kamel riddle: heirs 1/2, 1/3, 1/9 sum 17/18 -> not 1. 17 animals: borrow one, calculate with 18: 9, 6, 2 =17, the borrowed one goes back. 1/2,1/4,1/5 -> 19/20, 19 animals: calculate with 20: 10,5,4. 11/12=1/2+1/3+1/12.
- Greedy is not always shortest: 59/120 = 1/3+1/7+1/65+1/10920 (4) but also 1/5+1/6+1/8 (3); 9/20 = 1/4+1/5. Reason: it looks only at the next step, doesn't plan ahead.
- Always ends: numerator of the rest gets smaller each step. Proof: n smallest fitting number, 1/(n−1) would be too big -> (n−1)a < b -> na−b < a. Natural number, sinks by at least 1. So at most a summands for a/b.
- History: Leonardo Fibonacci 1202, Liber abaci (method); Sylvester 1880 proved it works for every fraction.
- (47-1 exercise) The Stammbrüche of the sum must all be DIFFERENT (4/5=1/5+1/5+... not allowed). 4/13=1/4+1/18+1/468 (13/4->4, rest 3/52; 52/3->18, rest 1/468). Subtract fractions over the common denominator.
- (47-1 exam 16/16) 7/19 − 1/3 = 2/57. 17/30 = 1/2+1/15. 5/11 = 1/3+1/9+1/99. 15 people each a third: 15:3 = 5 breads.
- (47-1 trainer, D9, complete) 5/9=1/2+1/18; 61/76=1/2+1/4+1/19.

## 48-1 Additionsverfahren und Gauss-Verfahren (14 scenes, day 9)
- Additionsverfahren (2x2): add two equations so that one variable falls away; its Koeffizienten (numbers in front) must be Gegenzahlen (+y, −y; sum zero). Then put the found value into one equation. x+y=5, x−y=1 -> 2x=6, x=3,y=2. Each equation = a Gerade, solution = the common point.
- Not Gegenzahlen yet: multiply a WHOLE equation (also right side) by a factor (3x+2y=12, x+y=5: (II)·(−2)). If needed two factors: kgV of the coefficients (3x+2y=16, 5x+3y=26: ·3 and ·(−2) -> −x=−4, x=4,y=2).
- Subtracting equations is allowed too: every sign of the subtracted one turns ((7x−2y=12)−(4x−5y=3) -> 3x+3y=9).
- Probe: put the solution into ALL original equations; a wrong pair can fulfil a single one.
- Column view (Pfeile): coefficients of x form arrow (2;1), of y arrow (1;3), right side = target (4;7): x·(2;1)+y·(1;3)=(4;7). Solution = how often you walk each arrow (x=1,y=2); negative = backwards.
- Number of solutions: elimination gives a true statement 0=0 -> unendlich viele (one equation is a multiple of the other, right side too); false statement (0=21) -> keine Lösung (x+2y=3, 2x+4y=7); else exactly one. With Platzhalter: 3x+12y=15, x+ay=5 -> (12−3a)y=0: only a=4 infinite, else exactly one (y=0,x=5). 2x−3y=4, −6x+9y=c: infinite only for c=−12.
- Stufenform (3x3): each equation has one unknown less than the one above, the last only one. Solve from below upwards = Rückwärtseinsetzen (x+2y−z=4, 2y+z=7, 3z=9 -> z=3,y=2,x=3).
- Gauss-Verfahren (Carl Friedrich Gauss) = Additionsverfahren several times until Stufenform. First remove x from (II) and (III): (II)−2·(I), (III)−(I), term by term, right side too. Example x+y+z=7, 2x+3y+z=11, x+3y+4z=21 -> y−z=−3, 2y+3z=14.
- Then remove y from (III') with (II') (NOT with (I): x would come back): (III')−2(II') -> 5z=20; z=4, y=1, x=2; Probe. x+y+z=6, x+2y+3z=14, 2x+y−z=1 -> 1,2,3.
- Allowed (Lösungsmenge stays): swap equations; multiply an equation by k≠0 (times 0 -> 0=0, information lost); add a multiple of one equation to another. Not allowed: change only one side, square.
- (36-1 explain, D9) Q1: 25 % of the values lie below or on it; Q3: 75 % lie below or on it.
- (48-1 mistake exercise + exam 16/16) Typical mistakes: signs not turned when subtracting (3y−(−y)=4y), right side forgotten when multiplying. Also works for more than two equations (= Gauss). Text task: 3 adults+2 children 50 CHF, 2+4: 52 -> child 7, adult 12. 2x+4y=6, x+ay=3: infinite for a=2. Words seen only as exam options, not explained: lineares Gleichungssystem, Äquivalenzumformung, Doppelindex a_ij, Linearkombination.
- (48-1 trainer 3 of 3, complete) Two factors by kgV: 2x−2y=10 (·3), 5x−6y=29 -> x=1,y=−4. Gauss: x+2y−2z=8, 2x+5y+3z=5, −x−3y−3z=−1: (II)−2(I): y+7z=−11; (III)+(I): −y−5z=7; add: 2z=−4 -> z=−2,y=3,x=−2.

## 44-1 Horner-Schema: Werte, Ableitungen, Linearfaktoren (15 scenes, day 9)
- Table for polynomials. Top row = Koeffizienten, ordered by falling exponents; missing power -> 0 (5x³−7x+9: 5,0,−7,9; x⁴−3x+2: 1,0,0,−3,2). Degree n has n+1 coefficients.
- Rule: bring first coefficient down unchanged; then always times x0, write product under the next coefficient, add. Last number = p(x0). Example 2,−4,−5,7,11 at 2 -> 2,0,−5,−3,5: p(2)=5. Works with negative x0 (2x³+5x²−x+4 at −3 -> 2,−1,2,−2).
- Why it works: Ausklammern, (…(a_n x + a_(n−1))x + …)x + a0. Needs n multiplications and n additions; with powers directly 2n−1 multiplications (degree 10: saves 9).
- Division by (x−x0): numbers before the last = coefficients of the Quotient (degree 1 smaller), last = Rest. 3,4,9 -> 3x+4 Rest 9. For (x−5) use 5, for (x+3) use −3. Not meant for divisors with x².
- Unknown coefficient: row 1,a,3 at 2, p(2)=15 -> (2+a)·2+3=15 -> a=4. k so that 2 is Nullstelle of x³−3x²+x+k: last number k−2=0 -> k=2.
- Rechteck: multiply (x+3)(2x²+x+4): rows x and 3, columns 2x², x, 4, each field row times column, add equal powers. Backwards = division: (x³+5x²+7x+2):(x+2): fill top step by step with what is missing -> x²+3x+1. (x²−2x−15):(x+3)=x−5.
- Rest = p(x0). Rest 0 -> x0 is Nullstelle and p(x)=(x−x0)·q(x); (x−x0) = Linearfaktor.
- Derivative (doppeltes Horner-Schema): take the result row without the Rest, Horner again at the same x0: last number = p'(x0)=q(x0). 3x⁴−5x²+26x−17 at 2: 3,6,7,40,63; then 3,12,31,102 -> p'(2)=102. p'=0 -> tangent horizontal.
- Newton-Verfahren (approaches Nullstellen step by step): x_(n+1)=x_n − p(x_n)/p'(x_n). x0=3, p=4, p'=8 -> 2.5. Horner gives both values.
- Zerlegen: test a number (1), Horner gives quadratic quotient, split it: find two numbers with product = last number and sum = middle number (x²−5x−6=(x−6)(x+1)). x³−3x²−13x+15: 1, 5, −3. x³−7x+6: 1, 2, −3. No constant: take out x first (x³+2x²−8x=x(x+4)(x−2)).
- From Nullstellen to function: 3. Grades with −1,2,4: a(x+1)(x−2)(x−4) (signs reversed); a from another point ((0|4): 8a=4, a=0.5). Any a≠0 has the same Nullstellen (stretches vertically).
- Graph only touches the x-axis -> doppelte Nullstelle, bracket squared: touches at 3, cuts at −2: a(x−3)²(x+2).
- 3. Grades: a>0 comes from lower left, goes to upper right; a<0 from upper left to lower right.
- (44-1 curve game 3 of 3, exam 19/19) touches at 0, cuts at 3, through (2|−4): a=1, x²(x−3). −3,−1,0 through (1|−4): a=−0.5. (2x³−3x²+4):(x−2)=2x²+x+2 Rest 8. p'(−3) of x³+2x²−2x−9: 13. Result row 2,1,−4,0 at 3 -> p=(x−3)(2x²+x−4).
- (28-2 mistake exercise, D9) (3sin(−5x))'=−15cos(−5x); ((4x−2)⁴)'=16(4x−2)³; lonely number falls away when deriving.

## 37-1 Streudiagramm und r nach Bravais-Pearson (12 scenes, day 9)
- Streudiagramm: each pair (x_i; y_i) is a point; all points = Punktwolke. Look at it first: steigend / fallend / strukturlos, eng or verschwommen, points far off (Ausreisser), curved form.
- Korrelationskoeffizient r (Bravais-Pearson): strength and direction of the LINEAR relation, always −1 to +1. Sign = direction (r>0 rises "je mehr, desto mehr", r<0 falls), |r| = strength. r=1 / −1: all points exactly on a rising / falling line. r is NOT the slope (y=−3x+10 -> r=−1). −0.85: clearly falling, tight; 0.1 nearly no structure; 0.83 strong positive.
- Deviation x* = x_i − x̄; the sum of deviations is always 0 (check).
- r = Σx*y* / √(Σx*² · Σy*²). Example x=2,4,6,8, y=9,7,4,2: means 5 and 5.5, Σx*y*=−24, Σx*²=20, Σy*²=29 -> r=−24/√580=−0.997. x=1..4, y=2,1,4,3 -> 3/5=0.6.
- Verschiebungssatz (only raw sums known): Σx*y* = Σx_i y_i − n·x̄·ȳ; Σx*² = Σx_i² − n·x̄² (same for y). n=4, means 4 and 5, Σxy=100, Σx²=74, Σy²=150 -> 20/√(10·50)=0.894.
- r = s_xy/(s_x·s_y), s_xy = Kovarianz, s_x, s_y = Standardabweichungen. Backwards s_xy = r·s_x·s_y. Don't round in between.
- Units: Kovarianz depends on units (m -> cm: ·100), r does not (factor cancels). 1/n or 1/(n−1) gives the same r if used everywhere.
- Bestimmtheitsmass r²: share of the Streuung explained by the linear relation (r=0.8 -> 64 %; −0.6 -> 36 %).
- Korrelation ist keine Kausalität: r does not say why; a third quantity can raise both (Einwohnerzahl: Feuerwehrleute and Brände).
- Limits: 1. only linear ((−1|1),(0|0),(1|1) on y=x²: r=0). 2. one Ausreisser can change r strongly (random cloud + (100|100) -> nearly 1). 3. chance: independent quantities give almost never exactly 0; only a statistischer Test decides. 4. rests on means -> not allowed for ordinale Merkmale (ranks, Zufriedenheit tief/mittel/hoch).
- (review, D10) wreck question without data (options 53,1/41,6/45,0/36,9): tanθ=p_y/p_x=24000/18000 -> 53,1°; 41,6° comes from speeds instead of momenta.
- (37-1 exercise D10) typical mistakes: |r|>1 -> fraction upside down; root missing; Σx*y*/Σx*² is the Steigung of the Regressionsgerade, not r.
- (37-1 exam 19/19) more examples: x=1..5, y=2,4,5,4,5 -> 0.77; (1;5),(2;1),(3;9) -> 0.5; (1;2),(2;1),(3;7),(4;6) -> 9/√130=0.79 (strong rising); s_xy=−3, 2, 5 -> −0.3; Σ −10,16,35 -> −0.42. Unabhängige Grössen, 30 pairs, r=−0.272: can be chance.

## 13-1 Druck, Temperatur und innere Energie im Teilchenmodell (14 scenes, day 10)
- Kinetisches Gasmodell / ideales Gas: point-like particles, fly straight and unordered, no attraction or repulsion, forces only in collisions, all collisions elastisch.
- Druck: particles hit the wall and transfer Impuls; perpendicular hit: +mv -> −mv, change 2mv. On average 1/6 of all particles fly towards one given wall of a cube (1200 -> 200; two walls 400).
- Grundgleichung: p = 1/3·(N/V)·m·v²mean = 1/3·ρ·v²mean. N number, m mass of ONE particle; root of v²mean = Effektivgeschwindigkeit. Double v -> 4 times p. p ~ N/V at the same T (1.5 times the particles: 2 -> 3 bar; third of the volume -> 3 times p, speed the same).
- Rearranged: v = √(3p/ρ) (9·10^4 Pa, 0.75 -> 600 m/s); ρ = 3p/v² (1.2·10^5, 400 -> 2.25 kg/m³). Same p, 4 times ρ -> half v. ρ=0.16, v=1350 -> 97200 Pa.
- Temperature: E_kin mean = 3/2·k_B·T, k_B = 1.380649·10^-23 J/K; T absolute, in Kelvin = °C + 273.15. 300 K -> 6.21·10^-21 J; 250 K -> 5.18·10^-21 J. T = 2E/(3k_B). 20 °C -> 40 °C: only +7 % (313/293).
- p·V = N·k_B·T. Fixed N, V: p ~ T (280 -> 350 K: 100 -> 125 kPa). Litre into m³: 1 L = 0.001 m³. N=3·10^23, 5 L, 290 K -> 240 kPa.
- v = √(3k_B·T/m): first the fraction, then the root. v ~ √T (double T: 1.41 times; v·k needs T·k²: 250 K, 1.2 -> 360 K), v ~ 1/√m (16 times heavier -> 4 times slower). Helium 300 K 1370 m/s, Stickstoff 20 °C 511 m/s, Argon 300 K 433 m/s.
- Same T: light and heavy particles have the same mean E_kin, the light ones are faster.
- Innere Energie ideal gas: U = f/2·N·k_B·T = f/2·n·R·T; n Stoffmenge in mol, R = 8.314 J/(mol K). At fixed amount depends only on T, not on V or p. (slow pumping at the same T: U the same).
- f = Freiheitsgrade = independent ways to move: einatomig (Helium) 3; zweiatomig (Stickstoff) 5 = 3 flying + 2 rotation, under Normalbedingungen, no vibration. 2 mol He 350 K -> 8.7 kJ; 3 mol N2 300 K -> 18.7 kJ. More f -> more energy per kelvin.
- (13-1 exam 16/16, trainer) gaps/statements to know: pressing together at the same T does NOT raise U; 300 K -> 1200 K for double v; U N2 : U He at same T and same number = 5:3; ρ=1.2, p=10^5 -> 500 m/s; ρ=0.8, v=1800 -> 864000 Pa; 6 L, 2·10^22, 370 K -> 17.03 kPa; E at 400 K = 8.28·10^-21 J; oxygen 0 °C 461 m/s, 35 °C 490 m/s. Smells spread slowly although particles are fast, because they collide all the time.

## 14-1 Erster Hauptsatz: Energie geht nie verloren (14 scenes, day 10)
- Erster Hauptsatz (geschlossenes System): ΔU = Q + W. U innere Energie = the energy inside the material itself; changes only by Wärme Q or Arbeit W across the Systemgrenze. = Energieerhaltung applied to heat and work; founders in the 19th century: Mayer, Joule, Helmholtz (Joule measured how stirring warms water). Holds for every process, also Kreisprozesse.
- Signs: into the system +, out of it −. Gas takes in heat Q>0, gives off heat Q<0; gas is pressed together W>0, gas pushes the piston out (verrichtet Arbeit) W<0. Example +700 J heat, 250 J work done by the gas: ΔU=700−250=450 J. Pressed with 200 J, gives off 80 J heat: 120 J. More work than heat is possible, then U falls (300−450=−150).
- Backwards: Q = ΔU − W. Example W=+500, ΔU=+200 -> Q=−300 (gives off heat). Gas does 350 J, U rises 150: Q=150−(−350)=500.
- Reibung does not destroy energy: Bewegungsenergie -> innere Energie (Bremsscheiben, rubbing hands, stirred water: Q=0 isolated, ΔU=W). Power times time = work: 25 W·120 s = 3000 J.
- Q=0 (isolated): ΔU=W. Gas expands -> does work out of U -> an ideal gas cools down. U constant although heated: W=−Q, all heat leaves as work.
- Volumenarbeit at constant p: W = p·(V2−V1) = work the gas GIVES OFF, so in ΔU=Q+W it counts negative. 1 kPa·1 L = 1 J. 200 kPa, 3->8 L: 1000 J. Volume fixed (strong bottle): no work, all heat into U. End volume V2 = W/p + V1 (600 J, 200 kPa, 2 L -> 5 L).
- p-V-Diagramm: work = area under the line. p falls evenly: rectangle + triangle. 1->4 L, 300->100 kPa: 100·3 + ½·3·200 = 600 J. Same volumes, higher pressure -> more work.
- Zustandsgrössen depend only on the present state: U, temperature, pressure. Q and W are Prozessgrössen (what crossed the border on the way). A gas "has" no heat and no work. From A to B ΔU is the same on every path: path 1 Q=500, W=−200 -> ΔU=300; path 2 W=−50 -> Q=350.
- Completely closed off (abgeschlossen, neither heat nor work crosses): total energy constant.
- Perpetuum mobile erster Art = machine that gives work forever without energy supply. Impossible because of the Energieerhaltung, not because of friction. (A wheel without friction turns on, but if it gives off current it slows down.)
- Kreisprozess: gas is back at its start, ΔU=0: Q_zu = W_Kr + |Q_ab|. 1200 in, 900 out -> 300 J work.
- Thermischer Wirkungsgrad η_th = W_Kr/Q_zu = share of the heat that becomes work (no unit). 1600 in, 1040 out: 560/1600=0.35. Compare the share, not the amount: 150/500 better than 200/800. Per second: 1 kJ/s = 1 kW. 400 kJ/s, 65 % lost -> 140 kW. η=0.4, 80 kW: in 80/0.4=200, Abwärme 120 kJ per second.
- The first law does NOT forbid: heat flowing from cold to warm by itself, 100 J heat -> 100 J work. Only the zweiter Hauptsatz forbids that. It forbids getting out more than in.
- Rearranging: η=1−T1/T2 -> T2=T1/(1−η); η=(Q_zu−Q_ab)/Q_zu -> Q_ab=Q_zu−η·Q_zu.

## 14-2 Zweiter Hauptsatz: Warum alles eine Richtung hat (12 scenes, day 11)
- Clausius (1850): Wärme goes never by itself from a colder to a warmer body. "Kälte" never wanders: ice in warm juice -> heat flows from juice into ice. Net flow stops when both have the same Temperatur.
- Kelvin/Planck: a periodically working machine cannot turn heat completely into work. The other way works: Arbeit -> Wärme completely (friction, braking: Bewegungsenergie -> heat).
- Third equal version: all processes that run by themselves are irreversibel (Reibung, Mischen, Temperaturausgleich). So a film tells if it runs backwards (smoke gathering in a candle = backwards); this gives time a direction. Not noticeable: pendulum nearly without friction, elastic billiard hit, planet, ball without air resistance.
- Reversibel (umkehrbar) = only an ideal process without friction and without Temperatursprünge, e.g. the gedachte Carnot-Prozess. Real ones are always a bit irreversible.
- Perpetuum mobile zweiter Art = machine that turns heat completely into work (ship that only cools sea water). It does not break the 1st law, but the 2nd. Erster Art = energy out of nothing. That is why the 2nd law is needed additionally: the 1st does not forbid it.
- Carnot-Wirkungsgrad: η_C = 1 − T_kalt/T_heiss, only in KELVIN (T = ϑ + 273,15). No Wärmekraftmaschine between the same temperatures is better. 600/300 K: 0.5; 500/300: 0.4; 750/300: 0.6; 1000/350: 0.65. Hotter source or colder surroundings raise it; for the same 100 K colder helps more (600/200: 0.67, 700/300: 0.57).
- Celsius trap: 327/27 °C -> 600.15/300.15 K -> 0.500 (with Celsius wrongly 0.92). 100/0 °C -> 0.27. 427/77 °C -> 700/350 K -> 0.5. 300/25 °C -> 48 %. 500/0 °C -> 0.647.
- Most work: W_max = η_C·Q_zu; least Abwärme = Q_zu − W_max. 750/300 K, 500 J -> 300 J work, 200 J Abwärme. 800/320 K, 2500 J -> 1500 J. 400/200 K, 800 J -> 400 and 400.
- Rearranged: T_kalt = (1 − η_C)·T_heiss (0.4, 600 K -> 360 K; 0.7 -> 180 K).
- Checking a promise: compute η_C and compare. 500/300 K with 55 %: impossible (>40 %). 400/300 K, 800 J, 260 J promised: max 200 J, 60 J too much. 900/300 K: up to 67 %, 72 % impossible.
- The Carnot limit holds only for machines that turn HEAT into work (Benzin-, Dieselmotor, Dampfturbine), not for Wasserkraftwerk (about 90 %), Elektromotor (93 %), Windrad.
- Entropiesenke = where the Abwärme (and entropy) goes, mostly the Atmosphäre (exhaust, Kühler, Kühlturm).
- Gas box: probability that all N particles are in the left half = (1/2)^N (N=4: 1/16, 5: 1/32, 7: 1/128, 10: 1/1024; 1/256 -> N=8). For real gas amounts practically zero.
- Entropie S = measure for how many Anordnungen (arrangements) fit a state; mixed = high entropy. 2nd law: in an abgeschlossenes System entropy cannot decrease; it grows, or stays the same for reversible processes.
- The entropy of ONE part can fall if it gives off heat and entropy to the surroundings (coffee or pan cools, water freezes): the surroundings' entropy rises at least as much, so the total does not fall.
- Kühlschrank, Wärmepumpe, Klimaanlage move heat from cold to warm, but not by themselves: Arbeit from outside is supplied. So no breach. A box without drive that cools below room temperature is impossible.
- (review D11) Wrack question without data (07-3): answer 53,1° (24000/18000).

## 15-1 Motor, Wärmepumpe, Kühlschrank: Effizienz (16 scenes, day 11)
- Wärmekraftmaschine: takes heat Q_h from the hot source, makes Arbeit W, gives the rest Q_k to the cold surroundings. Q_h = W + Q_k. Wirkungsgrad η = W/Q_h. 500 kJ in, 150 kJ work -> 0.3, Q_k = 350 kJ. 800 in, 520 given off -> W = 280, η = 0.35 (trap: 520/800 is the Abwärme part). η = 0.3 and W = 90 -> Q_h = 90/0.3 = 300, Q_k = 210.
- Upper limit: η_C = 1 − T_k/T_h in Kelvin (°C + 273.15). Only the two temperatures count, not fuel, size, type or Drehzahl. 800/400 K: 0.5; 900/300: 0.667; 500/100 °C: 0.52; 227/27 °C: 0.4; 400/30 °C: 0.55; 600/40 °C: 0.641.
- Rearranged: T_k = (1 − η_C)·T_h (0.75 at 800 K -> 200 K at most); T_h = T_k/(1 − η_C) (300 K, 0.6 -> 750 K at least).
- 100 % is never possible, even without friction: part of the heat must go to the cold reservoir. In reality also Reibung, Wärmeverluste, endliche Wärmeübertragung. Good Dieselmotor: about 45 % at its best Betriebspunkt, under 30 % with Teillast (daily driving, city).
- Wärmepumpe = works the other way round: with Arbeit it pumps heat from cold to warm. A Kältemittel (evaporates easily) goes round through 4 parts: 1 Verdampfer (takes heat from the surroundings, becomes gas) -> 2 Verdichter (presses the gas, pressure and temperature rise, needs the Strom) -> 3 Verflüssiger (gives heat to the Heizungswasser, becomes liquid) -> 4 Expansionsventil (lowers pressure, Kältemittel cools) -> again.
- Leistungszahl ε = Q_w/W = Nutzwärme / electrical energy used. Balance Q_w = Q_k + W (Q_k = Umgebungswärme). 2 kWh Strom -> 8 kWh heat: ε = 4, 6 kWh from the surroundings. W = Q_w/ε (16/3.2 = 5 kWh), then Q_k = Q_w − W. Trap: 9 kWh from the ground + 3 kWh Strom -> Q_w = 12, ε = 4 (not 3).
- Ideal: ε_C = T_w/(T_w − T_k) in Kelvin, the warm temperature on top. 0/50 °C: 323.15/50 = 6.46; 10/35: 12.33; 5/35: 10.3; 5/45: 7.95; 5/55: about 6.6.
- Gütegrad = real Leistungszahl / Carnot-Leistungszahl, typically 0.45 to 0.55. 0.5·6.46 = 3.2. Compare pumps by it: 4/8 = 0.5, 2.75/5 = 0.55 -> the second is nearer to its ideal.
- Strombedarf: P = Q̇/ε (Q̇ = Heizleistung in W). 8000 W/7.95 = 1006 W. Double ε -> half the Strom. ε_C 8, Gütegrad 0.5, 10 kW -> ε = 4 -> 2.5 kW. Ideal −5/45 °C, 15 kW: 2360 W; 0/55 °C, 11 kW: 1840 W.
- Temperaturhub = T_w − T_k (heating minus source). Small Hub -> big Leistungszahl. So Fussbodenheizung (35 °C Vorlauf) is better than Radiatoren (55 °C). Cold winter day: Hub grows, more Strom per kWh; but cold air still contains usable heat.
- Kühlschrank = Kältemaschine, same Kreisprozess. Useful is Q_k, the heat taken from the inside; Strom = effort; heat to the kitchen = by-product. ε_K = Q_k/W. Heat to the kitchen Q_w = Q_k + W, more than it takes out. 500 J with 100 J: ε_K = 5, 600 J to the kitchen. 900 out, 1200 given -> W = 300, ε_K = 3. 600 J with 200 J -> 800 J; 3. Open fridge door: kitchen gets warmer overall.
- Ideal Kühlschrank: ε_K,C = T_k/(T_w − T_k), here the COLD temperature on top. 2/27 °C: 11.0; 2/17 °C (cellar): 18.3; −18/22 °C: 6.4.
- Jahresarbeitszahl JAZ = Heizwärme of the year / Strom of the year; over 3 = energieeffizient. Average: Luft-Wasser 2.8, Sole-Wasser (Erdsonden) 3.5, Wasser-Wasser (Grundwasser) 3.8 best, because groundwater is mild in winter -> small Hub.
- Strom of a year = heat / JAZ. 100 m² · 90 kWh/m² = 9000 kWh, JAZ 3 -> 3000 kWh. Saving = difference of the two Strom amounts: 8400 kWh with 2.8 or 3.5 -> 3000 − 2400 = 600; 15 000 kWh with 2.5 or 3.75 -> 2000.

## 21-1 Postulate, Lichtgeschwindigkeit und Zeitdilatation (SRT) (13 scenes, day 12)
- Spezielle Relativitätstheorie (SRT), Einstein 1905. Inertialsystem = Bezugssystem that does not accelerate.
- Postulat 1 (Relativitätsprinzip): all Inertialsysteme are gleichberechtigt, the same laws of nature hold in each. No Äther, no absolute space.
- Postulat 2: light in vacuum has the same speed c in every Inertialsystem, whatever the motion of the source or observer (ship 0.5c towards a lamp still measures exactly c). Do not just add speeds.
- c = 299 792 458 m/s, for sums 3·10^8 m/s. 1 Meter = way of light in vacuum in 1/299 792 458 s. c = oberste Grenzgeschwindigkeit for signals and effects (9 Lichtminuten away: news after 9 min at the earliest). 2 ms -> 600 km; 5.4·10^11 m -> 1800 s = 30 min.
- Relativität der Gleichzeitigkeit: follows directly from c being the same for all. Lamp in the middle of a cabin: on board light hits both walls at once; from outside the back wall comes towards the light -> hit first. No absolute time.
- Lorentzfaktor γ = 1/√(1 − v²/c²). v=0: γ=1; long nearly 1, then steep; v -> c: unbounded. 0.5c: 1.15; 0.6c: 1.25; 0.8c: 5/3; 0.95c: 3.2; 0.99c: 7.09. Backwards: v/c = √(1 − 1/γ²): γ=1.5: 0.745; 2: 0.866; 3: 0.94; 6: 0.9860.
- Lichtuhr: pulse between two mirrors at distance d. At rest T0 = d/c (1.5 m: 5·10^-9 s; 3 m: 10^-8 s). Seen from the Erde the way is schräg and longer, c the same -> tick takes longer: bewegte Uhren gehen langsamer.
- Derivation (Pythagoras, longest side = light way cT'): (cT')² = (cT0)² + (vT')² -> T'²(1 − v²/c²) = T0² -> T' = T0/√(1 − v²/c²). d=3 m, ship 4 m -> light 5 m, v/c = 4/5, γ = 5/3.
- Zeitdilatation: T' = γ·T0. T0 = Eigenzeit = time on the clock that moves along (is there at the event). Backwards T0 = T'·√(1 − v²/c²) = T'/γ. 0.6c, 12 s -> 15 s; 0.8c, 30 min -> 50 min; 0.8c, T'=10 ns -> 6 ns.
- Travel: Lichtjahr = a distance (way of light in one year). t_Erde = distance in Lj / (v/c); t_Schiff = t_Erde/γ. 6 Lj, 0.6c: 10 and 8 years. 12 Lj, 0.8c: 15 and 9. 14 Lj, 0.5c: 28 and 24.25. Proxima Centauri 4.24 Lj, 0.5c: 8.48 and 7.34.
- Evidence: Hafele and Keating 1971 (Atomuhren in Linienflugzeuge round the Erde, showed other times than those on the ground). Myonen from the Höhenstrahlung (made at about 10 km): without Zeitdilatation only about 600 m on average, yet they reach the ground. Particle living 2 µs (µ = 10^-6), γ=10, nearly c: 20 µs -> 6 km.
- GPS: satellite clocks corrected for two effects, motion and (up there weaker) Gravitation. Everyday: v tiny against c, γ almost 1 (Apollo 1 : 1.0000000008).
- The effect is gegenseitig (reziprok) for gleichförmige Bewegung: each sees the clock of the other go slower. γ=1.25, 10 s on A -> A measures 8 s on B's clock.
- Zwillingsparadoxon: the traveller comes back younger, because she accelerates, turns round and changes her Inertialsystem. Weltlinie = way of a body through space and time (diagram x, ct); the unbeschleunigte Weltlinie has the largest Eigenzeit. 20 years old, 0.6c, 30 years on Erde -> 24 on board -> 44 and 50.

## 21-2 Längenkontraktion und Myonen (SRT) (11 scenes, day 12)
- Eigenlänge (Ruhelänge) L0 = length in the system where the body rests = the largest length one can measure. Moving relative to you -> you measure less.
- Längenkontraktion (Lorentz-Kontraktion): L = L0/γ = L0·√(1 − v²/c²). Square the speed! 1/γ: 0.5c 0.866; 0.6c 0.8; 0.8c 0.6; 0.98c about 0.2. 30 cm ruler at 0.8c -> 18 cm; 60 m -> 36 m; 80 m at 0.5c -> 69.3 m.
- Backwards: γ = L0/L (10 km seen as 250 m -> 40); v/c = √(1 − (L/L0)²): 10 m seen as 7 m -> 0.714; 5 m as 4 m -> 0.6; a tenth -> 0.995.
- Only the length in Bewegungsrichtung gets shorter, across nothing changes. Tube 10 m long, 2 m wide, 0.6c -> 8 m, still 2 m. Plate 5x3 m, 1/γ=0.8 -> 4·3=12 m². Cube 1 m, 1/γ=0.5 -> 0.5 m³.
- v -> c: L/L0 = 1/γ goes to 0. Heavy Atomkerne in accelerators are flat Scheiben (Schwerionenkollisionen), not smaller balls, because across stays the same.
- Measuring something that flies past: catch both ends gleichzeitig in your own system, with synchronisierte Uhren. Back end first, front later -> too long (length plus the way flown in between).
- Reason: Relativität der Gleichzeitigkeit; no force, no pressure. Classical physics: Gleichzeitigkeit absolute -> everybody measures L = L0.
- Gegenseitig: the other system measures my ruler shortened by the same factor (both 80 cm). The own body always unshortened.
- Myonen: made at about 10 km, nearly c, classically only about 600 m on average (10000/600 = 16.7 such ways) yet many arrive at the ground. Earth system: Zeitdilatation (muon clock slower, lives longer). Muon system: Längenkontraktion (atmosphere shorter: γ=20: 500 m, γ=25: 400 m). Both descriptions are gleichwertig.
- Flight times: T0 on the own clock, T' = γT0 for the Erde. 0.6c: 12 µs -> 15 µs; Erde 10 -> own 8 µs. 0.8c: Erde 30 -> own 18 µs. The own clock always shows the shorter time.
- Derivation: L0 = v·T' (Erde), L = v·T0 (muon), T' = γT0 -> L0 = γL -> L = L0/γ. Both agree only on v.
- (21-2 proof 3/3, exam 19/19, day 12) γ comes only once: L = L0/γ (not γ²); γ > 1, so L = γ·L0 would be longer = wrong. T' belongs to the Erde, for the muon only T0 passes. The order L = v·T0 / L0 = v·T' does not matter. 90 m, 0.6c -> 72 m; 180 m, 0.99c -> 25.39 m; 1 m, 0.99c -> 0.14 m; γ=40: 10 km -> 250 m; 18 m seen as 17 m -> 0.3287c. Shortened to 60 %: 0.8c; to half: 0.866c.
- (14-2 explain, day 12) Entropie = Zustandsgrösse, vividly a measure for Unordnung or the number of possible Teilchenanordnungen. Wärmepumpe = Maschine that brings Wärme from cold to warm with supplied Arbeit.
- (21-1 trainer, day 12, complete) 0.2c: γ=1.021; 5 Lj at 0.9c: 5.556 and 2.422 years; γ=8: v/c=0.9922.
- (10-4 guess game, day 12) (−1,5,5),(4,2,−4): −14 -> 109.1°. Triangle (4,0,4),(−1,1,0): cross product (−4,−4,4), half its Betrag = 3.5. (−3,0,4),(−1,−1,2): 26.1°.

## 16-1 Feldstärke, Überlagerung und Gauss'sches Gesetz (14 scenes, from day 13)
- Feldstärke E = F/q = force per Probeladung, unit N/C = V/m. µC = 10^-6 C, mN = 10^-3 N, nC = 10^-9 C. 3 mN on 1 µC -> 3000 N/C; 20 mN, 5 µC -> 4000. F = qE: bigger Probeladung -> bigger force, same E.
- Feldlinien begin at positive, end at negative Ladungen. Field of + points radially away, of − radially towards it. Denser lines = stronger field.
- Superposition: total field = vector sum of the single fields. Beträge add directly only in the same direction; opposite: subtract (5 right, 7 left -> −2); perpendicular: Pythagoras (5,12 -> 13; 8,15 -> 17). Components: (3|1)+(0|3)=(3|4) -> 5 squares.
- Middle between two equal + charges: E = 0. Middle between + (left) and equal − (right): both to the right, they strengthen each other.
- Point charge: E ~ Q/r². Feldfreier Punkt between two unequal + charges: Q/x² = 9Q/(d−x)², take the root: d−x = 3x. (Q, 9Q, 8 m -> 2 m; Q, 16Q, 10 m -> 2 m.) It lies nearer to the smaller charge, closeness makes up for the smaller charge.
- Closed Hülle around charges: Fluss Φ = Q_innen/ε0, ε0 = 8.854·10^-12 (SI), unit N m²/C. Form, size, distance of the Hülle do not matter. Add enclosed charges with sign; outside charges count net nothing (lines go in and out again). +6 and −2 nC -> 452; +9, −3 inside, +5 outside -> 678.
(16-1, scenes 7-14)
- Gauss at a sphere: Fluss = E·area. E·4πr² = Q/ε0 -> E = Q/(4πε0 r²) = kQ/r², k = 1/(4πε0) = 8.99·10^9 N m²/C². Hüllfläche fits the symmetry (sphere for a point charge: E equal everywhere on it). ~1/r²: 5x distance -> 1/25. 1 nC: 0.3 m 99.9, 0.6 m 25.0 N/C; 4 nC, 0.2 m: 899.
- Coulomb-Kraft F = qE = k q Q/r². 2 and 3 µC, 0.3 m: 0.6 N; 4 and 5 µC, 0.6 m: 0.50 N. Both charges and distance doubled: same force.
- Long wire, λ charge per length (C/m): cylinder around it (radius r, length a), no flux through the Deckel: E·2πra = λa/ε0 -> E = λ/(2πε0 r) ~ 1/r (5x -> 1/5). 2·10^-8, 0.1 m: 3600; 5·10^-8, 0.3 m: 2996 N/C.
- Very big plate, σ charge per area (C/m²): cylinder through the plate, flux only through two Deckel: 2EA = σA/ε0 -> E = σ/(2ε0), independent of distance (as long as near enough). 4·10^-7 -> 22600; 6·10^-8 -> 3388.
- Slowest to fastest decrease: plate (constant), wire 1/r, point charge 1/r².
- Plattenkondensator: homogeneous field inside (lines parallel, equally dense), E = U/d (mm -> m). 100 V, 2 mm: 50000 V/m; 300 V, 5 mm: 60000. Two plates add to E = σ/ε0 inside, outside they cancel (ideal 0). Q = σA = ε0EA; 50000 V/m, 0.01 m² -> 4.43·10^-9 C = 4430 pC. Double area with same U, d: Q double, E same.
- Separated from the source: Q, σ, E stay whatever the distance, only U = E·d changes (200 V, 2 -> 5 mm: 500 V; half distance half U).
- Kapazität C = Q/U in Farad (F) = charge per volt. Derivation: E = Q/(ε0A), U = Ed = Qd/(ε0A) -> C = ε0A/d; depends only on the Bauform, not on U. 0.01 m², 2 mm: 44.3 pF. 60 nC at 12 V: 5 nF. Double A, half d: 4 times C.
- (16-1 exam 16/16, day 13) Q and 4Q, 3 m: E = 0 at 1 m. +5 and −5 nC inside: flux 0. 3r -> E/9 (point charge). Wire 2 cm 900 -> 6 cm 300. Plate: 1 cm and 3 cm the same. 6 nC at 5 cm: 21571 N/C. 6 and 2 kN/C perpendicular: 6.325. Guess game: 4 nC at 50 cm 144; 2 nC at 10 cm 1798; 1 nC at 50 cm 36 V/m.
- (16-1 Remember) Gauss written as ∮E·dA = Q_innen/ε0; ε0 in C²/(N m²).
- (21-2 trainer, day 13, complete) 240 m at 0.72c: 166.55 m; 19 m seen as 7 m: 0.9297c.
- (07-3 guess game, day 13) 1600 kg 60 E + 1200 kg 40 N: 38.3 km/h; 1600/30, 1200/30: 21.4; 1400/60, 2000/30: 30.4.
- (16-1 trainer, day 13, complete) Plate 1·10^-7 C/m²: 5647 N/C (the 12 cm do not matter). +2, −7 nC inside, 8 nC outside: flux −564.7.
## 09-1 Arbeit an Feder und im Schwerefeld (14 scenes, day 13)
- Hubarbeit W_H = mgh (constant force mg, work against the Schwerkraft), g = 9.81. 1 kg, 1 m: 9.81 J; 2 kg, 5 m: 98.1 J; 70 kg, 800 m: 549 kJ. Backwards h = W/(mg): 450 J, 15 kg -> 3.06 m. 60 kg, 500 m = 294 kJ = 14.7 % of a 2000 kJ breakfast.
- Konservative Kraft: its work does not depend on the Weg, only on start and end point. Only then there is a potentielle Energie. Gewichtskraft is konservativ (stairs = rope; round trip back to the start: 0). Reibung is not: longer way costs more.
- Potentielle Energie = energy because of the position in a Kraftfeld or of the form (stretched spring). ΔE_pot = W_H = mgh.
- F-s-Diagramm (F up, s to the right): Arbeit = area under the graph, always, also if curved. Constant force: rectangle F·s. Rises 0 to 8 N over 0.5 m, then 0.5 m constant: 2 + 4 = 6 J.
- Feder: F = D·s, D = Federkonstante (N/m). 24 N at 0.15 m: 160 N/m. End force times way is wrong (force was smaller before): triangle W_F = ½·F_E·s = ½·D·s² (= ∫F ds). 20 N, 0.4 m: 4 J. 800 N/m, 5 cm: 1 J. cm -> m!
- k times the Dehnung -> k² times the work (2 J for 5 cm -> 32 J for 20 cm).
- Backwards: s = √(2W/D) (4 J, 200 N/m: 0.2 m); D = 2W/s² (2 J, 0.1 m: 400 N/m). Same work, further stretched = smaller D.
- Already stretched s1 -> s2: W = ½D(s2² − s1²); square first, then subtract. Stammfunktion of D·s is ½Ds². 200 N/m, 0.1 -> 0.3: 8 J; 150, 0.2 -> 0.4: 9 J. In the diagram rectangle + triangle. 0-10 cm, then 10-20 cm: 3 times.
- Nullpunkt (Bezugspunkt) of E_pot is free (floor, start, infinity): value changes, ΔE_pot not. Only Differenzen count. Below the Nullpunkt negative: 4 kg, 5 m below: −196.2 J.
- General E_pot(r) = −∫F·dr (Linienintegral from the Bezugspunkt); minus = you work against the Feldkraft and this is stored. Backwards F = −∇E_pot; ∇ (Gradient) = direction of the steepest rise. The force points to where E_pot decreases.
- mgh only if h much smaller than the Erdradius. Far up the Schwerkraft = GMm/r². Nullpunkt at infinity: E_pot = −GMm/r, always negative, smallest at the surface, grows towards 0 going away. r = distance from the Erdmittelpunkt. −6.0 GJ at R -> −2.0 GJ at 3R.
- From R to r: W = end minus start = GMm(1/R − 1/r). g = GM/R² -> GM = gR², at the surface E_pot = −mgR (at 2R: −½mgR).
- r = nR: W = mgR(1 − 1/n), R = 6.37·10^6 m. 100 kg to 4R: 4.69·10^9 J (mgh would give 4 times that). To 3R: factor 2/3. Height h = 4R above ground: r = 5R, factor 0.8. 500 kg to 2.5R: 18.7 GJ.
- (07-1 guess game, day 13) u2 = 2m1v1/(m1+m2): 9 kg 12 m/s on 5 kg: 15.4; 4 kg 8 on 2 kg: 10.7; 8 kg 2 on 3 kg: 2.9. Heavy on light: the light one at most twice as fast.
- (09-1 exam 19/19, day 13) 16 kg, 12 m: 1883.5 J; 1000 kg to 2R: 3.12·10^10 J; F_E 10 N, 40 cm: 2 J; 400 N/m, 5 -> 15 cm: 4 J; 100 N/m, 5 -> 15 cm: 1 J; 50 N/m, 16 cm: 0.64 J. F-s graph of a spring = Ursprungsgerade. Curve game: D = 2E/s² (0.72 J, 6 cm: 400; 1.6 J, 8 cm: 500).

## 09-2 Arbeit und potentielle Energie im elektrischen Feld (scenes 1-6 of 9, day 13)
- Plattenkondensator: field between the plates homogen, force F = Q·E the same everywhere. Work W = Q·E·s. µC = 10^-6 C, nC = 10^-9 C, cm -> m first. 2 µC, 5000 V/m, 4 cm: 4·10^-4 J. 3 µC, 2000 V/m: 6 mN. Backwards E = W/(Qs).
- Spannung in the homogeneous field: U = E·s, so W = Q·U. 3000 V/m, 2 cm: 60 V. 4 µC, 50 V: 2·10^-4 J. E = U/s: 300 V, 1.5 cm: 20 000 V/m. Same U, double distance: E halves.
- 1 kWh = 1000 W · 3600 s = 3.6·10^6 J. Blitz 2 C, 36 million V: 7.2·10^7 J = 20 kWh.
- Like the Schwerefeld: mgh <-> QEs (Q as m, E as g). Difference: sign. Positive charges are pulled in Feldrichtung, negative (Elektron) against it. Pushing against the Feldkraft raises E_pot.
- Work depends only on start and end point (wegunabhängig); closed way: 0.
- Elektronvolt = unit of ENERGY: 1 eV = 1.602·10^-19 J = what an electron (or proton: one Elementarladung too) gains through 1 V. E = eU. 500 V: 500 eV = 8.01·10^-17 J. Two Elementarladungen, 300 V: 600 eV. 3.204·10^-17 J = 200 eV -> 200 V. Energieerhaltung: the field energy decreases by the same amount.
(09-2, scenes 7-9 and exam, day 14)
- Punktladung: field radial. Coulomb-Gesetz F = qQ/(4πε0 r²), 1/(4πε0) = 8.99·10^9 N m²/C². Solved for q: q = 4πε0r²F/Q. 3 times the distance: 1/9 (0.9 N -> 0.1 N). Two times 2 µC at 0.30 m: 0.40 N. Force changes with r: never F·s, integrate F(r) (area under the F-r curve).
- Stammfunktion of 1/r² is −1/r. Arbeit der Feldkraft from r1 to r2: W = Q1Q2/(4πε0εr)·(1/r1 − 1/r2); air εr ≈ 1 (εr = relative Permittivität). Two times 1 µC, 0.1 -> 0.3 m: 0.0599 J; 2 and 3 µC, 0.2 -> 0.5 m: 0.162 J.
- Nullpunkt usually at infinity (field is zero there): E_pot = −Q∫(∞ to r) E(r) dr = work to bring the charge from far away. Two point charges: E_pot = Q1Q2/(4πε0 r), with r, NOT r². Half distance: E_pot double, force 4 times. 2 times 2 µC, 0.3 m: 0.12 J; 2 times 3 µC, 0.15 m: 0.54 J.
- + and −: E_pot negative, you need work to separate them.
- (exam 19/19) 4000 V/m, 5 cm: 200 V. 5 nC, 2·10^4 V/m, 3 cm: 3·10^-6 J. Electron 2000 V: 3.204·10^-16 J; 4600 V: 7.37·10^-16 J (e = 1.602·10^-19 C). 2 times 5 µC, 20 -> 50 cm: 0.674 J. 2 times 1 µC at 0.1 m: E_pot 0.0899 J. 13 µC, 230 V: 2.99·10^-3 J.
- Guess game Blitz: kWh = Q·U/(3.6·10^6): 10 C, 500 Mio. V: 1389; 5 C, 100 Mio.: 139; 2 C, 500 Mio.: 278 kWh. A household needs 10 to 15 kWh per day.
- (16-1 explain) Probeladung: small, so its own field is neglected. Feldlinie: its Tangente shows the direction of the field, the density the Betrag of E.
- (10-1 step exercise) F1r1 = F2(l − r1) for l: divide by F2, then plus r1: l = F1r1/F2 + r1 (2 steps; expanding first needs 3).
- (09-2 trainer, day 14, complete) 6 µC, 500 V: 0.003 J. Electron 4400 V: 7.049·10^-16 J. 2 times 1 µC, 10 -> 50 cm: 0.0719 J.

## 18-1 Ampèresches Gesetz: Draht, Solenoid, Toroid (10 scenes, day 14)
- Ampèresches Gesetz: walk a closed way in thought and add up the field along it = Strom through the enclosed area: ∮H·ds = I. For the Flussdichte B: ∮B·ds = μ0·I. The way may have any form but must be geschlossen. Only the Strom through the area counts: 3 A inside, 8 A outside -> 3 A. Opposite currents cancel: 5 A up and 5 A down -> 0.
- Recipe: choose the way, count the Strom, solve. Good way: field equally strong everywhere on it and pointing along it; then integral = field · length of way.
- Langer gerader Draht: field makes circles round the wire, so take a circle with the wire in the middle: H·2πr = I -> H = I/(2πr), unit A/m. Double distance: half H (1/r); 3 times: a third. r = I/(2πH). 50 A, 5 cm: 159.15 A/m; 10 A, 2 cm: 79.6; 30 A, 4 cm: 119.4; 20 A and 50 A/m: r = 0.064 m; 62.8 A and 100 A/m: 10 cm.
- Flussdichte in Luft: B = μ0·H, μ0 ≈ 1.257·10^-6 N/A². Draht in one step: B = μ0I/(2πr). 200 A, 20 cm: 200 µT; 100 A, 0.5 m: 40 µT. Erdfeld about 50 µT (reached by the 200 A wire at 80 cm).
- Lange Zylinderspule (Solenoid): way = rectangle, only the side inside counts, the Strom goes through N times: H = N·I/L. N·I = Durchflutung. Inside the field is homogen (same strength and direction everywhere). Diameter does not matter. 3N -> 3H, 3L -> H/3; N and L both double: H same. 200 Windungen, 1 A, 0.2 m: 1000 A/m; 600, 1.5 A, 0.3 m: 3000 A/m.
- Ringspule (Toroid): way = circle in the middle of the ring, each Windung goes through once: H = N·I/(2πr), r = mittlerer Radius. The Umfang 2πr takes the role of L. Only valid if the ring is narrow compared with r; inside edge stronger than outside (8 and 12 cm: 1.5 times). r = NI/(2πH): 300, 0.4 A, 600 A/m: 0.032 m; 500, 0.2 A, 1000 A/m: 1.6 cm. 600, 0.5 A, 0.1 m: 477.5 A/m; 400, 0.6 A, 8 cm: 477 A/m.
- Needed Strom for a given B, two steps: H = B/μ0 (Luft), then Spule I = H·L/N, Ring I = H·2πr/N. 2 mT -> 1591 A/m; N=400, L=0.2 m: 0.80 A; Ring N=500, r=0.1 m: 2.0 A. 3 mT, N=1000, 0.5 m: 1.19 A; 5 mT, N=800, 0.4 m: 2.0 A. Double N: half the Strom.
- Spule in one step: B = μ0NI/L, L = μ0NI/B. 1000 A/m -> 1.26 mT. N=300, L=0.2 m, 2 A: 3.77 mT. Double B needs double I.
- Material in the core: B = μ0·μr·H. μr = relative Permeabilität (Luft about 1, iron can be over 5000). Iron core: H stays (only from Strom, Windungen, length), B gets much bigger. H = 200 A/m, μr = 2000: 0.50 T.
- (exam 15/16) Draht 34 A, 16 cm: 33.8 A/m; 39 A, 12 cm: 65.0 µT; Spule 300, 20 cm, 0.3 A: 0.566 mT.
- (21-2 explain, day 14) Lorentztransformation = Umrechnung zwischen Inertialsystemen: x' = γ(x − vt), t' = γ(t − vx/c²).
- (10-2 grid, day 14) Schwerpunkt r_S = Σ(m·r)/Σm: 2 kg (−4|−4), 1 kg (−1|−1) -> (−3|−3).
## 33-1 Richtungsfeld, Lösungen erkennen, Euler-Schritte (8 scenes, day 14)
- DGL y' = f(x, y) gives in each point (x0, y0) a number: f(x0, y0) = Steigung of the Lösungskurve through this point. Just put in. y'=y−x: (1,2) -> 1, (−4,2) -> 6. y'=2−xy at (−1,3): 5. y'=x²−3y at (−2,1): 4−3 = 1 ((−2)² is positive).
- Linienelement = short Strichlein with this Steigung, a piece of the Tangente, touches the Lösungskurve. Drawn short because the Steigung holds only for this point. All Linienelemente together = Richtungsfeld. A curve that always follows the arrows is a solution.
- Isokline = curve on which all Linienelemente have the same Steigung c. Method: set f(x,y) = c, solve for y. Waagrecht: c = 0. y'=y−x: c=0 -> y=x; points (0,2),(1,3),(4,6) are on the Isokline c=2. y'=2x−y+1, waagrecht: y=2x+1. y'=2x+4y, c=8: y=(8−2x)/4. y'=x−2y, c=4: y=x/2−2. y'=3x+2y, c=6: y=3−3x/2.
- Isoklinen need not be straight: y'=x²−y -> y=x²−c, Parabeln open upwards. y'=x²+y², c>0 -> circles round the Ursprung, radius √c.
- Isokline is NOT a Lösungskurve: the Strichlein on it are equally steep but mostly do not point along it.
- Test a solution: put y and y' in, both sides must be equal for ALL x. y=x+1 solves y'=y−x (1 = 1). y=x² does not (x=1: 2 and 0). y=2x+2 solves y'=y−2x (2 = 2).
- y'>0 in a region: all solutions wachsen there; y'<0: they fallen.
- Find a line that fits: left its Steigung m, right put y=mx+n in; x must fall away, then solve for n. y=x+n in y'=y−x+5: 1=n+5, n=−4. y'=y−x−2: n=3. y=2x+n in y'=y−2x+6: 2=n+6, n=−4. y=mx+1 in y'=y−3x+2: m=3.
- Euler step: y_(k+1) = y_k + h·f(x_k, y_k), x_(k+1) = x_k + h. h = Schrittweite. Walk h straight along the Linienelement; Steigung from the LEFT end of the step. y'=y−x, start (0,2), h=0.5: (0.5; 3), then f=2.5, (1; 4.25). y'=x+2y, start (0,1), h=0.1: 1.2, then 1.45.
- Backwards: Steigung = (y_new − y_old)/h: (1,4) to (1.2; 3.4) -> −3.
- Polygonzug = Euler points joined by Strecken. Only a Näherung, because the Steigung is held constant during a step while the real curve bends. Exact through (0,2): y=x+1+e^x, at x=1: 2+e ≈ 4.72, Euler 4.25, Fehler 0.47. Curve bending upwards: Euler lies below.
- Smaller h with more steps = more exact, more work. Konvergenzordnung 1: Fehler shrinks about like h (half h, about half Fehler).
- Draw a Richtungsfeld: choose Gitterpunkte, put them into f, draw short Strichlein with that Steigung. (DGL erster Ordnung: y' = f(x, y).)
- (33-1 guess game and exam 19/19, day 14) Euler for y'=a·y: every step multiplies by (1+a·h). y'=0.5y, y(0)=60, h=0.5, 3 steps: 60·1.25³=117.2 (exact 127); y'=0.2y, 120, h=0.5: 159.7 (exact 162): Euler lies behind the steeper growing curve. y'=−0.2y, 20, h=1: 20·0.8³=10.24 (exact 11): Euler falls a bit too fast. y'=y, y(0)=1, h=0.5, two steps: 2.25 (exact e).
- More exam values: isoklines of y'=x²−2y: y=x²/2−c/2 (Parabeln open upwards). y'=−x−3y, c=−1: y=(1−x)/3. y'=y−x+3: n=−2; y'=y−x−4: n=5. One matching point is not enough for a solution, it must fit everywhere.
- (33-1 trainer, D15, complete) y'=−2x−y, (−2,2), h=0.5: f=2, y1=3. y'=x+2y, c=2: y=(2−x)/2. y'=x+y, y(0)=−2, h=1: −4, then −7.

## 23-1 Schwarzer Körper: Wien und Stefan-Boltzmann (10 scenes, day 15)
- Glowing iron bar when heated: first dunkelrot, then gelblich-weiss, finally bläulich-weiss. Never green or pure violet, because many Wellenlängen shine together. Higher T -> Strahlungsmaximum moves to kürzere Wellenlängen. Bläulich-weisser Stern is hotter than a rötlicher.
- Schwarzer Körper: absorbs all Strahlung that hits it, reflects nothing, lets nothing through. Its own Strahlung depends only on temperature, not on Material or Oberfläche (iron and ceramic Hohlraum at 1200 K radiate the same). Schwarz does not mean dark: hot enough, it shines brightly. Stars radiate almost like schwarze Körper.
- Hohlraumstrahler = box with a small hole, approximates a schwarzer Körper: light that falls in is thrown to and fro inside and almost completely swallowed.
- Wiensches Verschiebungsgesetz: λ_max = b/T, b = 2.898·10^-3 m K; λ_max·T = b. T in KELVIN, λ in metres. λ_max = Wellenlänge with the most Strahlung (the peak; on both sides there is also Strahlung, only less). Sun 5770 K -> 5.0·10^-7 m = 500 nm. 2415 K -> 1200 nm. (nm = 10^-9 m, µm = 10^-6 m; b = 2898 µm K, handy: 483 K oven -> 6 µm.)
- Backwards: T = b/λ_max (times T, then divide by λ_max). 966 nm -> 3000 K. T and λ_max umgekehrt proportional: three times T -> a third of λ_max; 4000 K/724 nm, other star 181 nm -> 4 times as hot, 16000 K.
- Graph Intensität against λ: cooler star: maximum further right and whole curve lower.
- Stefan-Boltzmann-Gesetz: P = σ·A·T^4, σ = 5.67·10^-8 W m^-2 K^-4. Per area: P/A = σT^4 (300 K: about 459 W/m²). °C first +273. 2 m², 300 K -> 919 W; 0.1 m², 600 K -> 735 W; 0.05 m², 127 °C (400 K) -> 73 W.
- Ratios: P2/P1 = (A2/A1)·(T2/T1)^4. T doubled -> 16 times, tripled -> 81; 400->600 K: 1.5^4 = 5.06. Spheres: area grows with r² (3 r -> 9 A). 3 r and half T: 9/16; 4 r and half T: 16/16 = 1.
- T wanted: T = fourth root of P/(σA); type "hoch 0,25" or press the root key twice. 919 W, 2 m² -> T^4 = 8.1·10^9 -> 300 K; 3544 W, 1 m² -> 500 K. 16 times the power -> only 2 times as hot.
- Emissionsgrad ε = share of the Schwarzkörperstrahlung a real (grauer) Körper gives off, between 0 and 1, schwarzer Körper 1. P = ε·σ·A·T^4. ε is a simple factor, no fourth power. 0.8·919 = 735 W; 0.6·459 = 275 W; 200 W against 800 W -> ε = 0.25. ε = 0.5 but twice as hot as the black one: 0.5·16 = 8 times.
- Both laws: Wien gives T from λ_max, then σT^4. 580 nm -> 4997 K -> 3.53·10^7 W/m² = 35.3 MW/m² (1 MW = 10^6 W). 483 nm -> 6000 K -> 73.5 MW/m². Three times shorter λ_max, same size -> 81 times. 16 times per m² -> twice as hot -> λ_max half (900 -> 450 nm).
- Human (about 310 K): maximum at about 9.4 µm, in the Infrarot; sichtbares Licht about 0.4 to 0.8 µm. So Wärmebildkameras work in the Infrarot.
- (23-1, exercise) With surroundings at T_0: P = σA(T^4 − T_0^4); T_0 = fourth root of (T^4 − P/(σA)). A = P/(σT^4). The opposite of "hoch 4" is the vierte Wurzel. Verschiebungsgesetz: Wilhelm Wien (exam sentence said 1893, I answered True and it counted right).
## 31-1 Euler-Verfahren: Schritt für Schritt zur Näherungslösung (8 scenes, day 15)
- Iterationsformel: y_(k+1) = y_k + h·f(x_k, y_k) = alter Wert plus Schrittweite mal Steigung. Belongs to x_(k+1); x_k = x_0 + k·h (x_0=2, h=0.1 -> x_3=2.3).
- Where from: in the DGL y'=f(x,y) the Differenzialquotient (= Ableitung) y'(x_k) is replaced by the Differenzenquotient (y_(k+1) − y_k)/h, for small h y' ≈ Δy/h; set equal to f(x_k,y_k), solve for y_(k+1). Estimate: y(1)=2.0, y(1.2)=2.5 -> y'(1) ≈ 2.5.
- Needed: DGL, Schrittweite h and Anfangswert y_0. Without the Anfangswert there is no point for the first Steigung.
- Steigung is always taken at the START of the step (from x=1 to 1.5: at x=1); the value at the end is not known yet. The result is put in again for the next step.
- Examples: y'=y, (0|1), h=0.5: 1.5; 2.25. (0|4): 6; 9. y'=2y, (0|3), h=0.1: 3.6. y'=x+y, y(0)=1, h=0.1: 1.1; 1.22. y'=x−y, y(0)=2, h=0.5: 1; 0.75. y'=−2y, y_0=5, h=0.1: 4.
- y'=y, y(0)=1 at x=1: h=0.5 -> 2.25; h=0.25 -> 1.25^4 ≈ 2.441; h=0.2 -> 1.2^5 ≈ 2.49; exact e ≈ 2.718. Always too small, because the Steigung grows during each step but Euler holds it fixed.
- Smaller h: better Näherung, more Aufwand. Number of steps = length : h (0 to 2, h=0.1: 20; 1 to 4, h=0.25: 12). Half h = twice as many steps. Done with a Tabellenkalkulation, one row per step.
- Points joined by straight Strecken = Polygonzug. Other names: eulersches Polygonzugverfahren, Euler-Cauchy-Verfahren. Only a Näherung: during a step the Steigung is treated as konstant.
- Linear: y' = s − q·y -> y_(k+1) = (1 − h·q)·y_k + h·s. y'=2−y, y_0=0, h=0.4: 0.6y_k+0.8: 0.8; 1.28. y'=6−2y, y_0=1, h=0.1: 0.8y_k+0.6: 1.4; 1.72. y'=5−3y, h=0.2: a=0.4, b=1.
- Not linear works too, put the new value in everywhere: f'=0.1(1−f/50)f, f_0=10, h=1: 10.8; 11.647. f'=0.2(1−f/100)f, 50 -> 55. f'=0.4(1−f/200)f, 50 -> 65. y'=y², y_0=1, h=0.1: 1.1; 1.221.
- Konvergenzordnung 1: Fehler sinks about like h (half h -> half Fehler; h 0.2 -> 0.05, Fehler 0.12 -> 0.03). Euler is the simplest method, but rather inexact. Better: verbessertes Euler-Verfahren, Runge-Kutta-Verfahren (several Steigungen per step).
- (31-1, Remember card) Anfangswertproblem: y'=f(x,y) with y(x_0)=y_0. Gitterpunkte x_k = x_0 + k·h. Steigung at the linker Rand of the Teilintervall. More names: Euler-vorwärts-Verfahren, Methode der kleinen Schritte.
- (31-1 exam 19/19 + exercise + trainer 3/3, day 15; complete) General for a linear DGL: y_(i+1) = (1−hq)·y_i + hs. y'=y grows: Euler lags behind the steeper curve (y'=0.3y, 100, h=0.5, 3 steps: 100·1.15³=152.1, exact 156.8). y'=−0.4y, 160: 160·0.8³=81.9 (exact 87.8): Euler falls a bit too fast. Logistic f'=0.5(1−f/100)f, f_0=4, h=2: 7.84; 15.065. y'=x+2, y(1)=4, h=0.4 -> 5.2. v'=9.81, v(0)=0, h=1 s -> v(2 s)=19.62 m/s. Smaller step = more Rechenaufwand. Euler not order 2.
- (36-1 repetition, D15, 3 of 3) Do not stop at the variance: s = √s². 12,12,20,20 -> variance 16, s=4; 5,5,15,15 -> s=5.
## 38-1 Die beste Gerade durch Messpunkte: Methode der kleinsten Quadrate (10 scenes, day 15; exam still open)
- Residuum r_i = y_i − ŷ_i = gemessen minus berechnet (senkrechte Abweichung). + = point above the line, − = below. ŷ=2x+1: (3|8) -> 8−7=1; (4|6) -> −3. ŷ=10−2x, (3|6.5) -> 2.5.
- Plain sum of residuals is no good measure: plus and minus cancel (5,−5,3,−3 -> 0; A 4,−4 sum 0 looks better than B 1,1 sum 2, but B fits better). Every line through the point of the means has Residuensumme 0, however steep. The best one also has sum 0, but "sum 0" does not prove best.
- Methode der kleinsten Quadrate: the line with the smallest Summe der quadrierten Residuen Σ(y_i − a − b·x_i)². Squares never negative; twice as far counts 4 times, 3 times as far 9 times. ŷ=x+1, (1|3),(2|3),(3|2): 1,0,−2 -> 5. ŷ=2x, (1|3),(2|4),(3|3): 1,0,−3 -> 10. Residuals 2,−1,−1 -> 6.
- Regressionsgerade ŷ = a + b·x. Steps: 1. x̄, ȳ. 2. Steigung b = Σ(x_i−x̄)(y_i−ȳ) / Σ(x_i−x̄)² (below only the x squares). 3. Achsenabschnitt a = ȳ − b·x̄ (watch double minus). 4. predict: put x in.
- Examples: (1|1),(2|3),(3|2): b=1/2, a=1. (1|2),(2|4),(3|9): b=7/2=3.5, a=−2. (0|1),(2|5),(4|3): b=4/8=0.5. b=−1.5, (4|8): a=14.
- Sign of b = sign of the Zähler (Nenner positive): Zähler negative -> line falls.
- (x̄|ȳ) = Schwerpunkt; the Regressionsgerade always goes through it. ŷ=3+2x, x̄=5 -> ȳ=13.
- Prediction: x̄=3, ȳ=10, 20/10 -> ŷ=4+2x, x=5: 14. x̄=4, ȳ=9, 6/12 -> 7+0.5x, x=10: 12. x̄=5, ȳ=20, −30/10 -> 35−3x, x=7: 14.
- Careful outside the Messbereich (far from x̄ unsicher): Kriegsschiffe (100 to 240 m long) a≈−8.6: ship of length 0 would be −8.6 m wide, senseless, though the model fits inside the data. Children 2-10 years ŷ=77+6x: at 40 years 317 cm.
- Why the formulas: S(a,b) is a trough open upwards; at the lowest point each derivative is 0. S(a)=2a²−8a+11: S'=4a−8=0 -> a=2. 5a²−30a+50 -> 3. 4a²−20a+30 -> 2.5. Derive after a only, b fixed = partielle Ableitung. Both set to 0 = Normalgleichungen; their solution gives a and b (geschlossene Lösung).
- History: Legendre (French) published first, 1805, name "Méthode des moindres carrés". Gauss used it already 1801 for the Bahn of the Kleinplanet Ceres (discovered by Piazzi), published 1809.
- Drawback: not robust, anfällig für Ausreisser (squares weigh big deviations strongly). A point far from x̄ has big Hebelwirkung; at x=x̄ it does not change the slope. Six Sektpreise: b≈−0.98; typing 70 € for 10 € gives +0.10 (sign flips). Do: check if Messfehler; if yes remove and compute again. Not ignore, not delete the others.
- (18-1 explain, day 15) Durchflutungsgesetz = another name for Ampèresches Gesetz. μr: factor of the material; Vakuum exactly 1, Luft just above 1, Eisen partly over 5000.
- (38-1 exercise and exam, day 16) Order of the work: 1. x̄, ȳ; 2. Σ(x_i−x̄)(y_i−ȳ); 3. Σ(x_i−x̄)²; 4. b = quotient (product sum on top, x squares below, Streuung von x unten); 5. a = ȳ − b·x̄, because the line goes through the Schwerpunkt. Wrong: a = ȳ (only if x̄ = 0); Σx_i² instead of Σ(x_i−x̄)² (first subtract the mean, then square); fraction upside down.
- Worked: (1|8),(2|12),(3|13),(4|16),(5|16): x̄=3, ȳ=13, 20/10=2, a=7 -> ŷ=7+2x. (1|23),(2|20),(3|13),(4|12),(5|7): x̄=3, ȳ=15, −40/10=−4, a=15−(−4)·3=27 -> ŷ=27−4x. x̄=2, ȳ=10, 60/20: b=3, a=4, x=5 -> 19.
- (07-3 review, day 16) Ball elastic against a fixed wall without friction: only the perpendicular component turns round, Δp = 2·m·v⊥ (0.5 kg, 6 m/s ⊥, 2 m/s parallel: 6 kg·m/s). Two unelastic equal speeds, unequal masses: slide on in the direction of the heavier.

## 41-1 Kapitalisierungsplan: regelmässig sparen (9 scenes, day 16)
- Zins i, Zinsfaktor q = 1+i (3 % -> 1,03; q=1,0125 -> i=1,25 %). One year: Guthaben·q; n years without payments: K·q^n (4000, 2 %, 3 years: 4244,83).
- Rente = regular equal payments. Nachschüssig = paid at the END of each period; vorschüssig = at the BEGINNING.
- Table (nachschüssig), each row: new = old·q + Einzahlung. Zins of the year = old·i. The last payment brings no Zins. 1000 Fr., 5 %: 1000; 2050; 3152,50. 6000 at 4 % + 700 -> 6940. Error: (old+Einzahlung)·q gives Zins on the new payment too early.
- Endwert E = value of all payments at the end of the Laufzeit: E = r·(q^n − 1)/(q − 1); r Rate, n number of payments, q−1 = i. 500, 3 %, 4: 2091,81. 1200, 2 %, 10: 13139,67.
- Zins part = E − n·r (8·900, E=7724,67 -> 524,67). At 0 % the formula fails (denominator 0): E = n·r (5·400=2000).
- Where it comes from: E = r + rq + rq² + … + rq^(n−1), last rate first (no Zins), drittletzte = rq², first rate = rq^(n−1) (n=6: q^5). Multiply by q, subtract: qE − E = rq^n − r (the middle falls away) -> E(q−1) = r(q^n−1) -> divide by q−1. Check r=1,q=2,n=4: 1+2+4+8=15. 1+3+9+27+81: q=3, n=5: 242/2=121.
- Vorschüssig: each payment lies one year longer: E_vor = q·E_nach = r·q·(q^n−1)/(q−1). 3152,50·1,05=3310,13. 500, 3 %, 4: 2154,57. Backwards E_nach = E_vor/q (8320/1,04=8000).
- Rate wanted: r = E·(q−1)/(q^n−1). 6000 in 4 years, 3 %: 1434,16 (without Zins 1500). 15000, 6 years, 2 %: 2377,89. Higher Zins -> smaller rate. Double time -> less than half the rate.
- Barwert B = value of all payments at the START: B = E/q^n = r·(q^n−1)/(q^n(q−1)) (nachschüssig). = capital needed today to pay out the Rente. 2000, 4 years, 3 %: 7434,20. E=12000, 5 years, 3 %: 10351,31. With positive Zins B < E and B < n·r (10·1000 at 3 %: about 8530), because the rest keeps earning Zins.
- (41-1 exam 19/19 + guess exercise 3/3, day 16) Long times show Zinseszins: 1800 for 40 years at 3 % -> 135 722 (paid in only 72 000). 3300, 40, 2 % -> 199 327. 2400 vorschüssig, 10 years, 4 % -> 29 967,24. Rate for 22 000 in 8 years at 4 %: 2387,61; 10 000 in 5 years at 2 %: 1921,58.
- (31-1 explain, day 16) Differenzengleichung = equation between y_(k+1) and y_k; comes from the DGL when the Ableitung is replaced by Differenzen. Schrittweite h = distance between two neighbouring x values, x_(k+1) = x_k + h.
- (day 16 review) Lightning 2 C at 36 million V: W=QU=7,2·10^7 J = 20 kWh (1 kWh = 3,6·10^6 J). F = −∇E_pot: force points where E_pot falls.
- (41-1 trainer 3 of 3, day 16; complete) 1900 nachschüssig, 9 years, 2 %: 18 533,79. Rate for 32 000 in 5 years at 4 %: 5908,07. Barwert of 6500 a year for 11 years at 3 %: 60 142,06.

## 41-2 Tilgungsplan: Schulden zurückzahlen (12 scenes, day 16)
- Tilgungsplan, columns: Jahr, Restschuld, Zins, Tilgung, Annuität. Tilgung = part that makes the debt smaller; Annuität = whole payment of one year. Always: Annuität = Zins + Tilgung; new Restschuld = old Restschuld − Tilgung; Zins = Restschuld at the START of the year · i. 10000 at 4 %, pays 2400: Zins 400, Tilgung 2000 -> 8000.
- Symbols: S_0 Kreditbetrag, q = 1+i, n Laufzeit in years, R Annuität, T Tilgung, t years passed.
- Ratentilgung: Tilgung T = S_0/n the same each year. Restschuld falls -> Zins falls -> Annuität falls (Zinssatz stays the same). 100000, 3 %, 5 years: T=20000; year 1 pays 23000; year 3 (Restschuld 60000) 21800. 80000, 8 years, 5 %: first year 10000+4000 = 14000.
- Annuitätentilgung: payment the same each year: R = S_0·q^n·i/(q^n − 1). 20000, 3 %, 5: 4367,09. 100000, 3 %, 5: 21835,46. 50000, 4 %, 10: 6164,55. Quick check: R must be more than S_0/n (30000 in 6 years: more than 5000; 5537,93 fits, 4900 impossible).
- Where R comes from: two accounts. (1) debt grows as if never paid: S_0·q^n (10000, 5 %, 4 years: 12155,06). (2) Raten collect with Zins: E = R + Rq + … + Rq^(n−1); last Rate no Zins, first grows n−1 years (of 5 Raten the second grows 3 years). Times q, subtract E: almost the same terms fall away -> E(q−1) = R(q^n−1) -> E = R(q^n−1)/(q−1). After the last Rate the debt is fully paid, so both are equal: S_0·q^n = R(q^n−1)/(q−1) -> R = S_0·q^n(q−1)/(q^n−1), and q−1 = i.
- Rows of an Annuitätenplan: Zins = Restschuld·i, Tilgung = R − Zins, subtract. 100000, 3 %: year 1 Zins 3000, Tilgung 18835,46, Rest 81164,54; year 2 Zins 2434,94, Tilgung 19400,52. Zins falls by exactly as much as Tilgung rises. 40000, 5 %, R 6000 -> 36000 after year 1.
- Tilgung grows with factor q: T_t = T_1·q^(t−1) (exponent t−1!). 5000 at 4 %, year 4: 5000·1,04^3 = 5624,32.
- Anfängliche Tilgung in % of the Kredit = R/S_0 − i (5000 on 100000 = 5 %, at 2 % Zins -> 3 %). Backwards R = S_0·(i + Tilgung): 250000·(1,5 %+2,5 %) = 10000.
- Restschuld after t years without the table: S_t = S_0·(q^n − q^t)/(q^n − 1); n = whole Laufzeit, t = years passed. 20000, 3 %, 5, t=3: 8356,29. 60000, 5 %, 10, t=5: 33641 (after half the time more than half still open).
- Control: for t = n the Zähler is 0; in the last row Tilgung = Restschuld at the start of that year; all Tilgungen together = Kreditbetrag.
- Fälligkeitsdarlehen: during the Laufzeit only Zins, no Tilgung, at the end the whole debt at once. Zins total = S_0·i·n: 50000, 2 %, 4 years: 4000.
- Total Zins: Annuitätentilgung n·R − S_0 (5·21835,46 − 100000 = about 9177). Ratentilgung S_0·(n+1)/2·i (sum of the Restschulden times i): 100000·3·0,03 = 9000; 90000, 4 %, 9 years: 18000. Ratentilgung costs less Zins, because the debt falls faster at the start; Annuitätentilgung costs more but the payment is constant and easy to plan. Picture: columns, left (Raten) the Tilgung part stays equal, right (Annuität) the whole column.
- (added from exercises, 41-2) R is at the start almost only Zins, at the end almost only Tilgung. R = S_0/n is wrong because the Zinsen are missing. The trick "times q, subtract" works for every geometrische Summe.

## 42-1 Sterbetafel und Erlebensfallversicherung (scenes 1-2 of 10, day 16; NOT finished)
- Goal of the block: get l_x, d_x, p_x, q_x and _kp_x from a Sterbetafel (p_x, q_x, _kp_x come later). Opening question: why pay today less than 10 000 Fr. for 10 000 Fr. in 3 years, and even less than with a Sparkonto? (answer not yet given)
- Sterbetafel: describes how an imagined group gets smaller year by year. Start usually l_0 = 100 000 or 1 000 000 Neugeborene.
- l_x = number of persons who reach age x. d_x = number who die between age x and x+1: d_x = l_x − l_(x+1). It is a number, not a probability.
- So l_(x+1) = l_x − d_x: l_70 = 72 500, d_70 = 1900 -> l_71 = 70 600. Men: l_60 = 83 586, l_61 = 82 294, d_60 = 1292.
- Periodensterbetafel: a short period is observed (here 1990 to 1992) and the deaths at all ages are counted at the same time; one does not follow one Jahrgang for a hundred years. The 80-year-olds counted are other people than the 20-year-olds.
- Values are estimates, they vary and change, e.g. because the Lebenserwartung rises; so tables are made anew again and again. An old table is too inexact for today's Rentenverträge because people now live longer on average.

### 42-1 continued: scenes 3-10 (day 17, story finished)
- p_x = l_(x+1)/l_x = probability to survive the next year. q_x = d_x/l_x = 1 − p_x = probability to die in this year. One of both happens: p_x + q_x = 1. d_x is a number of persons, p_x and q_x are probabilities. Men: p_60 = 82294/83586 = 0,9845, q_60 = 1292/83586 = 0,01546; p_50 = 91350/91899 = 0,994026. 600 of 40000 die: q = 0,015. Deaths in a group = number · q: 2000 persons, p = 0,985 -> 30.
- Several years: _kp_x = l_(x+k)/l_x = share of the x-year-olds who reach x+k (top: those still alive at the end, bottom: today's group). Year by year: multiply, because every single year must be survived: _kp_x = p_x·p_(x+1)·…·p_(x+k−1). 0,98·0,97·0,96 = 0,9126. 88200/90000 = 0,98 holds for all 5 years together, not for one year. Age 55, 8 years: l_63/l_55.
- Dying within k years is the opposite: _kq_x = 1 − _kp_x = (l_x − l_(x+k))/l_x. 80000 -> 76000: 0,05. With p's: 1 − 0,98·0,97 (NOT 0,02·0,03, that would be dying twice).
- Erlebensfallversicherung: pays only if the person is still alive at the end of the Laufzeit; if he dies before, nothing (heirs get nothing, no money back). The customer pays once at the start: the Einmaleinlage.
- Äquivalenzprinzip: Barwert der Einzahlungen = Barwert der Leistungen. Barwert = value calculated back to today. Abzinsfaktor v = 1/(1+i) goes back one year, v^n goes back n years.
- Einmaleinlage = C · v^n · _np_x = C · v^n · l_(x+n)/l_x (C = Kapital). 1 year, 10000, age 60, 3 %: 9558,67. 5000, p 0,98, 2 %: 4803,92. 8000, 0,95, 4 %: 7307,69. 3 years, l_63 = 79400: 8693,11. 50000, 10 years, 2 %, l_50 = 92000, l_60 = 84640: 0,92 -> 37736.
- Cheaper than a Sparkonto (10000/1,03^3 = 9151,42 = reiner Barwert C·v^n), because the survival probability (under 1) is multiplied: who dies early gets nothing, that benefits the survivors (the dead help pay). Einmaleinlage = Barwert · survival probability: 9000·0,9 = 8100.
- Smaller Einmaleinlage: higher Zins (v smaller), longer Laufzeit (v^n and _np_x both sink), higher age (_np_x smaller). 40-year-old pays more than 80-year-old.
- (added from the guess exercise, 42-1) Reference group = only the people who already reached the first age: l_65 = 87000, l_85 = 55000 of 100000 born: a 65-year-old dies before 85 with (87000−55000)/87000 = 36,8 %. Two reasons why it is cheaper today: the money earns Zins until then, and not all are still alive. 50000 in 20 years, 97500 -> 84100, 2,5 %: 26320. 200000 in 15 years, 97400 -> 85800, 2 %: 130905.
- (42-1 exam 19/19 + trainer 3/3, day 17; COMPLETE) _10q_60 = (83586−65781)/83586 = 0,213. 20000, 1 year, 91000 -> 90600, 5 %: 18963,89. 60000, 3 years, 85000 -> 80300, 4 %: 50390,41. 20000, 2 years, 2 %, _2p = 0,99: 19031,14. 25000, 1 year, 88000 -> 86300, 4 %: 23574,08. 30000, 3 years, 93000 -> 90400, 3 %: 26686,71. _3p_60 is NOT 3·p_60. Periodensterbetafel = mortality by age of people living in the same short period.
- (day 17 reviews) Wrench 35 cm, 120 N: M = 42 Nm; 80 Nm with 200 N: 40 cm. W = 240 J, 8 m, 60°: F = W/(s·cosφ) = 60 N. Flatter rope (30° instead of 60°) = more work, because cos is bigger.

## 42-2 Todesfallversicherung und gemischte Versicherung (7 scenes, day 17, story finished; exam still open)
- Todesfallversicherung: pays the heirs a fixed amount C if the insured person dies during the Laufzeit. In the model it is always paid at the END of the year of death. Death between x+k and x+k+1 -> paid after k+1 years, factor v^(k+1), v = 1/(1+i). Every year of death has its own factor. Age 40: death in the 2nd year -> paid at 42, v²; between 42 and 43 -> v³; 4th insurance year -> after 4 years. 60000 at 3 %, death in the 2nd year: 60000/1,03² = 56556.
- Probability that someone who is x TODAY dies between x+k and x+k+1 = d_(x+k)/l_x (= _kp_x · q_(x+k)): divide by today's group l_x, not by l_(x+k). d_(x+k)/l_(x+k) is q_(x+k) = for a person who is already x+k. d_41/l_40 = 250/97000 = 0,002577. l_50 = 90000, d_53 = 540: 0,006 (not by l_53 = 88000).
- 1 year: C · d_x/l_x · v = C·q_x·v. 100000, 200/97000, 2 %: 202,14. 200000, q 0,004, 2 %: 784,31. Backwards without Zins: 500/50000 = 0,01 = q. Cheap at 40 because q_x is small; q_x grows with age, so it gets dearer.
- n years: add one Summand per year of death: Einmaleinlage = C · Σ(k=0 to n−1) v^(k+1) · d_(x+k)/l_x. 2 years: 202,14 + 100000·250/97000/1,02² (247,72) = 449,87. l_60 = 80000, d 800 and 880, 50000, 3 %: 485,44 + 518,43 = 1004. 5 -> 6 years: exactly one Summand more, with v^6·d_(x+5)/l_x. Higher Zinssatz: all factors smaller, Einmaleinlage sinks.
- Gemischte Versicherung = pays at death during the Laufzeit OR to the person himself if alive at the end. Einmaleinlage = Todesfallteil + Erlebensfallteil (C·v^n·l_(x+n)/l_x); short A_(x:n) = _nA_x + _nE_x. First find l_(x+n) = l_x − all d: l_42 = 97000−200−250 = 96550 -> Erlebensfallteil 95670,98, plus 449,87. l_50 = 90000, d 450 and 550: _2p_50 = 89000/90000 = 0,9889. 1200 + 40000·0,9·0,95 = 35400.
- Much dearer than only Todesfall, because it pays for sure, only the time is random. Still less than C, because the money comes later and is abgezinst. 1 year: C·v·(q_x + p_x) = C·v, age does not matter (30 and 80 years: the same). 20000, 2 %: 19607,84. 30000, 5 %: 28571,43. With 0 % Zins it costs exactly C.
- Where the money comes from: all insured pay in; who does not die helps to pay = gegenseitige Deckung (Todesfall: the survivors finance the payments; the opposite of the Erlebensfall).
- Nettoprämie = covers only the expected Leistungen (follows from Sterbetafel and Zins). Bruttoprämie = Nettoprämie + Verwaltungskosten + Sicherheitszuschläge; this is what the customer pays, so an offer is higher than the calculated price.
- For Todesfallprodukte insurers set the Sterbewahrscheinlichkeiten a little higher than expected (vorsichtige Tafeln): premium a bit higher, reserve for a bad year.
- (day 17 reviews) Wirkungslinie = Wirklinie; if it goes through the Drehpunkt, Hebelarm 0. Only the perpendicular distance counts: 0,10 m · 50 N = 5 Nm. U = E·s = 4000·0,05 = 200 V. H = 30/(2π·0,04) = 119,4 A/m.
- (42-2 guess exercise 3/3, exam 19/19 + trainer 3/3, day 17; COMPLETE) 1-year Prämie = C·q·v: small probability times big amount = surprisingly small premium. 350000, 3,6 of 1000, 1 %: 1248; 100000, 4 of 1000, 1,5 %: 394; 500000, 1,8 of 1000, 1 %: 891. 200000, 100/85000, 2 %: 230,68. 2 years, l 98000, d 400 and 850, 100000, 2 %: 1233,83. Age 40 (l_40 = 97000, d 200/250/300/350/400, l_45 = 95500), 100000, 2 %: Todesfall 3 years 741,31, 5 years 1448,15; Erlebensfallteil 5 years 89172,47; gemischt 90620,62. Gemischt 2 years, l 91000, d 400 and 1100, 60000, 1 %: 58820,35. Gemischt 1 year: only C·v (50000, 4 %: 48076,92; q_x is not needed). 85-year-old man, dies between 87 and 88: 2475/19738 = 0,125.
- (day 17 reviews, from 12:23) Wire 100 A, 0,5 m in air: B = µ0·I/(2πr) = 40 µT, a bit less than the Erdfeld (about 50 µT). Coil 600 turns, 0,3 m, 1,5 A: H = 3000 A/m; the diameter does not matter. Isokline of y' = 3x+2y for c = 6: y = 3 − 3x/2. Line y = mx+1 solves y' = y−3x+2: the x must drop out, m = 3. M = 0,40·150·sin60° = 52,0 Nm; half of the maximal torque at 30° (not 45°). Force across the path: W = 0. (1,5,1) is perpendicular to (2,−1,3), because the Skalarprodukt is 0; (−2,1,−3) is only the opposite direction. x ∈ I: x is an element of the set/interval I.
- (37-1 guess exercise) hours 1..5: tasks 5,4,8,3,10 -> r = 0,49; 2,5,3,7,8 -> 0,87; 2,6,3,4,5 -> 0,40.

## 43-1 Tagesrendite und mittlere Rendite (8 scenes, day 17)
- Volatilität = how strongly a share swings = Standardabweichung der Renditen pro Periode, NOT of the Kurse. Kurse in Fr. are not comparable (an expensive share moves more Fr.); a Rendite in % does not depend on the Kursniveau. 50->55 (+10 %) moves more than 500->520 (+4 %).
- Periode (Tag, Woche, Monat) can be chosen, but the result depends on it: always state it.
- Tagesrendite r = (K1 − K0)/K0, ·100 for %. Always divide by the OLD Kurs (Vortageskurs), not the Startkurs. 80->82: 2,5 %. 50->48: −4 %. Kurse 50; 51; 49,47: +2 %, −3 %. 40; 44; 41,80: second −5 %.
- n Kurse give n−1 Renditen (6 -> 5).
- Back to the Kurs: K1 = K0(1+r). 60, −5 % -> 57. 250, +4 % -> 260. Old Kurs: K0 = K1/(1+r): 90 after −10 % -> 100.
- Several changes: multiply the factors. 200·0,8·1,2 = 192. +10 % then −10 %: 1,1·0,9 = 0,99, 1 % below the old Kurs (the second % refers to another Kurs). After −50 % it needs +100 %.
- Logarithmische Änderung (Log-Rendite) = ln(K1/K0) = ln K1 − ln K0. 80->82: 0,0247 (relative 0,025). Small changes: almost equal; big jumps differ: 100->150: 0,405 against 0,5. Up and back (80->100->80): Log-Renditen sum exactly 0, the relative ones +25 % and −20 % sum to +5 %. Used e.g. in the Black-Scholes-Modell (values Optionen).
- Absolute Änderung = K1 − K0: says little for shares, but used for the Volatilität of Zinssätze.
- Mittlere Rendite r̄ = (1/n)·Σ r_i. 1,2; −0,8; 0,5; −1,5; 2,1: sum 1,5, :5 = 0,3 %. A day with 0 % counts too (2,−1,0,3 -> 1 %). Missing value: sum must be n·r̄ (4 days, mean 0,5; 1, −2, 0,5 -> fourth 2,5). Do not mix up sum and mean.
- Abweichung = Rendite − Mittelwert (minus = below the mean). 4,−1,3: mean 2, Abweichungen 2,−3,1. Their sum is ALWAYS 0 (check: 3,−1,−4,1 has sum −1 -> wrong). 5,1,−3: mean 1, last −4.
- (reviews day 17, 13:08) Iron core: B = µ0·µr·H = 1,257e-6·2000·200 = 0,50 T (without iron 0,25 mT). y'=x+2y, (0,1), h=0,1: y1=1,2, y2=1,45.
- (43-1 guess exercise 3/3) falls a %, then rises b %: K·(1−a)(1+b). 8000, −40 %, +40 %: 6720. 7000, −35 %, +35 %: 6142,50 (whole number 6143). 6000, −25 %, +35 %: 6075. After a loss you need more % gain to get back to the start. Block exam of 43-1 still open.
- (43-1 exam 18/18 and trainer 3/3, day 17/18; COMPLETE) 300->285: −5 %. 240->232,8: −3 %. 380, +3 % -> 391,4. 120, −2,5 % -> 117. Mean of 3; 2,5; −1; −2,5: 0,5 %. Monatsrenditen −5,9; 9,6; 2,3; −4,3; 4,5; 4,3: 1,75 %. Mean 1, Rendite −2 -> Abweichung −3.
- (review day 17) y'=y, y(0)=1, h=0,5: 1,5 then 2,25 at x=1. Angle 90° -> 20° with fixed lengths: Skalarprodukt grows (cos), Betrag of Kreuzprodukt sinks (sin). 50 N·0,3 m − 20 N·0,9 m = −3 Nm: turns im Uhrzeigersinn.

## 43-2 Varianz, Standardabweichung und Volatilität (scenes 1-4 of 9, day 18)
- Goal: Varianz and Standardabweichung of Renditen with n and with n−1. Volatilität = Standardabweichung der Renditen. Way: Mittelwert -> Abweichungen -> Quadrate -> Summe -> teilen -> Wurzel (last!).
- Why square: the Abweichungen always sum to 0 (plus and minus cancel). 2,−1,3,0,−2,4: mean 1, Abweichungen 1,−2,2,−1,−3,3; Quadrate 1,4,4,1,9,9, Summe 28.
- Varianz = mean squared Abweichung. Teiler n: 28/6 = 4,67. Stichprobe (also past Kurse): Teiler n−1: 28/5 = 5,6. Look in the task which is asked. Teiler n−1 always gives the bigger Varianz; with many values the difference is small. 1;−2;0,5;1,5;−1 (mean 0): 8,5/4 = 2,125. Quadratsumme 45, n=10: 45/9 = 5.
- Standardabweichung s = √Varianz; Varianz has the unit %², s again %. √5,6 = 2,37 % pro Monat (n: √4,67 = 2,16 %). √2,125 = 1,46. 2,6,4 Stichprobe: 8/2=4 -> 2 %. Varianz 4 against 36: s 3 times as big (2 and 6), not 9 times.
- Verschiebungssatz (Teiler n): s² = (1/n)Σr_i² − r̄² = mean of the squares minus square of the mean. 2,4,6,8: 30 − 25 = 5. Mean of squares 13, mean 3: 4. 1,3,5,7: 21 − 16 = 5.
### 43-2 continued: scenes 5-8 (day 18)
- Proof of the Verschiebungssatz: (r_i − r̄)² = r_i² − 2r̄·r_i + r̄²; sum each term, divide by n, pull fixed factors out (r̄ is the same in every Summand, does not depend on i). Middle: −2r̄·(1/n)Σr_i = −2r̄²; last: n·r̄²/n = r̄²; together −r̄².
- Volatilität pro Jahr (annualisiert): Monat ·√12, Tag ·√252 (252 Handelstage). Because with unabhängige Renditen the Varianzen add: 12 months = 12 times Varianz, s only √12 times: grows with the Wurzel of the time. 2,37 % -> 8,2 %; 5 % Monat -> 17,3 % (not 60); 1,5 % Tag -> 23,8 %. Backwards divide: 30 % Jahr : √252 (15,87) = 1,89 % Tag; Quartal: 24 % : √4 = 12 %.
- Volatilität measures only how strongly it swings, NOT the direction (Abweichungen squared: gains and losses count the same). Pro Jahr: under 10 % niedrig, over 30 % hoch, broad Aktien-ETFs (funds with hundreds of shares) about 12-20 %. 4,5,6 and −1,0,1: same Volatilität; the Mittelwert plays no role.
- Historische Volatilität = from past Kurse (Rückblick). Implizite Volatilität = from Optionspreise, the expected Schwankung (the value with which an Optionspreismodell hits the Marktpreis). VDAX-NEW belongs to the DAX (German), VIX to the S&P 500 (American). VIX rises = market expects stronger swings, not a fall.
### 43-2 end: scene 9 and Remember (story finished day 18; guess exercise and block exam still open)
- Limits: historische Volatilität looks back, is not constant (a shock like a Bankenkrise can multiply it over night), no garantie: a share quiet for 3 years can still swing suddenly. fat tails = dicke Enden der Verteilung: very big losses are more frequent at the Börse than the Glockenkurve lets expect; Volatilität shows extreme losses too weakly (good for the Alltag, bad for the Ausnahmefall).
- Remember: Varianz with n: (1/n)Σ(r_i − r̄)²; Stichprobe: 1/(n−1)·Σ(r_i − r̄)². s = √Varianz, same unit as the Renditen.
- (43-2 exercise 3/3 and exam 19/19, day 18) Typical mistakes: forget the Wurzel; forget to divide by n. 11,21,21,11: Mittel 16, Varianz 25, s=5. 24,18,16,18: 36/4=9, s=3. 19,13,19,21: 36/4=9, s=3. Stichprobe 1,2,1,−4: Σ=22, s=√(22/3)=2,71 %. 1,−4,−3: Mittel −2, Varianz 14/2=7. Monatsrenditen −5,9;9,6;2,3;−4,3;4,5;4,3: Quadratsumme 171,115: n−1 -> 5,85 %, n -> 5,34 %. Year: Tag 1 % -> 15,9 %; 1,8 % -> 28,6 %; 1,46 % -> 23,2 %; Monat 3,5 % -> 12,1 %. Jahr 20 % -> Tag 1,26 %.
- (29-1 trainer, day 18) y=x^n solves xy'=3y for n=3. Rest R = xy'−y for y=x³ at x=2: 24−8 = 16 (not 0: no solution). C1·e^(−4t)+C2·e^(−2t), y(0)=−5, y'(0)=16: C1+C2=−5 and −4C1−2C2=16 -> C1=−3, C2=−2.
## 45-1 Bisektion: Suche nach der Wurzel (scenes 1-4 of 10, day 18; NOT finished)
- Guessing a number 1 to 1000: always take the middle (500, 750, 625 ...) finds 512 in 10 tries; counting up needs 512.
- √a = positive Nullstelle of f(x) = x² − a; dritte Wurzel of 7 = Nullstelle of x³ − 7. Any equation: bring all to one side, f(x) = 0, also when there is no Lösungsformel. x³ = 10 − x -> f = x³ + x − 10 on [1;3] (f(1) = −8, f(3) = 20).
- Bisektion needs: Startintervall [a;b], f stetig there (graph without jump), Vorzeichenwechsel f(a)·f(b) < 0. Then the Zwischenwertsatz guarantees a Nullstelle in between. No Ableitung needed, only Funktionswerte.
- Mitte c = (a+b)/2 (add, not subtract: [−1;4] -> 1,5). If f(a)·f(c) < 0: Nullstelle in [a;c], c = new right end. Otherwise c = new left end. (c replaces the end with the same sign.)
- Example √2, f = x²−2: [1;2], f(1,5) = 0,25 -> [1;1,5], f(1,25) = −0,4375 -> [1,25;1,5]. √7: f(2,5) = −0,75 -> [2,5;3].
### 45-1 continued: scenes 5-8 (day 18)
- √2: [1,25;1,5], c=1,375, f<0 -> [1,375;1,5], c=1,4375, f>0 -> [1,375;1,4375]. Every step halves the length: after n steps (b−a)/2^n. Length 6, 4 steps: 0,375; length 10, 5 steps: 10/32 = 0,3125 (not divide by 5). Backwards double: 0,5 after 4 steps -> 8.
- x³−5 on [1;2]: f(1,5) = −1,625 -> [1,5;2]; f(1,75) ≈ 0,36 -> [1,5;1,75].
- No Vorzeichenwechsel = no garantie, but there can still be Nullstellen: x²−9 on [−4;4] has −3 and 3, both ends 7. Do not start there directly; take e.g. [0;4]. x²−1: [0;3] works, [−2;2] and [2;5] not.
- Bisektion = very zuverlässig (Nullstelle stays eingeschlossen, also with a far start), but langsamer than the Newton-Verfahren (that works with the Ableitung). Mehrfache Nullstellen are no problem as long as the sign changes: x³ works on [−1;2], x² and x⁴ do not (both ends positive).
### 45-1 end: scenes 9-10 and Remember (story finished day 18; guess exercise and block exam still open)
- Stop (Abbruch) as soon as the Intervalllänge is smaller than the Genauigkeit ε (Epsilon): smallest n with 2^n > (b−a)/ε. Length 3, ε = 0,05: 2^n > 60, 2^5 = 32 too small (3/32 ≈ 0,094 still too long), 2^6 = 64 -> 6 steps. Length 5, ε 0,01: 2^n > 500 -> 9. √2 with length 1, ε 0,001: 2^n > 1000 -> 10 (2^9 = 512, 2^10 = 1024).
- Twice as long Startintervall costs only one step more; 8 times = 2^3 -> +3 steps (12 -> 15).
- Direct: n ≥ log_2((b−a)/ε), calculator: ln(60)/ln(2) ≈ 5,91, round UP -> 6.
- Remember: f stetig on [a;b] and f(a)·f(b) < 0. c = (a+b)/2. If f(a)·f(c) < 0: b := c, else a := c. Length after n steps (b−a)/2^n. Works also with bad Startwerte and mehrfache Nullstellen with Vorzeichenwechsel, but slower than "quadratisch konvergente Verfahren" (word not explained; scene 8 names the Newton-Verfahren as the faster one).
- (reviews day 18) λ_max 10 µm -> T = 290 K (about room temperature). Euler for y' = s − q·y: y_(i+1) = (1−hq)·y_i + h·s. Adding a mass exactly at the Schwerpunkt does not move it, for any mass.
### 45-1 guess exercise and block exam (day 18, exam 18/18)
- "höchstens" length L: smallest n with 2^n ≥ length/L. 8 -> 10^-3: 8000, 2^13 = 8192 -> 13. 4 -> 10^-4: 40000, 2^16 = 65536 -> 16; 5 -> 10^-4: 50000 -> 16. Rule of thumb: 10 halvings bring about 3 more decimals.
- x³−40 on [3;4]: f(3,5) = 2,875, left end stays 3. x²−20 on [4;5]: f(4,5) = 0,25, left stays 4. x³−x−1 on [1;2]: f(1,5)=0,875, f(1,25)=−0,297 -> [1,25;1,5]. √0,5: f = x²−0,5 on [0;1]. Differenzierbar is NOT needed.
- (45-1 trainer, day 18: BLOCK COMPLETE) 7/2^3 = 0,875. Length 3, ε 0,001: 2^n > 3000 -> 12. x²−41 on [6;7]: c = 6,5, f(c) = 1,25, left end stays 6.
- (reviews and exercise 13-1, day 18) 1893 Wien derived the Verschiebungsgesetz, 1896 his Strahlungsgesetz. ½mv² = (3/2)k_B·T: ·2, then :(3k_B) -> T = m·v²/(3k_B); m = 3k_B·T/v². p = ⅓ρv² -> v = √(3p/ρ). Undo from outside to inside.
- (reviews, day 18) Euler x_n = x_0 + n·h. Hanging figure at rest: Schwerpunkt vertically below the nail. Ausreisser below Q1 − 1,5·(Q3−Q1): 30 − 18 = 12. Stab with λ = 5x from 0 to 4 m: M = ∫λ dx = 40 kg.
## 45-2 Newton-Verfahren: mit Tangenten zur Nullstelle (11 scenes, day 18, story finished; block exam still open)
- Idea: at (x_n, f(x_n)) draw the Tangente; where it meets the x-Achse is x_(n+1). From f(x_n)+f'(x_n)(x−x_n)=0: x_(n+1) = x_n − f(x_n)/f'(x_n). Needs a Startwert x_0 and the Ableitung f' (Bisektion does not need f'), but no Intervall with Vorzeichenwechsel. f(5)=6, f'(5)=4 -> x_1 = 3,5.
- Direction: f(x_n)>0 and rising tangent -> step goes left (positive quotient is subtracted).
- Tangente y = mx+q at x_0: 1. Berührpunkt (x_0|f(x_0)); 2. f'(x); 3. m = f'(x_0); 4. put the point in: q = f(x_0) − f'(x_0)·x_0 (= cut with the y-Achse; at x_0=0 q = f(0)). x²−2x+3 at 2: y=2x−1. x²+3x at 1: (1|4), m=5. x²+1 at 3: y=6x−8. x³ at 1: y=3x−2. Point (3|1), m=2: q=−5.
- √2: f=x²−2, f'=2x, x_0=1,5: x_1 = 1,5−0,25/3 = 17/12 ≈ 1,4167; x_2 = 577/408 ≈ 1,414216. Every step uses the newest value everywhere (in front, in f and in f').
- Heron-Verfahren for √a (f=x²−a): x_(n+1) = ½(x_n + a/x_n). Why: x − (x²−a)/(2x) = (2x²−(x²−a))/(2x) = (x²+a)/(2x); the minus before the bracket also turns −a into +a. √3 from 2: 1,75. √10 from 3: 19/6 ≈ 3,1667. √20 from 4: 4,5. √12 from 3: 3,5, then 3,4643.
- Third root (f=x³−a, f'=3x²): x_(n+1) = ⅓(2x + a/x²). ³√27 from 2: 43/12 ≈ 3,5833 (jumps a bit too far), then about 3,09. ³√10 from 2: 6,5/3 ≈ 2,167. ³√64 from 4: stays 4 (at the Nullstelle f=0, the step changes nothing).
- Quadratische Konvergenz: at an einfache Nullstelle (f' not 0 there) the error is about squared per step (10^-2 -> 10^-4; for √2: 0,0025 -> 0,000002), the number of right Stellen about doubles (3 -> 6 -> 12). Bisektion only halves the error. At a mehrfache Nullstelle (graph only touches the axis, f'=0 there, like x² at 0 or (x−2)² at 2) Newton is only linear schnell.
- Equation not yet f(x)=0: bring everything to one side first. e^x=3x² -> f=e^x−3x². e^x=5x -> f=e^x−5x, f'=e^x−5. x³=20−x -> f=x³+x−20, f(3)=10, f'(3)=28, x_1 ≈ 2,643. x³−x−1 from 1,5: f=0,875, f'=5,75 -> 31/23 ≈ 1,347826.
- Newton is only lokal konvergent: safe only if the Startwert is near enough to the Nullstelle. Else it can pendeln (oscillate), run away or land at another Nullstelle. x³−2x+2 from 0: 0 -> 1 -> 0 -> … for ever (stabiler Zyklus). Values 0,5; 2; 0,5; 2: choose another Startwert nearer to the Nullstelle (e.g. from Bisektion). x³−3x from 2: 2−2/9 ≈ 1,778, goes to √3.
- f'(x_n)=0: Tangente waagrecht, never meets the x-Achse, division by zero, step impossible -> other Startwert. Forbidden starts: solve f'(x)=0. x²−9: 0; x²−4x: 2; x³−12x+5: −2 and 2.
- Bisektion = reliable but slow; Newton = fast but needs a good start. Combine: first narrow down with Bisektion, then refine with Newton.
- Voraussetzungen (Remember): f differenzierbar, f'(x_n) ≠ 0, Startwert near the Nullstelle.
- (reviews day 18) Greedy: first n = b/a rounded up; 4/17 -> 5; 2/7 = 1/4+1/28; 7/9 = 1/2+1/4+1/36; 7/10 = 1/2+1/5. Zähler a -> at most a Stammbrüche, because the new Zähler na−b is smaller than a. Fibonacci 1202, Liber abaci.
### 45-2 exercise and block exam (day 19, exam 19/19; trainer still open)
- Typical mistake: x_1 = x_0 + quotient. Always subtract: x²−8 from 5: 5−17/10 = 3,3. Negative f: x²−6 from 2: 2−(−2)/4 = 2,5. x²−4 from 5: 2,9.
- Heron √10: 19/6 -> 721/228. x³−8 from 1: 10/3. x³+5x−4 from 3: 3−38/32 = 1,8125. x²−20 from 2: 6. x³−a as input: (2x+a/x²)/3.
- (exercise 15-1, reviews day 19) η = 1−T_1/T_2 -> T_2 = T_1/(1−η). W = (1−T_1/T_2)·Q -> T_1 = (1−W/Q)·T_2; T_2 = T_1/(1−W/Q) = Q·T_1/(Q−W). Way: : Q, +T_1/T_2, −W/Q, ·T_2, then divide by the bracket.
- (reviews day 19) Rest debt 10 000 at 4 %, paid 2400: interest 400, Tilgung 2000 -> 8000. 4x^5−x²+6 in Horner: three zeros (4, 0, 0, −1, 0, 6). Old Periodentafel too imprecise for pensions: people live longer today.
### 45-2 trainer (day 19, 3 of 3; block complete)
- x²−4 from 4: 2,5. x³+2x+1 from 2: 2−13/14 = 15/14 ≈ 1,0714. x³−33 from 1: 1+32/3 = 35/3.
- (reviews day 19) Least squares: plain sum of the Residuen is no criterion, plus and minus cancel; for a = ȳ − b·x̄ it is 0 for every b. Horner row: order by falling exponents, 0 for missing powers (7−2x+x³ -> 1, 0, −2, 7). Row 1, a, 3 at x_0=2 with p(2)=15: (2+a)·2+3=15, a=4. Curve from two values: b = quotient of neighbours, a = value at x=0 (y(1)=−1,5, y(2)=−0,75: b=0,5, a=−3). 0<b<1, a>0: graph approaches the x-Achse, never 0. Annuität with anfängliche Tilgung: R = S_0·(i+Tilgung): 250 000·(1,5 %+2,5 %) = 10 000.
## 11-1 Trägheitsmoment und Satz von Steiner (14 scenes, day 19; story finished, block exam open)
- Turning works like pushing: F = m·a becomes M = J·α. M Drehmoment (Nm) replaces the force, α Winkelbeschleunigung (s^-2) the acceleration, J Trägheitsmoment (kg m²) the mass. J = M/α, α = M/J: same M, double J -> half α. J=0,5, α=6 -> M=3 Nm.
- J depends on the mass AND on how far it sits from the Drehachse. Skater pulls in the arms: mass nearer to the axis, turns faster.
- Punktmassen: J = Σ m_i r_i², r_i = senkrechter Abstand to the axis. First square, then add. Leichter (masseloser) Stab counts nothing. 1 kg at 0,2 m: 0,04. Two of 2 kg at 0,5 m: 1. 3 kg at 0,2 m and 1 kg at 0,4 m: 0,12+0,16 = 0,28 kg m².
- r is squared: distance ·2 -> J·4; ·5 -> ·25; 0,8 -> 0,2 m: divided by 16. Doubling the distance helps more than doubling the mass (·2). Mass ·2 and distance :2 gives 1/2.
- Kontinuierlicher Körper (only on the Remember card): J = ∫ r_⊥² dm.
- Table (axis through the Schwerpunkt): Vollkugel 2/5 mr² (0,4); Vollzylinder = volle Scheibe = Schwungrad 1/2 mr² (0,5); dünne Hohlkugel ≈ 2/3 mr² (0,67); dünnwandiger Zylinder = Felge ≈ mr² (1); dünner Stab quer, axis in the middle ≈ 1/12 ml². The more mass far outside, the greater J. Same m, r and M: Vollkugel gets the greatest α, turns fastest; full ball easier to start than hollow one.
- Take care: Durchmesser -> halve it first (10 kg, d=0,4 m: r=0,2, J=0,2; with the diameter it would be 4 times too much). Scheibe 4 kg, 0,5 m: 0,5. Felge 2 kg, 0,3 m: 0,18. Vollkugel 5 kg, 0,2 m: 0,08.
- Radius of a Scheibe: r = √(2J/m). J=0,9, 20 kg -> 0,3 m. 16 kg, J=0,5 -> 0,25 m.
- Rotationsenergie E_rot = ½ J ω² (counterpart of ½mv²). ω = angle per second: Umdrehungen pro Minute : 60, then ·2π. 3000/min = 50/s -> 314 s^-1; 1200/min -> 125,7 s^-1. Drehzahl ·2 -> energy ·4. J=0,4, ω=50 -> 500 J. Scheibe 20 kg, diameter 0,6 m, 3000/min: J=0,9, E ≈ 44 400 J = 44,4 kJ. Same m, r, ω: Felge stores about twice as much as Scheibe.
- Satz von Steiner: J_A = J_S + m·d². Only for PARALLEL axes, J_S must be for the axis through the Schwerpunkt. d = distance between the two axes (measured from the Schwerpunkt, not from the edge: 10 cm from the edge, 40 cm from S -> d=40 cm). m d² = Steiner-Anteil. Method: J_S from the table, then add m d².
- Examples: Stab 6 kg, 2 m, d=0,5: 2+1,5 = 3,5. Stab around its end: d=l/2, J_A = 1/12 ml² + 1/4 ml² = 1/3 ml², 4 times the middle (1 kg, 2 m: 4/3; 3 kg, 1,2 m: 0,36+1,08 = 1,44; 2 kg, 1,5 m: 1,5). Walze around its edge: d=r, ½mr²+mr² = 3/2 mr² (3 kg, 0,1 m: 0,045; 4 kg, 0,5 m: 1,5). Vollkugel, axis touches the surface: 7/5 mr². Vollkugel 1 kg, 0,1 m, d=0,5: 0,004+0,25 = 0,254. J_S=0,1, 2 kg, d=1: 2,1.
- Smallest J of all parallel axes: through the Schwerpunkt (d=0), because m d² is never negative. Moving away J gets always grösser; left or right does not matter (d²).
- Backwards: d = √((J_A − J_S)/m). J_S=1, J_A=13, 3 kg -> 2 m. J_S=2, J_A=11, 4 kg -> 1,5 m. J_A = J_S -> d=0, axis goes through the Schwerpunkt.
- From axis to axis (neither through S): always over the Schwerpunkt: J_neu = J_alt + m(d_neu² − d_alt²). Not m·(d_neu − d_alt)². 5, 2 kg, 1 -> 2 m: 11. 15, 3 kg, 2 -> 3 m: back 15−12=3, out 3+27 = 30.
- Satz der senkrechten Achsen, only thin flat bodies in the xy-Ebene: J_z = J_x + J_y (Pythagoras r²=x²+y²; x² belongs to turning about the y-Achse, y² to the x-Achse). 2 and 3 -> 5. J_z=9, J_x=4 -> J_y=5. Round Scheibe around a Durchmesser: J_x=J_y, half of J_z (6 -> 3).
### 11-1 guess exercise and block exam (day 19, exam 19/19; trainer 3 in a row still open)
- Schwungrad = Vollzylinder: J = ½mr², E = ½Jω². 300 kg, diameter 1 m, 9000/min: 16 700 kJ. 50 kg, 1 m, 9000/min: 2780 kJ. 300 kg, 0,4 m, 3000/min: 296 kJ. Double Drehzahl = four times the energy, so Schwungradspeicher turn very fast.
- Order for the same m and r: Vollkugel < Vollzylinder < dünne Hohlkugel. Vollzylinder 2 kg, 0,2 m, axis at the edge: 0,12. Stab 1 kg, 1,5 m, d=0,3: 0,1875+0,09 = 0,2775. Vollkugel 9 kg, 0,2 m, d=0,9: 0,144+7,29 = 7,434. J_S=0,5, J_A=2,5, 2 kg -> d=1 m.
- (43-1 explain) Kurs = Preis einer Aktie at one moment, e.g. the Schlusskurs of a day. Absolute Änderung K1 − K0, in Franken.
- (review day 19) Additionsverfahren: 6x and 9x: kgV 18, so times 3 and times −2, then x falls away. Horner: 2 is a root of x³−3x²+x+k when the last number k−2 = 0, so k=2.
### 11-1 trainer (day 19, 3 of 3; block complete)
- Vollzylinder 2 kg, 0,9 m: 0,81. Hantel 1 kg and 5 kg, both at 0,9 m: 4,86. J_S=4, J_A=13, 4 kg -> d=1,5 m.
## 11-2 Rotationsenergie, Drehimpuls und die Keplergesetze (scenes 1-14 of 16, day 19; rest on day 20)
- Rotationsenergie E_rot = ½Jω² (J in kg m², ω in s^-1, E in J). J=1, ω=10: 50 J. J=0,45, ω=20: 90 J. J=0,2, ω=30: 90 J. Backwards: ω = √(2E/J) (0,5 and 400 J: 40 s^-1); J = 2E/ω² (90 J, 30: 0,2).
- ω from turns: full turn = 2π. ω = 2π/T = 2πf (T = Periode, f = turns per second in Hz). Per minute: first divide by 60. 3000/min = 50 Hz -> 314 s^-1; 900/min = 15 Hz -> 94,2; T=0,25 s -> 8π. Diameter: take half as r. 1000 J = 1 kJ.
- J from the shape: Vollzylinder ½mr², Vollkugel 2/5 mr², dünner Stab around an end 1/3 ml². Method: J, then ω, then E. Vollzylinder 3 kg, 0,2 m, 5 Hz: J=0,06, ω=10π, E=29,6 J. Stab 3 kg, 1 m, around its end, 2 Hz: J=1, ω=4π, E=79 J. Same m and ω, double radius: E 4 times.
- E_rot ∝ ω²: double ω -> 4 times, triple -> 9 times (50 -> 450 J). Double energy with the same wheel: ω times √2 (1,41).
- Drehimpuls L = Jω (unit kg m²/s), counterpart of p = mv. Energy from L: E_rot = L²/(2J). L=4, J=2: 4 J. L=6, J=1,5: 12 J. L the same and J three times smaller: E three times bigger.
- Pirouette: L stays, J1·ω1 = J2·ω2. Turns per second allowed instead of ω (2π cancels). 2/s, J 4 -> 1,6: 5/s. 3/s, J 2 -> 3: 2/s. 1,5/s, J 4,8 -> 1,8: 4/s. Arms in: J sinks, ω rises, E_rot RISES (L²/(2J)); conserved is L, not E_rot.
- Point mass: L = m(r × v) (vectors). If v is senkrecht to r: L = m r v. On a circle v = ωr, so L = m r² ω. Half mass and double distance, same v: L the same. Satellit 200 kg, 3000 m/s, 4·10^7 m: 2,4·10^13 kg m²/s.
- L constant on a circle: r² ω stays. r to a third: ω 9 times; r double: ω a quarter; 3 s^-1 at 0,8 m -> 0,4 m: 12 s^-1. Radius wanted: r = √(L/(mω)); L=36, m=2, ω=2: 3; L=50, m=2, ω=1: 5 (do not forget the root).
- Why L stays: dL/dt = r × F (Drehmoment). Only a Drehmoment changes L. Zentralkraft = force always along the line to the same centre (Gravitation to the Sonne): r and F parallel, no Hebelarm, r × F = 0, so L constant = Drehimpulserhaltung. Force quer to the line P-body: L changes; force to P or away from P: not.
- 1. Keplergesetz: Planeten run on Ellipsen, the Sonne stands in one Brennpunkt (not the Mittelpunkt, a point beside it). So the distance changes. Perihel = nearest point to the Sonne (Erde: January), Aphel = farthest. Speed changes, L stays.
- Perihel and Aphel: v senkrecht to r, so r_P v_P = r_A v_A. 1, 30, r_A=3 -> v_A=10. 0,5 AE, 60 km/s, 6 AE -> 5 km/s. Aphel 8 AE, 6 km/s, r_P=1,5 -> 32 km/s. In the Perihel fastest. E_kin goes with v²: 3 times nearer -> 9 times, 4 times nearer -> 16 times.
- 2. Keplergesetz (Flächensatz): the Verbindungslinie (Fahrstrahl) Sonne-Planet überstreicht gleiche Flächen in gleichen Zeiten. dA/dt = L/(2m) = constant, follows from Drehimpulserhaltung. Area in Δt: L/(2m)·Δt. Same time near the Sonne: longer Bogen, more speed, bigger angle, same area.
- 3. Keplergesetz: T²/a³ is the same for all Planeten of the Sonne. T = Umlaufzeit, a = grosse Halbachse of the Ellipse (kleine Halbachse does not count). In years and AE (Erde a=1 AE, T=1 year): T² = a³, T = √(a³), a = third root of T². a=4 -> 8 years; 9 -> 27; 2,5 -> 3,95. T=27 -> 9 AE; T=125 -> 25 AE.
- (reviews day 19) Sparplan: double time, interest positive: Rate smaller than half. Annuitätentilgung: same payment, but more Zins in total; Tilgungsanteil grows with factor q = 1+i. An equation may be multiplied by any number except 0. Horner p'(−1) for 2x³+x²−4x+3 = 0. r with n=4, means 4 and 5, 100, 74, 150: 0,894.
### 11-2 end: scenes 15-16 and Remember (story finished day 20)
- 3. Kepler as a ratio: T1² : T2² = a1³ : a2³. Planet 2 k times as far: T2 = T1·√(k³) (root, not half). k=4, T1=5 -> 40 years; k=9, T1=2 -> 54 years; Venus k=0,72 -> 0,61 Erdenjahre.
- T²/a³ = 4π²/(GM) (approximately): only the mass M of the Zentralkörper counts, not the mass of the Planet/Satellit, not the form of the orbit. Light and heavy Satellit with same a: same T.
- L = m(r × v), r ⊥ v: L = mrv. dL/dt = r × F = 0 for a Zentralkraft. dA/dt = L/(2m).
### 11-2 proof exercise and block exam (day 20, exam 19/19; trainer still open)
- Proof E = L²/(2J): L = Jω -> ω = L/J -> E = ½J·(L/J)² = ½J·L²/J² -> cancel one J: L²/(2J). Not ω = J/L; one J stays below.
- Exam: J=5, ω=16: 640 J. T=4,5 s: ω=1,396. L=16, J=2: 64 J. 200 J at 20 s^-1: J=1. Vollkugel 5 kg, 0,2 m, 2 Hz: 6,32 J. Vollzylinder 18 kg, 0,4 m, ω=50: 1800 J. Komet 0,5 and 6 AE: E_kin ratio 12² = 144. T=8 years: 4 AE. Half radius, same L: ω 4 times.
### 14-2 exercise (day 20)
- W = (1 − T1/T2)Q solved: T2 = T1/(1 − W/Q) = Q·T1/(Q − W); T1 = T2(1 − W/Q). Remove from outside to inside: plus with minus, times with divided.
### 11-2 trainer (day 20, 3 of 3; block complete)
- T=3,5 s: ω=1,795. Vollzylinder 16 kg, 0,2 m, ω=30: J=0,32, E=144 J. Stab 2 kg, 2 m about one end, ω=6: J=⅓ml²=2,667, E=48 J.
## 01-1 Harmonische Schwingung und Federpendel (scenes 1-4 of 17, day 20; story not finished)
- Mechanische Schwingung needs: Ruhelage, Rückstellkraft (points to the Ruhelage), Trägheit (carries the body beyond the Ruhelage). Auslenkung = Elongation s = distance from the Ruhelage now; Amplitude ŝ = greatest one. In the Ruhelage: Rückstellkraft 0, but the body is moving.
- Periodendauer T in s; Frequenz f = 1/T in Hz = 1/s; Kreisfrequenz ω = 2πf = 2π/T, T = 2π/ω. n Schwingungen in time t: T = t/n. T=0,25 -> 4 Hz; 20 in 16 s: T=0,8, f=1,25 Hz; T=0,4: ω=15,7 s^-1; ω=8π -> T=0,25 s.
- Lineares Kraftgesetz F_R = −D·s: force proportional to s, minus = against the Auslenkung, back to the Ruhelage. Exactly then the Schwingung is harmonisch = pure Sinuskurve. Check with values: F/s always the same (2, 4, 6 N at 1, 2, 3 cm). D = F/s in N/m, s in metres: 0,6 N at 3 cm -> 20 N/m.
- F = m·a, a = s̈ -> m·s̈ = −D·s -> s̈ + (D/m)·s = 0; with ω² = D/m: s̈ + ω²s = 0. Differentialgleichung = equation with derivatives of the function looked for. Solution s(t) = ŝ·sin(ωt − φ) (each derivative gives a factor ω, the second also the minus). e^(−ωt) does not fit: second derivative +ω² times itself, minus missing, and it does not swing. s̈ + 49s = 0 -> ω = 7 (root!).
### 01-1 continued: scenes 5-8 (day 20)
- Read a curve: Amplitude = HALF of the distance lowest-highest point (10 cm -> 5 cm); highest to next highest = T; then s(t) = ŝ·sin(2π/T·t). 6 cm apart, 4 Hz: s = 3·sin(8πt).
- Phasenwinkel φ in sin(ωt − φ): positive φ shifts the curve to the RIGHT by φ/(2π)·T. Starts: φ=0 Ruhelage, then up; π/2 lowest point; π Ruhelage, then down; 3π/2 highest point (pulled up and let go).
- Start value: s(0) = −ŝ·sinφ. ŝ=5, φ=π/6: −2,5 cm; ŝ=8, π/6: −4 cm. T=2 s, π/6: shift 0,17 s; T=4 s, π/2: 1 s to the right.
- Derive: x = 3sin(4t) -> v = 12cos(4t) -> a = −48sin(4t). General: v = ẋ (slope), sin -> cos, factor in front of t comes forward; cos -> −sin; a = −ω²x. x = 2sin(3t): a = −18sin(3t). x = 5sin(3t): v = 15cos(3t).
### 01-1 continued: scenes 9-12 (day 20)
- Calculator on Bogenmass (RAD): 12cos(0,8) = 8,36; if nearly 12 comes out, it stands on Grad. x = 3sin(4t), t = 0,2 s: v = 8,36 m/s, a = −34,4 m/s².
- Umkehrpunkt: v = 0, Feder most stretched, |a| greatest, a points to the Ruhelage (body on top: a down). Ruhelage: v greatest, a = 0. a-curve = x-curve mirrored at the time axis. Greatest |a| = ω²·x̂, greatest speed = ω·x̂. x = 2sin(5t): 50 m/s², 10 m/s.
- Federpendel: ω = √(D/m), T = 2π√(m/D), D = mω² = m(2π/T)². 0,2 kg, 20 N/m: ω=10. 0,1 kg, 10 N/m: ω=10, T=0,63 s. 0,4 kg, 90 N/m: ω=15, T=0,42 s. 0,5 kg, T=1 s: D=19,7 N/m.
- T ~ √m (4 times m: T double, f half; 16 times: 0,6 -> 2,4 s), f ~ √D (9 times stiffer: f 3 times). Amplitude has no influence on T.
### 01-1 end: scenes 13-17 and Remember (story finished day 20; block exam still open)
- Find D: hang a body on the Feder, wait until it rests: D·s0 = m·g, s0 = Dehnung in Ruhe (in metres!). D = mg/s0. 0,3 kg, 5 cm: 58,9 N/m; 0,2 kg, 4 cm: 49,05 N/m (g = 9,81). Same body, half Dehnung = double D.
- Without the mass: m/D = s0/g -> T = 2π√(s0/g). 5 cm: 0,45 s; 9 cm: 0,60 s. Only s0 known: T possible, D not.
- Mass from T: divide by 2π, square, times D: m = D·(T/(2π))². D=50, T=0,4: 0,203 kg. Half T -> quarter of the mass.
- Energie: Umkehrpunkt all Spannenergie ½Dŝ²; Ruhelage all Bewegungsenergie ½mv²; between: ½Ds² + ½mv² = constant without Reibung. Energy ~ ŝ² (3 times ŝ -> 9 times). D=40, 0,1 m: 0,2 J; D=20, 0,05 m: 0,025 J; D=80, 5 cm: 0,1 J. At s = half ŝ: 25 % Spannenergie, 75 % Bewegungsenergie.
- v_max in the Ruhelage: ½mv² = ½Dŝ² -> v_max = ŝ√(D/m) = ŝ·ω (ŝ in m). D=40, 0,1 kg, 0,1 m: ω=20, 2 m/s. D=50, 0,5 kg, 8 cm: 0,8 m/s. Double Amplitude: v_max double, energy 4 times.
- Gedämpfte Schwingung: Reibung and Luftwiderstand take energy, the Amplitude gets smaller. Stimmgabel is also a Federschwinger (its Zinken bend and spring back).
- Remember: harmonisch exactly when F_R = −D·s. Bigger mass: longer Periode; stiffer Feder: shorter; Amplitude: no influence ("im Hooke-Bereich").
### 40-1 proof exercise (day 20)
- Zinseszinsformel derived: K1 = K0 + K0·i = K0(1+i) = K0·q (q = 1+i); second year the interest is verzinst too: K2 = K1·q = K0·q²; after n years Kn = K0·q^n. 5000 -> 6050 in 2 years: q² = 1,21, q = 1,1, i = 0,1 = 10 % (subtract the 1!). 12 % growth: 2 = 1,12^T, T = ln2/ln1,12 = 6,1 y; 1 + 1,12T would be linear growth.
### 01-1 next-line exercise and block exam (day 20, exam 19/19; trainer still open)
- Solve T = 2π√(m/D) for m: T/(2π) = √(m/D); (T/(2π))² = m/D; m = D·(T/(2π))².
- Exam examples: 1,7 kg, 17 cm: D = 98,1 N/m, T = 0,827 s. 0,1 kg, 60 N/m: T = 0,257 s. 0,4 kg, 6,4 N/m: ω = 4 1/s. T = 3,8 s: f = 0,263 Hz. 0,2 kg, 20 N/m, ŝ = 5 cm: v_max = 0,5 m/s. D 4 times: f double. m 9 times: T 3 times.
- (reviews day 20) Two-year survival: (l_x − d_x − d_(x+1))/l_x: (90 000−450−550)/90 000 = 0,9889. Death cover from 5 to 6 years: exactly one more summand v^6·d_(x+5)/l_x. Heron = Newton for x²−a.
### 01-1 trainer (day 20, 3 of 3; block complete)
- 1,4 kg, 30 N/m: T = 1,357 s. 0,2 kg, 7 cm: D = 28,03 N/m, T = 0,531 s. 1 kg, 120 N/m, 1 cm: W = 0,006 J, v_max = 0,1095 m/s (cm to m first). (review) 2 mol Helium, 350 K: U = 3/2·nRT = 8,7 kJ.
## 01-2 Mathematisches und physisches Pendel (scenes 1-6 of 14, day 20)
- Fadenpendel: Rückstellkraft = −mg·sinα (the part of mg along the path); mg·cosα only tightens the thread. Only for small α (up to about 10°) sinα ≈ α, with α in BOGENMASS (5° ≈ 0,087, sin5° ≈ 0,087). Then the force is about linear -> harmonisch.
- Big angles: the force grows slower than the Ausschlag, not harmonisch, Periode a bit longer than the formula -> a pendulum clock geht nach (counts too few swings).
- Derivation: α = s/l (Bogen durch Fadenlänge), F ≈ −(mg/l)·s = Federgesetz with D = mg/l. In T = 2π√(m/D) m cancels: T = 2π√(l/g). Double mass: D doubles too, T the same. 0,2 kg, 0,5 m: D = 3,92 N/m.
- Mathematisches Pendel = model: Kugel as a point, Faden without mass, l = Fadenlänge (in m!). T = 2π√(l/g) for small Ausschläge. g = 9,81: l 0,25 m: 1,003 s; 0,6 m: 1,55 s; 1 m: 2,006 s.
- Mass has no influence (heavier = pulled more but also träger). T ~ √l: 9 times l -> 3 times T (1,2 -> 3,6 s); 4 times l -> double T.
- Solve for l: divide by 2π, square, times g: l = g·(T/(2π))² = gT²/(4π²). T = 1 s: 0,248 m; 1,5 s: 0,56 m; 2 s: 0,994 m. l ~ T²: half T -> a quarter of l.
### 01-2 continued: scenes 7-13 (day 20)
- Measure g with a Fadenpendel: g = 4π²l/T². Stop 10 swings and divide by 10 (one swing is too inexact); use the measured value, not 9,81. 1 m, 10 swings 20,1 s: 9,77; 0,8 m, 18 s: 9,75 m/s². Moon g = 1,62: smaller g -> longer T; 1 m: 4,94 s (Earth about 2 s).
- Physisches Pendel = starrer, ausgedehnter Körper that swings around an axis (mass distributed). Not hung in the Schwerpunkt: there d = 0, no Hebel, no Drehmoment back, does not swing.
- I (often also J, the same) = Trägheitsmoment around the AUFHÄNGEPUNKT, takes the role of the mass; d = distance Aufhängepunkt to Schwerpunkt (Stab 1 m at its end: d = 0,5 m).
- Small angles: I·φ̈ = −mgd·φ -> φ̈ + (mgd/I)φ = 0 -> ω = √(mgd/I), T = 2π√(I/(mgd)). Bigger I with the same m, d: longer T.
- Measure I: I = mgd·(T/(2π))². Double T: 4 times I. 2 kg, 1,2 s, d 0,3 m: 0,215 kg m².
- Reduzierte Pendellänge l_r = I/(md): length of the Fadenpendel that swings the same; T = 2π√(l_r/g) (first l_r, then T). Stab around its end: I = 1/3 ml², d = l/2 -> l_r = 2/3 l (not half). 1,2 m: 0,8 m, T = 1,79 s; 0,9 m: 0,6 m; Faden 0,5 m = Stab 0,75 m. So the Stab swings faster than a Fadenpendel of the same length.
### 01-2 end: scene 14 and Remember (story finished day 20; block exam still open)
- Carry l_r = I/(md) from the Aufhängepunkt along the body: you reach the Schwingungsmittelpunkt. Hung there (upside down) the body has exactly the same T. Reversionspendel = pendulum that can be turned round like this; measures g very exactly.
- Mathematisches Pendel = Sonderfall of the physisches with point mass: I = ml², d = l -> l_r = l. Use of l_r: compare a body with a Fadenpendel, then T = 2π√(l_r/g).
- Stab 0,6 m around its end: l_r = 0,4 m, T = 1,27 s. Stab and Faden equally long: T_Stab = √(2/3) ≈ 0,82 times T_Faden. I = 0,06, 0,5 kg, d = 0,2 m: l_r = 0,6 m.
- Remember: F_R = −mg·sinα, in general not harmonisch; sinα ≈ α (Bogenmass) makes it harmonisch.
### 01-2 mistake exercise and block exam (day 21, exam 19/19; trainer open)
- Typical mistake: √(g/l) instead of √(l/g); a longer pendulum swings slower, so l is on top. l = 0,4 m, g = 10: T = 0,4π s; 2,5 m: T = π s.
- Exam examples: Stab 2,7 m: l_r = 1,8 m, T = 2,691 s. T = 2,5 s: l = 1,553 m. 0,8 m: 1,794 s. 0,4 m, 10 swings 12,6 s: g = 9,947. 0,5 m, 1,42 s: 9,79 m/s². Double l: T times √2.
- (01-1) T = time between two passages through the same place in the same direction.
- (reviews day 21) η_C = 0,7 with T_heiss 600 K: T_kalt = 0,3·600 = 180 K. Tangent of x³ at 1: 3x − 2. Newton: x1 = 5 − 6/4 = 3,5. Motor 800 kJ in, 520 kJ waste: η = 280/800 = 0,35. Values 1, 5, 3: mean 3, squares 4+4+0 = 8.
### 01-2 trainer (day 21, 3 of 3; block complete)
- 2,6 m: T = 3,235 s. T = 1,5 s: l = g·(T/2π)² = 0,559 m. Stab 0,3 m at its end: l_r = 0,2 m, T = 0,897 s.
### 21-1 "same on both sides" exercise (day 21)
- T = T0·√(1/(1 − v²/c²)) for v: quadrieren, times the bracket, : T², −1, times (−c²), Wurzel: v = c·√(1 − T0²/T²). For T0: quadrieren, times the bracket, Wurzel: T0 = T·√(1 − v²/c²).
- L = L0·√(1 − v²/c²) for v: : L0, quadrieren, −1, times (−c²), Wurzel: v = c·√(1 − L²/L0²). Work from outside to inside; the opposite of a square is the root.
- (reviews day 21) Volatilität order: Mittelwert, Abweichungen, Quadrate, teilen, Wurzel. Newton: f > 0 and rising tangent: step to the left. Motor η = 0,3, W = 90 kJ: Q_h = 90/0,3 = 300, Q_k = 210 kJ.
## 04-1 Harmonische Wellen: Grössen und Grundgleichung (scenes 1-6 of 13, day 21)
- Welle transports Energie, no Materie. The particles only swing around their Ruhelage (red band on the rope; Korken on a lake dances up and down at the same place).
- Hand moves evenly up and down -> sinusförmige Welle. Amplitude A = biggest Ausschlag from the Nulllage; Periodendauer T = time for one full Schwingung; Frequenz f = Schwingungen per second, f = 1/T (Hz). Wider hand movement in the same Takt: only A changes. T = 0,5 s: 2 Hz. 12 times in 8 s: 1,5 Hz (8/12 = 0,67 s is T).
- Diagram s against t: A = Nulllinie to Gipfel, T = Gipfel to Gipfel; s = A·sin(2π/T·t). Gipfel to Tal = T/2 (3 s -> T = 6 s). Gipfel at 0,4 and 1,2 s: T = 0,8 s, f = 1,25 Hz.
- Photo y against x: Gipfel to Gipfel = Wellenlänge λ, period in space; y = A·sin(2π/λ·x). Over time you read T, over place λ.
- In one T the wave goes on by exactly one λ: v = λ/T = λ·f. 3 m, 2 Hz: 6 m/s. 3 m, 5 Hz: 15 m/s, 45 m in 3 s.
### 04-1 continued: scenes 7-10 (day 21)
- Lake: Berge 6 m apart, one every 4 s: v = λ/T = 1,5 m/s (·3,6 = 5,4 km/h). Same λ, half T: double Tempo. 8 m, 5 s: 1,6 m/s.
- Wellenfunktion y(x,t) = A·cos(kx − ωt): depends on place and time, Lösung einer Wellengleichung (true for every wave). k stands before x, ω before t. Speed c = ω/k (2x − 10t: 5 m/s; 5x − 20t: 4 m/s). Wellental to Wellenberg = 2A.
- Wellenzahl k = 2π/λ (1/m), Kreisfrequenz ω = 2πf = 2π/T (1/s), T = 2π/ω (ω = 10: 0,63 s). Half T: double ω. λ = 0,8 m: k = 7,85 1/m.
- Backwards: λ = 2π/k, f = ω/(2π). cos(4πx − 6πt): λ = 0,5 m, f = 3 Hz. cos(3πx − 12πt): λ = 0,67 m. Big k = small λ.
### 04-1 end: scenes 11-13 and Remember (story finished day 21; block exam still open)
- Build a Wellenfunktion: k = 2π/λ before x, ω = 2πf before t. A = 0,1 m, λ = 4 m, f = 5 Hz: y = 0,1cos(0,5πx − 10πt); check: ω/k = λf = 20 m/s. A = 0,2, λ = 2, f = 3: y = 0,2cos(πx − 6πt).
- The Quelle gives the frequency, the Medium the speed. λ = v/f: f doubled, same rope: λ halved. 12 m/s, 4 Hz: 3 m. Ton 850 Hz, 340 m/s: 0,4 m. Ton from air into water (sound more than 4 times as fast): f stays, λ more than 4 times as big.
- Funk: 1 MHz = 10^6 Hz, speed 3·10^8 m/s; 600 MHz: λ = 0,5 m.
- Intensität I = energy a wave transports per second and area; I ~ A². 3A: 9I; A/2: I/4; for 16I: 4A.
- Remember: Welle = Störung, die sich ausbreitet. Harmonische Welle y = A·cos(kx − ωt); Phasengeschwindigkeit c = ω/k = λf. λ = räumliche Periode.
- (exercise after it, task 1) c = L/T for T (L = Wellenlänge here): first times T.
- (reviews day 21) Varianz of a sample: 45/(10−1) = 5; divisor n−1 gives the bigger variance. Jahresvolatilität 24 % -> Quartal 24/√4 = 12 %. Bisektion Mitte of [−1; 4] = 1,5; x³ = 10 − x: f = x³ + x − 10 on [1; 3]; √7: f(2,5) = −0,75. Tangent of x² + 1 at 3: 6x − 8. Newton digits: 3 -> 6 -> 12. Carnot 427/77 °C: 0,5; 400/30 °C: 0,55; T_k = 300 K, η_C = 0,6: T_h = 750 K; 400/300 K, 800 J: at most 200 J.
### 04-1 next-line exercise and block exam (day 21, exam 20/20; trainer still open)
- c = L/T for T: times T -> c·T = L, divide by c -> T = L/c.
- Exam: y = 0,03·cos(πx − 4πt): c = 4 m/s, f = 2 Hz, λ = 2 m. A wave carries energy, no matter. Berge 0,6 m apart, 5 per second: 3 m/s. A = 0,02, λ = 0,5, f = 4: y = 0,02cos(4πx − 8πt). f three times as big at the same v: λ a third.
- (reviews day 21, noon) Renditen 4,5,6 and −1,0,1: same Volatilität, only the spread around the mean counts. 4 Bisektion steps backwards: length ·16. x³ = 20 − x, Newton from 3: 3 − 10/28 = 2,643. 900/300 K: η at most 67 %, 72 % impossible. Wärmepumpe 9 kWh from the ground + 3 kWh Strom: ε = 12/3 = 4 (not 3).
### 09-1 "set the heights" exercise (day 21)
- Work in the Feder after each metre = triangle area under F-s: W = ½Ds². D = 1: 0,5 / 2 / 4,5 / 8 J at 1, 2, 3, 4 m; D = 4: 2 / 8 / 18 / 32; D = 2: 1 / 4 / 9 / 16. Double Dehnung: four times the work.
- (review day 21, 12:17) Cube root of 10 with Newton: x_1 = ⅓(2x_0 + 10/x_0²), from 2: 2,167. Elektromotor 93 %: no conflict with Carnot, it does not turn heat into work (the limit holds only for Wärmekraftmaschinen). Wärmepumpe 5 °C -> 35 °C: ε_C = 308,15/30 = 10,3.
### 04-1 trainer (day 21, 3 of 3; block complete)
- v = λf = 1·5 = 5 m/s; v = λ/T = 4/1,5 = 2,667 m/s; λ = 3 m, f = 2 Hz: k = 2π/3 = 2,094 1/m, ω = 4π = 12,57 1/s.
## 04-2 Mechanische Wellen, Schall und elektromagnetische Wellen (12 scenes, day 21; scenes 1-5)
- Schall = mechanische Welle: Schwingung passed from Teilchen to Teilchen. Needs 3 things: Teilchen that can swing, Kräfte that couple them, Anregung that brings energy. The Stoff = Medium. In the Vakuum no Schall (no Teilchen), but Licht passes. Wecker under a Glasglocke, air pumped out: always quieter, still visible.
- Längswelle (longitudinal): Teilchen swing parallel to the Ausbreitung (Schall in air; Spiralfeder pushed in its own direction). Querwelle (transversal): senkrecht to it (Seil). Only the Schwingrichtung decides. In Gasen and Flüssigkeiten Schall is always longitudinal; in the Festkörper längs and quer.
- Mechanische Querwellen inside a Stoff need Scherkräfte (seitliche Rückstellkräfte; strength = Schubmodul). Gas/Flüssigkeit have none, Teilchen glide past each other: Querwelle runs through Stahl, not through Öl.
- Erdbeben: P-Wellen = Längswellen, fast, arrive first. S-Wellen = Querwellen, slower, only through Festes. Behind a flüssiger Kern only the P-Welle arrives. Second Stoss = S-Welle.
- Wasseroberfläche: Teilchen on Kreisbahnen, Längs- and Querwelle in one; a Korken moves about on a circle, not to the shore.
### 04-2 continued: scenes 6-9 (day 21)
- λ = v/f, f = v/λ, v = λf. Air v = 340 m/s: 170 Hz: 2 m; 680 Hz: 0,5 m; λ = 0,85 m: 400 Hz. Stahl: 2500 Hz, λ = 2,0 m: 5000 m/s.
- Change of the Medium: f stays (the Quelle gives the Takt), v and λ change. Always take v of the Medium in which λ is asked. 200 Hz: air 1,7 m, water (1480 m/s) 7,4 m. 0,85 m in air -> f = 400 Hz -> water 1480/400 = 3,7 m. Water -> air: λ smaller.
- Echo (Ultraschall, Schiff): the way is 2s: 2s = v·t, t = 2s/v, s = v·t/2. 6 cm deep, 1500 m/s: 0,12/1500 = 8·10⁻⁵ s = 80 µs (1 µs = 10⁻⁶ s). Double time: double depth. Meer: 0,50 s, 1480 m/s: 370 m.
- Blitz/Donner: no way back: s = v·t (do not halve). 4 s: 1360 m; 7 s: 2380 m. Gewitter nearer = Donner follows sooner (the Schall speed stays).
### 04-2 end: scenes 10-12 and Remember (story finished day 21; block exam still open)
- Elektromagnetische Wellen (Funk, Licht): schwingende E- and B-Felder. A changing E-Feld makes a changing Magnetfeld, this again an E-Feld: the wave carries itself, no Medium needed, runs through the Vakuum. E and B are both senkrecht to the Ausbreitung and to each other: Querwelle. Signal to the east: fields senkrecht to the east direction.
- Schwingkreis = circuit of Spule and Kondensator in the Sender: the energy swings between E- and B-Feld; the Antenne radiates it as a wave.
- λ = c/f, f = c/λ with c = 3,0·10⁸ m/s. 1 MHz = 10⁶ Hz, 1 nm = 10⁻⁹ m. 150 MHz: 2 m; 100 MHz: 3 m; 750 MHz: 0,4 m. Blau 450 nm: 3·10⁸/4,5·10⁻⁷ = 6,7·10¹⁴ Hz (dividing: subtract the Hochzahlen, 8 − (−7) = 15; 0,67·10¹⁵ = 6,7·10¹⁴). Grün 500 nm: 6·10¹⁴ Hz. Rot: bigger λ than blau, smaller f. Light swings million times faster than Funk.
- With Kreisfrequenz: ω = 2πf = 2πv/λ, so λ = 2πv/ω. v = 340, ω = 1000 1/s: 2,14 m (v/ω alone forgets 2π).
- Polarisieren (Polarisationsfilter: the filter picks one Schwingrichtung) works only with Querwellen: Licht yes, Schall in Luft no. Light can be polarised, so it is a Querwelle.
- Remember: mechanische Welle needs swinging Teilchen, Kopplung by Kräfte, Anregung (Energiezufuhr); not in the Vakuum. Längswelle parallel (Schall), Querwelle senkrecht (Seilwelle). EM waves: no Medium, transversal. Medium change: f same, v and λ change.
- (review day 21, 12:39) Extreme losses more frequent than the Glockenkurve: "fat tails". x² − 4 on [−3; 3]: f(−3) = f(3) = 5, no Vorzeichenwechsel, still Nullstellen ±2. Newton step impossible where f' = 0: x³ − 12x + 5: x = −2 and 2. ε_C = 8, Gütegrad 0,5: ε = 4, 10 kW heat needs 2,5 kW Strom. Interval after n Bisektion steps: (b − a)/2^n.
### 11-2 explain and 04-2 "same on both sides" exercise (day 21)
- dA/dt = Zeitableitung: how fast A changes ("d A nach d t"); area grows by 3 m² per second: dA/dt = 3 m²/s. Perihel = sonnennächster Punkt, there fastest.
- Solve: ω = 2πv/λ -> v = ωλ/(2π), λ = 2πv/ω; v = λ/T -> T = λ/v. Unknown below: first times the unknown, then divide by what stands beside it.
### 04-2 block exam (day 21, exam 20/20; trainer still open)
- 500 Hz: air 0,68 m, water 2,96 m, medium with 1000 m/s 2 m. 680 Hz air 0,5 m. 600 nm: 5·10¹⁴ Hz; 700 nm: 4,29·10¹⁴ Hz. A mechanische Welle needs no electric field and no Vakuum. S-Wellen = Querwellen.
### 04-2 trainer (day 22, 3 of 3; block complete)
- 85 Hz in air: 4 m. 700 Hz into 5000 m/s: 7,14 m. 450 nm: 6,67·10¹⁴ Hz.
## 03-1 Der Dopplereffekt: Schall und Licht (scenes 1-6 of 17, day 22)
- Dopplereffekt: the Quelle always sends f_S; the heard frequency f_B changes when the distance changes. Distance smaller: higher; bigger: lower. Only the change of the distance counts, not the speed alone: car hooting in a circle round me: original frequency. Moment of passing: Verbindungslinie senkrecht to the motion, distance does not change: original frequency. Before the source the waves are gestaucht, behind gedehnt.
- Derivation, moving Quelle: standing λ = c·T; in T it moves v_S·T: in front λ_B = cT − v_S T = (c − v_S)/f_S, behind λ + v_S T. f_B = c/λ_B = f_S·c/(c − v_S). λ half -> f double. 500 Hz, 40 m/s, c = 340: λ_B = 0,6 m (standing 0,68).
- Quelle comes nearer: f_B = f_S/(1 − v_S/c). 1000 Hz, 10 m/s: 1030,3; 680, 20: 722,5; 640, 20: 680 Hz.
- Quelle goes away: f_B = f_S/(1 + v_S/c). 1000, 10: 971,4; 680, 20: 642,2; 700, 10: 680. Fall of the tone when passing = difference: 600 Hz, 40 m/s: 680 − 536,8 = 143,2 Hz.
- Moving Beobachter, Quelle stands: multiply: f_B = f_S·(1 + v_B/c) towards, (1 − v_B/c) away. 1500, 10: 1544,1 / 1455,9; 510, 8: 522; 850, 4: 860; 680, 17 away: 646.
### 03-1 continued: scenes 7-10 (day 22)
- Not the same who moves: 1000 Hz, v/c = 0,1: Quelle comes 1111 Hz, I run 1100 Hz; v/c = 0,5: 2000 and 1500. The moving Quelle gives the higher tone. 800 Hz, 68 m/s: 1000 and 960, difference 40. Reason: Schall needs a Medium (air), all speeds are measured relative to the air; with wind v_S relative to the moving air.
- Quelle as fast as the Schall: Nenner 0, formula no longer valid; Wellenfronten pile up in front (they are not faster than the plane) -> Überschallknall.
- Both move: f_B = f_S·(c ± v_B)/(c ∓ v_S). Zähler Beobachter, Nenner Quelle, upper sign for Annäherung (Zähler +, Nenner −). Decide each alone: does this one make the distance smaller? 500 Hz, source 20 towards, cyclist 10 towards: 546,875. 600, source 40 behind me, I flee with 10: 660. 480, both apart (20, 10): 440. Same speed, same direction: fraction 1, original frequency.
### 03-1 continued: scenes 11-14 (day 22)
- Backwards. Quelle comes: v_S = c(1 − f_S/f_B) (heard frequency below, because the Quelle moves). 800 -> 850: 20 m/s; 900 -> 1000: 34 m/s; f_B = f_S: stands still. I run towards it: v_B = c(f_B/f_S − 1). 500 -> 510: 6,8 m/s; double frequency: v_B = c; 680 -> 700: 10 m/s = 36 km/h.
- km/h : 3,6 = m/s, m/s · 3,6 = km/h. 54 km/h = 15 m/s, 90 = 25. Put only m/s into the formula.
- Licht: no Medium, only the Relativgeschwindigkeit counts. f_B = f_S·√((c + v)/(c − v)), v > 0 when the distance gets smaller. 0,6c nearer: factor √4 = 2.
- Rotverschiebung = lower frequency = star goes away; Blauverschiebung = higher = comes nearer. All Spektrallinien shift. Huggins 1868: read a Rotverschiebung of Sirius; later measurements: Sirius really comes nearer.
### 03-1 end: scenes 15-17 and Remember (story finished day 22; block exam still open)
- Christian Doppler described the effect 1842, wanted to explain the colours of Doppelsterne (wrong: Sternfarben come from the temperature). Test 1845 with Schall: Buys Ballot, trumpeters on a moving train, musicians beside the track judged the Tonhöhe (Quelle moves, listeners stand).
- Radar measures speed: shifted TWICE: the car receives the wave already shifted, on the way back it is itself a moving Quelle. Car goes away: lower, twice shifted. Parked: no shift.
- Doppler-Sonographie (medicine): Ultraschall, thrown back by the Blutkörperchen, shows how fast the blood flows. Towards the Schallkopf: higher frequency.
- Remember: distance smaller = higher, bigger = lower. Schall: speeds relative to the Medium; moving Quelle and moving Beobachter not equal. f_B = f_S(c ± v_B)/(c ∓ v_S). Licht: only the relative speed.
- Mistake exercise, task 1 (day 22, still open): Quelle comes nearer: Nenner c − v, not c + v. (Here f_0 stands for f_S.)
- (reviews day 22) 1200 turns/min: ω = 125,7 s⁻¹. Vollkugel 5 kg, 0,2 m: J = 0,08. Weights 3 kg at 0,2 m + 1 kg at 0,4 m: J = 0,28. Distance to the axis divided by 4: J part divided by 16. Light in 2 ms: 600 km. Myonen: 10 km : 600 m = 16,7 mean ways. Lorentzfaktor at 0,5c: 1,15.
### 03-1 mistake exercise and block exam (day 22, exam 20/20; trainer still open)
- Mistake exercise 3 of 3: source comes nearer = Nenner c − v (waves pressed together, higher). 300 Hz, 140 m/s: 510; 700, 60: 850; 500, 20: 531,25.
- Exam values: 1000 Hz, 10 m/s away: 971,4; towards: 1030,3 (c = 340). 1500 Hz, c = 343: I run with 10 towards: 1543,7; car with 30 towards: 1643,8. 600 -> 640: v_S = 21,25. 400 Hz with v/c = 0,42 towards: 690. Radar at rest: shifted twice. Two formulas for Schall because it needs a Medium, Licht does not.
### 03-1 trainer (day 22, 3 of 3; block complete)
- 700 Hz, source 15 m/s towards: 732,3. Listener rides away with 11 m/s from 600 Hz: 580,6. 1000 -> 1148,6: v_S = 44 m/s.
- (review) Radio signal to a planet 5,4·10¹¹ m: 1800 s = 30 min. γ = L_0/L: 10 km measured as 250 m: 40. Double energy, same wheel: ω times √2.
- (review, day 22, 11:30) r_P v_P = r_A v_A: 8 AE, 6 km/s, 1,5 AE: 32 km/s. Lichtuhr: d = c·T_0 (4·10⁻⁹ s: 1,2 m). Plate 5 m × 3 m with 1/γ = 0,8: only the length in flight direction shrinks: 12 m². a = 2,5 AE: T = √a³ = 3,95 years. Lichtuhr d = 3 m, ship flies 4 m: light way 5 m (Pythagoras), v/c = 4/5, γ = 5/3.
## 05-1 Überlagerung, Interferenz und Schwebung (scene 1 of 12 read, exercise still open, day 22)
- Superpositionsprinzip: at the same place add the Auslenkungen, with Vorzeichen (up +, down −). Add Auslenkungen, not Intensitäten. This Überlagerung = Interferenz; with all waves (Schall, Wasser, Licht). An Interferenzmuster proves the Wellennatur.
- Gleichphasig: Berg meets Berg, Amplituden add: 2 mm + 2 mm = 4 mm.
### 05-1 continued: scenes 2-6 (day 22)
- Dauerhafte Auslöschung: same Frequenz, same Amplitude, Versatz half a Periode = half a Wellenlänge = Phasendifferenz 180° (Berg on Tal), sum 0 = Gegenschall. Time shift = T/2: 250 Hz, T = 4 ms, so 2 ms.
- Draw the sum: at a few places measure both Auslenkungen and add (2 and −0,5 give 1,5). Without Versatz the sum is highest, at half a wavelength smallest, between them every value. Cos in degrees: calculator on DEG, control cos 180° = −1.
- Gangunterschied Δs = difference of the ways from two sources (same Takt) to place P. Δs = kλ (k = 0, 1, 2 ...): konstruktive Interferenz, Maximum, loud. Same distance: Δs = 0, Maximum. Δs = (k + ½)λ: destruktive Interferenz, Minimum, quiet.
- Method: divide Δs by λ: whole number = loud, halbzahlig = quiet. λ 0,40 m, 1,40 m: 3,5 quiet; 4,0 and 5,2 m: Δs 1,2 = 3λ loud (3 being odd does not matter). λ = 0,60, k = 1: Minimum at 0,90 m.
- Places of equal Δs are Hyperbeln, the two speakers are their Brennpunkte: along one quiet line Δs stays the same (1,5λ).
- Different amplitudes: A = √(a₁² + a₂² + 2a₁a₂cos(Δφ)). 3 and 4: 180° gives 1 (a rest stays), 90° gives 5. 5 and 8 mm, 60°: √129 = 11,4.
- (review) 5 m Eigenlänge measured 4 m: v/c = √(1 − 0,64) = 0,6.
### 05-1 end: scenes 7-12 and Remember (story finished day 22; block exam and trainer still open)
- Both amplitudes equal: A = 2a·cos(Δφ/2). 0°: 2a; 90°: 1,41a; 120°: a; 180°: 0. Two waves of the same Frequenz give again a wave of this Frequenz; only the amplitude depends on the phases.
- Versatz to phase: Δφ = Δs/λ · 360° (whole λ = 360°). λ 8 cm, Δs 2 cm: 90°; 10 and 5: 180° = silence; 40 and 15: 135°.
- Backwards: 6 and 8 give 10, because 6² + 8² = 10² the Kosinus is 0: 90° or 270°, Versatz λ/4 or ¾λ. 5 and 12 give 13: 90° (0° would give 17, 180° 7).
- Kohärent = feste Phasenbeziehung (Phasendifferenz stays the same); only then the Interferenzmuster stands still. Two speakers on the same Verstärker: yes (same signal; loudness and distance play no role). Two foreign sources (speaker + radio, two torches): no, light and dark places change much too fast.
- Lichtwellen polarised senkrecht to each other can never cancel: no light/dark pattern (Remember: they do not interfere if you only measure the Intensität).
- Schwebung: two tones of almost the same Frequenz sound like one tone getting louder and quieter. Schnelle Schwingung (f₁ + f₂)/2, Schwebungsfrequenz f_S = |f₁ − f₂| = how often per second it gets loud, time between two loud moments 1/f_S. 440 and 444: 442 Hz, 4 Hz, every 0,25 s. 500 and 506: 503. 330,0 and 330,4: 0,4 Hz, 2,5 s. Reason: different Frequenzen, so the Phasendifferenz shifts all the time (im Takt, then Gegentakt), no lasting Auslöschung.
- Tuning: Gabel 440, string too low, 5 beats per second: 435 Hz. Smaller difference = slower beating; Schwebung gone = tuned. Beating gets faster (4 to 7) = turning the wrong way.
- Remember: f_ges = Σ f_i (here f = Auslenkung, added with sign). Δs = kλ: Maximum k-ter Ordnung. Δs = (k + ½)λ: Minimum k-ter Ordnung, k = 0 lies at ½λ.
### 16-1 mistake exercise, 05-1 guess exercise and block exam (day 22, exam 19/19; trainer still open)
- 16-1: in the Coulomb-Gesetz the Abstand is squared: k·q₁·q₂ = 0,108 N·m², r = 0,1 m: F = 0,108/0,1² = 10,8 N (not 1,08). Halber Abstand = vierfache Kraft.
- 05-1: two equal waves: A = 2a·cos(Δφ/2): a = 8 cm, 100°: 16·cos 50° = 10,3 cm; 135°: 6,1 cm; a = 4 cm, 100°: 5,1 cm. 6 and 2 cm at 90°: √40 = 6,32 cm. 5 and 12 at 180°: 7 cm.
- Destruktive Interferenz is used technically: Antischall in Kopfhörern gegen Lärm. Schwebungen are used for Stimmen von Instrumenten.
### 05-1 trainer (day 22, 3 of 3; block complete)
- In phase: amplitudes add (3 + 3 = 6 mm). 90°: 7 and 1 cm: √50 = 7,07 cm. Lärm 11 and Gegenschall 5 at 180°: 6 (difference).
## 05-2 Stehende Wellen (scenes 1-5 of 12, day 22)
- Stehende Welle = Überlagerung of two gegenläufige Wellen with the same Frequenz and Amplitude (entgegengesetzte Richtung), e.g. a wave on a string and its Reflexion at the fixed end. The pattern stays in place; every point only swings up and down with its own fixed amplitude. "Stehend" means the pattern, not the string.
- Knoten = place that never moves; Bauch = biggest Auslenkung. Knoten to next Knoten = λ/2, Bauch to Bauch = λ/2, Bauch to next Knoten = λ/4. λ = 50 cm: 25 cm and 12,5 cm. Bauch to the übernächster Knoten, λ = 40: 10 + 20 = 30 cm.
- Counting: from the 1st to the 4th Knoten only 3 distances. 2nd to 6th Knoten = 1,0 m: 4 distances of 0,25 m, λ = 0,5 m.
- String with two fixed ends (length L): at each end a Knoten; n Bäuche: L = n·λ/2, λ = 2L/n; n + 1 Knoten (ends counted). L = 1,2 m, 3 Bäuche: 0,8 m. 1,5 m, 4: 0,75 m. 2,0 m, 6 Knoten = 5 Bäuche: 0,8 m.
- Randbedingungen: both ends must be Knoten, so only wavelengths fit where a whole number of half waves gives L; only at single Frequenzen a clear pattern appears. L = 1 m: 0,5 m fits (4 halves), 0,8 and 1,5 m do not.
### 05-2 continued: scenes 6-10 (day 22; story not finished)
- Eigenfrequenzen: to each fitting wavelength belongs f = v/λ. Also for Schall between two walls, light between two mirrors. Deepest one = Grundschwingung (one Bauch), λ = 2L. Shorter string at the same Tempo: smaller λ, higher tone (guitar). L = 0,50 m, 200 m/s: λ = 1 m, 200 Hz.
- Tempo on the string v = λf: λ = 1,2 m, 110 Hz: 132 m/s; three Bäuche λ = 0,4 m: 330 Hz = 3 times. n Bäuche: f = n · Grundton (150 Hz, 4 Bäuche: 600 Hz). L = 0,5 m, 100 Hz: 100 m/s.
- Two speakers facing each other, same Takt: Bauch in the middle; Bäuche at x = k·λ/2, Knoten at x = (k + ½)·λ/2 from the middle (first at λ/4). λ = 0,6: Bäuche 0; 0,3; 0,6, Knoten 0,15; 0,45; 0,75 m. λ = 0,8: first Knoten 0,2 m, at 1,2 m a Bauch (1,2/0,4 = 3 whole). In Gegentakt: Knoten in the middle.
- Energy: vollständige Reflexion = no Energietransport (both waves carry equally much both ways). Teilweise Reflexion: energy flows to the wall (less comes back than goes there).
- Schall at a fixed wall: Schnelle = speed of the swinging air particles; at the wall Schnelleknoten and Druckbauch. Druck and Schnelle have their Knoten at different places, so always say Druckbauch or Schnelleknoten. First Druckknoten λ/4 before the wall.
### 05-2 end: scenes 11-12 and Remember (story finished day 23; block exam still open)
- Elektromagnetische Welle before a Metallspiegel: charges in the Leiter shift at once, so the elektrische Feld is null at the surface = Knoten (like the Schnelle at a fixed wall); the Magnetfeld has a Bauch there. Mikrowelle λ = 12 cm: next E-Knoten 6 cm before the plate.
- Seiches = stehende Wellen of whole lakes (Genfersee): wind piles up the water at one shore, then it swings back and forth; no Wellenberge travel.
- Remember: Knoten–Knoten = Bauch–Bauch = λ/2, Bauch–next Knoten = λ/4, L = n·λ/2, n Bäuche have n + 1 Knoten (7: 8); vollständige Reflexion: no energy transported.
### 05-2 proof exercise and block exam (day 23, exam 19/19; trainer still open)
- Frequency of a string, steps: L = n·λ/2 -> λ = 2L/n -> numbers -> f = c/λ (= n · Grundfrequenz). 2 m, 4 Bäuche, 240 m/s: 1 m, 240 Hz (4 × 60). 1,5 m, 2, 510 m/s: 1,5 m, 340 Hz. 0,6 m, 5, 96 m/s: 0,24 m, 400 Hz (5 × 80). Mistakes: L = n·λ, λ = L/n (a Bauch is only half a wavelength), f = c·λ (it is a Quotient).
- Counting of Knoten from the middle: k = 0 is the first; λ = 80 cm, k = 1: 60 cm; λ = 0,4 m, k = 2: 0,5 m. 1st to 3rd Knoten 56 cm: 2 distances, λ = 56 cm. A stehende Welle often comes from Reflexion of a fortlaufende Welle.
### 05-2 trainer (day 23, 3 of 3; block complete)
- λ = 14 cm: Knoten 7 cm apart. L = 30 cm, 2 Bäuche: λ = 30 cm. λ = 76 cm, k = 2: (2 + ½)·38 = 95 cm from the middle.
## 05-3 Doppelspalt und dünne Schichten (scenes 1-4 of 12, day 23)
- Two narrow slits give not two lines but many Streifen: the waves of both slits overlap. Gangunterschied under the angle α: Δs = d·sin α (d = distance of the slit middles). Middle α = 0: Δs = 0, bright.
- Hell: Δs = kλ; dunkel: Δs = (k + ½)λ, k = 0, 1, 2 ... = Ordnung; middle = Hauptmaximum k = 0. Divide Δs by λ: 1400/700 = 2 bright; 1050/700 = 1,5 dark. λ = 600 nm, k = 1 dark: 900 nm. d = 3,0 µm, λ = 500 nm, 30°: 1500/500 = 3rd Ordnung.
- Needs kohärentes light (Laser, fixed phase relation), a torch gives no stable Streifen. Thomas Young, around 1800, Doppelspaltversuch: Teilchen would give two bright lines; dark places in spite of light from both slits show the Wellennatur. Elektronen give Streifen too: Teilchen have Wellencharakter.
- Streifenabstand Δx = λL/d (L = Schirmabstand). Why: d·sin α = kλ, tan α = x/L, for small angles sin ≈ tan (2°: both 0,0349), so x ≈ k·λL/d. All in metres: 600 nm, 0,3 mm, 2 m: 4 mm. 500 nm, 0,25 mm, 3 m: 6 mm. 650 nm, 0,26 mm, 4 m: 10 mm. k-th Maximum at k·Δx: Δx 2 mm, k = 3: 6 mm.
### 05-3 continued: scenes 5-10 (day 23; story not finished)
- Turned round: λ = Δx·d/L; d = λL/Δx. Δx 5 mm, d 0,3 mm, L 3 m: 500 nm. 4,5 mm, 0,2 mm, 1,5 m: 600 nm. 10 Streifenabstände on 4,0 cm: Δx = 4 mm, d 0,25 mm, L 1,6 m: 625 nm. 600 nm, 2 m, 3 mm: d = 0,4 mm.
- Dark Streifen: x = (k + ½)·λL/d, λ = x·d/((k + ½)L). 3 mm, k = 1, d 0,3 mm, L 1 m: 600 nm.
- Δx: longer λ (red instead of green) or bigger L: wider; bigger d: closer (3 times d: a third, 6 -> 2 mm). d and L both doubled: same.
- Δx = λL/d is only a Näherung for small angles (Schirm far away, Streifen near the middle). Slits extremely close together: exact: sin α = kλ/d, α = arcsin (key sin⁻¹, on Grad; control sin⁻¹(0,5) = 30°), then x = L·tan α. 600 nm, 4 µm, k = 1: 0,15, 8,63°, L = 2 m: 0,303 m. 600 nm, 1,5 µm: 0,4, 23,6°.
- 2nd Ordnung: start again with k = 2 (the sine doubles, not the angle and not x). sin α > 1: this Maximum does not exist, so only finitely many Ordnungen: k ≤ d/λ (2000/600 = 3,3: highest k = 3).
- The middle Streifen is brightest, outer ones weaker, because of the single slit: one slit covered: the fine Streifen vanish, the Beugungsmuster des Einzelspalts stays (one broad bright spot with weaker edges). It lies as Hüllkurve over the Streifen. Spaltbreite b decides the width of the Hüllkurve: broader slits = narrower Hüllkurve; narrower slits = broader, more bright Streifen under it. Spaltabstand d decides only the Streifenabstand.
### 05-3 end: scenes 11-12 and Remember (story finished day 23; block exam and trainer still open)
- Dünne Schicht (Seifenblase, Ölfilm on a puddle): white light is reflected at the outer and the inner side (upper and lower side); the two Teilstrahlen interfere, the second has the longer way. One Wellenlänge löscht sich aus, you see the Komplementärfarbe of it. No Farbstoffe needed (leaves, ink, coloured glass: Farbstoffe swallow part of the light, always the same colours).
- Looking at a slant changes the way in the layer: another Wellenlänge is extinguished, another colour. So the Ölfilm changes its colour with the angle, red glass does not.
- Newton-Ringe: slightly curved Linse on a flat Glasplatte, touching in the middle; between them a Luftschicht, thicker towards the outside. Light reflected at its top and bottom interferes. Equally thick places lie on circles, so rings. White light: coloured rings (each Wellenlänge extinguished at another thickness). Green Laser: green and dark rings.
- Remember: Δs = d·sin α; Maxima Δs = kλ, Minima (k + ½)λ, k = 0, 1, 2 ... on each side of the middle (Minimum k = 0 at ½λ). tan α = x/L, small angles Δs/d ≈ x/L. Δx = λL/d only for small angles, L much bigger than d. Higher Maxima are weaker; Beugung at the single slit (Spaltbreite b) forms the Hüllkurve.
### 09-2 "same on both sides", 05-3 proof exercise and block exam (day 23, exam 19/19; trainer still open)
- W = Q(U₁ − U₂): first : Q, then + U₂: U₁ = W/Q + U₂; U₂ = U₁ − W/Q. ½mv² = QU: · 2, : m, root: v = √(2QU/m). Work from outside to inside; the opposite of the square is the root.
- Derivation of Δx: (1) Δs = d·sin α; (2) bright at whole Wellenlängen: d·sin α = kλ; (3) small angles: sin α ≈ tan α = x_k/L; (4) put in: d·x_k/L ≈ kλ; (5) x_k ≈ k·λL/d; (6) from k to k+1: Δx ≈ λL/d. Wrong lines: x_k = k·d/(λL), Δx = λd/L (farther away = Streifen farther apart, L on top), d·sin α = λ/2 (there the waves extinguish). Smaller Spaltabstand pulls the pattern apart.
- Exam types: d 0,1 mm, L 4 m, Δx 24 mm: 600 nm. 600 nm, 17 µm, k = 2: 4,05°. 500 nm, 0,01 mm, k = 2: 5,74°, at L = 2 m 20,1 cm (exact with tan). Δs 1,5 µm, 600 nm: 2,5, dark.
- Reviews: 2 C at 36 million V = 7,2·10⁷ J = 20 kWh (1 kWh = 3,6·10⁶ J). Fluss counts only the charge inside: +9 and −3 nC: 6 nC/ε₀ = 678 N m²/C. Rucksack up and back to the start: Gewichtskraft does zero work.
### 05-1 explain exercise and 05-3 trainer (day 23, 3 of 3; block 05-3 complete)
- Trainer types: Δx = λL/d (500 nm, 0,5 mm, 3 m: 3 mm); λ = Δx·d/L (5,5 mm, 0,4 mm, 4 m: 550 nm); α = arcsin(kλ/d) (700 nm, 19 µm, k = 1: 2,11°).
- Reviews: g from a Fadenpendel: g = 4π²l/T² (0,8 m, 10 swings in 18 s: T = 1,8 s, g = 9,75). On the Moon (1,62) 1 m: 4,94 s, on earth about 2 s. Stretching a spring from 0,2 to 0,4 m (150 N/m): ½D(x₂² − x₁²) = 9 J; square first, then subtract.
## 06-1 Huygens: Reflexion und Brechung (scenes 1-6 of 18, day 23; story not finished)
- Prinzip von Huygens (17th century): every point a wave reaches sends out a small wave itself, the Elementarwelle (circle, radius c·t). The Einhüllende (line touching all Elementarwellen) is the new Wellenfront. Holds for water, Schall, light.
- Wellennormale: stands at right angles on the front and shows where the wave runs. Front in north-south: runs east or west. A circular front becomes a bigger circle touching all Elementarwellen.
- Fresnel (about 130 years later) added the Interferenz: Elementarwellen strengthen or extinguish each other. Only this explains dark places behind a gap.
- Wave hits a wall at a slant: the place hit first has the biggest circle. Radius c·t, double time = double radius. Circles get evenly smaller along the wall, so the common Tangente is a straight line.
- Lot = the line at right angles to the wall. Same Tempo before and after: the triangles are deckungsgleich, so Reflexionsgesetz α' = α. Angles are measured to the Lot: 35° to the wall itself = 55° to the Lot.
- On squared paper: the part along the wall stays, the part at right angles to it turns round. Flat wall: (3 right, 2 down) becomes (3 right, 2 up). Upright wall: (3 left, 2 down). Angle to the Lot, flat wall: tan α = right/down: 3/2: 56,3°; 4 right, 3 down: tan α = 4/3, 53,1° (3/4 would give the angle to the wall). Calculator on Grad, tan⁻¹.
### 06-1 scene 7, text only (question not answered yet), and review 13:09 (day 23)
- Brechung: in flat water the waves are slower. In time t the front runs L₁ = c₁t in deep water, the Elementarwelle in flat water only L₂ = c₂t, so the Tangente bends; the new front lies flatter to the border. Frequenz is the same in both zones (equally many crests per second); Brechung arises only because the Ausbreitungsgeschwindigkeit is different.
- Reviews: force F = −∇E_pot points to where E_pot gets smaller. E_pot = −GMm/r: 3 times the distance = one third (−6 GJ becomes −2 GJ); at r = 2R: −½mgR.
### 06-1 continued: scenes 7-12 (day 23; story not finished)
- Slower medium: Knick towards the Lot; faster medium (flat to deep water): away from the Lot. Frequenz stays.
- Huygens drawing: L₁, L₂ share one Hypotenuse |AB'|: sin δ₁ = L₁/|AB'|, sin δ₂ = L₂/|AB'|. L₁ 0,50, Hypotenuse 0,80: δ₁ = sin⁻¹(0,625) = 38,7°. Calculator on Grad (DEG).
- L₂ from time: t = L₁/c₁, L₂ = c₂t. 0,60 and 0,40 m/s, L₁ = 0,90 m: t = 1,5 s, L₂ = 0,60 m.
- Brechungsgesetz: sin δ₁/sin δ₂ = L₁/L₂ = c₁/c₂ (Hypotenuse and t cancel). L₁ = L₂: same Tempo, no Knick.
- sin δ₂ = (c₂/c₁)·sin δ₁. The ratio holds for the Sinus, NOT for the angles. c₁/c₂ = 2, 30°: 14,5°. Ratio 1,5, 50°: 30,7°. 45° to 30°: c₁/c₂ = 0,707/0,5 = 1,41.
- Light: n₁ sin δ₁ = n₂ sin δ₂. Brechzahl n = c/c_M says how many times slower light is in the material than in Vakuum; Luft n about 1; Eis 1,31; a Glas 1,5. Smaller n = faster light. sin δ_Luft = n_Glas·sin δ_Glas. n = 1,6: c_M = 3,0·10⁸/1,6 = 1,88·10⁸ m/s.
### 06-1 continued: scenes 13-16 (day 23; story not finished)
- Same law as for water: c₁ = c/n₁, c₂ = c/n₂, c cancels: sin δ₁/sin δ₂ = c₁/c₂ = n₂/n₁ (crosswise!), so n₁ sin δ₁ = n₂ sin δ₂. From Luft: ratio = n₂.
- Angle: first sin δ₂ = n₁ sin δ₁/n₂, then sin⁻¹. Luft to Eis (1,31) 50°: 0,585, 35,8°. Luft to Wasser (1,33) 45°: 32,1°. Luft to Diamant (2,4) 60°: 21,2°. n from angles: 60° in Luft, 35° in Glas: n = sin 60°/sin 35° = 1,51.
- Out of glass/water into Luft: light gets faster, bends away from the Lot. Into the slower medium: towards the Lot. Wasser 40°: sin δ₂ = 1,33·sin 40° = 0,855, 58,7°.
- Grenzwinkel δ_g: angle of incidence for which δ₂ = 90° (ray runs flat along the border). sin δ_g = n₂/n₁; against Luft sin δ_g = 1/n. Diamant 24,6°, Wasser 48,8°. Smaller n = bigger Grenzwinkel.
- Review: satellite to height 4R: r = 5R, factor 1 − 1/5 = 0,8 of mgR.
### 06-1 end: scenes 17-18 and Remember (story finished day 24; exercise, block exam and trainer still open)
- Totalreflexion: above the Grenzwinkel sin δ₂ would have to be bigger than 1, impossible: all light stays inside. Only when light comes from the material with the bigger Brechzahl. Luft to Wasser: never. Always check first whether the angle is below the Grenzwinkel; then normal Brechung. Glas 1,6, 45°: δ_g = 38,7°, so Totalreflexion.
- Wavelength: Frequenz stays, light slower, crests closer: λ_M = λ/n, c_M = λ_M·f. 600 nm: n = 1,2 gives 500 nm, n = 1,5 gives 400 nm. Back to Luft: λ = n·λ_M (1,4·450 = 630 nm). λ down to 2/3: Tempo 2/3, Frequenz same. Bigger n = slower light and smaller λ.
- Remember: every point hit sends an Elementarwelle; Einhüllende = new front; in one medium they run as fast as the original wave. Reflexion: same medium, same radii, α = α'. Brechung: other Tempo, other radii, other direction. sin δ₁/sin δ₂ = c₁/c₂ = n₂/n₁.
### 06-1 mistake exercise (day 24)
- Typical mistake: sin β = n₂ sin α/n₁. Right: sin β = n₁ sin α/n₂. Luft to Glas 1,5: 0,45 gives 0,3; 0,6 gives 0,4. In the denser medium the angle gets smaller.
### 06-1 block exam (19/19) and trainer (3 of 3; block complete, day 24); 21-2 guess exercise
- Glas 1,5 to Luft at 40°: sin = 0,964 < 1, so still Brechung, 74,6° (Grenzwinkel 41,8°). Radii of the Elementarwellen are proportional to the time passed: therefore the reflected front is straight. L₂ = 0,2 m, Hypotenuse 0,5 m: sin δ₂ = 0,4, 23,6°. Water wave 25 to 20 cm/s, 60°: 43,9°. n = 1,4 against Luft: Grenzwinkel 45,6°.
- 21-2: 200 m ship at 0,6c: 160 m; 100 m at 0,99c: 14,1 m; 300 m at 0,5c: 259,8 m. Only the length in flight direction shrinks; on board nobody notices.
## 06-2 Huygens: Beugung am Spalt (scenes 1-4 of 9, day 24; story not finished)
- Beugung: each point in the opening sends an Elementarwelle, these run sideways too, so a wave gets into the geometrischer Schatten (where straight rays never come). Behind a very narrow slit the spot is broader than the slit, brightest in the middle. Music through a door gap goes round the corner.
- Fresnel: all Elementarwellen are added with their phases. Straight on (φ = 0) all ways are equal, Gangunterschied zero: bright Hauptmaximum. Beside it dark Streifen.
- 1st Minimum: way of the two Randstrahlen differs by b sin φ = λ (a WHOLE Wellenlänge). Then each ray of the upper half has a partner in the lower half with λ/2: all pairs extinguish. Rand to Mitte: λ/2 (500 nm: 250 nm).
- Minima: sin φ_n = nλ/b, b = Spaltbreite, n = 1, 2, 3 ... Hauptmaximum from first Minimum left to first right: Öffnungswinkel 2φ₁. b = 4λ: 0,25, 14,5°, 2φ₁ = 29°. b = 10λ: 5,74°. b = 3λ: 19,47°, 2φ₁ = 38,9°. φ₁ = 20°: b/λ = 1/sin 20° = 2,9.
### 06-2 continued: scenes 5-8 (day 24; story not finished)
- 2nd Minimum: Randstrahlen differ by 2λ, slit in four parts, neighbours differ by λ/2, extinguish in pairs; same for every n. Only Minima with nλ/b ≤ 1: b = 3,5λ: three on each side; b = 5,4λ: five on each side, 10 together. 650 nm, 2,6 µm, n = 2: sin = 0,5, 30°. 500 nm, 4 µm, n = 3: 0,375, 22,0°.
- On the wall (small angles): x_n = nλa/b, a = distance to the wall. Bright Mittelfeld is 2x₁ = 2λa/b wide. 600 nm, 2 m, 0,12 mm: 1,0 cm. 500 nm, 0,25 mm, 3 m, n = 2: 12 mm. 450 nm, 0,30 mm, 2 m: Mittelfeld 6 mm.
- Turned round: λ = x₁b/a. Measure from Minimum to Minimum and halve (forgotten: λ comes out double). 0,14 mm, 2 m, 1,5 cm apart: x₁ = 7,5 mm, 525 nm. b = λ/sin φ₁: 630 nm, 0,30: 2,1 µm.
- Pattern depends only on λ/b: narrower slit = wider picture (half b: double x₁); bigger λ = wider, red is bent more than blue. 480 nm 4,0 mm -> 600 nm 5,0 mm. λ and b both doubled: same.
### 06-2 end: scene 9 and Remember (story finished day 24; exercise, block exam and trainer still open)
- Window: b = 1000λ gives sin φ₁ = 0,001, Öffnungswinkel about 0,1°: not noticed. Schall has λ from cm to metres, a door is a narrow slit for it: you hear round the corner but do not see round it. Beugung is strong when the opening is not much bigger than λ: door 0,9 m: 3 m tone is bent more than 3 cm (door 30λ wide).
- Babinetsches Prinzip: a wire/hair and a slit of the same width give the same Beugungsbild (beside the bright middle spot). Thinner hair: Streifen farther apart. b = λa/x₁: 650 nm, 2 m, 1,3 cm: 0,1 mm.
- Remember: every point of the opening is centre of an Elementarwelle; they also run into the geometrischer Schatten. Randstrahlen: b sin φ. Minimum n: sin φ_n = nλ/b. Small angles: x_n = nλa/b; Hauptmaximum 2λa/b wide. Picture scales with λ/b.
### 05-2 explain, 06-2 guess exercise and block exam (day 24, exam 19/19)
- Eigenfrequenz = Frequenz at which a stehende Welle forms between two Reflektoren. Bauch = place of maximale Auslenkung of a stehende Welle.
- Hauptmaximum 2λa/b: 532 nm, 0,1 mm, 4 m: 42,6 mm. 450 nm, 0,05 mm, 4 m: 72 mm. 650 nm, 0,2 mm, 3 m: 19,5 mm. 650 nm, 500 µm, 1 m: 2,6 mm. Narrower slit = wider spot.
- 600 nm, b = 7 µm, n = 3: 14,9°. b = 13λ: 4,41°. 550 nm, 250 µm, 2 m: x₁ = 4,4 mm. b = 2,5λ: 2 Minima on each side. Minima 1,62 cm apart, 0,2 mm, 3 m: 540 nm.
### 06-2 trainer (day 24, 3 of 3; block complete) and review 12:13
- 500 nm, 200 µm, 3 m: Hauptmaximum 15 mm. 550 nm, 450 µm, 3 m: x₁ = 3,67 mm. First Minima 4,2 mm apart, 300 µm, 1 m: halve (2,1 mm), λ = 630 nm.
- Review: λ = 3 m, 5 Hz: v = 15 m/s, 45 m in 3 s. y = 0,2 cos(5x − 20t): v = ω/k = 4 m/s (ω stands before t, k before x). Push along a spiral spring = Längswelle (direction of the swinging counts). y' = y − x: (0,2), (1,3), (4,6) lie on the same Isokline (slope 2).
## 02-1 Freie und gedämpfte Schwingung (scenes 1-4 of 15, day 24; story not finished)
- Without Reibung a spring would swing for ever; with it it gets quieter and stops. Rückstellkraft F = −kx (proportional to the Auslenkung, always to the Ruhelage, does not depend on the movement). k = Federkonstante in N/m, x in metres: 40 N/m, 5 cm: 2 N.
- Newton: m·ẍ = −kx, so ẍ + (k/m)x = 0, short ẍ + ω₀²x = 0. Eigenkreisfrequenz ω₀ = √(k/m) in s^-1: stiffer spring faster, heavier mass slower. 18/2: 3; 50 N/m, 0,5 kg: 10; 45, 0,2 kg: 15. k = mω₀²: 3 kg, 4 s^-1: 48 N/m.
- Lösung x(t) = x̂·sin(ω₀t + φ), x̂ = Amplitude. Check: derive twice: ẍ = −ω₀²x (2 sin(3t): ẍ = −9x). Put into mẍ = −kx: mω₀² = k. The Amplitude cancels: pulled twice as far, ω₀ stays the same.
### 02-1 continued: scenes 5-8 (day 24; story not finished)
- T = 2π/ω₀, f = ω₀/(2π): ω₀ = 3: T = 2,09 s; 15: f = 2,39 Hz. ω₀ ∝ 1/√m: 9 times the mass: a third. 4 times stiffer spring: ω₀ doubles.
- Energie at the greatest Ausschlag all in the spring: E = ½k·x̂², without Reibung constant. 50 N/m, 0,2 m: 1 J; 80 N/m, 15 cm: 0,9 J.
- In oil: Reibung proportional to the Geschwindigkeit, F_R = −d·ẋ (zero at the Umkehrpunkt). mẍ + dẋ + kx = 0. Abklingkonstante δ = d/(2m) in s^-1 (d in kg/s): 6 and 3 kg: 1; 8 and 2 kg: 2. d = 2mδ: 4 kg, 1,5: 12 kg/s. Normalform (divided by m): ẍ + 2δẋ + ω₀²x = 0.
- Damped it swings a bit slower: ω_d = √(ω₀² − δ²), always smaller than ω₀ (equal only for δ = 0). 5 and 3: 4; 10 and 6: 8; 13 and 5: 12. From m, d, k: first ω₀, then δ, then ω_d: 2 kg, 12 kg/s, 200 N/m: 10, 3, 9,54.
- Three cases (Türschliesser): δ < ω₀ Schwingfall (weak, swings beyond the end position x = 0); δ > ω₀ Kriechfall (too strong, creeps slowly); δ = ω₀ aperiodischer Grenzfall: nothing swings and the door is closed fastest.
### 02-1 end: rest of scene 8, scenes 9-15 and Remember (story finished day 24; block exam still open)
- Grenzfall: x(t) = e^(−δt)(X₁ + t·X₂). Autositz ω₀ = 6, δ = 2: Schwingfall, swings a few times with smaller Ausschlag; to stop without swinging it needs more Dämpfung.
- Why three cases: put x = e^(λt) into the Normalform, each derivative gives a factor λ: charakteristisches Polynom λ² + 2δλ + ω₀² = 0 (ẍ + 6ẋ + 8x = 0 -> λ² + 6λ + 8 = 0). λ = −δ ± √(δ² − ω₀²). Under the root: positive = Kriechfall, two different real λ; zero = Grenzfall, one double real λ, ω_d = 0; negative = Schwingfall, two konjugiert komplexe λ (δ 3, ω₀ 5: 9 − 25 < 0). δ = 0: λ = ±iω₀, rein imaginär, never dies away. δ = 5, ω₀ = 4: λ = −5 ± 3 = −2 and −8, Kriechfall.
- Set the Grenzfall: δ = ω₀ -> d = 2mω₀. 3 kg, 48 N/m: ω₀ = 4, d = 24 kg/s; 0,5 kg, 32 N/m: d = 8. d bigger: door only closes slowly. 4 times stiffer spring with the same Dämpfer: ω₀ doubles, δ < ω₀, door swings over (d would have to be doubled).
- A door turns: Drehschwingung, same equation with Trägheitsmoment J for m and Winkel φ for x.
- Schwingfall: x(t) = x₀e^(−δt)·cos(ω_d t + φ₀) = Hüllkurve times Schwingung. Hüllkurve ±x₀e^(−δt): not linear, in equal times always the same Bruchteil is lost; bigger δ falls faster. 10 cm, 0,5, 2 s: 3,68 cm; 15 cm, 0,2, 3 s: 8,23 cm; 16 -> 8 cm in 2 s: after 6 s 2 cm.
- Read from the curve: x₀ at t = 0; T = from one Gipfel to the next, stays the same; ω_d = 2π/T (1,57 s: 4 s^-1; 1st to 3rd Gipfel 4 s = two Perioden, T = 2 s, 3,14). δ = (1/T)·ln(Gipfel/next Gipfel): 6 and 3 cm, 1,57 s: 0,44; 8 and 5 cm, 2 s: 0,235. Next one 1,5 instead of 3 cm: δ doubles (ln 4 = 2 ln 2).
- Counting: x̂_n = x̂₀·q^n, q = part that stays (loses 20 %: 0,8; 30 %: 0,7). 50 cm, 4 times 0,8: 20,5 cm; 40 cm, 10 % loss, 5 times: 23,6 cm. Do not subtract 4 times 10 cm.
- Remember: Gesamtenergie E = ½k·x̂² = ½m·ω₀²·x̂².
### Reviews day 24, 12:26-13:07 and 33-1 exercise
- Tone into water: f stays, λ grows like v: 340 -> 1480 m/s, 0,85 m -> 3,7 m. Spule: the Durchmesser does not count in H = NI/L. y' = y − 3x + 2 with y = mx + 1: the x must drop out, m = 3. Isokline of 3x + 2y = 6: y = 3 − 1,5x. Euler: never forget h in y₁ = y₀ + h·y'₀ (y' = 2y, 1, h 0,2: 1,4).
### 02-1 curve exercise and block exam (19/19), reviews and 23-1 mistake exercise (day 25; 02-1 trainer still open)
- Damped curve x(t) = x₀e^(−δt)·cos(ω_d t): x₀ = Auslenkung at the start, δ = d/(2m) stands in the exponent (0,5 kg, 0,7 kg/s: 0,7; 1 kg, 1,4: 0,7), ω_d sets the Takt. Bigger δ: klingt schneller ab; it does not start higher, the Takt stays the same. From a drawing: first x₀, then T -> ω_d = 2π/T, then δ from two Gipfel (4 and 2,9 cm, 1,57 s: 0,2; ω_d 4).
- Exam sums: 0,5 kg, 50 N/m: T = 0,63 s. 2 kg, 8 kg/s, 50 N/m: ω_d = √21. 2 kg, 8, 18: √5 = 2,24. Grenzfall 5 kg, 180 N/m: d = 60 kg/s. Mass times 4: ω₀ half. 200 N/m, 0,1 m: 1 J. 20 cm, δ 0,1, 10 s: 7,36 cm. δ = 0 is the case with λ = ±iω₀.
- Stehende Welle: Bauch to the next Knoten λ/4, to the one after that λ/4 + λ/2 (λ 40 cm: 30 cm). 2nd to 6th Knoten = four times λ/2 (1 m: λ = 0,5 m). Fits on L when a whole number of λ/2 fits (1 m: 0,5 m yes; 0,8 and 1,5 m no).
- Stefan-Boltzmann: T 3 times -> P 81 times, 5 times -> 625 times (hoch 4, not mal 4): 10 W -> 810 W; 30 W -> 18750 W.
### 02-1 trainer (day 25, 3 of 3; block complete)
- δ = d/(2m): 1 kg, 10 kg/s -> 5 s^-1. Grenzfall d = 2√(mk): 3 kg, 300 N/m -> 60 kg/s. Hüllkurve x₀e^(−δt): 17 cm, 0,1, 7 s -> 8,44 cm.
## 02-2 Erzwungene Schwingung und Resonanz (scenes 1-4 of 13, day 25; story not finished)
- Erzwungene Schwingung: a periodic outer force acts all the time: mẍ + dẋ + kx = F₀ sin(ωt) (right side = Antrieb instead of 0). ω stands before t: F = 15 N·sin(4t): T = 2π/4 = 1,57 s, 15 N is only the largest force. Example: unwuchtige Trommel of a washing machine; child on a swing pushed in the right Takt.
- Full solution = Einschwingvorgang (gedämpfte Eigenschwingung, dies away with e^(−δt); depends on the start) + stationäre Schwingung A·sin(ωt − φ) (constant amplitude, Erregerfrequenz ω of the outer force, does not depend on the start). δ 0,5, 6 s: 4,98 % left.
- Eigenfrequenz ω₀ = √(k/m), f = ω₀/(2π). 0,2 kg, 80 N/m: 20 s^-1; 0,25 kg, 100 N/m: 20 s^-1 = 3,18 Hz; ω₀ 7: 1,11 Hz. Resonanz: ω near ω₀ -> Ausschlag gets very large.
- Amplitude at ω = ω₀: A = (F₀/m)/(2δω₀). First F₀/m! 2 N, 1 kg, δ 1, ω₀ 10: 0,1 m; 6 N, 2 kg, 0,5, 4: 0,75 m. Damping keeps A finite: δ three times -> A a third (12 -> 4 cm). Smaller δ: higher, sharper peak.
### 02-2 continued: scenes 5-6 (day 25; story not finished)
- Whole formula: A = (F₀/m)/√((ω₀² − ω²)² + (2δω)²). Steps: first part ω₀² − ω², second part 2δω, square both, add, root, then divide. F₀/m 4, ω₀ 5, δ 1, ω 3: 16 and 6, √292 = 17,1, A = 0,234 m (at ω₀: 0,4 m). F₀/m 10, 4, 1,5, 2: 12 and 6: 0,745 m.
- ω much larger than ω₀: A very small (huge Nenner). ω -> 0: A = F₀/(mω₀²) = F₀/k = Dehnung by a force at rest.
- Gipfel with damping a bit below ω₀: ω_R = √(ω₀² − 2δ²) (do not forget the 2). ω₀ 5, δ 2: √17 = 4,12; 9 and 4: 7. More damping -> peak moves to lower frequencies.
### 02-2 continued: scenes 7-10 (day 25; story not finished)
- Lehrsche Dämpfung D = δ/ω₀; ω_R = ω₀√(1 − 2D²). From D = 1/√2 (0,71) on there is no Gipfel at all (ω₀ 10, δ 8: D 0,8: none).
- Güte Q = 1/(2D): how many times the Ausschlag at ω₀ is bigger than the Erregerausschlag A_E = F₀/k (Dehnung by the same force at rest). ω₀ 12, δ 2: D 1/6, Q 3; 20 and 1,25: D 0,0625, Q 8. More damping -> smaller Q.
- Phasenverschiebung φ = how far the machine runs behind the force. ω ≪ ω₀: about 0° (im Takt); below ω₀ 0-90°; exactly ω₀: 90°; above 90-180°; ω ≫ ω₀: nearly 180° (gegenphasig).
- At ω = ω₀: force and Geschwindigkeit always have the same sign, Energiezufuhr is maximal; x has its maximum a quarter period after F, so at the largest Auslenkung F = 0.
### 02-2 end: scenes 11-13 and Remember (story finished day 25; exercise and block exam still open)
- Phase: tan φ = 2δω/(ω₀² − ω²), then tan^-1 (calculator on Grad). Above ω₀ the result is negative: add 180°. ω₀ 5, δ 1, ω 3: 6/16 = 0,375 -> 20,6°; 6, 1, 4: 0,4 -> 21,8°; 4, 1, 8: 16/(16 − 64) = −0,333 -> −18,4° + 180° = 161,6°; tan φ = −0,625 -> 148°; −1 -> 135°.
- No damping, ω = ω₀: x(t) = F₀/(2mω₀)·t·sin(ω₀t) (as taught). Amplitude F₀t/(2mω₀) grows linearly with time (not quadratically) until something breaks = Resonanzkatastrophe. 6 N, 1 kg, 3 s^-1: 1 m per s, 5 s: 5 m; 4 N, 0,5 kg, 2 s^-1, 3 s: 6 m; 0,5 m after 10 s -> 1,5 m after 30 s.
- Unwanted: washing machine, bridges, Hochhaus in an Erdbeben (0,25 Hz: dangerous at T = 1/f = 4 s). Wanted: Rüttelplatte (packs the ground), antennas and filters in the radio (set the Eigenfrequenz to the Senderfrequenz, others hardly react). Eigenfrequenz 8 Hz, Schleudern at the end 20 turns/s: wobbles most for a short time at about 8 turns/s; far above, A is small again. Help: more damping.
- Remember: stationär x(t) = A(ω)·sin(ωt − φ(ω)), Erregerfrequenz. ω_R = √(ω₀² − 2δ²) only with weak damping.
### Reviews day 25, 10:00-11:10 (four times 5/5)
- Doppler: hooting car in a circle, you in the middle: original frequency (only a change of distance counts). In front λ_B = (c − v_S)/f (500 Hz, 40 m/s: 0,6 m), behind each wave is v_S·T longer. Coming 640 Hz, 20 m/s: 680 Hz.
- Gegenton shifted by half a period (250 Hz: 2 ms), 180°. Minima Δs = (k + ½)λ: 0,6 m, k = 1: 0,9 m. String: n Bäuche, n + 1 Knoten; f₁ = v/(2L) (0,5 m, 200 m/s: 200 Hz); 4 Bäuche: 4·f₁. Glow: dunkelrot, gelblich-weiss, bläulich-weiss, never green.
- Euler: y' = 2y, 3, h 0,1: 3,6; y' = y, 4, h 0,5, two steps: 9. Differenzenquotient (2,5 − 2,0)/0,2 = 2,5. Needs an Anfangswert.
### 06-1 explain, 02-2 block exam (19/19) and trainer (day 25, 3 of 3; block complete), reviews 12:11 and 12:26
- Grenzwinkel: only for n₁ > n₂: sin δ_g = n₂/n₁; above it Totalreflexion (name the formula too when explaining).
- 02-2 exam sums: 9 N, 5 kg, δ 1, ω = ω₀ = 18: 0,050 m. A/A_E = Q = ω₀/(2δ): 17 and 2: 4,25; 10 and 1: 5. ω_R for 14 and 2: √188 = 13,71. m 1, k 100, δ 1, F₀ 2: at ω 10: 0,1 m, at ω 6: 0,031 m with φ = 10,6°. No damping, 1 N, 0,5 kg, ω₀ 2, 4 s: 2 m. Trainer: 2 N, 1 kg, 11, 3, ω 2: 0,0170 m.
- No Resonanzmaximum for D ≥ 1/√2. Energiezufuhr maximal at ω₀ because force and Geschwindigkeit are in Phase.
- Doppler: Schall needs a Medium (Luft); all speeds, also v_S, are measured relative to the moving air (wind). So moving source and moving Beobachter are not the same. Passing motorbike 600 Hz, 40 m/s: 680 -> 536,8 Hz, drop 143,2 Hz.
- Two speakers in the same Takt: Δs = 5,2 − 4,0 = 1,2 m = 3λ (λ 0,40 m): whole number = laut. Wien: T doubled -> λ_max halved; λ_max 10 µm -> 290 K (about room temperature).
- Euler: y' = x − y, y(0) = 2, h 0,5: y₁ = 1, y₂ = 1 + 0,5·(0,5 − 1) = 0,75. For y' = s − qy: y_(i+1) = (1 − hq)·y_i + hs.
- Residuum = gemessen minus berechnet; −4: measured value is 4 smaller than the computed one, point below the line.
## 12-1 Der Drehimpuls als Vektor (day 25; only intro and scene 1 text read, question not answered)
- Goal: L = r × p with components. Drehstuhl with a fast wheel: tilt the axis up, the chair starts to turn, nobody pushed: Drehimpuls is a Vektor. Rechte Hand: curl the fingers in the Drehrichtung, the thumb points in the direction of L.
### 12-1 continued: scenes 1-4 (day 25; story not finished)
- Von oben gesehen Gegenuhrzeigersinn: L up, out of the table; Uhrzeigersinn: L down. L is senkrecht to the Bahnebene (never tangential).
- L = r × p = m·(r × v), this order; p × r = −L (same Betrag, arrow turned round). L stands senkrecht on r and on p; both in the xy-plane: L along the z-axis.
- L_x = r_y·p_z − r_z·p_y; L_y = r_z·p_x − r_x·p_z; L_z = r_x·p_y − r_y·p_x. Unit kg m²/s.
- Examples: m 1, r (2,0,0), v (0,3,0): L (0,0,6). m 2, r (0,4,0), v (1,0,0): L_z = −8. m 3, r (2,1,0), v (1,4,0): 21. r (2,1,0), p (0,0,4): L (4,−8,0). r (0,0,3), p (2,0,0): only L_y = 6. r (3,0,2), p (0,5,1): L_x = −10.
- L_z < 0: seen from above (+z) the body goes round the origin im Uhrzeigersinn.
### 12-1 continued: scenes 5-8 (day 25; story not finished)
- r starts at the Bezugspunkt: another point gives another L, so always name the Bezugspunkt.
- General: L = r·p·sin θ, θ between r and p. Only the distance r·sin θ from O to the straight line of motion counts. Flying straight at O (θ 180°) or along the line through O: L = 0. A car driving straight past you HAS Drehimpuls (its line does not go through you). r 2, p 5, 30°: 5. p 12, r 3, 150°: 18.
- Kreisbahn: v ⟂ r, so L = m·r·v = m·r²·ω (v = ωr). kg m²/s = N m s. 0,5 kg, 2 m, 4 m/s: 4. 0,2 kg, 1,5 m, ω 4: 1,8. Double v, same r: L double. Same ω, double r: 4 times (same v: only double).
- Drallsatz: M = dL/dt (counterpart of F = dp/dt). Only an äusseres Drehmoment changes L; innere Kräfte don't change the total L. Constant M: Δt = ΔL/M (12 and 1,5 Nm: 8 s). Same M, same time on two wheels: same L, only different speed of turning.
### 12-1 continued: scenes 9-12 (day 25; story not finished, scene 13 open)
- No äusseres Drehmoment: L constant in Betrag AND Richtung. Innere Kräfte (between parts of the system, e.g. Motor in a Satellit) only shift Drehimpuls inside, total stays.
- Starrer Körper: L = J·ω as parallel arrows only for turning about a Hauptachse (e.g. Symmetrieachse). Schiefe Achse: L and ω in general not parallel, even if it goes through the Schwerpunkt. ω always points along the axis.
- Pirouette/Drehstuhl: J₁ω₁ = J₂ω₂. Arms in: J smaller, ω bigger; arms (Hanteln) out: J bigger, ω smaller, L the same. Umdrehungen pro s may replace ω (2π cancels). J 5 -> 2, 1,2/s: 3/s. J 4, ω 3, J₂ 1,5: 8 rad/s. J 3,6, 2 rad/s -> 4,5 rad/s: J₂ = 1,6.
- Rad auf dem Drehstuhl: at first axis horizontal, chair at rest: vertical total L = 0. Tilt axis up: wheel gets L_R = J_R·ω_R, you + chair get −L_R: 0 = J_Rω_R + J_Pω_P, ω_P = −J_Rω_R/J_P (against the wheel's Drehsinn). 0,1·20, J_P 4: −0,5 rad/s. 0,2·30, J_P 5: 1,2 rad/s. Tilt back to horizontal: you stand still again.
### 12-1 end: scene 13 and Remember (story finished day 25; exercise and exam still open)
- Planet: Gravitation points to the Sonne, no Drehmoment about the Sonne, so L constant. Constant direction: feste Bahnebene (r and v always ⟂ L). Constant Betrag: dA/dt = L/(2m) constant = 2. Keplergesetz; near the Sonne faster. The distance does NOT stay the same. Komet m 2·10¹², L 8·10²⁷: 2·10¹⁵ m²/s.
- Remember: L = r × p = m(r × v) for a Massenpunkt; give the Bezugspunkt; L = r p sin θ, Kreisbahn mrv = mr²ω; L = Jω for a Hauptachse; M = dL/dt; no äusseres Drehmoment: L constant in Betrag and Richtung.
### Reviews day 25, 12:51-13:43 (three times 5/5)
- Licht, 0,6c coming closer: f_B = f_S·√((c+v)/(c−v)) = 2·f_S. Radar, car driving away: tiefer, zweimal verschoben. Zugversuch 1845 (Buys Ballot): Quelle moved, Hörer still. Two waves, amplitude a, 120°: sum a. Two Taschenlampen: no feste Phasenbeziehung (not kohärent).
- Euler: x_n = x₀ + n·h (1 + 3·0,2 = 1,6). y' = x + y, y(0) = 1, h 0,1: 1,1 then 1,22 (exact 1,2428). Plain sum of Residuen is no good measure (5, −5, 3, −3 gives 0); Quadratsumme for ŷ = 2x and (1|3), (2|4), (3|3): 1 + 0 + 9 = 10.
- Grundgesamtheit = everybody you want to say something about, not those you ask. Einfache Zinsen: 1500 € at 4 %, 6 years: 1500 + 6·60 = 1860 €.
### 18-1 proof exercise (day 25, 3 of 3)
- Order for B of the lange gerade Draht: ∮B·ds = μ0I (Ampère, circle round the wire) -> B is equally big everywhere on the circle, so ∮B·ds = B·2πr -> set equal: B·2πr = μ0I -> B = μ0I/(2πr). Umfang counts, not the area πr²; 1/r, not 1/r²; r belongs in the Nenner. Double distance: half B.
### 12-1 mistake exercise (day 26, 3 of 3)
- Kreuzprodukt a × b: v₁ = a₂b₃ − a₃b₂; v₂ = a₃b₁ − a₁b₃ (the other way round, usual mistake!); v₃ = a₁b₂ − a₂b₁. Always a difference, never plus. (3,2,4)×(5,3,5): v₂ = 20 − 15 = 5.
### 38-1 guess exercise (day 26, 3 of 3) and 02-1 explain (2 of 2)
- Bäumchen, x = 1 to 5: x̄ = 3, Σ(x−x̄)² = 10, so b = (−2y₁ − y₂ + y₄ + 2y₅)/10. 25, 26, 33, 37, 39: 3,9 cm per year; 29, 33, 39, 48, 56: 6,9; 30, 44, 53, 62, 76: 11. Quick guess: (last − first)/4. Ausreisser at the edge count most.
- ω_d = √(ω₀² − δ²) is the Kreisfrequenz in the Schwingfall (δ < ω₀, abnehmende Amplitude).
### 12-1 block exam (day 26, 19/19; trainer still open)
- J 2 -> 1, 5 rad/s: 10 rad/s. m 2, r 3, v 10: L = 60. m 2, r 0,5, v 3: L = 3. r 6, p 4, 30°: 12. r (1,2,0), p (3,0,1): L (2,−1,−6). r (−2,4,0), p (−4,1,0): L_z = −2 + 16 = 14.
### 12-1 trainer (day 26, 3 of 3; block complete)
- m 4, r 3, v 8: L = 96. J 6 -> 3, 3 rad/s: 6 rad/s. r (−3,−1,0), p (0,0,−2): L = (2, −6, 0).
- Review: Regression (0|1), (2|5), (4|3): b = 4/8 = 0,5. Zinsfaktor q = 1,0125: i = q − 1 = 1,25 %.
### Review 10:09-10:14 and 31-1 mistake exercise (day 26)
- Doppelspalt dunkel: Δs = (k+½)λ; λ 600, k 1: 900 nm. 4000 Fr. at 2 %, 3 years: 4000·1,02³ = 4244,83. Tilgungsplan: 10 000 at 4 %, Annuität 2400: Zins 400, Tilgung 2000, new Restschuld 8000.
- Euler mistake: h forgotten. y₁ = y₀ + h·y'₀: y' = 3y, y₀ 3, h 0,2: 3 + 0,2·9 = 4,8 (not 12).
## 19-1 Geladene Teilchen im elektrischen Feld (scenes 1-2 of 9, day 26; story not finished)
- Goal: speed after a Beschleunigungsspannung. Elektronenkanone: Kathode (−) glows and sets electrons free, nearly at rest; Anode (+). Feldlinien go from + to −.
- Force on charge Q: F = Q·E; positive: in Feldrichtung, negative (electron): against it. Gewichtskraft of electrons is neglected. E = 5000 V/m, e = 1,60·10⁻¹⁹ C: F = 8·10⁻¹⁶ N.
- Homogenes Feld: E equal everywhere, so a constant: a = (Q/m)·E; along the field lines straight and evenly faster. Q/m = spezifische Ladung; electron e/m = 1,759·10¹¹ C/kg. E = 2000 V/m: a ≈ 3,5·10¹⁴ m/s². Double mass, same charge: half a. Proton and electron: same size of force, electron accelerated more (small mass).
### 19-1 continued: scenes 3-4 (day 26; story not finished)
- Work of the field W = F·d = eEd = eU (E·d = U) becomes Bewegungsenergie: eU = ½mv² -> v = √(2eU/m); mass m = 2QU/v². Same charge and U: proton and electron have equal Bewegungsenergie (mass not in it).
- v = √(2U·Q/m), from rest. Electron (m = 9,11·10⁻³¹ kg): 100 V: 5,93·10⁶; 250 V: 9,38·10⁶; 400 V: 1,19·10⁷; 1000 V: 1,88·10⁷ m/s. v ~ √U and √(Q/m): 9 times U gives 3 times v; 5 times v needs 25 times U (200 -> 5000 V).
### 19-1 continued: scenes 5-6 (day 26; story not finished)
- Ablenkplatten: beam flies across into a Kondensator. E = U/d, d in metres (cm : 100, mm : 1000); plates further apart: E, force, Ablenkung smaller. 300 V, 3 cm: 10 000 V/m; 400 V, 8 mm: 50 000; 200 V, 4 cm: 5000; 150 V, 6 mm: 25 000. U = E·d: 8000·0,025 = 200 V.
- Quer to the field no force: x = v₀t, time in plates of length b: t = b/v₀ (5 cm, 2·10⁷ m/s: 2,5 ns). Along the field constant force, start v_y = 0: v_y = (QE/m)·t, y = ½(QE/m)t². With t = x/v₀: y = QE/(2mv₀²)·x². Parabel, like the waagrechte Wurf. For a circle the force would have to turn and always be ⟂ v.
### 19-1 continued: scenes 7-8 (day 26; story not finished)
- Austrittswinkel: tan α = b·U/(2·d·U_B); b plate length, d Plattenabstand, U Ablenkspannung, U_B Beschleunigungsspannung (gives v₀). α = tan⁻¹(...). Only U/U_B counts: both times the same factor, same angle. After the plates the electron flies straight on at angle α. b 4 cm, U 100, d 2 cm, U_B 1000: 0,1 -> 5,7°; b 5: 0,125; b 6, d 3, U 400, U_B 2000: 0,2 -> 11,3°. Half d and double U_B: unchanged.
- Verschiebung at the plate end (x = b, E = U/d): y = QU·b²/(2mdv₀²); with v₀ from U_B Q/m cancels: y = U·b²/(4·d·U_B). b, d in cm gives cm. b 4, U 100, d 2, U_B 1000: 0,2 cm = 2 mm; b 5, d 2, U 160, U_B 2000: 2,5 mm. y ~ b² (3 times b: 9 times y); more U bigger, more U_B smaller. Electron and proton: same size, opposite direction.
### Reviews day 26, 10:29 and 10:57 (5/5 each)
- Doppelspalt d 3 µm, λ 500 nm, 30°: k = 3. Only particles: two bright lines. Fresnel added Interferenz: dark places behind a slit. Laufrichtung 35° to the wall: Reflexionswinkel 55°. Sparplan nachschüssig: 6000·1,04 + 700 = 6940. Ratentilgung 80 000, 8 years, 5 %: first year 10 000 + 4000 = 14 000. l₇₁ = l₇₀ − d₇₀.
### 19-1 end: scene 9 and Remember (story finished day 26; exercise, exam open)
- Less Ablenkung: raise U_B (Beschleunigungsspannung; faster electrons are in the field for a shorter time). More Ablenkung: raise U at the plates; longer plates too. Kürzere Platten, plates further apart, more U_B make it smaller. y ~ 1/U_B: 6 mm, U_B times 3 -> 2 mm.
- Remember: F = QE, a = (Q/m)E; positive with the field, negative against; from rest v = √(2QU/m); quer: x = v₀t, y = ½(QE/m)t² -> Parabel; E = U/d; tan α = bU/(2dU_B); Gewichtskraft neglected.
### Review day 26, 11:16 (5/5)
- Particles at the Doppelspalt: Wellencharakter. 4 right, 3 down to a waagrechte Mauer: angle to the Lot tan α = 4/3, 53,1°. Sparplan 8·900 = 7200, Endwert 7724,67: Zins 524,67. Old Periodentafel too inexact for Rentenverträge: people live longer now.
### 46-1 mistake exercise and 19-1 "Same on both sides" exercise (day 26, 3 of 3 each)
- ggT = last remainder that is not zero, not the last quotient: (130, 91): 39, 13, 0 -> 13; (68, 20): 8, 4, 0 -> 4; (532, 238): 56, 14, 0 -> 14.
- Rearrange from the outside inwards (plus with minus, mal with geteilt, square with root): ½mv² = QU -> m = 2QU/v², v = √(2QU/m); ma = QU/d -> U = mad/Q.
### 19-1 block exam (day 26, 19/19; trainer open)
- v from rest: 900 V: 17,8·10⁶ m/s; 1000 V: 1,88·10⁷. Double Q/m: √2 times v. a at 10⁴ V/m: 1,759·10¹⁵ m/s². 270 V, 9 cm: 3000 V/m. v_y = (QE/m)t. Angle b 6, d 4, U 100, U_B 3000: 0,025 -> 1,43°. y with b 2, d 3, U 250, U_B 2500: 0,333 mm.
### 19-1 trainer (day 26, 3 of 3; block complete) and review 12:14 (5/5)
- E = 430/0,05 = 8600 V/m; angle b 7, d 2, U 150, U_B 2500: 5,99°; y with b 4, d 2, U 300, U_B 2000: 3 mm.
- Streifen: 650 nm, 0,26 mm, 4 m: 10 mm. L₁ = L₂: same speed, wave goes on without Knick. Rate at the start of the period: vorschüssig (Endwert times q). Annuität must be bigger than Kredit/years (30 000/6 = 5000). Every element examined: Vollerhebung (e.g. Volkszählung).
### Review day 26, 12:34 (5/5)
- d = λL/Δx: 600 nm, 2 m, 3 mm: 0,4 mm. Light in glass n 1,6: 1,88·10⁸ m/s. Rate for 15 000 in 6 years at 2 %: 2377,89. Annuität = S₀(i + Tilgung): 250 000·4 % = 10 000. Test destroys the piece (Streichhölzer): only a Stichprobe.
## 19-2 Geladene Teilchen im Magnetfeld: Lorentzkraft (scenes 1-4 of 9, day 26; story not finished)
- Fadenstrahlrohr: Spulen make a homogeneous B; an Elektronenstrahl perpendicular to it goes in a circle, never faster. Lorentzkraft acts on every MOVING charge, always ⊥ v and ⊥ B; on a charge at rest: none.
- Never along the flight direction -> does no Arbeit, E_kin and |v| constant, only the direction changes. To make an electron faster: only an electric field. With senkrechter Einschuss: constant size, always to the same centre = Radialkraft of a circle.
- F_L = |Q|·v·B·sin α, α = angle between v and B. ⊥: maximum, F = QvB (electron: evB). Parallel: 0. 1 µC, 100 m/s, 1 T: 10⁻⁴ N. 2 µC, 300, 0,5 T: 3·10⁻⁴ N. Electron 5·10⁶ m/s, 0,02 T: 1,6·10⁻¹⁴ N. B = F/(Qv): 6·10⁻⁴/(4·10⁻⁶·500) = 0,3 T.
- Drei-Finger-Regel: Daumen = v, Zeigefinger = B, Mittelfinger = force. Positive: RIGHT hand; negative (electron): LEFT hand. Electron and proton: opposite deflection. Radius depends only on |Q|; the sign gives the Umlaufsinn. Proton to the right, B up: force out of the page to you.
- Symbols: circle with dot = B out of the page to you (arrow tip); cross = into the page (feathers). Dot, positive to the right: force down; to the left: up. Cross, positive to the right: up; electron: down. Negative: reverse the result.
### Review day 26, 12:54 (5/5)
- Spaltabstand times 3: Streifenabstand /3. 60° from air into Diamant n 2,4: 21,2°. Saving 12 instead of 6 years for the same goal: rate smaller than half (Zins). Netz survey with 50 000 volunteers is worse than 1000 drawn by lot: Freiwillige verzerren, amount does not replace good Auswahl.
### 19-2 continued: scenes 5-8 (day 26; story not finished, scene 9 open)
- Lorentzkraft = Radialkraft: mv²/r = QvB -> QBr = mv -> r = mv/(QB) = v/((e/m)B); v = QBr/m; Q/m = v/(rB) (spezifische Ladung measured from r, v, B). r ~ v, r ~ 1/B (double B: half r).
- e/m = 1,759·10¹¹ C/kg, m_e = 9,11·10⁻³¹ kg, e = 1,60·10⁻¹⁹ C. 10⁷ m/s, 1 mT: 5,69 cm; 6·10⁶, 2 mT: 1,71 cm; 2·10⁷, 2 mT: 5,7 cm. 3·10⁶, 0,5 T, 0,06 m: Q/m = 1·10⁸ C/kg.
- Only U given: first v = √(2U·e/m), then r. 100 V: 5,93·10⁶ m/s, at 1 mT 3,37 cm; 200 V: 8,39·10⁶, 4,77 cm. r ~ √U: 9 times U = 3 times r.
- Umlaufzeit T = 2πr/v = 2πm/(QB): v cancels; faster = bigger circle, same time. Electron at 1 mT: 35,7 ns. Double v: double r, same T.
- v along the field lines: no force, straight on. Oblique: Schraubenbahn. Part ⊥ to B, v·sin α, gives the circle and its radius (and the force); part parallel, v·cos α, stays constant and pulls the path apart. 8·10⁶ at 60°: parallel 4·10⁶.
- F = QvB·sin α, α measured from the field. 2 µC, 300, 0,5 T, 30°: 1,5·10⁻⁴ N. 5 µC, 400, 0,2 T, 45°: 2,83·10⁻⁴ N. Half the maximum force: α = 30°.
### Review day 26, 13:26 (5/5)
- d and L both doubled: Streifenabstand same. Same payment every month: Annuitätentilgung, price: more Zins in total. Telefonbuch: people without entry have chance 0, no real Zufallsauswahl. Einfache Verzinsung: i = (1/n)(K_n/K_0 − 1); 800 -> 1000 in 5 years: 5 %. Exponential: constant Faktor (4, 6, 9, 13,5: 1,5).
### 19-2 end: scene 9 and Remember (story finished day 26; exercise, exam, trainer open)
- Wien-Filter (Geschwindigkeitsfilter): E and B at the same time, ⊥ to each other; QE pulls to one side, QvB to the other. Equal for one speed only: v = E/B -> straight through the Blende. 10⁴ V/m, 10⁻³ T: 10⁷ m/s; 6000 V/m, 0,02 T: 300 000 m/s.
- Faster than E/B: Lorentzkraft wins (grows with v, the electric one does not), deflected; slower: also deflected (electric force wins). Q and m cancel: filters by speed, not by mass or sign; a proton with the same v as the electron goes straight too (both forces reverse).
- Remember: F_L = |Q|vB sin α; max for v ⊥ B, 0 for parallel; right hand positive, left hand negative; no Arbeit; r = mv/(QB); oblique: Schraube.
### 02-2 explain (2 of 2) and 19-2 "write the next line" exercise (3 of 3) (day 26; 19-2 exam and trainer open)
- Einschwingvorgang = gedämpfte Eigenschwingung at the start, dies away with e^(−δt); Erregerfrequenz ω = Kreisfrequenz of the outer force F₀ sin(ωt).
- Solve for r: qvB = mv²/r | ·r -> qvBr = mv² | :v -> qBr = mv | :(qB) -> r = mv/(qB).
### 19-2 block exam (day 27, 19/19; trainer still open)
- Sums: 400 V, 2 mT: r 3,37 cm; 350 V, 4 mT: 1,577 cm; 16·10⁶ m/s, 3 mT: 3,03 cm. 9 µC, 500, 2 T, 60°: 7,794 mN; 4 µC, 200, 0,4 T, ⊥: 0,320 mN. U four times: r double. Same mass and v, opposite charge: same r, opposite Umlaufsinn. Circle, because the force has constant size and is always ⊥ v.
### Reviews day 27, 09:34 and 09:40 (5/5 each)
- Wavelength in a medium: λ_M = λ/n, so in Luft λ = n·λ_M: 1,4·450 = 630 nm (bigger in Luft). d = 2mδ: 4 kg, 1,5: 12 kg/s.
- Euklid: old Divisor becomes the new Dividend, Rest the new Divisor. ggT(n, 0) = n because every number divides 0. Subtraktionsverfahren is slow for numbers of very different size (1000 and 3: over 300 subtractions, division: one step). 15 and 28 teilerfremd; 17 and 51: ggT 17.
- Asking your own Volleyballteam about Sport: bad Auswahl, sporty people übervertreten. lg(0,01) = −2.
- Einfacher Zins backwards: 2400, 30 in 5 months: 6 per month, 72 per year: 3 %. Stetig: i_eff = e^i − 1: 5 % -> 5,13 %, more than 5,1 % once a year.
### 41-1 proof exercise and 42-2 trainer (day 27, 3 of 3 each)
- Endwert derivation, order: add all rates E = r + rq + … + rq^(n−1) | times q | subtract the first line (almost all falls away): qE − E = rq^n − r | factor out E and r: E(q−1) = r(q^n−1) | divide by q−1. Works for every geometrische Summe. Wrong lines: E = r·n·q (each rate lies a different time, own power); qE − E = rq^n (the first rate r also stays); q^(n−1) in the numerator (highest power after multiplying is q^n).
- Gemischt 1 year = C·v: 50 000, 2 %: 49 019,61. Todesfall 2 years, l 86 000, d 150 and 1100, 200 000, 5 %: 2652,53. Gemischt 2 years, l 93 000, d 500 and 1200, 70 000, 1 %: 68 624,41 (death in year 1 with v, year 2 and the 91 300 survivors with v²).
### Reviews day 27, 09:48-10:42 (six times 5/5)
- ln(x − 3) only for x > 3 (bracket must be positive). 3e^(2x) = 12 -> e^(2x) = 4 -> x = ln 4/2. (5e^x − 4)' = 5e^x. y(0)=3, y(2)=48: b² = 16, b = 4. Values 5 and 2: b = 0,4.
- Time: 1000 -> 1500 at 3 %: 1,03^n = 1,5, n = ln 1,5/ln 1,03 = 13,72. Tripling at 6 %: 18,9 years. +60 % in 8 years with Zinseszins is 6,05 % a year, less than 7,5 % (dividing by years only for einfache Verzinsung). 5000 -> 5955,08 in 3 years: 6 %.
- Einfach and Zinseszins are equal only after 1 period. 2000 at 0,4 % a month einfach, 20 months: 2160. Extra gain ≈ (m−1)/(2m)·i²: 4 %, m = 2: 0,04 Prozentpunkte. 10 % half-yearly: 10,25 % effective. 5 % monthly = 5,12 % effective, beats 5,1 % yearly. Monthly -> daily: only very little more, stetig is the upper limit.
- ggT(210, 78) = 6. If t divides a and b and a = 5b + r, t also divides r = a − 5b. ggT(1, c) = 1: a third number never makes the ggT bigger.
- Drawn n = 3 of 900: random but too small, not repräsentativ (needs similar composition AND enough size). Expected number = share · n (45 % of 160 = 72). Only with random samples can the error by chance be calculated.
- Check a Zerlegung on paper: the two parts must add up to the vector, (2;−4) + (−2;−1) = (0;−5); lengths may not simply be added. 80 m/s at 15°: v_x = 80·cos 15° = 77,3.
### 41-2 guess, 19-1 explain, 40-2 mistake, 43-2 proof exercise (day 27, all right)
- Rate R = S₀·q^n·i/(q^n − 1), same each year: 250 000, 4 %, 20 years: 18 395; 350 000, 2 %, 30: 15 627; 300 000, 4 %, 20: 22 075. Control: R lies above the pure Tilgung S₀/n, but below Tilgung plus Zins of the first year.
- Parabelbahn: Bahn of a particle that flies quer into a homogenes Feld. Austrittswinkel: angle of the Bahn when leaving the Kondensator, tan α = bU/(2dU_B).
- Monthly interest: count the Laufzeit in months too. 6 % a year: i_rel = 0,06/12 = 0,005; 2 years n = 24, factor 1,005^24; 5 years 1,005^60 (wrong: exponent 2 or 5).
- Standardabweichung of a Stichprobe, order: mean | deviations | square and add | divide by n − 1 (= Varianz s²) | square root. 17, 13, 17, 17: mean 16, sum 12, s² = 4, s = 2. 12, 9, 6, 12, 6: mean 9, sum 36, s² = 9, s = 3. Wrong: dividing by n (7,2), forgetting the root. s has the same unit as the values.
- Verschiebungssatz proof: expand the bracket with the binomische Formel | split the sum, common factors in front | (1/n)Σx_i = x̄ | combine −2x̄² + x̄² = −x̄²: s̃² = (1/n)Σx_i² − x̄². First square the values, then take the mean.
### Reviews day 27, 10:50-11:30 (four times 5/5)
- 0,9^t = e^(λt): λ = ln 0,9 = −0,1054 (minus = Abnahme). Doubling at 4 %: log 2/log 1,04 = 17,67 years. Konformer Zins per period (1+i_eff)^(1/m) − 1, a little smaller than i_eff/m. Verzerrt: groups systematically too frequent, more people do not help.
- Δv = after minus before: (3;0) -> (3;4): (0;4). (3;−2) -> (9;6) in 4 s: a_y = 8/4 = 2 m/s². F (5;2): angle to the x-Achse tan⁻¹(2/5) = 21,8°. 10 N and 24 N give 26 N: right angle (Pythagoras); 34 N only in the same direction.
- v-t area = way: from rest to 10 m/s in 6 s: 30 m. With start speed: rectangle v₀t, triangle ½at². 54 km/h, 1 s Reaktion, brake 7,5 m/s²: 15 + 225/15 = 30 m.
- 20 m/s straight up: back after 2·20/9,81 = 4,08 s. Scheitel at 18 m: Wurfweite 36 m. v₀ times 1,5: Weite times 2,25 (12 -> 27 m).
- Circle: v at right angles to the Radius. Same Umlaufzeit: a = ω²r ~ r, half radius = half a; the mass changes only the force. ω = v/r = 7/0,35 = 20 s⁻¹.
- x² + 1 at x₀ = 3: point (3|10), m = 6. x³ − 12x: slope 0 at x = ±2. B = 300e^(0,2t): B' = 0,2·B (only the number in the exponent counts).
### 42-1 trainer, 28-2 Tangente exercise, 08-2 "Same on both sides", 12-1 explain (day 27, all right)
- Sterbewahrscheinlichkeit over n years: (l_x − l_(x+n))/l_x: (95000 − 93400)/95000 = 0,01684. Erlebensfall Einmaleinlage C·v^n·l_(x+n)/l_x: 30000, 2 years, 3 %, 84800/87000: 27562,80. 45000, 1 year, 5 %, 97950/99000: 42402,60.
- Tangente: m = f'(x₀), b = f(x₀) − m·x₀. −x³−x²+2x+3 at 0: y = 2x+3. x²−3x at 2: y = x−4. x²+3x−3 at 1: y = 5x−4.
- Solve for a letter: undo from outside to inside, times <-> divided, square <-> root. F = 4π²mr/T²: times T², divided by F, root: T = 2π√(mr/F). a = v²/r: r = v²/a, v = √(ar).
- Bezugspunkt: point from which r is measured; the value of L depends on it. Rechte-Hand-Regel: fingers of the right hand curled in the Drehrichtung, thumb points in the direction of L or ω.
### Reviews day 27, 12:19-13:02 (four times 5/5)
- Part of the weight at right angles to the ramp: Normalkraft F_G cos α; parallel: Hangabtriebskraft F_G sin α. 25 N to the right + 30 N at 45°: F_x = 25 + 21,2 = 46,2 N.
- 54 -> 90 km/h in 5 s: a = 2 m/s² (first divide by 3,6). From 3 m/s, 44 m in 4 s: 44 = 12 + 8a, a = 4. Fall from rest, axis up: v_y = −gt = −19,62 after 2 s. A feather falls slower because of the air (Luftwiderstand), not the mass.
- Wurf on flat ground: angles that add to 90° give the same Weite (35° and 55°), the steeper one is longer in the air. 18 m/s, 25 m: sin 2β = gR/v₀² = 0,757, β = 24,6° (halve!). Least speed for 40 m: √(gR) = 19,8 m/s (45°).
- Circle: 1500 kg, 20 m/s, r 60: F = mv²/r = 10 000 N. φ = 2πt/T: T 8 s, 5 s: 3,93. y = r·sin φ: r 3, T 12, 2 s: 2,60 m (calculator on Bogenmass). T = 2π/ω: ω 4: 1,57 s.
- x = 3 sin(4t): ẋ = 12 cos(4t). x = 0,3 cos(5t): biggest speed 1,5 m/s. ẍ = −49x: ω = 7, the Amplitude does not matter. Order of a DGL = highest Ableitung, powers don't count. m·r̈ = F with only the Startort: one constant open (Startgeschwindigkeit missing).
### Reviews day 27, 13:11-14:03 (four times 5/5)
- Fall from rest, 60 m: t = √(2s/g) = 3,50 s, v = g·t = 34,3 m/s. Drum 50 cm Durchmesser, 1200 U/min: r = 0,25 m, f = 20 Hz, a = (2πf)²·r = 3948 m/s² = 402 g.
- Wall on half way: compare the Scheitelhöhe v₀²sin²β/(2g) (flat 3,3 m, steep 17,1 m) with the wall: 5 m only the steep Wurf, 3 m both. Wall elsewhere: put its distance as x into the Bahngleichung.
- (2x⁴ − 3x² + x)'' = 24x² − 6. y'' = 10, y(0) = −3, y'(0) = 2: y = 5x² + 2x − 3.
- y' = 3·∛(y²), y(0) = 0 has two solutions: y = 0 and y = x³ (Picard-Lindelöf conditions not met; else exactly one). C₁e^t + C₂e^(3t) with y(0) = 6, y'(0) = 10: C₂ = 2, C₁ = 4. C₁cos 2t + C₂ sin 2t: y(0) = C₁, y'(0) = 2C₂. y = Ce^x, y(1) = 6: C = 6/e = 2,21 (C is the Startwert only at x = 0). One place where both sides agree is not a solution (must hold for all x).
- Elastic: momentum equation and energy equation sorted by bodies, divided: v₁ + u₁ = u₂ + v₂ (quick check). 5 + 1 = u₂ + 2: u₂ = 4. 3 kg with 4 m/s on 1 kg at rest: u₁ = 2, u₂ = 6; u₁ = u₂ = 3 keeps the momentum but not the energy.
- Unelastic: light on very heavy at rest: almost all kinetic energy is converted. v^N = −2: pair slides left. 1 kg +4 m/s, 3 kg −4 m/s: ΔE = ½·(m₁m₂/(m₁+m₂))·(v₁−v₂)² = ½·¾·8² = 24 J.
- Plane: p_x before = p_x after (2,0 − 1,2 = 0,8). Puck on puck at rest: y-Impulse add to 0, so one oblique and the other exactly in x is impossible. Wreck: tan θ = p_y/p_x = 16000/10000, θ = 58,0° (momenta, not speeds).
### 08-3 arrows, 08-4 curve, 45-1 trainer, 43-1 mistake, 28-1 graph exercise (day 27, all 3 of 3)
- Δv = v₂ − v₁ from the point: (−2;−3) − (3;−2) = (−5;−1); in 2 s: a = (−2,5; −0,5), direction of the change, not of travel. Ramp: F_H + part at right angles = F_G, F_H = F_G sin α. Resultierende = diagonal of the Kräfteparallelogramm: (4;−1) + (0;4) = (4;3), times 10 N: 50 N.
- s = s₀ + vt through (2 s; 8 m), (4 s; 6 m): v = −1 m/s, s₀ = 10 m. From rest 36 m in 6 s: a = 2 m/s². v₀ = 15, 27 m in 2 s: mean 13,5, after 2 s 12 m/s, a = −1,5 m/s².
- Bisektion step: c = middle, f(c); if f(c) has the sign of f(left), c becomes the new left border, else left stays. x² − 18 [4;5]: 4,5; 2,25; 4. x³ − 116 [4;5]: −24,875; 4,5. x² − 29 [5;6]: 5,5; 1,25; 5.
- Rendite: always divide by the old value K₀: 80 -> 64: −0,2 (not −0,25).
- Stammfunktion with start value: 2x − 1, F(0) = 2: x² − x + 2. −2x − 2, F(0) = −2: −x² − 2x − 2. Richtungsfeld y' = y: slope = the y of the point; all Strichlein in a row are parallel.
### Reviews day 27, 14:12-14:48 (three times 5/5), 06-2 explain (2 of 2), 10-3 graph exercise (3 of 3)
- Cooling: D = T − U obeys D' = −aD; the difference decays, T goes to U, not to 0. Soup 75° in 20°: T = 20 + 55e^(−0,2t).
- Test by putting in: e^(kt) in y'' + 2y' − 8y = 0: k² + 2k − 8 = 0, k = 2, −4. y = t·e^t: y' = (1+t)e^t, y'' = (2+t)e^t; solves y'' − 2y' + y = 0, but y'' − y' leaves e^t. y = x³ in xy' − 2y leaves x³: no solution.
- Elastic: 5 on rest, back with −1: u₂ = 4 (masses not needed). Towards each other with 4 and 2: they part with 6 m/s. 2 balls 0,1 kg with 3 m/s: 0,9 J. Equal masses, one at rest, oblique elastic: v₁² = u₁² + u₂² (13 and 5: 12, not 13 − 5).
- Unelastic: ΔE = ½·(m₁m₂/(m₁+m₂))·(v₁−v₂)²: 3 kg 4 m/s on 1 kg: 6 J; 1000 kg 15 m/s on 4000 kg: 90 kJ; two 1000 kg with 10 m/s frontal, stop: 100 kJ.
- Plane: v² = v_x² + v_y² (2;3), 2 kg: 13 J (not (2+3)²). Two 2 kg, 3 east and 4 north, stick: p = 10, v^N 2,5, 25 J before, 12,5 after, 12,5 converted.
- Spaltbreite b = width of the opening, decides with λ the Beugungsbild. Gangunterschied = Wegdifferenz of two waves to the Beobachtungsort; Randstrahlen b·sin φ.
- Feder: area under F over s is the work, triangle W = ½Ds² (D 1: 0,5; 2; 4,5; 8 J), double stretch = four times the work. ∫₀ᵇ(2x − 4)dx = b² − 4b: −3, −4, −3, 0. F(b) − F(a) = ∫ₐᵇ f dx; f above the axis: F rises; f crosses the axis: F has an Extrempunkt. Straight line without Stammfunktion: rectangle + triangle, ∫₀²(3x + 1)dx = 2 + 6 = 8.
### 19-2 trainer (day 28, 3 of 3; block complete)
- 5 µC, 900 m/s, 0,9 T, ⊥: 4,05 mN. 12·10⁶ m/s, 4 mT: r 1,706 cm. 100 V, 2 mT: v = √(2U·e/m) = 5,93·10⁶ m/s, r 1,686 cm.
### Review day 28, 09:07 (5/5) and 11-1 "both sides" exercise (3 of 3)
- s-t line from (0; 50 m) to (10 s; 20 m): v = −3 m/s (falling line: body goes back). Derivative of the way = the speedometer in that moment (80 km/h), 100 km in 2 h = 50 km/h is only the mean. Mean of Tagesrenditen 2, −1, 0, 3: 1 % (the 0 counts too).
- Todesfall 2 years: C/l·(d₁/1,03 + d₂/1,03²), l 80 000, d 800 and 880, 50 000 Fr.: 485,44 + 518,43 = 1004 Fr. Drehimpuls of a record turning im Uhrzeigersinn seen from above: straight down (right hand, thumb).
- J = ½mr²: times 2, divided by r²: m = 2J/r². J = I + md² (I = around the Schwerpunkt): minus I, divided by d²: m = (J − I)/d². Undo from outside to inside: plus with minus, times with divided.
### Reviews day 28, 09:20-10:05 (four times 5/5)
- y = 3 sin(4t): y'(0) = 12. y' = 4x is solved by 2x² − 7: added constant vanishes, a factor changes the slope. Elastic: equal masses swap (4 and −7: u₁ = −7); ball 1 stands still after hitting a resting ball: masses equal, because u₁ = (m₁ − m₂)v₁/(m₁ + m₂) = 0.
- Unelastisch, inelastisch, plastisch mean the same. Equal masses, one at rest, sticking: half of E_kin converted (80 J: 40 J stay). Billiard oblique: 35° left, the other 90 − 35 = 55° right. x-direction alone: 3·5 = 3·3 + 2u₂ₓ, u₂ₓ = 3 m/s.
- Feder from s₁ to s₂: D/2·(s₂² − s₁²), 500 N/m, 0,04 to 0,10 m: 2,1 J (not D/2·0,06²). v = 3t²: 8 m in 2 s. a = 6t from rest: area = change of v, 27 m/s after 3 s. ∫₂⁵ 6/x² dx = [−6/x] = 1,8.
- Φ = B·A·cos φ, φ between B and the Flächenvektor (⊥ to the area): 0,2 T, 0,5 m², 60°: 0,05 Wb. Senkrecht: set Skalarprodukt = 0: (t,3,0)·(1,2,5) = t + 6, t = −6. In the plane: swap components, turn one sign: (3,5) to (−5,3).
- Wippe m₂ = m₁r₁/r₂: 25·1,8/1,5 = 30 kg. Rod λ = c·x, 2,4 m: Schwerpunkt 1,6 m from the thin end, 0,8 m from the thick one. Board 5 m, 100 N, load 200 N 1 m from A: around A F_B·5 = 100·2,5 + 200·1, F_B = 90 N. Kräftepaar only turns.
- Q₁ 10, Q₃ 16: limits 1 and 25, outliers 0 and 27. Six values with mean 9, the 4 removed: (54 − 4)/5 = 10.
### 07-2 guess (3 of 3), 10-4 mistake (3 of 3), 05-3 explain (2 of 2), 45-2 Tangente (3 of 3), day 28
- Sticking on a resting body: converted share of E_kin = m₂/(m₁ + m₂) (700 g on 900 g: 56,3 %; 600 g on 1400 g: 70 %); the heavier the resting target, the more. 800 kg with 90 km/h on 1600 kg: 30 km/h.
- Kreuzprodukt: every component is a difference; second one runs the other way: v₂ = a₃b₁ − a₁b₃. Skalarprodukt: take each component with its sign: 3·5 + (−1)·5 + 2·2 = 14.
- Spaltabstand d = distance of the two Spaltmitten. Komplementärfarbe = colour that is left when one Wellenlänge is extinguished from white light.
- Tangente at x₀: m = f'(x₀), b = f(x₀) − m·x₀. x³ + x² − x + 3 at 0: −x + 3. −x³ − x + 3 at 1: P(1|1), m −4, y = −4x + 5.
### Reviews day 28, 10:22-10:59 (four times 5/5)
- ∫₀² e^(0,5x) dx = [2e^(0,5x)] = 2e − 2 = 3,44 (divide by 0,5 = times 2; e⁰ = 1). ∫₂⁶ 3/x dx = 3 ln 3 = 3,30 (key ln, not log). ∫₀ᵇ x dx = b²/2 = 8: b = 4.
- Triangle area = half of |a×b| = ½·a·b·sin φ: 8 m, 5 m, 30°: 10 m². Kreuzprodukt null (real arrows) = parallel, so the Skalarprodukt is surely not null, but can be negative (arrows against each other). Work with sign: (−120,0)·(5,2) = −600 J, brakes. M = r·F·sin φ: 0,25·80·0,5 = 10 Nm.
- Kräftepaar: M = F·r, r = distance between the Wirklinien: wheel 40 cm, 12 Nm: 30 N per hand. Board 4 m, 160 N, load 120 N 1 m from A: around B F_A·4 = 160·2 + 120·3, F_A = 170 N. Light beam 1,2 m, 90 N 0,4 m from A: F_B = 30 N. Walking from A to B: F_A sinks, F_B rises, sum stays.
- Bezugspunkt on an unknown force: its Hebelarm is null, it drops out. Wippe 30 kg/2 m and 40 kg/1,5 m, both 0,5 m inwards: 45 against 40, left sinks. Pappfigur: hang up at least at 2 points, Schwerlinien cross in the Schwerpunkt. Inhomogeneous field: point of attack = Gravizentrum.
- Box 10 to 20: limit 20 + 1,5·10 = 35, 33 is still the end of the Antenne. All values + 10: mean + 10, Standardabweichung same. Säule = Häufigkeit/Breite: 20 in 15 to 40: 0,8.
- Greedy 9/20 = 1/3 + 1/9 + 1/180 (20/9 up to 3, Rest 7/60; 60/7 up to 9, Rest 1/180): 3 Stammbrüche.
### 08-1 proof exercise, 07-3 trainer, 07-1 trainer, 01-1 both sides (day 28, 3 of 3 each)
- Wurfweite from the ground: y = 0: v₀t·sin β − g/2·t² = 0; divide by t: t = 2v₀ sin β/g; put into x(t) = v₀t·cos β: W = v₀²·2 sin β cos β/g = v₀² sin 2β/g. Greatest at 45°. v₀ sin β/g is only the time to the highest point. sin β cos β is not sin²β.
- Elastic, frictionless against a wall: only the senkrecht part turns: |Δp| = 2·m·v_senkrecht (0,4 kg, 3 m/s: 2,4 kg m/s; the parallel 2 m/s doesn't count). Billiard equal masses: v₁² = u₁² + u₂²: 13 and 12: u₂ = 5 m/s.
- Kreuzung sticking: 1000 kg 16 m/s east, 1600 kg 24 m/s north: vₓ = 6,15, v_y = 14,77, v = 16,0 m/s, θ = arctan(v_y/vₓ) = 67,4°.
- Frontal elastic 1 kg +1 m/s, 5 kg −5 m/s: u₁ = −9, u₂ = −3 m/s. Equal masses 3 kg, 12 m/s on resting: body 2 gets everything, 216 J.
- ω = √(D/m): square, times m: D = ω²m; then divided by ω²: m = D/ω².
## 19-3 Kraft auf einen stromdurchflossenen Leiter (all 7 scenes, day 28; story finished, exam open)
- Leiterschaukel: a Stab with current in the Magnetfeld swings to the side: in it charges move, on each acts the Lorentzkraft; together = Leiterkraft. Used in Elektromotor (forces turn a Drahtspule) and Lautsprecher.
- Derivation: in time t the charge q = I·t flows and goes the Stablänge: v = ℓ/t; q·v = I·ℓ (t cancels). F = qvB -> F = I·ℓ·B (Leiter ⊥ B). 4 A, 2 s: q = 8 C (0,3 m: v = 0,15, qv = 1,2 = Iℓ).
- Vector: F = I(ℓ×B); F = I·ℓ·B·sin α, α = angle between Leiter and field. ⊥: maximum; parallel: 0. Only the part across the field counts: ℓ·sin α. Force ⊥ to Leiter and to B.
- Change round: B = F/(Iℓ), I = F/(ℓB), ℓ = F/(IB). ℓ in m! 2 A, 0,1 m, 0,5 T: 0,1 N. 5 A, 0,2 m, 0,3 T: 0,3 N, at 30°: 0,15 N. 6 A, 25 cm, 0,4 T: 0,6 N. 8 A, 0,5 m, 0,25 T, 40°: 0,64 N. 0,08 N, 2 A, 10 cm: B = 0,4 T.
- Kraftmesser, force downwards: it shows also the weight: F = mg + IℓB -> ℓ = (F − mg)/(IB) (first subtract mg). Floating: IℓB = mg -> I = mg/(ℓB): 20 g, 0,1 m, 0,5 T: 3,92 A.
- Turned by 10° out of the ⊥ position: α = 80°, sin 80° = 0,985: only about 1,5 % less (not sin 10°).
- Direction: RIGHT hand: Daumen = Strom, Zeigefinger = B, Mittelfinger = force. Dot = B out of the page, cross = into the page. Current right, B to me: force down. Current reversed (umpolen): force reversed. Current AND field reversed: force the same.
- Two parallel long wires: each lies in the field of the other: F = μ₀/(2π) · ℓ·I₁·I₂/r, μ₀/(2π) = 2·10⁻⁷ N/A², r = distance in m. Both wires feel the SAME force, also with 2 A and 10 A. One current ·3: F·3; both ·3: F·9; r·3: F/3.
- Examples: 3 A, 4 A, 1 m, r 0,1 m: 2,4·10⁻⁵ N = 0,024 mN. 10 A each, 2 m, 5 cm: 0,8 mN. 20 A, 15 A, 3 m, 4 cm: 4,5 mN.
- Currents gleichsinnig: Anziehung; gegensinnig: Abstossung. Loose Drahtspirale with current: neighbouring Windungen gleichsinnig, it contracts.
- Old definition of the Ampere (1948): two long parallel wires, 1 m apart, 1 A each: 2·10⁻⁷ N per metre. Since 2019: by the fixed value of the Elementarladung e (1,602·10⁻¹⁹ C). 1 A = 1 C per second = 6,24·10¹⁸ Elementarladungen per second.
### 03-1 explain (2 of 2), 01-2 proof exercise (3 of 3) (day 28)
- Δ before a quantity = Differenz, Änderung: Δf = heard minus sent frequency.
- Fadenpendel: F = −mg sin α; small angle sin α ≈ α = s/l; F ≈ −(mg/l)·s; compare with F = −D·s: D = mg/l; into T = 2π√(m/D) = 2π√(l/g). Mass cancels. Not cos (at rest the force must be null), not D = mgl, not g/l (long pendulum is slow).
### Reviews day 28, 11:06-12:50 (eight times 5/5)
- |(2,3,6)| = 7. Load 2400 N at 5 cm, I press 200 N: arm 0,6 m. Rod 90 N and 30 N, pivot 0,4 m from the 90: length 1,6 m. Hammer: force acts in the Massenmittelpunkt, because the field is homogeneous (the body needn't be).
- Histogramm: Breite = Häufigkeit/Höhe: 12/0,3 = 40; sum of areas = number of values.
- Greedy: takes the greatest Stammbruch, looks only at the next step, so can be longer than needed (9/20 = 1/4 + 1/5). Zähler of the Rest gets smaller each step, so it stops. 6/7: Rest Zähler 12 − 7 = 5. Fibonacci 1202 Liber abaci, proof Sylvester 1880. 5 pizzas for 8: 1/2 + 1/8, halve 4.
- Gauss: Stufenform finished when the last line has only z. Allowed: add a multiple of one equation to another; not squaring, not one side only. Columns: x(3;1) + y(2;5) = (7;11) is 3x+2y = 7, x+5y = 11.
- Horner: n multiplications instead of 2n − 1 (degree 10 saves 9). x³ − 7x + 6: 1, 2, −3. Touch = double bracket. −2(x−1)²(x+4): touches at 1, comes from left above.
- r² = share of the Streuung explained (−0,6: 36 %). One Ausreisser can push r almost to 1. r ≈ 0: no LINEAR connection only. Correlation is not Kausalität. x from m to cm: s_xy times 100. Deviations add to 0. Whether a small r is real: statistischer Test.
- E_kin = 3/2·k_B·T: T·4: E·4, v·2. Same T: same mean energy, light ones faster, v ~ 1/√m. 8,28·10⁻²¹ J: 400 K. 20 to 40 °C: only +7 % (Kelvin). U of an ideal gas (fixed amount) depends only on T. p = N·k_B·T/V: 3·10²³, 290 K, 5 l: 240 kPa. V₂ = W/p + V₁: 400 J, 100 kPa, 3 l: 7 l (J/kPa = l). Out of the system = negative (Q and W).
(The reviews day 28, 11:06-12:50, were nine rounds, not eight.)
### 10-1 mistake exercise (3 of 3) and review day 28, 13:10 (5/5)
- F1·r1 = F2·r2: F2 = F1·r1/r2 (not r2/r1). 90 N, 0,9 m, 0,5 m: 162 N. Longer arm needs less force.
- 2x−3y=4, −6x+9y=c: unendlich viele Lösungen only for c = −12 (first times −3). Division by (x+3): Horner with −3. r for x 1..4, y 2,1,4,3: 0,6. U = f/2·nRT, Helium f = 3: half n, double T: U the same. Pump and cooled: W>0, Q<0.
### 04-2 explain (2 of 2) and review day 28, 13:25 (5/5)
- EM-Welle: schwingende E- und B-Felder, kein Medium. Querwelle: Schwingung senkrecht zur Ausbreitung.
- 520 J in as work, 310 J heat out: ΔU = 210 J. Fully possible: Bewegungsenergie -> Wärme (braking), not Wärme -> Arbeit. Gütegrad compares pumps: 4/8 = 0,5; 2,75/5 = 0,55 is nearer to its ideal. Meal 30 min at 0,8c: 50 min. Längenkontraktion is gegenseitig: both see 80 cm.
### 19-3 guess (3 of 3), review day 28, 13:38 (5/5), 19-3 block exam (day 28, 18/18; trainer open)
- Force per metre: 20 A, 80 A, 5 cm: 6,4 mN; 20 A, 50 A, 1 cm: 20 mN. 30 cm, 0,5 T, 24 A: 3,6 N. In the house you notice nothing; at Kurzschluss with thousands of Ampere Schienen bend. A single Leiterschleife is weak, a Motor has hundreds of Windungen.
- F = IℓB sin α = "makroskopische Lorentzkraft" (qv = Iℓ sums up many charges). r·2: F/2. Both I·2: F·4.
- Frictionless wheel would turn on, but if it gives Strom it loses energy and slows down. Atmosphäre = Entropiesenke. Temperaturhub = heating minus source. Eigenzeit: the clock that is there at the process. Ball 10 cm, 1/γ = 0,2: 2 cm in flight direction, across still 10 cm.
### 19-3 trainer (day 29, 3 of 3; block complete)
- 30 cm, 4 A, 0,9 T: 1,08 N. 25 cm, 7 A, 0,3 T, 70°: 0,493 N. Parallel wires 6 A, 17 A, 1 m, 17 cm: 1,2·10⁻⁴ N = 0,12 mN.
### Review day 29, 09:07 (5/5)
- Newton: number of right digits doubles per step: 3 -> 6 -> 12. Schiefer Wurf: a = g straight down all the time. 2 kg 6 m/s right, 4 kg 4,5 m/s left, stick: (12−18)/6 = −1 m/s (left).
### Review day 29, 09:20 (5/5)
- 150 J work in, 230 J heat out: ΔU = −80 J. 4 particles all left: (1/2)⁴ = 1/16. Colder outside: Hub grows, more Strom per kWh heat (cold air still has usable heat). 12 Lj at 0,8c, γ = 5/3: 15 y earth, 9 y on board. 1/γ = 0,1: v = √0,99 = 0,995c.
## 20-1 Magnetischer Fluss und Induktion (15 scenes, day 29)
- Magnetischer Fluss Φ (Phi) = how much Magnetfeld goes through a Fläche. A number with unit = Skalar (the Flussdichte B is the vector). Loop ⊥ to the field: Φ = B·A. 0,5 T, 0,04 m²: 0,02 Wb.
- Unit Weber: 1 Wb = 1 T·m² = 1 V·s. A in m²: 1 cm² = 10⁻⁴ m² (divide by 10 000, not 100). 20×10 cm, 0,5 T: 0,01 Wb. 80 cm², 0,25 T: 2 mWb. Back: B = Φ/A: side 10 cm, 0,006 Wb: 0,6 T.
- Tilted: Φ = B·A·cos θ, θ = angle between B and the Flächennormale (arrow ⊥ on the area), NOT the plane. θ = 0°: maximum (area ⊥ to field lines). 60°: half. Plane parallel to the field lines (θ = 90°): Φ = 0. 0,5 T, 0,3 m², 60°: 0,075 Wb.
- Angle given between PLANE and field lines: θ = 90° − angle. Plane 30° to B, 0,2 m², 0,4 T: θ = 60°, Φ = 0,04 Wb.
- Field not equal everywhere: cut the area in narrow strips (B nearly constant in each), add up: Flächenintegral Φ = ∫_A B⃗·dA⃗.
- Strips: dA = b·dx, Φ = ∫ B(x)·b dx. B = 3x, b = 0,2 m, 0..0,4 m: 3·0,2·½·0,4² = 0,048 Wb. Check: B grows linearly from 0: mean = half of the biggest B times area: ½·1,2·0,08. Φ goes with x²: half the length = a quarter of the flux.
### Review day 29, 09:35 (5/5)
- η = (1600−1040)/1600 = 0,35. 1/256 = (1/2)⁸: 8 particles. Fridge: heat into the kitchen is only by-product, use = heat out of the inside, cost = Strom. Lichtjahr = Strecke. Cube 1 m, 1/γ = 0,5: 0,5 m³ (one edge only).
- B = 2x, b = 0,5 m, 0..0,6 m: 0,18 Wb. Linear from 0 to 0,8 T on 0,4×0,1 m: mean 0,4 T · 0,04 m² = 0,016 Wb.
- Induktionsgesetz (Michael Faraday 1831): only when the flux CHANGES a Spannung is induced: U_ind = −N·dΦ/dt; even change: |U| = N·ΔΦ/Δt. N = Windungen, each gives the same. Strong constant field, coil at rest: nothing. N 50, 0,004 Wb in 0,2 s: 1 V. N 100, 0,002 Wb in 0,1 s: 2 V.
- No induced voltage: coil moved straight inside a homogeneous field (flux stays the same). Voltage: magnet pulled out, coil tilted, Elektromagnet next to it switched off.
- Two ways: field changes: ΔΦ = A·ΔB (0,02 m², 0,3 T: 0,006 Wb). Turn from ⊥ to parallel: ΔΦ = BA, mean |U| = N·BA/Δt: N 10, 0,02 m², 0,5 T, 0,1 s: 1 V.
### Reviews day 29, 09:51 and 09:57 (5/5 each)
- η 0,4, 80 kW: 200 kJ in, 120 kJ Abwärme per s. Carnot 750/300 K: 0,6. Expansionsventil lowers pressure. Fridge 900 J out, 1200 J to the kitchen: W 300, ε_K = 3. 2 µs, γ 10: 20 µs, 6 km. 30 µs at 0,8c: clock shows 18 µs. Field arrows (3;1)+(0;3) = (3;4): 5 boxes = 5000 N/C.
- N 250, 0,01 m², ΔB 0,4 T in 0,5 s: 2 V.
- Measure a magnet: coil ⊥ in the field, pull it out completely in time t: U = N·B·A/t -> B = U·t/(N·A), t = N·B·A/U. N 200, 0,005 m², 0,1 s, 3 V: 0,3 T.
- N 400, 0,002 m², 0,2 s, 1,6 V: B = 0,4 T. Pull out twice as fast: mean voltage doubles.
- Rod (length L) pushed with v over two rails, ⊥ to B: area grows by L·v per second, U = B·L·v. 0,2 T, 0,3 m, 5 m/s: 0,3 V. Rod stands still in the field: no voltage.
### Reviews day 29, 10:13 and 10:19 (5/5 each)
- Hot pan cools: its Entropie falls, that of the air rises at least as much. Order Verdampfer, Verdichter, Verflüssiger, Expansionsventil. Car: v tiny against c, γ ≈ 1. 80 m at 0,5c: 69,3 m. η_C 600/300: T_kalt −100 K helps more (0,67) than T_heiss +100 K (0,57). Ideal fridge ε = T_k/(T_h−T_k): −18/22 °C: 255/40 = 6,4. γ = 3: 0,94c. Earth and Myon agree on v. Fields falling slowest to fastest: Platte (constant), Draht 1/r (4 m: 1/4), Punktladung 1/r² (1/16).
- v = U/(BL): 0,6 V, 0,8 T, 0,25 m: 3 m/s. As function: x = v·t, A = L·v·t, Φ(t) = B·L·v·t, Φ'(t) = B·L·v (the fixed number before t). Φ(t) = 0,6t: constant 0,6 V.
- Train axle in the Erdfeld: km/h : 3,6 = m/s, 1 µT = 10⁻⁶ T. 1,5 m, 144 km/h = 40 m/s, 50 µT: 3 mV; 72 km/h: 1,5 mV (U ~ v).
### Review day 29, 10:33 (5/5)
- Q at 0, 16Q at 10 m: field null at 2 m (near the smaller). Null point in the attic, 4 kg 5 m below: E_pot = −196,2 J. Elektron at rest runs against the field direction. Spule 1000, 0,5 m, 3 mT: 1,19 A. Euler step (1;4) -> (1,2;3,4): slope −3.
- 0,4 m, 18 km/h, 0,5 T: 1 V.
- Closed box with a magnet inside: flux through the whole closed surface is always null: ∮B⃗·dA⃗ = 0, because Magnetfeldlinien are closed (no beginning, no end; each one that goes out comes in again), however strong the magnet.
- Whole flux is null: 0,03 Wb out through the lid = 0,03 Wb in through the rest.
- Generator: coil turns with ω: Φ(t) = B·A·cos(ωt), U(t) = N·B·A·ω·sin(ωt). Scheitelwert (peak) = N·B·A·ω. Sign changes every half turn: Wechselspannung. N 20, 0,5 T, 0,01 m², 100 s⁻¹: 10 V. N 50, 0,1 T, 0,02 m², 300 s⁻¹: 30 V.
### Review day 29, 10:49 (5/5)
- 240 V, 4 mm: 60 000 V/m. F-s: triangle 2 J + rectangle 4 J = 6 J. Repulsion 0,9 N, r·3: 0,1 N. relative Permeabilität μ_r: B bigger, H the same. Exact y = x+1+eˣ at 1: 4,718, Euler 4,25: error 0,47.
- Why sine: Φ'(t) = −B·A·ω·sin(ωt) (Kettenregel, ω = derivative of ωt), U = −N·Φ' : minus times minus = plus. U is biggest when Φ goes through null (changes fastest); U = 0 when Φ is maximal.
- ω = 2πf (f = turns per second). Û = N·B·A·ω ~ ω: 3 times faster, 3 times the voltage; N·2 and ω/2: same. N 100, 50 cm² = 0,005 m², 0,3 T, 10 turns/s: ω = 62,8, Û = 9,4 V.
### Review day 29, 11:03 (5/5)
- Plates twice as big, U and d same: Q·2, E same (E = U/d; Q = ε₀EA; E = σ/ε₀ between, 0 outside). −GMm/r of a satellite going away grows towards 0. 2×2 µC, 0,3 m: 0,40 N. Ringspule 400, r 8 cm, 0,6 A: H = NI/(2πr) = 477 A/m. Euler: half the step, about half the error (Konvergenzordnung 1).
- Û, N 200, 0,2 T, 0,01 m², 50 Hz: ω = 314 s⁻¹, 126 V.
- Remember (20-1): Φ = B·A·cos θ (homogeneous field, θ between B and Flächennormale); in general Φ = ∫_A B⃗·dA⃗; closed surface: 0; 1 Wb = 1 T·m² = 1 V·s; only changing flux induces: U_ind = −N·dΦ/dt; turning coil = Wechselspannung (Generator). (Story finished day 29; exercise, block exam and trainer still open.)
### 20-1 "Same on both sides" exercise (3 of 3), review day 29, 11:32 (5/5), 20-1 block exam 16/16 (day 29)
- U = nBA/t solved for B: · t, then : (nA): B = Ut/(nA). I = Blv/R solved for R: · R, then : I: R = Blv/I. Take off from outside to inside what stands with the unknown: plus with minus, times with divided.
- Capacitor 200 V, cut off from the source, plates 2 -> 5 mm: Q and E = 100 000 V/m stay, U = Ed = 500 V. Feder 5 cm: 2 J, 20 cm: 4² = 16 times, 32 J. Charge once round a closed path in the field: work null. Coil bent to a ring: length L becomes the Umfang 2πr. Isoklinen of y' = x²+y²: circles around the origin, radius √c.
- Exam: N 500, 4 cm², 0,8 T to 0 in 0,02 s: 8 V. Loop 0,05 m², 0,2 T, turned to parallel in 0,1 s: 0,1 V. B = B₀·x/a on a square of side a: Φ = B₀a²/2.
### Reviews day 29, 11:52, 11:59, 12:05 (5/5 each), 20-1 trainer (3 of 3; block complete)
- Gesamtfluss of a charge: form and size of the closed surface don't matter, only the enclosed charge. 500 kg up to r = 2,5R: W = mgR(1 − 1/2,5) = 18,7 GJ. Spring: s = √(2W/D): 4 J, 200 N/m: 0,2 m; 10 to 20 cm needs 3 times the work of 0 to 10 cm.
- Two charges 3 µC, 0,15 m: E_pot = 0,54 J (r, not r²). Charge 2e through 300 V: 600 eV. Elektron 3,204·10⁻¹⁷ J = 200 eV: 200 V.
- H = NI/(2πr) only if the ring is narrow against r. Draht: r = I/(2πH): 62,8 A, 100 A/m: 10 cm. N·I = Durchflutung.
- y' = y − 2x: solution y = 2x + 2 (put in: 2 = 2). y = 2x + n in y' = y − 2x + 6: n = −4. y' < 0: all Lösungskurven fall.
- T = ⁴√(P/(σA)): 3544 W, 1 m²: 500 K. Grey body: P = ε · P(black): 0,6 · 459 = 275 W.
- Trainer: 0,3 m², 0,5 T: 0,15 Wb. N 500, 0,01 m², 0,5 T in 0,2 s: 12,5 V. N 90, 0,03 m², 60 Hz, 0,1 T: Û = N·B·A·2πf = 101,8 V.
### Reviews day 29, 12:17-13:39 (seven times 5/5)
- F-s-Diagramm: Arbeit = Fläche under the graph. Work of the electric field on a detour: the same as on the straight way (5 mJ stays 5 mJ). Long coil, N and L doubled, same I: H stays (H = NI/L).
- y = x + n in y' = y − x + 3: 1 = n + 3, n = −2.
- Wien + Stefan-Boltzmann: 483 nm -> 6000 K -> σT⁴ = 73,5 MW/m². Star A 16 times the radiation per m² = twice as hot = λmax half (900 -> 450 nm). λmax 4 times shorter = 4 times hotter (4000 -> 16 000 K). Oven 483 K: 6 µm (Infrarot; also a human, 310 K: 9,4 µm). Grey 0,5 and twice as hot as a black one: 0,5·16 = 8 times.
- Euler: slope is treated as konstant during a step. y' = p − q·y gives y_(k+1) = (1 − hq)·y_k + h·p: y' = 6 − 2y, 1, h 0,1: 0,8y + 0,6: 1,4; 1,72. y' = 5 − 3y, h 0,2: a = 0,4, b = 1. y' = y², y0 1, h 0,1: 1,1; 1,221. f' = 0,4(1 − f/200)f, 50, h 1: 65. Ordnung 1: h a quarter -> error a quarter (0,12 -> 0,03).
- Regressionsgerade: every line through (x̄, ȳ) has Residuensumme 0, also worse ones; the Summe der Quadrate decides. b = Σ(..)(..)/Σ(x−x̄)² = −30/10 = −3, a = ȳ − b·x̄ = 35, at x = 7: 14. S(a) = 4a² − 20a + 30 minimal: S' = 0, a = 2,5. partielle Ableitung = derive after one variable, hold the other; both null = Normalgleichungen. Residuum 3 times as big counts 9 times. Don't use the model far outside the data (40-year-old 317 cm).
- Sparplan: E_nach = E_vor/q (8320/1,04 = 8000). 1200 nachschüssig, 10 y, 2 %: 13 139,67. First of 6 nachschüssige Raten grows with q⁵. Barwert = E/qⁿ: 12 000, 5 y, 3 %: 10 351,31. 10·1000 to take out at 3 %: about 8530, less than 10 000. 1+3+9+27+81 = (3⁵−1)/2 = 121.
- Tilgung: sum trick: qE − E, nearly all terms cancel. Debt without payment: S0·qⁿ (10 000, 5 %, 4 y: 12 155,06) = Summe der verzinsten Raten. All Tilgungen together = the Kredit. 40 000, 5 %, Annuität 6000: Zins 2000, Tilgung 4000, Rest 36 000. Ratentilgung: all interest = i·S0·(n+1)/2: 90 000, 4 %, 9 y: 18 000.
- Erlebensfallversicherung: pays only if the person lives at the end; dies before: nothing. Paid once at the start = Einmaleinlage.
## 22-1 Ruheenergie, Gesamtenergie und relativistische kinetische Energie (scenes 1-10 of 12, day 29; story not finished)
- Ruheenergie E0 = mc²: a resting body has energy because it has mass. Proportional to the mass. Elektron 511 keV = 0,511 MeV; Proton 938 MeV; Myon about 207 times the electron: 105,8 MeV.
- Positron = Gegenteilchen of the Elektron: same mass, positive charge. Both meet: zerstrahlen, the whole Ruheenergie becomes Gammaquanten (very energetic light): 2·511 = 1022 keV.
- Lorentzfaktor γ = 1/√(1 − v²/c²), never under 1 (v = 0: 1). 0,5c: 1,15; 0,6c: 1,25; 0,8c: 5/3. Don't forget the square of v/c.
- E_kin = (γ − 1)·E0. Gesamtenergie E = E0 + E_kin = γmc². E_kin = E − E0. 0,8c: E_kin 340,7 keV, E 852 keV; 0,6c: 127,75 keV; γ = 3: 1022 keV; Proton E = 1173 MeV: E_kin 235 MeV.
- Classical ½mv² only for v ≪ c (there (γ−1)mc² goes over into it); at high speed it is too small. 0,6c: 92 keV against 127,75. Factor relativistic/classical = (γ − 1)/(½(v/c)²): 0,8c: 2,1; 0,5c: 1,24.
- Beschleunigungsspannung U from rest: E_kin = eU (511 kV gives 511 keV). Way: E_kin -> γ = 1 + E_kin/E0 -> v/c = √(1 − 1/γ²). 255,5 kV: γ 1,5, 0,745c; 511 kV: γ 2, 0,866c; 1022 kV: γ 3. γ 1,25: 0,6c.
- v -> c: γ and E_kin go to infinity, so a body with mass never reaches c. Near c more energy gives nearly only more γ, hardly more speed (γ 10 -> 20: 5,11 MeV more, 0,995c -> 0,9987c). Classical curve would pass c.
- Energie-Impuls: E² = m²c⁴ + p²c² = (mc²)² + (pc)². The squares are added, not the energies. mc² 3, pc 4 MeV: E = 5 MeV. pc = √(E² − (mc²)²): E 1,022, mc² 0,511: 0,885 MeV. p = 0: E = mc². m = 0 (Photon): E = pc, only for particles without mass.
- Derivation: E = γmc², relativistic Impuls p = γmv. Square both, subtract, factor out γ²m²c⁴: E² − p²c² = γ²m²c⁴(1 − v²/c²); bracket = 1/γ², cancels: = m²c⁴. So E² − p²c² is always the same, whatever the speed.
- Mass into energy: E = mc², mass in kg (1 g = 10⁻³, 1 mg = 10⁻⁶, 1 µg = 10⁻⁹ kg), c² = 9·10¹⁶ m²/s². 1 kWh = 3,6·10⁶ J. 2 mg: 1,8·10¹¹ J = 50 000 kWh = 10 households for a year (5000 kWh each). 4 mg: 100 000 kWh. Hiroshima 0,7 g: 6,3·10¹³ J. Back: m = E/c²: 1,8·10¹⁴ J = 2 g.
- Nukleonen = Protonen + Neutronen. Massendefekt: nucleus is lighter than its nucleons alone (C-12 about 0,8 %); the missing mass became free energy when it was built, ΔE = Δm·c². To take it apart you must put this energy in. Kernspaltung U-235: about 0,1 % of the mass is converted: 5 g: Δm 5·10⁻⁶ kg, 4,5·10¹¹ J; 20 g: 1,8·10¹² J.
### 22-1 scenes 11 and 12 (day 30; story complete, 12 scenes)
- Sonne: Fusion verschmilzt Kerne; loses about 4 Millionen Tonnen mass per second, radiated as energy. New nucleus lighter than the starting nuclei, ΔE = Δm·c². Leistung = energy per second: put mass loss per second into E = mc²: 10⁹ kg/s -> 9·10²⁵ W.
- E = mc² holds for every energy, also chemical: CO2 is a little lighter than coal + oxygen before; an emptied battery is a little lighter. Relative change only about 10⁻¹⁰, too small to weigh, so in chemistry Massenerhaltung holds practically. 1 µg = 10⁻⁹ kg = 9·10⁷ J. 4,5·10⁸ J -> 5 µg.
### Review day 30, 09:20 (07-3, 5/5), 22-1 proof exercise (3 of 3) and block exam (19/19)
- 07-3: Impuls components: p_x = p·cos α, p_y = p·sin α (8 at 40°: p_y 5,14). Two cars stuck together: east component of speed = m1·v1/(m1+m2) (800·15/2000 = 6 m/s). Same speed, eastern car twice as heavy: tanθ = ½, 27°, nearer to east. Perpendicular momenta: Pythagoras (5 and 12: 13, not 17).
- 22-1 proof, usual mistakes: E = mc² + pc is wrong (no root of each summand); p²c² changes sign when brought over; the bracket (1 − v²/c²) = 1/γ² must not be forgotten.
- 22-1 numbers: U = 300 kV: γ 1,587, v/c 0,7765. E_kin = E0: γ = 2. 0,6c: relativistic/classical 1,39. 0,1c: E_kin 2,574 keV. Sonne 4·10⁹ kg/s: 3,6·10²⁶ W. 1 g U-235 (0,1 %): 9·10¹⁰ J. 1 kg coal: CO2 0,36 µg lighter: 3,2·10⁷ J. 19 mg: 1,71·10¹² J.
### Reviews day 30, 10:01-10:19 (three times 5/5), 22-1 trainer (3 of 3; block complete)
- Euler always takes the Steigung at the START of the step (from x = 1 to 1,5: at x = 1), the value at the end is not known yet.
- Annuitätenkredit: if Tilgung rises by 300 € in a year, the Zins part falls by 300 €.
- Erlebensfallversicherung: C·v^n·npx; 8000 after 1 year, p 0,95, 4 %: 7307,69. The younger person pays the higher Einmaleinlage (survives more likely). Gemischt: Todesfallteil + Erlebensfallteil: 1200 + 40000·0,9·0,95 = 35400.
- Missing Rendite: mean·n − sum of the others (mean 0,5 of 4 days; 1, −2, 0,5: missing 2,5).
- Variance proof: −2r̄ may go in front of the sum because it is the same in every Summand; middle −2r̄² + r̄² = −r̄².
- Bisektion x³−5: f(1,5) < 0, f(1,75) = 0,36 > 0: next Intervall [1,5; 1,75].
- 22-1 trainer: 0,2c: γ 1,0206. Electron 0,3c: E_kin 24,67 keV. U = 1950 kV: γ = 1 + 1950/511 = 4,816, v/c 0,9782.
### Reviews day 30, 10:27-10:52 (three times 5/5)
- 3p70 = product of the yearly p (0,98·0,97·0,96 = 0,9126); die within 2 years = 1 − 0,98·0,97. Einmaleinlage Erlebensfall = reiner Barwert · Überlebenswahrscheinlichkeit (9000·0,9 = 8100). Gemischte Versicherung at 0 % Zins costs exactly C. Too high Sterbewahrscheinlichkeiten in a Todesfallversicherung: premium a bit higher, Reserve.
- Abweichungen from the mean must sum to 0. 2, 6, 4: s (n−1) = 2 %. 8 times longer Startintervall: 3 more Bisektion steps (2³).

## 24-1 Energie und Impuls eines Photons (11 scenes, day 30)
- Goal: energy of a Photon from f or λ. Licht comes in single Energiepakete = Photonen. They always fly with c, a resting Photon does not exist (also not with little energy), Ruhemasse 0. A red Photon has only about 2 eV, still light can push an object.
- Max Planck, around 1900: introduced the constant h (Wirkungsquantum) for the Strahlungsgesetz of hot bodies; NOT the Lichtquanten. Albert Einstein 1905: light itself consists of energy packets, explains the Photoeffekt (light knocks electrons out of metal).
- h = 6,62607015·10⁻³⁴ Js (Joulesekunde, exact since 2019), calculate with 6,63·10⁻³⁴ Js. h·f: Js · 1/s = J, an energy.
- (scene 3) E = h·f: energy proportional to Frequenz, straight line through the origin with slope h. 4,0·10¹⁴ Hz: 2,652·10⁻¹⁹ J; 6,0·10¹⁴ Hz (green): 3,978·10⁻¹⁹ J; 8,0·10¹⁴: 5,3·10⁻¹⁹ J. Blue has about double the Frequenz of red, so a blue Photon has about double the energy.
- (4) c = λ·f, so E = h·c/λ: longer Wellenlänge = less energy. A quarter of λ: 4 times E. 500 nm: 3,978·10⁻¹⁹ J; 300 nm (UV): 6,63·10⁻¹⁹ J.
- (5) in eV: hc = 1,240·10⁻⁶ eV·m = 1240 eV·nm: E = 1240/λ (nm). 500 nm: 2,48 eV; 620 nm (red): 2,00 eV; 1,240 µm: 1 eV. Joule to eV: divide by 1,60·10⁻¹⁹ (8,0·10⁻¹⁹ J = 5 eV). Backwards λ = hc/E: 3,1 eV: 400 nm; 5 eV: 248 nm.
- (6) Impuls of a Photon p = h/λ = h·f/c (proportional to f). 600 nm: 1,105·10⁻²⁷ kg m/s; 442 nm: 1,5·10⁻²⁷; 300 nm: 2,21·10⁻²⁷. Half λ = double p; 700 against 280 nm: 2,5 times.
### Reviews day 30, 11:03-11:14 (twice 5/5)
- Periodensterbetafel: age-dependent mortality of people living in the same short period, all ages at once. One year Todesfallschutz: C·q_x·v: 200000·0,004/1,02 = 784,31; without Zins q_x = premium/C (500/50000 = 0,01).
- Varianz 4 and 36 %²: Standardabweichung 2 and 6 %, 3 times (not 9). Bisektion: length 5 to under 0,01: 2ⁿ > 500, n = 9. Length 10 after 5 steps: 10/32 = 0,3125. Newton: each step put the newest value in everywhere: x₂ = 17/12 − f(17/12)/f'(17/12).
- 24-1 (7) Strahlungsdruck (Lichtdruck): Photonen carry Impuls and hand it over when reflected AND when absorbed (mirror and black surface). Needs no Ruhemasse. First measured by Lebedew 1901. 10¹⁸ Photonen with 1,2·10⁻²⁷ kg m/s absorbed: 1,2·10⁻⁹ kg m/s.
- (8) p = E/c, E = p·c, λ = h/p = hc/E. 3,0·10⁻¹⁹ J: p 1,0·10⁻²⁷, λ 663 nm. 6,0·10⁻¹⁹ J: p 2,0·10⁻²⁷. p 1,5·10⁻²⁷: E 4,5·10⁻¹⁹ J. p 2,21·10⁻²⁷: λ 300 nm.
### Reviews day 30, 11:27-12:02 (four times 5/5)
- Death between 42 and 43 seen from 40: d_42/l_40 (300/97000). Verschiebungssatz: mean of squares − square of the mean (1, 3, 5, 7: 21 − 16 = 5). Newton for eˣ = 5x: f = eˣ − 5x, f' = eˣ − 5. Start on the Nullstelle: stays there. Values jump to and fro (0,5; 2; 0,5; 2): take another start, e.g. from Bisektion. Heron √20 from 4: 4,5.
- Volle Scheibe 10 kg, diameter 0,4 m: J = ½·10·0,2² = 0,2 (use the radius!). Radius r = √(2J/m): 0,5 and 16 kg: 0,25 m. Axis at the edge of a Vollzylinder: J = ½mr² + mr² (4 kg, 0,5 m: 1,5). r = √(L/(mω)): 50, 2, 1: 5. Perihel 4 times nearer: E_kin 16 times. Tänzerin 1,5/s, J 4,8 to 1,8: 4/s.
- Phasenwinkel sin(ωt − φ): φ = 0 Ruhelage up, π/2 lowest, π Ruhelage down, 3π/2 highest; shift to the right by φ/2π·T. Calculator on RAD. Stab 1 m hung at its end: d = 0,5 m. Pendulum thread 9 times: T 3 times (1,2 to 3,6 s).
- 24-1 (9) Why p = h/λ: E = hf and E = pc are both the energy of the same Photon, so pc = hf, p = hf/c; from c = λf follows f/c = 1/λ.
- (10) Counting Photonen: Leistung P = energy per second, so N = P·t/(h·f) = P·t·λ/(h·c). 1 mW = 10⁻³ J per second. 2 mW, 600 nm, 1 s: one Photon 3,315·10⁻¹⁹ J, N = 6,0·10¹⁵. 5 mW, 4,0·10⁻¹⁹ J each: 1,25·10¹⁶. Same power: red sends more than blue (less energy each); 800 nm twice as many as 400 nm.
- (11) Äquivalente Masse: m = E/c² = h/(c·λ). Ruhemasse is 0, the äquivalente Masse belongs to the energy. 600 nm: 3,68·10⁻³⁶ kg (an electron is about 250 000 times heavier). 4,5·10⁻¹⁹ J: 5·10⁻³⁶ kg. Shortest λ (violet 400 nm) = greatest energy, Impuls and äquivalente Masse.
- Story end "Remember": E = hf; E = hc/λ; p = E/c = hf/c = h/λ; always c in Vakuum; Ruhemasse 0; E (eV) = 1,240·10⁻⁶ eV·m/λ, 1 eV at 1,240 µm. Numbers mostly h 6,63·10⁻³⁴, c 3,00·10⁸.
### Review day 30, 12:12 (5/5)
- Newton x³ − 3x from 2: 2 − 2/9 = 1,778, goes to √3. Axis parallel away from the Schwerpunkt: J always grösser (md²). 2nd Keplergesetz: same times, same Flächen, dA/dt = L/(2m). Feder: D = m·ω² (0,5 kg, T = 1 s: 19,7 N/m). Pendel: mass plays no role, 4 times the length: T doubled.
### 11-2 guess (3 of 3), four reviews day 30, 12:38-13:15 (5/5 each), 20-1 explain (2 of 2), 10-2 trainer (3 of 3), 24-1 "both sides" (3 of 3)
- Kepler 3 in AE and years: T² = a³. Saturn 9,54 AE: 29,5 years. Komet T = 125 years: a = 25 AE. Further out the way is longer AND the speed smaller, so T grows faster than the distance.
- L = Jω constant: 1/s, J 4,5 to 1,2: 3,75/s. Arms in: E_rot = L²/(2J) grows, she pulls the arms inwards. Vollzylinder 300 kg, diameter 0,6 m, 9000/min: J = 13,5, E ≈ 6000 kJ; double Drehzahl = 4 times the energy. J 0,4, ω 50: 500 J. L = mrv: 200 kg, 4·10⁷ m, 3000 m/s: 2,4·10¹³.
- Kepler 2: same time = same Fläche; near the Sun bow, angle and speed are bigger.
- Steiner: J depends only on the distance d² (left or right the same). J_S 2, m 4, J_A 11: d = √(9/4) = 1,5 m. From axis to axis always over the Schwerpunkt: 3 kg, J 15 at 2 m: J_S = 3, at 3 m: 30.
- Heron √12 from 3: 3,5, then 3,4643.
- Feder: T ~ √m (16 times m: 0,6 to 2,4 s), Amplitude no influence. D = mg/s₀: 0,2 kg, 4 cm: 49,05 N/m. Amplitude = half of the distance lowest to highest point.
- Stab hung at its end against a Faden of the same length: T is √(2/3) ≈ 0,82 times. Faden 0,5 m = Stab 0,75 m. Half T: length · ¼. Reversionspendel: turned round, hung in the Schwingungsmittelpunkt, same T, measures g.
- Welle: from peak to peak over time = T, over place = λ. 8 m, every 5 s: v = λ/T = 1,6 m/s. A 0,2, λ 2, f 3: y = 0,2cos(πx − 6πt).
- Weber: 1 Wb = 1 T·m² = 1 V·s. Flächennormale: vector ⊥ to the area; its angle to B gives the flux.
- Schwerpunkt: two equal masses: the middle. Stab with λ(x) = c·x: M = c·l²/2, x_s = 2/3·l (c 5, 0,3 m: 0,225 kg, 0,2 m). Brett 5 m, 20 kg, 50 kg at 3 m from A: F_B = g(20·2,5 + 50·3)/5 = 392,4 N, F_A = 294,3 N.
- Photon formulas rearranged: E = hc/λ: times λ, then : E gives λ = hc/E; times λ, then : c gives h = Eλ/c. E = mc²: : m, then Wurzel: c = √(E/m).
### 24-1 block exam (19/19), reviews day 31, 09:29-09:49 (three times 5/5), 24-1 trainer (3 of 3; block complete)
- Photon values: 560 nm: 3,55·10⁻¹⁹ J; 530 nm: p 1,251·10⁻²⁷; 4,0·10⁻¹⁹ J: λ 497 nm, p 1,33·10⁻²⁷; 500 nm: m 4,42·10⁻³⁶ kg; 310 nm: 4,00 eV; 910 nm: 1,363 eV; 3 times f: 3 times p. 570 nm: m 3,877·10⁻³⁶. False: E = p/c, p = h·λ.
- Wrack: tanθ = p_y/p_x = 24000/18000, 53,1° (41,6° comes from using speeds instead of Impulse). |p| = m·√(v_x² + v_y²): 0,5 kg, 5 and −12: 6,5.
- One-year gemischte Versicherung: paid for sure after one year, so C/(1+i): 30000/1,05 = 28571,43.
- Distance ÷ 4: contribution to J ÷ 16. M = Jα: 0,5·6 = 3 Nm. Feder from the stretch: T = 2π√(s₀/g), 9 cm: 0,60 s, no mass needed. l_r = I/(md): 0,06/(0,5·0,2) = 0,6 m.
- Source comes, 900 heard as 1000 Hz: v_S = c(1 − f_S/f_B) = 34 m/s. I move: v_B = c(f_B/f_S − 1); double frequency: v_B = c. Same distance to both speakers: Δs = 0, Maximum. Stehende Welle, vollständige Reflexion: no energy.
### Review day 31, 09:56 (5/5)
- Wave y = 0,2cos(...): valley to peak 0,4 m. Two shocks of one Beben: second = S-Welle, slower Querwelle. I run 4 m/s to a bell 850 Hz: 860 Hz (multiply). Amplitudes 5 and 12 give 13: Phasendifferenz 90° (0°: 17, 180°: 7); also 270°, Versatz λ/4 or 3/4 λ. Wall swallows a part of the sound: energy flows to the wall.
## 25-1 Welle-Teilchen-Dualität und Materiewellen (12 scenes, day 31)
- De Broglie 1924 (Dissertation): turned Einstein's p = h/λ (Photon) round: every Teilchen has a Wellenlänge λ = h/p = h/(mv), and a frequency ν = E/h. h = 6,626·10⁻³⁴ Js.
- Welle-Teilchen-Dualität: Quantenobjekte (Licht, Elektronen) show Wellen- or Teilcheneigenschaften depending on the Experiment; neither pure waves nor pure particles.
- λ depends only on the Impuls. Bigger p, smaller λ. Same p = same λ, Masse and Ladung don't matter (Proton with the same λ is much slower). Same v: Proton (about 1800 times heavier) has the smaller λ. Also uncharged Neutronen, Atome, Moleküle show Interferenz. 4 times m, half v: p doubled, λ halved.
- Examples: Elektron m = 9,109·10⁻³¹ kg, v = 1,0·10⁶ m/s: p = 9,109·10⁻²⁵, λ = 7,27·10⁻¹⁰ m; double v: half λ = 0,364 nm. λ = 5,0·10⁻¹⁰ m: p = 1,33·10⁻²⁴; Neutron 2,5·10⁻¹⁰: 2,65·10⁻²⁴ kg m/s.
- Speed: v = h/(mλ) (times v, then : λ). λ 1,0 nm: 7,27·10⁵ m/s; 0,50 nm: 1,45·10⁶. Same λ: the lighter one must be faster.
- From the Spannung U: eU = ½mv², times 2m: 2meU = (mv)² = p², Wurzel: p = √(2meU), λ = h/√(2meU). e = 1,602·10⁻¹⁹ C. λ ~ 1/√U: 4 times U halves λ, 9 times: a third, 25 times: a fifth. 2000 V: 27,4 pm; 10 000 V: 12,3 pm; 400 V: 61,3 pm.
### 25-1 scenes 7 to 12 (day 31; story complete, 12 scenes)
- Voltage for a wanted λ: U = h²/(2meλ²). 2,0·10⁻¹¹ m: 3760 V. λ to a fifth: 25 times U. Back: λ² = h²/(2meU), then Wurzel of the whole right side.
- Nachweise 1927: Davisson and Germer (Nickelkristall: Elektronen come back strongly only under certain angles), G. P. Thomson (thin Metallfolie: scharfe Ringe on the Schirm). Rings = Beugung = Elektronen behave like Wellen (not deflection by charge, not a glowing foil). Beugung is only clear when the Gitter is about as fine as λ: atoms in a Kristall about 10⁻¹⁰ m apart, fits Elektronen; light 500 nm is 5000 times too big for 0,1 nm.
- Claus Jönsson 1959, Tübingen: Doppelspalt with Elektronen, stripes like light. Every Elektron lands as one single point, nobody knows where the next lands; only many points make the stripes (after three: three points, no pattern).
- Max Born: the wave is described by a Wellenfunktion; its Betragsquadrat gives the Aufenthaltswahrscheinlichkeit (how likely the particle is found at a place). Null = no Elektron there = dark stripe. Klassisches Teilchen: always a fixed Ort and Impuls; Quantenobjekt before the Messung: only a Aufenthaltswahrscheinlichkeit.
- Elektronenmikroskop: a microscope cannot separate things much smaller than its λ. Light some hundred nm, fast Elektronen some pm: better Auflösung. Higher Beschleunigungsspannung = shorter λ = finer. 5 pm against 500 nm: 100 000 times shorter.
- Dispersionsrelation = relation between Kreisfrequenz ω = 2πν and Wellenzahl k = 2π/λ. ħ = h/(2π): E = ħω, p = ħk. Slow Teilchen with mass: E = p²/(2m), so ω = ħk²/(2m), quadratisch (k times 3: ω times 9). Licht (massless Photon): E = pc, ω = ck, linear (k times 4: 4; Materiewelle 16).
- Everyday things: λ much smaller than every Hindernis, so no visible wave behaviour, but every body with Impuls has a λ. Tennisball 60 g, 50 m/s: p = 3, 2,2·10⁻³⁴ m; 100 g, 20 m/s: 3,313·10⁻³⁴; person 70 kg, 1,5 m/s: 6,3·10⁻³⁶ m. Velofahrer in a gate: λ much smaller than the gate.
- Remember: λ = h/p; ν = E/h; λ = h/√(2meU) only nichtrelativistisch; big mass or big speed -> big Impuls -> tiny λ.
### Reviews day 31, 10:03-11:41 (eight times 5/5)
- Wave from ω: λ = 2πv/ω (340 m/s, 1000 s⁻¹: 2,14 m); 0,8 m: k = 7,85 1/m. y = 0,03cos(πx − 4πt): 4 m/s. Steel 2500 Hz, 2,0 m: 5000 m/s.
- I drive to a horn 680 Hz, hear 700: 10 m/s = 36 km/h. Away with 17 m/s: 680·0,95 = 646 Hz. Star comes nearer: Blauverschiebung.
- 5 and 8 mm, 60°: √129 = 11,4 mm. λ 40, Δs 15 cm: 135°. Schwebung gets faster while tuning: wrong direction.
- Saite 2,0 m, 6 Knoten with the ends = 5 Bäuche: λ = 2L/n = 0,8 m. Bauch to next Knoten λ/4 (15 cm: 60 cm). Two speakers in Takt: middle Bauch, first Knoten λ/4 away. Seiche = stehende Welle in a lake (Genfersee), wind piles up the water, the lake swings to and fro.
- Doppelspalt exact: sin α = kλ/d, x = L·tan α, when the Spalte are very near; the sine doubles for k = 2, not the angle. 600 nm, 1,5 µm: 23,6°; d = 2,0 µm: highest k = 3 (kλ/d ≤ 1).
- Brechung: water 1,33 Grenzwinkel 48,8°; glass 1,6: 38,7°, so 45° is Totalreflexion. c₁/c₂ = 1,5, 50°: 30,7°; 45° to 30°: 1,41.
- Spalt: middle field 2λa/b (450 nm, 0,30 mm, 2 m: 6 mm). First Minima 1,5 cm apart, b 0,14 mm, a 2 m: halve, 525 nm. 630 nm, sin 0,30: b 2,1 µm. First Minimum: edge to middle ray λ/2.
- x = 2sin(3t): ẍ = −9x. No Resonanzgipfel from D = δ/ω₀ ≥ 1/√2 (8/10: none). ω₀ does not depend on the Amplitude.
### Reviews day 31, 12:00 and 12:20 (5/5 each), 04-1 "both sides" (3 of 3), 25-1 guess (3 of 3)
- Light into a Stoff: Frequenz stays, λ to 2/3 means Tempo to 2/3. Elementarwelle in the flat water: t = 0,90/0,60 = 1,5 s, radius 0,40·1,5 = 0,60 m.
- Very narrow Spalt: light wider than the Spalt, brightest in the middle.
- E = ½k·x̂²: 80 N/m, 15 cm: 0,9 J. ω₀ = √(k/m) = √(100/0,25) = 20, f = 20/(2π) = 3,18 Hz.
- δ = 5, ω₀ = 4: λ = −5 ± √(25 − 16) = −2; −8, two real solutions = Kriechfall. ω much bigger than ω₀: φ nearly 180° (gegenphasig), much lower: nearly 0°.
- Drehimpuls depends on the Bezugspunkt (always say which). M = ΔL/Δt: 12 / 1,5 = 8 s.
- Proton and Elektron through the same 400 V: same Bewegungsenergie eU, mass does not matter.
- ω = 2πv/λ: times λ, then : ω gives λ = 2πv/ω; or : (2π) gives v = ωλ/(2π).
- Elektron 1 Million m/s: λ = 0,728 nm; 2 Millionen: 0,364 nm (atom about 0,2 nm). Only faster ones get shorter than an atom.
### 25-1 block exam (19/19, day 31)
- Values: ball 250 g, 30 m/s: 0,883·10⁻³⁴ m. Elektron 7·10⁵ m/s: 1,04 nm. 1900 V: 28,1 pm. λ = 1,0·10⁻¹⁰ m needs about 150 V. λ = 4·10⁻¹⁰ m: p = 1,66·10⁻²⁴. 100 V: 123 pm, 400 V: 61 pm. U doubled: λ only divided by √2, not halved.
- Correction to the guess exercise above: "Only faster ones get shorter than an atom" was my own remark. Taught on the screen: schnelle Elektronen have shorter waves than an atom, so Elektronenmikroskope see single atoms (my doubt is in issues).
### Reviews day 31, 12:56 and 13:03 (5/5 each)
- f = ω₀/(2π): 15 s⁻¹ gives 2,39 Hz. F = 15·sin(4t): T = 2π/4 = 1,57 s (15 N is only the biggest force).
- Aperiodischer Grenzfall: d = 2mω₀ (0,5 kg, 32 N/m: ω₀ = 8, d = 8 kg/s). Spring 4 times stiffer, same damper: ω₀ doubles, δ < ω₀, Schwingfall; the damper would have to be twice as strong.
- Resonanz ω = ω₀: φ = 90°, at the biggest Auslenkung the force is 0. A = (F₀/m)/(2δω₀): 6 N, 2 kg, 0,5, 4: 0,75 m.
- Innere Kräfte (motor in a satellite) do not change the Gesamtdrehimpuls. L_x = r_y·p_z − r_z·p_y: r = (3,0,2), p = (0,5,1): −10.
- tan α = bU/(2dU_B): d halved and U_B doubled: stays the same. Proton and Elektron in the same field: same force QE, Elektron faster a = QE/m.
### 25-1 trainer (day 32, 3 of 3)
- U = h²/(2·m·e·λ²): λ = 6·10⁻¹¹ m needs 418 V. Elektron 9·10⁵ m/s: 0,808 nm. 1900 V: 28,1 pm.
## 25-2 Die Heisenberg'sche Unschärferelation (day 32, 9 scenes)
- Licht-Mikroskop (Heisenberg 1927, Gedankenexperiment): light hits the Elektron like a push (Comptonstreuung), its Impuls changes. The more exact the Ort, the shorter the wave of the light (Photonenimpuls h/λ bigger), the stronger the push. Unschärferelation: Ort und Impuls sind nie gleichzeitig beliebig scharf.
- Enger Spalt Δx: first Beugungsminimum sin α ≈ λ/Δx, α from the middle; calculator sin⁻¹ on DEG, same units. 100 pm and 2 nm: 2,87°; 1 nm: 5,74°; 150 pm and 0,5 nm: 17,5°. 30° with 100 pm: Δx = λ/sin α = 200 pm. Narrower Spalt = wider Fächer.
- From Δx·sin α ≳ λ, p·sin α ≤ Δp, λ = h/p follows Heisenbergs Abschätzung Δx·Δp ≈ h (only Grössenordnung). So it comes from the Wellencharakter. Δp ≈ h/Δx: 1 nm: 6,626·10⁻²⁵; 2·10⁻¹⁰ m: 3,313·10⁻²⁴ kg m/s. Wider Spalt: Δp smaller, Fächer narrower.
- Strenge Form (Earle Kennard, 1927): Δx·Δp ≥ ħ/2, ħ = h/(2π) reduziertes Wirkungsquantum; also σ_x·σ_p ≥ ħ/2 (σ = Standardabweichung). ħ/2 = h/(4π), about 13 times (12,6) smaller than h.
- Eingesperrtes Elektron: Δp ≥ h/(4πΔx), Δv = Δp/m. Δx 4·10⁻¹⁰: 1,32·10⁻²⁵; 2·10⁻¹⁰: 2,64·10⁻²⁵; 1·10⁻¹⁰ (atom): 5,27·10⁻²⁵, Δv 579 km/s. Δx to 1/5: Δv 5 times (60 to 300 km/s).
- Atom: a Bahn needs Ort and Impuls sharp at every moment, forbidden: so no Kreisbahn but Elektronenwolke (where the Elektron probably is). Test: Δx·Δp compared with h; 1 Å = 10⁻¹⁰ m. 2 Å and 1·10⁻²⁴: 0,3 h; 3 Å and 4·10⁻²⁴: 1,8 h.
### 25-2 scenes 7 to 9 (day 32; story complete, 9 scenes)
- Holds for all bodies, but h is tiny: Δv ≥ h/(4π·m·Δx). Big mass, small Unschärfe (you divide by the Masse). Turned round: m = h/(4π·Δv·Δx). Ball 0,1 kg on 1 mm: 5,3·10⁻³¹ m/s; Staubkorn 1·10⁻⁹ kg on 1·10⁻⁶ m: 5,3·10⁻²⁰ m/s: nobody can measure that. Same Δx: Δv biggest for the Elektron.
- Three statements: (1) no Zustand has beliebig scharfen Ort und Impuls at once; (2) both cannot be measured gleichzeitig beliebig genau; (3) measuring one disturbs the other. A better or ideal Gerät does not help: it is a property of the Quantenobjekt itself, not just Messungenauigkeit. One Grösse ALONE may be as sharp as you like, then the other is very unscharf.
- Wellenpaket = wave that is strong only in a limited region (instead of the little ball). Narrow packet: Ort fairly sharp, needs many Wellenlängen mixed = many Impulse (p = h/λ) = big Δp. Wider packet: Impuls can be sharper. One single Wellenlänge, endless wave: Impuls sharp, Ort völlig unscharf.
- Gaussförmige Wellenfunktion (Glockenform) reaches exactly the smallest product ħ/2 (= in Kennards formula).
- Heisenberg 1927 also a similar relation for Energie and Zeit: a Zustand that lives only shortly has no quite sharp Energie.
### Reviews day 32, 09:08-10:48 (nine times 5/5)
- Störton 250 Hz: T = 4 ms, Gegenton shifted by half a period, 2 ms. s̈ + 49s = 0: ω = 7. k = m·ω₀² (3 kg, 4: 48 N/m). ω_d = √(ω₀² − δ²): 13 and 5: 12. ω₀ = √(45/0,2) = 15.
- Rückstellkraft always to the Ruhelage, whatever the motion; 40 N/m, 5 cm: 2 N.
- tan φ = 2δω/(ω₀² − ω²): 6, 1, 4: 21,8°. Resonanz without damping: amplitude grows linearly, F₀/(2mω₀)·t (4 N, 0,5 kg, 2: 2 m per s; 0,5 m after 10 s: 1,5 m after 30 s).
- L = J·ω with parallel arrows only for a Hauptachse. L = r·p·sin: 3 m, 12, 150°: 18. L = mr²ω: 0,2 kg, 1,5 m, 4: 1,8; double r, same ω: 4 times. L_z < 0: Uhrzeigersinn seen from +z.
- y = Ub²/(4dU_B): 5 cm, 2 cm, 160 V, 2000 V: 2,5 mm; no mass in it, Proton as much as Elektron, other direction. U_B three times: y a third. U ∝ v²: 5 times v needs 25 times U. 250 V: 9,38·10⁶ m/s. v_y = (QE/m)·t. Like a waagrechter Wurf.
- Spalt: first Minimum: Randstrahlen differ by λ, pairs inside by λ/2. x₁ ∝ λ (480 nm 4,0 mm, 600 nm 5,0 mm). 500 nm, 4 µm, third Minimum 22,0°.
- Lorentzkraft = Radialkraft (Zentripetalkraft also accepted); no work, only the electric field makes faster. F = qvB to IℓB: q = It, v = ℓ/t. 80 cm² in 0,25 T: 2 mWb.
### 25-2 "Same on both sides" (3 of 3), block exam (19/19), day 32
- Solve for Δx when it is in the Nenner: first times Δx, then divide by what stands beside it. sin α = λ/Δx: Δx = λ/sin α. m·v = h/(4πΔx): Δx = h/(4π·m·v) (v = Unschärfe der Geschwindigkeit).
- Car 1000 kg on 1 mm: Δv about 5·10⁻³⁵ m/s, unnoticeable. 5 kg on 5 mm: 2,11·10⁻³³ m/s. Elektron on 6·10⁻¹⁰ m: 96,5 km/s. Δx 5·10⁻¹⁰ m: Δp 1,05·10⁻²⁵ kg m/s. 50 pm and 5 nm: 0,573°. Δx halved: Δp doubled.
### 47-1 trainer (3 of 3), reviews day 32, 11:12 and 12:02 (5/5 each)
- Greedy: 4/19: n = 5; 29/54 = 1/2 + 1/27; 7/9 = 1/2 + 1/4 + 1/36.
- B = F/(Qv): 4 µC, 500 m/s, 6·10⁻⁴ N: 0,3 T. IℓB = mg: 20 g, 0,1 m, 0,5 T: 3,92 A. B = Φ/A: side 10 cm, 0,006 Wb: 0,6 T.
- Myon: 207 times the Elektron mass (511 keV): 105,8 MeV. γ for 0,5c = 1,15. Tilgungsanteil of an Annuität grows each year with q = 1 + i. q_65 = d/l = 600/40000 = 0,015.
### Reviews day 32, 12:08-13:09 (eight times 5/5), 24-1 explain, 05-1 curve exercise
- Electron 6·10⁶ m/s in 2 mT: r = v/((e/m)B) = 1,71 cm; 5 µC, 400 m/s, 45°, 0,2 T: 2,83·10⁻⁴ N.
- Angle given to the PLANE of the loop: Normale = 90° − it. 0,4 T, 0,2 m², plane at 30°: cos 60°, 0,04 Wb. Flächenintegral: strips, because B is nearly constant in each. Φ = 0,6·t: constant 0,6 V. Scheitelwert NBAω: 200, 0,2 T, 0,01 m², 50 Hz: 126 V. 1 Wb = 1 T·m² = 1 V·s.
- γ is never below 1. E_kin = (γ − 1)·E₀: γ = 3, Elektron: 1022 keV; γ from 10 to 20: +5,11 MeV (speed only 0,995c to 0,9987c). Proton 1173 − 938 = 235 MeV.
- p₆₀ = 0,985, 2000 persons: 30 die in a year. Erlebensfall 50 000, 10 years, 2 %, 84 640/92 000: 37 736 Fr. Todesfallschutz one year longer (5 to 6): exactly one more Summand, v⁶·d_(x+5)/l_x. d₅₃/l₅₀ = a person of 50 today dies at 53 (540/90 000 = 0,006); d₅₃/l₅₃ = q₅₃.
- 40, 44, 41,80 Fr.: second Rendite −5 % (divide by 44). −50 % needs +100 % to get back. Say the Periode with every Volatilität. x³ − 7 = 0 gives the third root of 7. Newton: 5 − 6/4 = 3,5.
- Ruhemasse = mass of a body at rest, Photon 0. Strahlungsdruck = pressure of Licht by handing over Impuls when reflected or absorbed.
- Two waves with the same λ: Δs = 0: Amplituden add (2 + 4 = 6); Δs = λ/2 and equal Amplituden: all cancelled (λ 6 cm: Δs = 3 cm).
### 25-2 trainer (3 of 3, day 33; block complete)
- Δx 7·10⁻¹⁰ m: Δp = h/(4πΔx) = 0,753·10⁻²⁵ kg m/s. 7 kg on 2 mm: Δv = h/(4π·m·Δx) = 377·10⁻³⁵ m/s. λ 30 pm, slit 5 nm: sin α = λ/Δx, 0,344°.
## 26-1 Bohrs Wasserstoffatom und sein Spektrum (day 33, 11 scenes)
- A glowing gas shows only separate coloured Linien (Prisma), not a Regenbogen. Wasserstoff: rot, türkis, blau, violett. Niels Bohr 1913, two Postulate:
  1. Electron circles only on allowed Bahnen, there it does not radiate = stationärer Zustand. Allowed: Drehimpuls L = nħ, n = 1, 2, 3 ... (10ħ yes, 1,5ħ no).
  2. Quantensprung between allowed states: down (outer to inner) gives off one Photon, up absorbs one. ΔE = hf, f = ΔE/h. Double ΔE: ONE Photon with double Frequenz.
- Bohr-Radius (innermost Bahn) r₁ ≈ 52,9 pm; r_n = n²·r₁ (n = 2: 211,6 pm; n = 4: 16 times; n = 5: 1322,5 pm).
- Herleitung: Coulombkraft = Radialkraft: k·e²/r² = mv²/r (k = 1/(4πε₀), e Elementarladung), so v = √(k·e²/(m·r)). Bohr for n = 1: m·v·r = ħ, v = ħ/(m·r). Put in: k·e²/r² = ħ²/(m·r³); times r³, divided by k·e²: r = ħ²/(k·m·e²) ≈ 52,9 pm. Mass 200 times: r 200 times smaller.
- H-α: brightest visible line, rot, about 656 nm, jump 3 → 2 (first Balmer-Linie). Rot = little energy = small jump. 2 → 1 is UV (jumps to n = 1 far too big), 4 → 3 Infrarot.
- Energieniveaus: E_n = −13,6 eV/n². n = 1 Grundzustand −13,6; E₂ −3,40; E₃ −1,51; E₄ −0,85; E₅ −0,544 eV; n → ∞: 0 eV. Negative because the Elektron is gebunden. Upwards the steps get closer. Backwards: n² = 13,6/|E|.
### 26-1 scenes 7 to 10 (day 33)
- Photonenenergie of a jump m → n: ΔE = 13,6 eV·(1/n² − 1/m²), n = Endniveau. 3 → 2: 13,6·5/36 = 1,89 eV (H-α, 656 nm). 4 → 2: H-β, 2,55 eV, türkis, 486 nm. 5 → 2: 2,86 eV.
- λ = hc/ΔE with hc = 1240 eV nm gives nm. Bigger jump = shorter λ. Rydberg-Formel directly: 1/λ = 1,097·10⁷ m⁻¹·(1/n² − 1/m²); 3 → 2: ·5/36 = 1,524·10⁶ m⁻¹, Kehrwert 656 nm.
- Serie = all jumps with the same Endniveau: Lyman n = 1 (all UV, e.g. 121,5 and 102,5 nm), Balmer n = 2 (sichtbar and nahes UV), Paschen n = 3 (Infrarot).
- Free the Elektron (n → ∞, E = 0): needs |E_n|: from n = 1 13,6 eV, n = 2 3,4 eV, n = 3 1,51 eV. Backwards ∞ → n = Seriengrenze: biggest energy, shortest λ of the Serie. Balmer 3,4 eV; Lyman 1240/13,6 = 91 nm.
- Absorption only if the Photon energy fits a jump exactly: Startenergie + Photonenenergie = allowed level? From n = 1: 10,2 eV → −3,4 → n = 2; 12,09 → −1,51 → n = 3; 12,75 → −0,85 → n = 4 (n² = 13,6/|E|).
### 26-1 scene 11 (day 33; story complete, 11 scenes)
- 11 eV on the Grundzustand: passes by, fits no jump (smallest 10,2, next 12,09 eV). From 13,6 eV on the atom is ionisiert (Elektron completely off); 15 eV: Elektron free, the rest (1,4 eV) = Bewegungsenergie.
- Limit of the model: only atoms and ions with ONE Elektron (H, Heliumion with one Elektron). Not Helium with two, Lithium, Kohlenstoff.
### Reviews day 33, 09:20-10:50 (nine times 5/5)
- l₅₀ 90 000, d₅₀ 450, d₅₁ 550: 2 years alive 89 000/90 000 = 0,9889. 6 Kurse give 5 Renditen. Divisor n − 1 gives the bigger Varianz. Jahresvolatilität 24 %: Quartal 24/√4 = 12 %. Renditen 4, 5, 6 and −1, 0, 1: same Volatilität. VIX up: market expects stronger Schwankungen (no direction).
- Bisektion [−1; 4]: c = 1,5; 4 steps back from 0,5: 8 long. Newton: f > 0 and rising: step to the left. Tangente x² + 1 at 3: 6x − 8; x³ at 1: 3x − 2; x³ + x − 20 from 3: 2,643; third root of 10 from 2: 2,167.
- J: 3 kg at 0,2 m + 1 kg at 0,4 m = 0,28; Vollkugel 5 kg, 0,2 m: 0,08; Stab at its end ⅓ml²: 2 kg, 1,5 m: 1,5 kg m²; Kugel around a tangent axis 7/5·mr². Double distance: 4 times J. 1200/min: ω 125,7; 900/min: 94,2 s⁻¹. E_rot: J 0,2, ω 30: 90 J; 400 J, J 0,5: ω 40.
- Photon 5 eV: 248 nm; 300 nm: p 2,21·10⁻²⁷; p 1,5·10⁻²⁷: E = pc = 4,5·10⁻¹⁹ J. Impulse 5 and 8: Gesamtbetrag between 3 and 13.
- Notes on 26-1: the Rydberg-Formel was shown only with numbers for 3 → 2; the general bracket (1/n² − 1/m²) is my own reading from the ΔE examples. The 1,4 eV is my own subtraction. The nine reviews ran 09:08-10:50.
- 26-1 summary: ħ = h/(2π); down = Emission, up = Absorption; also a limit: feste Bahnen contradict the Unschärferelation.
### 05-2 guess (3 of 3), 26-1 guess (3 of 3), reviews day 33, 11:08-11:51 (four times 5/5), 25-1 explain, 36-1 area, 48-1 proof
- Saite in Grundschwingung: v = λf with λ = 2L. 65 cm, 330 Hz: 429 m/s; 62 cm, 110 Hz: 136 m/s. Tighter string: waves faster, tone higher.
- H jumps with 1240 eV nm: 3 → 2 656 nm, 6 → 2 410 nm, 5 → 3 1280 nm (infrared). Visible 400 to 750 nm. Every jump has its own colour: so one knows what stars are made of.
- Newton: no step possible where f'(x) = 0: x³ − 12x + 5: x = −2 and 2.
- Stab 3 kg, 1 m around its end, 2 Hz: J = 1, ω = 4π, 79 J. Triple Drehzahl: 9 times E_rot (50 → 450 J). Double E_rot: ω times √2. Komet: r_P·v_P = r_A·v_A: 8 AE · 6 km/s / 1,5 AE = 32 km/s.
- 20 Schwingungen in 16 s: T 0,8 s, f 1,25 Hz. T = 0,4 s: ω = 2π/T = 15,7 s⁻¹ (1/T = 2,5 is the Frequenz). s = 8 sin(ωt − π/6) at t = 0: −4 cm. s'' + ω²s = 0 is a Differentialgleichung: you look for a function.
- Pendel: sin α ≈ α only in Bogenmass (5° = 0,087). Big Ausschlag: Periode a bit longer, not harmonisch, the clock goes nach. Small ones: like a spring with D = mg/l (0,2 kg, 0,5 m: 3,92 N/m); m cancels in T. Mathematisches Pendel: point mass on a massless Faden, T = 2π√(l/g).
- Cork on the lake: up and down at its place (Ruhelage); the wave brings energy, no matter. Hand further, same Takt: only the Amplitude changes. Mechanische Welle: Teilchen, Kräfte, Anregung.
- Elementarladung e = Betrag of the Elektron charge, 1,602·10⁻¹⁹ C (not Euler's e). Materiewelle: the wave de Broglie gave to a moving Materieteilchen.
- Histogramm with Häufigkeitsdichte: number = Höhe · Breite (area); share = area / sum of the areas.
- Gauss: II − 2·I, III − 4·I, then III′ − 2·II′ (all terms change, z too), solve from the bottom up. Additionsverfahren: when multiplying a line, the right side too; Probe in the other equation.
### 26-1 block exam (16/16, day 33; trainer still open), reviews 11:59-12:46 (four times 5/5), 44-1 guess (3 of 3)
- r₃ = 9·r₁ = 476,1 pm. Jump 4 → 3: 13,6·(1/9 − 1/16) = 0,661 eV. n = 2 absorbs 2,55 eV: to n = 4. Limit of Balmer (∞ → 2): 3,4 eV. 5 eV on the Grundzustand: fits no jump and does not ionise.
- Kepler: T = √(a³) in years with a in AE: a = 2,5: 3,95 years.
- Federpendel 0,4 kg, 90 N/m: ω = √(D/m) = 15 s⁻¹, T = 2π/15 = 0,42 s. Fadenpendel: 0,6 m: 1,55 s; backwards l = gT²/(4π²): T 1,5 s: 0,56 m; g = 4π²l/T²: 0,8 m, 10 swings in 18 s: 9,75 m/s². Moon (g 1,62), 1 m: 4,94 s, on Earth about 2 s. Length in Meter.
- Waves: y = 0,2·cos(5x − 20t): c = ω/k = 4 m/s (ω stands before t, k before x). Two peaks at 0,4 and 1,2 s: T 0,8 s, f 1,25 Hz. λ 3 m, 5 Hz: 45 m in 3 s. 850 Hz in air: 0,4 m. Air into water: f stays (400 Hz), λ = 1480/400 = 3,7 m.
- Spiralfeder pushed along its direction: Längswelle (direction of the swinging Teilchen counts, parallel to the Laufrichtung).
- Doppler: deeper tone = distance grows. Car circles around you: always the Originalfrequenz, only the change of the distance counts. In front λ = cT − v_S·T, behind λ = cT + v_S·T.
- Superpositionsprinzip: 5 mm up and 8 mm down: −3 mm. Minimum Δs = (k + ½)λ: λ 0,60 m, k = 1: 0,90 m (k = 0: 0,30 m).
- Polynom values: 4x³ − 6x² + 3x − 1 at 3: 62; x³ + 6x² + x + 3 at 6: 441; 4x³ − x² − 6x − 3 at 5: 442. For big x the highest Potenz almost alone decides the value.
### 22-1 explain (2 of 2), reviews day 33, 12:53-13:12 (twice 5/5)
- Ruheenergie: energy of a resting body only because of its mass, E0 = mc². Äquivalenz von Masse und Energie: they are gleichwertig, converted with E = mc².
- Physisches Pendel, same m and d, greater I: longer Periode (I stands in the Zähler).
- Sound air -> water: about 4 times faster, f stays, λ about 4 times greater. Green light 500 nm: f = c/λ = 6·10¹⁴ Hz.
- Doppler: horn 500 Hz, 40 m/s, c 340: λ in front (c − v_S)/f = 0,6 m (at rest 0,68). Siren 640 Hz comes with 20 m/s: 640·340/320 = 680 Hz.
- A quiet line between two speakers is a Hyperbel (speakers = Brennpunkte): Δs is the same all along it.
- Same amplitude a: A = 2a·cos(Δφ/2): 90°: 1,41a; 120°: a; 180°: 0.
- Stehende Welle: two equal waves in entgegengesetzter Richtung. Doppelspalt: Δs = d·sin α, middle: Δs = 0, bright.
### 26-1 trainer (day 34, 3 of 3; block complete)
- Ionisierung from n = 5: 13,6/25 = 0,544 eV. 5 → 2: 13,6·(1/4 − 1/25) = 2,856 eV. n = 2 absorbs 2,856 eV: −3,4 + 2,856 = −0,544: n = 5.
### "What do you still know?" day 34, 09:06-09:12 (5/5)
- Mittelwert 11, 13, 14, 16, 21: 75/5 = 15. Stehende Welle: greatest Auslenkung = Bauch. Same Impuls: same λ = h/p (Proton = Elektron). Horner: x³ − 3x² + x + k has Nullstelle 2: Rest k − 2 = 0, k = 2. Wrack: tan θ = p_y/p_x = 24000/18000: 53,1° (from Impulse, not speeds).
### 06-1 arrow route, review, 37-1 trainer, day 34, 09:12-09:29 (3 of 3, 5/5, 3 of 3)
- Reflexion: mirror the ray at the Lot, Einfallswinkel = Reflexionswinkel, both measured to the Lot: ray from 5 across, 4 up: tan α = 5/4, 51°; 1 across, 2 up: 27°; 5 across, 3 up: 59°.
- Welle-Teilchen-Dualität: neither pure wave nor pure Teilchen, the experiment decides what you see. Motorrad 600 Hz, 40 m/s, c 340: before 680, after 536,8 Hz, falls by 143,2 Hz.
- Interferenzmuster stays only with a fixed Phasendifferenz (kohärent). Stehende Welle: each place swings with its own fixed Amplitude. Doppelspalt dark: (k + ½)λ, 600 nm, k = 1: 900 nm.
- r = s_xy/(s_x·s_y): −12/(2·7) = −0,86. (1;8), (2;7), (3;6): on a falling line, r = −1. (1;3), (2;2), (3;3), (4;0): sums of the deviations −4, 5, 6: r = −4/√30 = −0,73 (falls, fairly strong).
### Review day 34, 09:31-09:37 (5/5)
- Neutron λ 2,5·10⁻¹⁰ m: p = h/λ = 2,65·10⁻²⁴ kg m/s. Doppler Schall with wind: v_S counts relative to the moving air, not the street (Schall needs a medium).
- Two torches: no Interferenzmuster, no feste Phasenbeziehung (not kohärent). 2nd to 6th Knoten = 4 distances of λ/2: 1,0 m gives λ = 0,5 m.
- Doppelspalt d 3,0 µm, 500 nm, bright at 30°: k = d·sin α/λ = 1500/500 = 3.
### 02-1 proof (3 of 3), review day 34, 09:38-09:55 (5/5)
- Show x = x̂·sin(ω₀t) solves mẍ = −kx: ẋ = x̂ω₀cos(ω₀t) (innere Ableitung!), ẍ = −x̂ω₀²sin(ω₀t) = −ω₀²x, einsetzen −mω₀²x = −kx, ω₀ = √(k/m). Any Amplitude fits; harder Feder swings faster.
- Elektron λ 0,50 nm: v = h/(mλ) = 1,45·10⁶ m/s. Licht, ship nears with 0,6c: f_B = f_S·√(1,6/0,4) = 2 f_S.
- Bauch to the übernächsten Knoten: λ/4 + λ/2 (λ 40 cm: 30 cm). If light were only Teilchen: two bright lines behind the Doppelspalt; many Streifen = Interferenz. Line touching all Elementarwellen = Einhüllende = new front.
### 29-1 mistake (3 of 3), review day 34, 09:56-10:09
- Kettenregel: 2sin(−4x) → −8cos(−4x), slope at 0: −8. 3e^(−2x) → −6e^(−2x), at 0: −6. 2e^(−3x) → −6e^(−3x).
- B 4 times the mass, half the speed: p doubled, λ halved. Doppler explained 1842 (wanted Farben of Doppelsterne: wrong, colour comes from Temperatur); tested 1845 by Buys Ballot, Trompeter on a train (Quelle moves, Hörer stand still).
- Saite with n Bäuche: n + 1 Knoten (7: 8). Elektronen give Streifen: Wellencharakter. Line senkrecht to the front, shows Laufrichtung = Wellennormale.
### 25-2 explain (2 of 2), review day 34, 10:09-10:23
- Unschärferelation (block's words): Ort und Impuls eines Quantenobjekts können nicht gleichzeitig beliebig scharf bestimmt sein. Ortsunschärfe Δx: Bereich, in dem der Ort des Teilchens festgelegt ist (streng: Standardabweichung σ_x).
- Elektron from rest with U: eU = ½mv², times 2m: p = √(2meU). Radar, car drives away: lower f, twice verschoben (car as receiver, then as moving Quelle).
- Saite 1 m, fixed ends: a whole number of half waves must fit (0,5 m fits: four halves; 0,8 and 1,5 not). Doppelspalt: Δx = λL/d: 650 nm, 4,0 m, 0,26 mm: 10 mm. Round front: next front is a greater circle.
### 13-1 trainer (3 of 3, day 34, 10:24-10:29)
- p = ρv²/3: ρ 0,6 kg/m³, v 1900 m/s: 722 000 Pa. p = N·k_B·T/V: 10²² Teilchen, 300 K, 8 L (8·10⁻³ m³): 5,18 kPa. v = √(3k_BT/m): m 5,5·10⁻²⁶ kg, 520 K: 626 m/s.
### 02-2 order, 15-1 mistake (3 of 3), 14-1 areas (3 of 3), 14-2 trainer (3 of 3), four reviews (5/5 each), day 34, 10:30-11:15
- 02-2 phase when the Erregerfrequenz rises: ω ≪ ω₀: φ ≈ 0°; a bit under ω₀: between 0° and 90°; ω = ω₀: 90°; ω ≫ ω₀: φ → 180°.
- 15-1: ratios of temperatures only in Kelvin: 367/47 °C: η = 1 − 320/640 = 1/2; 127/27 °C: 1/4; 227/27 °C: 2/5 (wrong: 1 − 47/367).
- 14-1: Volumenarbeit = area under the curve in the p-V-Diagramm, also if p is not constant (kPa·L = J). 1->3 L at 300, then falling to 200 kPa at 6 L: 600 + 600 + 150 = 1350 J.
- 14-2: all of 9 Teilchen in the left half: P = (1/2)⁹ = 1/512. 150/5 °C: η_C = 145/423 = 0,343. 1000/300 K, 2800 J in: at most W = 0,7·2800 = 1960 J, at least 840 J out.
- U = h²/(2meλ²): λ to 1/5 needs 25 times U; 2,0·10⁻¹¹ m: 3760 V; 1,0·10⁻¹⁰ m: 150 V. λ = h/√(2meU).
- Saite 0,50 m, 200 m/s: Grundfrequenz 200 Hz (λ = 2L). 4 Bäuche: 4 times the Grundton (150: 600 Hz). Doppelspalt 600 nm, 2,0 m, 3,0 mm: d = 0,4 mm; d times 3: Δx a third.
- Wave 4 right, 3 down on a horizontal wall: angle to the Lot tan α = 4/3, 53,1° (3/4 would give the angle to the wall). Hit 2 s ago and 1 s ago: circle radii 2 : 1 (r = c·t).
- Auswahlsatz 120 of 1600: 7,5 %. 90 are 1,5 %: N = 90/1,5·100 = 6000. Einfach verzinst 1120 after 3, 1320 after 8 years: 40 per year, start 1000. 4000 at 2 %, 5 years Zinseszins: 4416,32. 5000 people + 4 %, 10 years: 5000·1,04¹⁰ = 7401. Skalar = number with unit, no direction.
### 19-2 explain (2 of 2, day 34, 11:15-11:23)
- Lorentzkraft: Kraft auf eine bewegte Ladung im Magnetfeld, F_L = Q(v × B) as vectors. Wien-Filter: Geschwindigkeitsfilter, Lorentz- und Coulombkraft heben sich nur für eine Geschwindigkeit auf.
### 19-1 mistake (3 of 3), 12-1 guess (3 of 3), 06-2 trainer (3 of 3), 21-1 mistake (3 of 3), five reviews (5/5 each), day 34, 11:24-12:18
- 19-1: E = U/d, d in m: 1 mm = 1/1000 m (not 1/100). 500 V, 4 mm: 125 000 V/m; 600 V, 2 mm: 300 000; 800 V, 8 mm: 100 000.
- 12-1 Eiskunstläuferin: J·(turns per s) stays the same: 2 per s, J 4 -> 1,2: 6,67 per s; 4,5 -> 1,5: 6; 5 -> 2: 5. Drehimpuls stays, energy even grows, because she pulls her arms in (work).
- 06-2 one slit: Hauptmaximum B = 2λa/b: 600 nm, 200 µm, 3 m: 18 mm. x₁ = λa/b: 450 nm, 200 µm, 3 m: 6,75 mm. First Minima 19,2 mm apart, 150 µm, 3 m: x₁ = 9,6 mm, λ = x₁b/a = 480 nm.
- 21-1: under the root stands the square of v/c: 0,8c: 1 − 0,64, γ = 1/0,6; 0,28c: 1 − 0,0784, γ = 1/0,96; 0,6c: 1 − 0,36, γ = 1/0,8.
- Brechung: sin δ₁/sin δ₂ = L₁/L₂ = c₁/c₂ = n₂/n₁. L₁ = L₂: same speed, no Knick. From air ratio 1,5: n₂ = 1,5. n = 1,6: c_M = 1,88·10⁸ m/s. Air 60° -> Diamant 2,4: 21,2°. λ_M = λ/n: n = 1,4, 450 nm in Kunststoff: 630 nm in air.
- Zins: different rates per year: multiply the Zinsfaktoren (1,02·1,05). 10 000, 2 years, 6 %: Zinseszins gives 36 more than einfach (interest on the first interest). Einfach 9000, 4 %, 50 days of 360: 50. Barwert of 1000 in 3 years, 5 %: 863,84, so 900 today is worth more. Finding n needs the Logarithmus: n = ln(K_n/K₀)/ln q; finding q needs the Wurzel.
- Unterjährig: i_rel = i_nom/m: 8 % per Quartal 2 %. 3000, 4 % halbjährlich, 5 years: 3000·1,02¹⁰ = 3656,98. 800, 12 % monatlich, 18 months: 800·1,01¹⁸ = 956,92. 3 years 7 months monthly: 43 Perioden. Einfach monatlich 1000, 6 %, 28 months: 1000·(1 + 28·0,005) = 1140.
- Vektoren: same speed north and south: same Betrag, different vectors. AB = end minus start: A(4|−3), B(−1|5): x = −5. P(−2|3) + (5; −7) = (3|−4). |(−2; 5)| = √29 = 5,39. (1|2) to (8|26): √(49 + 576) = 25.
- log₃81 = 4; log₅x = 3: x = 125; 3ⁿ = 100: n = ln100/ln3 = 4,19; log₆90 = ln90/ln6 = 2,51. Paper 0,2 mm, 10 folds 204,8 mm, 11 folds 409,6 mm.
### 09-1 proof (3 of 3), 19-3 explain (day 34, 12:19-12:45)
- 09-1 Arbeit an einer Feder, die schon gedehnt ist: F = D·s; W = Integral of D·s ds from s₁ to s₂ (Arbeit = Integral der Kraft über den Weg); Stammfunktion G = ½Ds²; Hauptsatz W = G(s₂) − G(s₁) = ½D(s₂² − s₁²). First square, then subtract. Wrong: D·(s₂ − s₁) (Kraft mal Weg only for constant force), ½D(s₂ − s₁)², ½D·s₂² (that is from the Ruhelage). The area under F = D·s is a Trapez. 200 N/m, 0,1 -> 0,4 m: 15 J; 100, 0,4 -> 0,6: 10 J; 80, 0,3 -> 0,4: 2,8 J.
- 19-3 Lautsprecher: elektrodynamischer Wandler: Strom im Magnetfeld bewegt eine Membran. Stromdurchflossener Leiter: Draht, in dem sich Ladungen bewegen; im Magnetfeld wirkt auf ihn eine Kraft.
## 27-1 Massendefekt, Bindungsenergie, Fusion und Spaltung (day 34, scenes 1 and 2 of 11; story goes on)
- Goal of the block: explain and calculate Massendefekt and Bindungsenergie.
- Scene 1: 2 Protonen + 2 Neutronen alone: 6,696·10⁻²⁷ kg; finished Heliumkern: 6,647·10⁻²⁷ kg, so lighter (0,049/6,696 = 0,73 % missing). When the nucleus was built, energy became free and took mass with it. This is the Massendefekt; the missing mass is the freed Bindungsenergie: E = Δm·c². To take the nucleus apart you need as much energy as became free when it was built.
- Scene 2: Massendefekt Δm = the missing mass. Francis William Aston introduced the word 1927. For stable nuclei always positive (as taught: otherwise the nucleus would decay at once). Recipe: add all nucleon masses, then subtract the nucleus mass: Δm = Z·p + N·n − m (Z Protonen of mass p, N Neutronen of mass n, m Kern). Proton 1,673·10⁻²⁷ kg, Neutron 1,675·10⁻²⁷ kg.
- Examples (in 10⁻²⁷ kg): Helium 2·(1,673 + 1,675) − 6,647 = 0,049. 1p + 1n, Kern 3,344: 0,004. 1p + 2n, Kern 5,008: 0,015.
### Five reviews (5/5 each), day 34, 12:28-13:14
- Zins: gemischte Verzinsung K₀(1 + i·t₁/360)(1+i)ⁿ(1 + i·t₂/360): Teilzeiträume einfach, whole years Zinseszins. 10 000, 3 %, täglich (360 days), 1 year: 10 000·(1 + 0,03/360)³⁶⁰ = 10 304,53, just under stetig (10 304,55); m = 4 vierteljährlich; 3 years halbjährlich = 6 Perioden.
- Drohne climbs 4 m/s at 20°: v = 4/sin 20° = 11,7. "Sinkt mit Tempo 10, waagrecht 6": v_y = −√(100 − 36) = −8. Speer 25 m/s, 40°: v₀x = 25·cos 40° = 19,2. v₀y = 12 at 30°: v₀ = 24. Under the Abwurfgerade: g/2·t²: 4 s: 80 m; three times the time: 9 times the distance.
- ln 2 + ln 9 = ln 18. 3·2^(x+1) = 48: 2^(x+1) = 2⁴, x = 3. Halbwertszeit 5 days, 160 g, 20 days: 10 g.
- 200 : 36 Rest 20. Squares in 150 × 84 m: ggT 6. After 170 = 2·65 + 40 comes 65 = 1·40 + 25. a = 7·48 + 36: ggT(a, 48) = ggT(48, 36) = 12.
- Bahn s₀ 30 m, 15 m/s: at 210 m after 12 s; s₀ 200, 12 m/s backwards, 10 s: 80 m. 17 m at 2 s, 45 m at 6 s: v = 7, s₀ = 3 m.
- Kreisbewegung: Geschwindigkeit is a Vektor, so a change of direction is a Beschleunigung; not beschleunigt only straight on with constant speed. Platte 45 per min, r 0,08 m: n = 0,75 per s, v = 2πrn = 0,38 m/s.
- Differentialgleichung: contains a derivative of the wanted function; wanted is the whole function (y' = 3y).
### 27-1 scenes 3 to 7 (day 35)
- Scene 3: Bindungsenergie E_B = Δm·c², c = 3,00·10⁸ m/s, mass must be in kg. Helium: 0,049·10⁻²⁷·(3·10⁸)² = 4,41·10⁻¹² J. 2 g = 2·10⁻³ kg gives 1,8·10¹⁴ J. Rearranged: Δm = E/c²; c = √(E/Δm) (first divide, then root). Δm = 4·10⁻³⁰ kg: 3,6·10⁻¹³ J; 1,5·10⁻²⁹ kg: 1,35·10⁻¹² J; 2,7·10⁻¹² J: Δm = 3·10⁻²⁹ kg.
- Scene 4: 1 eV = 1,602·10⁻¹⁹ J. J to eV: divide by 1,602·10⁻¹⁹; to MeV divide again by 10⁶. Helium 4,41·10⁻¹² J = 2,75·10⁷ eV = 27,5 MeV. 3,204·10⁻¹³ J = 2 MeV.
- Scene 5: nuclear masses often in u; 1 u = 1,661·10⁻²⁷ kg. Short cut: 1 u·c² = 931,5 MeV, so E_B in MeV = Δm in u · 931,5; backwards divide. 0,01 u: 9,3 MeV; 0,10 u: 93 MeV; 28 MeV: 0,030 u. Massendefekt always much smaller than the nucleus mass.
- Scene 6: reaction: Massendefekt = total mass before − total mass after. Positive: energy becomes free. Negative (mass after is bigger): energy was put in. Also in chemical reactions, but tiny (Wasserstoffatom about 1,5·10⁻⁸ u). 5,030 u before, 5,011 u after: 0,019·931,5 = 17,7 MeV free.
- Scene 7: Protonen repel each other electrically; between neighbouring Nukleonen the starke Wechselwirkung acts and is stronger, so the nucleus holds. Stability = Bindungsenergie pro Nukleon E_B/A (compare per nucleon, not the total): bigger = more tightly bound, more stable. 10 Nukleonen, 65 MeV: 6,5 MeV. Helium-4: 27,5/4 = 6,9 MeV (6,875).
- Scene 7 practice: A 240 Nukleonen, 1800 MeV: 7,5; B 60, 525 MeV: 8,75, so B is more stable although its total is smaller.
### 27-1 scenes 8 to 10 (day 35)
- Scene 8, curve E_B/A against A: rises steeply for light nuclei, maximum at about 60 Nukleonen (Eisen, Nickel), then falls slowly (U-235 right). Moving up the curve = more tightly bound = energy becomes free. So Spaltung of heavy nuclei (Uran into two middle ones) and Fusion of light ones free energy. Iron at the maximum: neither gives energy. Fusing two nuclei of about 100 Nukleonen costs energy (new nucleus weaker bound per nucleon).
- Scene 9: in both ways the products are more tightly bound per nucleon and together lighter; the difference in mass is the free energy. Most tightly bound: Nickel-62, 8,795 MeV per Nukleon; Eisen-56 just behind.
- Scene 10: one Uranspaltung about 200 MeV (3,2·10⁻¹¹ J), Fusion to Helium-4 about 27 MeV. Per nucleon fusion gives most: 27/4 ≈ 7 MeV; Uran under 1 MeV (200 MeV on over 200 Nukleonen), because the curve is steepest at the far left. Reactor 3,2·10⁹ W: divide by 3,2·10⁻¹¹ J = 10²⁰ Spaltungen per second.
### Reviews day 35, 09:14-10:12
- ggT(72, 120, 84): first ggT(72, 120) = 24, then with 84: 12. y = 4e^(−5x): y' = −20e^(−5x).
- Zug from 6 to 24 m/s with 0,5 m/s²: 36 s; from rest 1,5 m/s², 75 m: t = √(2s/a) = 10 s; 18 m/s, a = −3: Bremsweg 54 m; three times the time from rest: 9 times the way.
- v₀y = 14, after 2 s: v_y = −5,62 m/s. Sinks with 17, waagrecht 8: v_y = −15. g = 0: the Bahn is a straight line y = x·tan β.
- Circle: 10 m/s, r 2 m: T = 1,26 s. 0,50 kg, r 0,80 m, T 2,0 s: F = 4π²mr/T² = 3,9 N. Same ω, double r: a doubles. String breaks: ball flies tangential.
- Record turning clockwise from above: Drehimpuls points down (right hand). x = 1, 4, 7, y = 2, 8, 5: sum of (x−x̄)(y−ȳ) = 9.
- Lautsprecher: elektrodynamischer Wandler: Strom im Magnetfeld bewegt eine Membran.
### 27-1 scene 11 and summary (day 35; story complete, 11 scenes; block exam and trainer still open)
- Sun: fuses Wasserstoff to Helium, loses about 4,2·10⁹ kg per second (4,2 million tons); ten seconds: ten times as much. Leistung from mass loss per second: P = (kg per second)·c². 2·10⁹ kg/s: 1,8·10²⁶ W; 1·10⁹ kg/s: 9·10²⁵ W.
- Remember box: Δm = Z·m_p + N·m_n − m_K. E_B = Δm·c²: free when the nucleus is built, needed to take it apart. Reactions: ΔE = (m_vor − m_nach)·c². 1 MeV = 10⁶ eV = 1,602·10⁻¹³ J.
### Reviews day 35, more examples
- "What do you still know?": Eis in warm Saft: Wärme flows from Saft into the Eis; Kälte never moves. Ideales Gas: two particles that just miss each other fly straight on (forces only in a Stoss). Wrack: tan θ = 24000/18000, 53,1° north of east.
- Unschärfe: shorter wavelength shows the Ort better, but the photon (Impuls h/λ) disturbs the Impuls of the electron more. 150 pm, Spalt 0,5 nm: 17,5°. Minimum at 30° with 100 pm: Spalt 200 pm.
### 05-3 guess (3 of 3, day 35, 10:23-10:29)
- Streifenabstand Δx = λL/d (narrow Spalte: stripes further apart): 633 nm, 5 m, 0,5 mm: 6,3 mm; 405 nm, 3 m, 0,25 mm: 4,9 mm; 650 nm, 2 m, 0,25 mm: 5,2 mm.
### 26-1 explain (2 of 2), review 5/5, 03-1 proof, day 35, 10:29-10:52
- Hauptquantenzahl n: whole number 1, 2, 3 ... that numbers the level; fixes E_n and r_n. Spektralserie: all lines whose jumps end on the same lower level (Balmer: n = 2).
- Unschärfe Schätzung: Δx·Δp ≈ h: slit 2,0·10⁻¹⁰ m: Δp = 3,313·10⁻²⁴ kg m/s. Stone waagrecht 12 m/s from 30 m: t = √(2h/g) = 2,47 s, x = 29,7 m. F = mω²r: 2 kg, 0,5 m, ω 4: 16 N. v from 4 to 10 m/s in 5 s: mean 7 m/s, 35 m (area under the v-t line). y = e^x + 3 does not solve y' = y (y' = e^x, the 3 stays only in y).
- Doppler proof, source comes with v_S: λ = cT (source at rest); in T the source drives after its wave: λ_B = cT − v_S·T; T out of the bracket and T = 1/f_S: λ_B = (c − v_S)/f_S; f_B = c/λ_B; so f_B = f_S·c/(c − v_S). Wrong lines: f_B = c·λ_B (frequency is a quotient), λ_B = cT + v_S·T and c/(c + v_S) (that is the source driving away, deeper).
### Two reviews (5/5 each), day 35, 10:52-11:03
- Same Δx: heavy body has the smaller Δv, you divide by the Masse (Δv ≥ h/(4πmΔx)). Wave strong only in a limited region = Wellenpaket. y = Ce^x = allgemeine Lösung of y' = y; e^(x + ln 3) = 3e^x, C = 3.
- Second point moved to the first: Sekante becomes Tangente. Sekantensteigung of x² from 2 to 2,5: 4,5 (2x + h).
- Zentraler Stoss: Schwerpunkte on the Stossnormale. Dents, then roll on with different speeds: unelastisch, but not vollkommen (that = roll on together). Total momentum with signs: 0,5·(−4) + 0,3·5 = −0,5 kg m/s. One car loses 500 kg m/s: the other gains 500.
### 04-2 mistake (3 of 3), review 5/5, day 35, 11:03-11:14
- c = λf, so λ = c/f (not c·f): 80 m/s, 4 Hz: 20 m; 20 Hz: 4 m; 40 m/s, 10 Hz: 4 m. High frequency = short wave.
- One wavelength everywhere, endless wave: Impuls sharp, Ort völlig unscharf. Curve through (0|−3) that goes to the x-axis: y = −3e^(−2x). Differenzenquotient of 3x²: 6x + 3h, for h → 0: 6x. Elastisch: Impuls and kinetische Energie the same before and after. 3 kg with 5 m/s hits 2 kg with 2,5 m/s (same direction), sticks: 20/5 = 4 m/s.
### 16-1 vector route (3 of 3), 09-2 proof (3 of 3), review 5/5, day 35, 11:15-11:40
- Gesamtfeld: add the E arrows box by box: (4|0) + (−1|4) = (3|4); (0|−2) + (−4|−1) = (−4|−3). Strength by Pythagoras: 5 boxes of 1000 N/C = 5000 N/C.
- Work of the field of Q on q from r₁ to r₂ (k = 1/(4πε₀)): W = ∫ k·Qq/r² dr; constants out: kQq·∫1/r² dr; Stammfunktion of 1/r²: G = −1/r; limits: kQq(−1/r₂ + 1/r₁); W = kQq(1/r₁ − 1/r₂). r₂ to infinity: kQq/r₁. Wrong: 1/r₂ − 1/r₁ (the minus of G turns the order), 1/(r₁ − r₂) (you can't merge fractions so), kQq/r₁²·(r₂ − r₁) (force changes on the way, no force times way).
- Ball h'' = −10, h(0) = 2, h'(0) = 15: h = −5t² + 15t + 2, h(1) = 12 m. x = 2sin(6t): x'' = −72sin(6t) = −36x. Elastisch with u₁ known already: one equation (Impulssatz) is enough for u₂. Sticks: v₁ = (m₁ + m₂)v/m₁ = 8·1,5/2 = 6 m/s. y'' + y = x³ is 2. Ordnung (highest derivative counts, not powers).
### Review 5/5, 21-2 rearranging (3 of 3), day 35, 11:40-12:00
- Solve L = L₀√(1 − v²/c²) for v: divide by L₀, square, −1, times (−c²), root: v = c√(1 − L²/L₀²). Solve T = T₀√(1/(1 − v²/c²)) for v, short way: square FIRST: T² = T₀²/(1 − v²/c²); times bracket; divide by T²; −1; times (−c²); root: v = c√(1 − T₀²/T²). Take away from outside to inside what stands at v; the opposite of the square is the root.
- s = 2t² + 5t: s' = 4t + 5, a = s'' = 4 m/s². Same momentum but 10 J before, 8 J after: not elastisch. Resting mass hit and stuck: lost share = m₂/(m₁ + m₂) (resting mass on top): 3 kg on 2 kg: 40 %. Put the function and its derivative into the DGL and compare: Probe. Puck 2 = total minus Puck 1, per component: (2|−1) − (−1|2) = (3|−3).
### Reviews (four times 5/5), 01-2 explain (2 of 2), 33-1 direction field (3 of 3), 27-1 rearranging (3 of 3), day 35, 12:07-12:55
- Elastischer Stoss, u₁ = (m₁ − m₂)v₁/(m₁ + m₂) (target at rest): 4 kg, 5 m/s on 1 kg: 3 m/s; 1 kg, 10 m/s on 4 kg: −6 m/s (minus = bounces back). Ball 0,1 kg, 5 m/s elastisch at the wall: Impuls changes by 1 kg m/s (+0,5 to −0,5), not 0.
- Two cars, same speed against each other, different mass, stick: they slide in the direction of the heavier one. Only with equal masses the Impulse cancel.
- Probe: y = Ce^(2x) + b in y' = 2y − 10: b = 5. y = 4cos(6t): y'' = −36y. y = e^(3t) in y'' − 4y' + qy = 0: 9 − 12 + q = 0, q = 3. y'(0) needs only the DGL: y' = −4y, y(0) = 3: −12.
- Integral of x² from 0 to 2, 4 Streifen, left edge: 0,5·(0 + 0,25 + 1 + 2,25) = 1,75 (rising curve: left sum too small; falling curve: left sum too big). Smallest height in each Streifen = Untersumme.
- M = r·F: 0,35 m · 120 N = 42 Nm (cm to m first); 80 Nm with 200 N: r = 0,4 m. Wirklinie = the line on which the force lies. F = W/(s·cosφ) = 240/(8·0,5) = 60 N; flatter rope (30° instead of 60°) = more Arbeit. Schwerpunkt: (3·0,2 + 1·1,0)/4 = 0,4 m.
- Pendel: Abstand d = Aufhängepunkt to Schwerpunkt. Rückstelldrehmoment M = −mgd·sinφ drives the physisches Pendel back.
- Richtungsfeld: put the point into y' = f(x, y), that is the slope of the Strichlein. y' = −xy/2: (−2|−1): −1; (−1|2): 1; (0|−1): 0; (2|2): −2; (2|−1): 1. A solution touches the Strichlein everywhere.
- Euler y_(k+1) = y_k + h·f(x_k, y_k), slope always at the left edge; smaller h = nearer to the exact solution. y' = x − y, y(1) = 4, h = 0,5: slopes −3, −1, 0: y = 2,5; 2; 2. y' = −x, y(0) = 3, h = 1: slopes 0, −1, −2: y = 3; 2; 0.
- E = (m₁ − m₂)c² (m₁ before, m₂ after): m₁ = E/c² + m₂; m₂ = m₁ − E/c² (divide by c², + m₂, − E/c²). E = mc²: c = √(E/m) (divide by m, root).
### Review 5/5, day 35, 12:55-13:01
- y = xⁿ solves x·y' = 5y for n = 5. O_n = (3n² + 5n + 2)/(4n²) goes to 3/4 = 0,75. Wrench 0,40 m, but the Wirklinie passes at 0,10 m: M = 0,10·50 = 5 Nm. Work: (6|−2|5)·(4|3|−1) = 24 − 6 − 5 = 13 J. 4 kg at 0 and m at 1 m, Schwerpunkt 0,2 m: 0,2·(4 + m) = m, m = 1 kg.
### 23-1 guess (3 of 3), review 5/5, day 35, 13:02-13:16
- λ_max = b/T: Glühlampe 2700 K: 1070 nm (Infrarot, not visible). Hotter = shorter waves: hot stars bluish, cooler ones reddish. P = σ·A·T⁴ with T in K: skin 31 °C (304 K), 1,5 m²: 726 W; 34 °C (307 K), 1,8 m²: 907 W. The room radiates almost all of it back; outside in the cold this part is missing, so you freeze.
- ∫ from 1 to 2 of x³ = 16/4 − 1/4 = 3,75 (lower limit is not zero here). M = r·F·sinφ = 0,40·150·sin60° = 52,0 Nm. (2|3)·(4|5) = 8 + 15 = 23, one number. Schwerpunkt: (2·0,1 + 3·0,4 + 5·0,8)/10 = 0,54 m (divide by total mass).
### 27-1 block exam (16/16) and trainer (3 of 3), day 36: block complete
- E_B in J: 1·10⁻²⁹ kg: 9·10⁻¹³ J; 1 g: 9·10¹³ J. J to eV: divide by 1,602·10⁻¹⁹. u to MeV: 0,084 u: 78 MeV; 0,235 u: 219 MeV; 220,844 u before, 220,608 u after: 0,236 u, 220 MeV. Z = 1, N = 4, m_K 5,03296 u (p 1,00728 u, n 1,00867 u): Δm = 0,00900 u. E_B/A: 332/40 = 8,3; 1108,8/154 = 7,2 MeV; 92/12 = 7,7 beats 28/4 = 7.
- Sun per minute: 60·4,2·10⁹ = 2,52·10¹¹ kg. Uranspaltung: about 200 MeV; products more tightly bound per nucleon, total mass smaller. Eisen-56 near the maximum: no energy either way. The curve does not rise all the way to Uran.
### "What do you still know?" and two reviews (5/5 each), day 36, 09:25-09:42
- Bohr: jump from outer to inner Bahn: Atom gives off a photon, ΔE = hf. L = nħ, only whole n (1,5ħ impossible). E_n = −13,6 eV/n²: n = 5: −0,544 eV (minus = gebunden). r_n = n²·52,9 pm: n = 5: 1322,5 pm.
- Area under Kraft against Dehnung = Arbeit (∫F ds). Stammfunktion of 4x + 3: 2x² + 3x. Moving right limit: I(b) = F(b) − F(0); f = 2x − 4: I(b) = b² − 4b, I(5) = 5 (6 is the height f(5)).
- Längenkontraktion: no force, no pressure; Gleichzeitigkeit is relativ. γ = L₀/L: 10 km / 250 m = 40.
- Half the maximal Drehmoment: sinφ = 0,5, φ = 30° (not 45°). Schere = zweiseitiger Hebel. Force at right angles to the way: W = 0. (1|5|1) ⊥ (2|−1|3), because the Skalarprodukt is 0.
- New mass exactly at the Schwerpunkt: it stays, for any mass. y_s = (3·2 + 1·0 + 4·3)/8 = 2,25 m (the mass with y = 0 counts below).

## 30-1 Lineare DGL 1. Ordnung lösen: Variation der Konstanten (day 36, scenes 1 to 5)
- Linear 1. Ordnung: form y' + a(x)·y = b(x). y and y' only in the first power, not multiplied with each other, no y''. a(x), b(x) may depend on x in any way (y' + x³y = eˣ linear). Not linear: y' = y³, y·y' = 1, (y')² + y = 0, y' + √y = x.
- Bring to the form: y' = 4xy + 7 becomes y' − 4xy = 7, a(x) = −4x (don't forget the minus).
- b(x) = 0: homogen (y' + x²y = 0); else inhomogen (y' + x²y = 5). Always solve the homogeneous equation first, by Trennung der Variablen: y' = −a(x)·y, y'/y = −a(x), integrate: ln|y| = −A(x) + c, so y_h = C·e^(−A(x)), A = Stammfunktion of a. Only the homogeneous one can be divided by y so that only x stays on the right.
- a = 2x: A = x², C·e^(−x²). a = 4x: C·e^(−2x²). a = −4x: C·e^(2x²). Stammfunktion of cos x is sin x. If A(0) = 0: C = y(0). y' + 6xy = 0, y(0) = 2: y = 2e^(−3x²).
- Variation der Konstanten: replace the constant C by a function c(x). Example y' + y = x: y = c(x)·e^(−x), Produktregel y' = c'e^(−x) − c·e^(−x); put in: the terms with c(x) cancel (always, because e^(−A) solves the homogeneous equation), left c'(x)·e^(−x) = x.
- General: Ansatz y = c(x)·e^(−A(x)), y' = c'e^(−A) − c·a·e^(−A); left c'(x)·y_h = b(x) with y_h = e^(−A), so c'(x) = b(x)·e^(A(x)). c'e^(−x) = 3: c' = 3eˣ; c'e^(−x) = x: c' = x·eˣ.
### 30-1 scenes 5 to 8 (day 36)
- c'(x)·e^(−2x) = 5: c' = 5e^(2x). y' + 2xy = 3x with y = c(x)·e^(−x²): c' = 3x·e^(x²) (sign in the exponent changes).
- y' + y = x: c' = x·eˣ, c = (x − 1)eˣ + C (named "Partielle Integration", not explained), so y = x − 1 + C·e^(−x). Anfangsbedingung picks one curve: y(0) = 2: −1 + C = 2, C = 3; y(0) = 5: C = 6; y(0) = 0: C = 1, y(2) = 1 + e^(−2) = 1,14. All curves approach the line y = x − 1. y = 2x − 2 + Ce^(−x), y(0) = 5: C = 7.
- Number on the right: y' + 3y = 12, y(0) = 1: c' = 12e^(3x), c = 4e^(3x) + C (divide by 3), y = 4 + C·e^(−3x), C = −3: y = 4 − 3e^(−3x). y' + 4y = 8: 2 + Ce^(−4x). y' + 5y = 20, y(0) = 1: 4 − 3e^(−5x).
- Don't forget the Integrationskonstante C when integrating c' (otherwise one single solution instead of all). But don't add y_h once more at the end: the homogeneous part is already in C·e^(−3x).
- Right side k times as big: the whole fixed part k times: y' + y = 5x: 5(x − 1) + Ce^(−x); y' + y = 2x: 2(x − 1) + Ce^(−x) (the −1 doubles too).
### 30-1 scenes 9 to 12 (day 36)
- e-function on the right: y' + 2y = 10e^(3x): c'·e^(−2x) = 10e^(3x), times e^(2x): exponents add, c' = 10e^(5x); integrate = divide by the number in the exponent: c = 2e^(5x) + C; times e^(−2x): y = 2e^(3x) + C·e^(−2x). c'e^(−2x) = 6e^(4x): c = e^(6x) + C. y' + y = 6e^(2x): y = 2e^(2x) + Ce^(−x).
- x in the denominator: a = k/x: A = k·ln x, e^(−k ln x) = x^(−k), so y_h = C·x^(−k). y' + (3/x)y = x: y_h = Cx^(−3), c' = x·x³ = x⁴, c = x⁵/5 + C, y = x²/5 + C·x^(−3); y(1) = 1 would fix C. y' − (2/x)y = x: y_h = C·x². y' + (2/x)y = 1: c' = x², c = x³/3 + C, y = x/3 + C/x². y' + (2/x)y = x: c' = x³. y' + (4/x)y = 0, y(1) = 3: y = 3x^(−4).
- Interval: recipe needs an interval on which a and b are stetig (no gap) and which contains the start point x₀; the solution holds only there. a = 3/x, y(1) = 1: x > 0. a = 1/(x − 2), y(0) = 1: x < 2.
### 30-1 scenes 13, 14 and summary (day 36; story complete, 14 scenes; exam open)
- C with start point not at 0: y = x²/5 + C·x^(−3): y(1) = 1: C = 4/5 (y = x²/5 + (4/5)x^(−3), x > 0); y(1) = 2: C = 9/5; y(2) = 1: 4/5 + C/8 = 1, C = 1,6 (times 8). y = x/3 + C/x², y(1) = 2: C = 5/3.
- Allgemeine Lösung = one fitting solution + homogeneous part C·e^(−A). If the integral is hard: check a proposal by putting it in. y' = −2xy + (1 + 2x)eˣ: y-term to the left, a = 2x; y = eˣ fits; general y = eˣ + d·e^(−x²). y = x solves y' + 2xy = 1 + 2x²: y = x + Ce^(−x²). y = 3 solves y' + 2xy = 6x, y(0) = 5: y = 3 + 2e^(−x²).
- Difference of two solutions of the same inhomogeneous equation solves the homogeneous one (y₁ − y₂ = C·e^(−A)).
- All in one: y = e^(−A(x))·(∫ b(x)·e^(A(x)) dx + C), A' = a. Steps: bring to the form, homogeneous solution, vary the constant, c' = b·e^A, integrate with + C, times e^(−A), Anfangsbedingung gives C. a and b stetig on the interval.
### Reviews day 36, 09:49-11:44 (eleven rounds, 5/5 each)
- Bohr: H-α (n = 3 to 2) is rot, small jump = little energy. 5 to 2: 13,6·0,21 = 2,86 eV. Free the electron from n = 3: 1,51 eV. Coulombkraft = Radialkraft.
- f crosses the x-Achse from above to below: F has a Hochpunkt. ∫ from 1 to b of 1/x² = 1 − 1/b, never above 1 (0,9: b = 10). Rod λ = 5x, 0 to 4 m: M = 40 kg.
- Moments: 50·0,3 − 20·0,9 = −3 Nm: turns im Uhrzeigersinn. Skalarprodukt negative: angle stumpf. Angle 90° to 20°: Skalarprodukt grows, |Kreuzprodukt| sinks.
- Median robust. σ of 2, 6, 6, 10: √8 = 2,83. Q₁, Q₃ of 2 4 5 7 8 10 13: 4; 10. Lower Ausreisser limit Q₁ − 1,5·(Q₃ − Q₁): 30, 42: 12. r = −6/√(4·25) = −0,6; r = 20/√(10·50) = 0,894; r says nothing about the steepness.
- Horner: order by falling exponents, zeros for missing powers (4x⁵ − x² + 6: 3 zeros). Newton 3 − 4/8 = 2,5. 2x³ + 5x² − x + 4 at −3: −2.
- Reibung: Bewegungsenergie to innere Energie. Impuls carried to the wall gives the Gasdruck.
### 30-1 proof exercise (3 of 3), five more reviews (5/5 each), 20-1 mistake (3 of 3), day 36, 12:00-12:54 (30-1 block exam still open)
- Order of the lines: y_h, Ansatz y = c(x)·y_h, put in (only the c' term stays), c', c, y. y' + 4y = 21e^(3x): y_h = Ce^(−4x); c'e^(−4x) = 21e^(3x); times e^(4x): c' = 21e^(7x); c = 3e^(7x) + C (divide by 7, not times); y = 3e^(3x) + Ce^(−4x). y' + 5y = 45e^(4x): c' = 45e^(9x), c = 5e^(9x) + C, y = 5e^(4x) + Ce^(−5x) (C also gets e^(−5x)).
- General: y = c·e^(−A); y' = c'e^(−A) − c·a·e^(−A) (Produkt- und Kettenregel, two parts); c'e^(−A) = b; c' = b·e^A (sign in the exponent turns).
- Flux: 1 m² = 10 000 cm²: A = 20/10 000 m², B = 0,1 T: Φ = 0,0002 Wb. 80 cm², 0,9 T: 0,0072 Wb.
- Never multiply an equation by 0 (gives 0 = 0, information lost). 0 = 0: endless many solutions, every pair that fits the first equation fits the second.
- Argon m = 6,63·10^(−26) kg, 300 K: v = √(3k_BT/m) = 433 m/s. U of 2 mol Helium, 350 K = 3/2·nRT = 8,7 kJ; U of an ideal gas depends only on T. Rigid container, T doubled: p doubled.
- Work with falling pressure 300 to 100 kPa, 1 to 4 L: area rectangle 300 + triangle 300 = 600 J. Gas does 350 J, ΔU = +150 J: Q = 500 J.
- T_kalt = (1 − η_C)·T_heiss: 600 K, 0,7: 180 K. T_heiss = T_kalt/(1 − η_C): 300 K, 0,6: 750 K. 400 K/300 K, 800 J: at most 200 J work. Motor η = 0,3, 90 kJ work: Q_h = 300, Abwärme 210 kJ. Wärmepumpe 9 kWh ground + 3 kWh Strom: ε = 12/3 = 4.
### Review 5/5, 43-2 explain (2 of 2), day 36, 12:55-13:08
- Elektromotor 93 %: no contradiction to Carnot, he turns no Wärme into Arbeit (the limit is only for Wärmekraftmaschinen). Wärmepumpe 5/35 °C: ε_C = 308/30 = 10,3. ε_C = 8, Gütegrad 0,5: ε = 4, 10 kW Heizleistung needs 2,5 kW. Light in 2 ms: 600 km.
- Myonen: almost as fast as light, never faster; the classical calculation does not hold for them.
- Annualisierung = Periodenvolatilität · Wurzel of the Perioden pro Jahr. Stichprobenvarianz = Summe of squared Abweichungen / (n − 1).
### 30-1 block exam (19/19, day 37), "What do you still know?" and review (5/5 each), day 37, 09:00-09:39
- First step: solve the homogeneous equation. c' = b·e^(+A), not e^(−A). The y_h terms fall away because y_h solves the homogeneous equation. b = 0: homogen. a, b stetig on the interval.
- y' + 4y = −12, y(0) = 1: −3 + 4e^(−4x). y' + 2y = 6: 3 + Ce^(−2x), y(0) = 1: 3 − 2e^(−2x). y' − 6xy = 0, y(0) = −3: −3e^(3x²). y' − y = 0, y(0) = −2: −2eˣ. y' + y = x, y(0) = 5: x − 1 + 6e^(−x).
- y' + y/x = 1 (x > 0): x/2 + C/x; y' + y/x = 0: C·x^(−1). y' − cos(x)·y = 0: Ce^(sin x). y' = −xy + (1 + x)eˣ: eˣ + d·e^(−x²/2). y' = y² + x is not linear: the method does not work.
- Massendefekt = Zp + Nn − m (Nukleonen first, then minus Kern, positive). Helium: 0,049/6,696 = 0,73 % is missing. 1 p + 2 n: 5,023 − 5,008 = 0,015·10^(−27) kg. To take a Kern apart you need as much energy as was set free when it formed.
- Radio signal 5,4·10^11 m: 1800 s = 30 min at least. Eigenlänge: system where the body ruht. Hubarbeit 70 kg, 800 m: 549 kJ. F = QE: 3 µC·2000 V/m = 6 mN. E = F/q: 20 mN/5 µC = 4000 N/C.
### Review 5/5 and 30-1 trainer (3 of 3, day 37, 09:40-09:54)
- Relativität der Gleichzeitigkeit: whether two events at different places happen at the same time depends on the Bezugssystem; follows from c being the same for all. Plate 5 m x 3 m, 1/γ = 0,8, flying lengthwise: only the length shrinks, 4·3 = 12 m².
- h = W/(mg): 450 J, 15 kg: 3,06 m. E = W/(Q·s): 6·10^(−5) J, 2 µC, 5 cm: 600 V/m. Probeladung three times as big: force x3, Feldstärke the same.
- y' − 2xy = 0, y(0) = 2: 2e^(x²). y' + y = 2x, y(0) = 0: 2x − 2 + 2e^(−x). y' + y/x = x, y(1) = 3, x > 0: y_h = C/x, c' = x², c = x³/3 + C, y = x²/3 + (8/3)·x^(−1).
### Four reviews (5/5 each), day 37, 09:55-10:32
- γ at 0,5c: 1,15. Stab 5 m measured as 4 m: v/c = √(1 − 0,64) = 0,6. Lichtuhr one way 4·10^(−9) s: d = cT = 1,2 m. d = 3 m, ship flies 4 m: light path 5 m (Pythagoras), v/c = 4/5, γ = 5/3. Length of a flying body: read both ends gleichzeitig.
- Reibung: work depends on the Weg, not konservativ. Rucksack up and back to the start: Gewichtskraft did 0 work in total. D = F/s: 24 N / 0,15 m = 160 N/m. Spring 150 N/m from 0,2 to 0,4 m: ½·150·(0,16 − 0,04) = 9 J (square first, then subtract).
- F = −∇E_pot: the force points where E_pot gets smaller. Satellit: E_pot = −GMm/r; at R −6 GJ, at 3R −2 GJ; at 2R −½mgR. Work to height h = 4R: r = 5R, factor 1 − 1/5 = 0,8 times mgR (count from the centre).
- E = U/s: 300 V, 1,5 cm: 20 000 V/m. Blitz 2 C at 36 million V: W = QU = 7,2·10^7 J = 20 kWh. Feldlinien end at negative charges. Middle between + (left) and − (right): both fields point right and add. Fields 8 east and 15 north: 17 kN/C. Fluss: only enclosed charge, 9 − 3 = 6 nC: 678 N m²/C. Coulomb 4 µC, 5 µC, 0,6 m: 0,50 N.
## 17-1 Aufladen eines Kondensators (day 37; story complete, 12 scenes, 41/41; block exam still open)
- Circuit: Quelle U0, Schalter, Widerstand R and Kondensator C in one loop (in Reihe). At the moment of switching on the Kondensator is empty, U_C = 0, the whole voltage lies at R (9 V source: 9 V at R). The empty Kondensator acts like a Kurzschluss: only R limits the current; without the Vorwiderstand the current would be unlimited. So the current is biggest right at the start.
- Anfangsstrom I0 = U0/R (does not contain C: double C, same I0, only charging takes longer). 12 V, 10 kΩ: 1,2 mA. 9 V, 4,5 kΩ: 2 mA. 6 V, 2 kΩ: 3 mA.
- Zeitkonstante τ = R·C; first change to Ohm and Farad (1 kΩ = 10³ Ω, 1 µF = 10^(−6) F). R double: τ double, same for C; R x3 and C /3: τ the same. 10 kΩ, 100 µF: 1 s. 47 kΩ, 20 µF: 0,94 s. R = τ/C: 2 s, 250 µF: 8 kΩ. C = τ/R: 0,2 s, 1 kΩ: 200 µF.
- Ladespannung U_C(t) = U0(1 − e^(−t/τ)), U_C(0) = 0. First divide t by τ. Rises exponentially, first fast, then slower and slower, asymptotically to U0. After 1τ 63 % (not half), 2τ 86 %, 3τ 95 %; each τ closes 63 % of the gap that is still missing. 12 V after 1τ: 7,59 V. 20 V, τ = 3 s, 6 s: 17,3 V.
- Why slower: at R only U0 − U_C is left, I = (U0 − U_C)/R sinks. 12 V, U_C 4 V, 2 kΩ: 4 mA. 15 V, 9 V, 3 kΩ: 2 mA. Backwards U_C = U0 − R·I: 10 V, 2 kΩ, 1,5 mA: 7 V.
- Ladestrom I(t) = I0·e^(−t/τ): falls exponentially to 0, never quite 0. After 1τ 37 %, after 4τ 1,8 %. I0 = 8 mA, τ = 2 s, 3 s: 1,79 mA. 3 mA, 3τ: 0,15 mA. Voltage rises, current sinks; the shares add to 100 %: I at 20 % of I0 means U_C = 80 % of U0.
- Herleitung: R·I + U_C = U0; I = C·U_C' (change of the charge); so τ·U_C' + U_C = U0. At the start U_C' = U0/τ (steepest). Trennung der Variablen: U_C'/(U0 − U_C) = 1/τ. Integrate over time: −ln(U0 − U_C) = t/τ + K (the minus of ln comes from the minus before U_C; with U0 + U_C it would be +ln(U0 + U_C)). Startwert U_C(0) = 0 fixes K = −ln U0. Then ln(U0 − U_C) = ln U0 − t/τ, e-function: U0 − U_C = U0·e^(−t/τ), so U_C = U0(1 − e^(−t/τ)). If already charged to U1: only K changes, K = −ln(U0 − U1); τ stays.
- In theory U0 is never quite reached; in practice voll after 5τ (over 99 %). τ = 1 s: 5 s. 40 µF, 50 kΩ: τ = 2 s, 10 s.
- Ladung Q = C·U_C, Q(t) = C·U0(1 − e^(−t/τ)), at the end Q = C·U0. 50 µF, 6 V: 0,3 mC. 330 µF, 20 V: 6,6 mC.
- Time for a share p of U0: e^(−t/τ) = 1 − p, t = −τ·ln(1 − p). 80 %: −τ·ln(0,2) = 1,61τ. 90 %: −τ·ln(0,1) = 2,30τ. Half, τ = 4 s: −4·ln 0,5 = 2,77 s (less than one τ).
- Read τ from the curve: (1) Tangente at t = 0 cuts the line U = U0 exactly at t = τ (3 s: voll after 15 s). (2) take 63 % of the end value, the time there is τ: end 8 V, 63 % = 5 V. End 20 V, 12,6 V after 0,6 s, R = 3 kΩ: τ = 0,6 s, C = 200 µF.
### Seven exercises, day 37, 11:27-12:16: 18-1 guess, 27-1 explain, 38-1 curve, 31-1 Euler, 41-1 trainer, 42-2 guess, 41-2 trainer
- Spule 1000 Windungen, 5 cm, 2 A: B = μ0NI/L = 50,27 mT (Erdfeld only 0,05 mT; Eisenkern makes it hundred to thousand times stronger). Kabel 100 A, 50 cm: 40 µT; 16 A, 20 cm: 16 µT. Double distance, half field.
- Regressionsgerade: points x = 1 to 5, y = 4,5; 4; 6,5; 7; 8: Schwerpunkt (3|6), b = 10/10 = 1, a = 3, Σr² = 1,5. Residuen are squared so that plus and minus don't cancel; big deviations also count more.
- Euler: the slope is always taken at the left edge, y_(k+1) = y_k + h·f(x_k, y_k). y' = x, y(0) = 4, h = 1: 4, 5, 7. y' = x + 1, y(0) = −1, h = 0,5: −0,5; 0,25; 1,25. y' = −x, y(0) = 1, h = 1: 1, 0, −2. Smaller h: closer to the exact solution.
- Sparplan: 8500 at 6 %, then + 1300: 10 310. Rate for 13 000 in 13 years at 2 %: r = E·i/(q^n − 1) = 885,54. Barwert of a Rente 1500, 4 years, 5 %: r(1 − q^(−n))/i = 5318,93.
- Todesfallversicherung for one year: faire Prämie = Betrag · Todeswahrscheinlichkeit / q. 400 000, 4,2 of 1000, 2 %: 1647 Fr. 350 000, 0,8 of 1000, 1 %: 277 Fr. 300 000, 2,6 of 1000, 2 %: 765 Fr. Small probability times big sum gives a surprisingly small Prämie.
- Ratentilgung 84 000, 7 years, 6 %, year 7: Tilgung 12 000 + Zins 720 = 12 720. Annuität 75 000, 3 years, 4 %: 27 026,14. Restschuld 390 000, 6 %, 22 years, after 3: 361 386,53.
### 23-1 explain (1.5 of 2), day 37, 12:17-12:23
- Emissionsgrad ε: number 0 to 1, share of the Schwarzkörperstrahlung a real body gives off; for a grauer Körper it is the same for ALL Wellenlängen (I forgot this part).
- Wiensches Verschiebungsgesetz: λ_max = b/T, umgekehrt proportional. This card says "gefunden 1896"; the exam and day 18 said 1893 (1896 = Strahlungsgesetz). Unclear.
### 42-1 guess (3 of 3), day 37, 12:24-12:32
- Erlebensfall 50 000 in 10 years, 2 %, 87 000 of 97 600 alive: 36 563 Fr. Cheaper for two reasons: Zins, and not all are still alive.
- Aged 40 dies before 85: 1 − 49 500/98 300 = 49,6 %; before 65: 1 − 89 500/98 100 = 8,8 %. Bezugsgrösse = only those who reached the first age, not the 100 000 born.
### 24-1 mistake (3 of 3), day 37, 12:33-12:39
- E = hc/λ with hc = 1240 eV·nm: E = 1240/λ (λ in nm, E in eV), not λ/1240. 310 nm: 4 eV; 500 nm: 2,48 eV; 620 nm: 2 eV. Short Wellenlänge = high energy.
### 45-1 guess (3 of 3), day 37, 12:40-12:46
- Number of Bisektion steps: smallest n with L/2^n ≤ goal. L = 1, 10⁻⁴: 14; L = 7, 10⁻⁶: 23; L = 3, 10⁻⁶: 22. Ten halvings bring about three more decimal places (2^10 ≈ 1000).
### 17-1 proof (2 of 3 at the first go), day 38, 09:01-09:13
- Order: Maschenregel τU_C' + U_C = U0; Variablen trennen U_C'/(U0 − U_C) = 1/τ; beide Seiten integrieren −ln(U0 − U_C) = t/τ + K; with U_C(0) = 0: K = −ln U0 (not 0); einsetzen, e-Funktion: U0 − U_C = U0·e^(−t/τ); solve for U_C.
- Wrong lines: e^(+t/τ) would make the voltage grow without limit; U_C = U0·e^(−t/τ) is the ENTLADEN (discharging), at charging U_C starts at 0.
### "What do you still know?" (5/5) and review (5/5, one as guess), day 38, 09:14-09:28
- Ampèresches Gesetz: take a circle round the wire as Integrationsweg (field equally strong there and along the path): H·2πr = I. Spule 300, 0,2 m, 2 A: H = 3000 A/m, B = 3,77 mT.
- Massendefekt 0,10 u: 93 MeV. Δm = E/c²: 2,7·10⁻¹² J: 3·10⁻²⁹ kg. Two Kerne with 100 Nukleonen each: Fusion costs energy (right of the maximum at about 60 the curve falls, new Kern weaker bound per Nukleon).
- Lautsprecher = elektrodynamischer Wandler: Strom im Magnetfeld moves a Membran. x = 2 sin(3t): x'' = −9x. F = 15 N·sin(4t): T = 2π/4 = 1,57 s (15 N is only the greatest force).
### Review 5/5 and 17-1 block exam (18/18), day 38, 09:29-09:59
- Exam 17-1: after 5τ 0,7 % of the current is left. 2C and R/2: τ the same. 10 V, τ 2 s, 9 s: 9,889 V. 24 V, 9 kΩ, 200 µF, 2 s: 0,878 mA. 13 V, 18 kΩ: 0,722 mA. 100 µF, 12 V: 1,2 mC. Tangente meets U0 at 0,5 s, 5 kΩ: 100 µF. 11 kΩ, 330 µF: 3,63 s.
- Review: Massendefekt 0,019 u: 17,7 MeV. A at Resonanz (F0/m)/(2δω0) = 0,75 m. Very narrow Spalt: light broader than the Spalt, brightest in the middle. Δt = ΔL/M: 12/1,5 = 8 s.
### Three reviews (5/5 each), day 38, 10:00-10:19
- E = ½·k·x̂²: 80 N/m, 15 cm: 0,9 J. Resonanz: a quarter period after its maximum the force is 0, just when the Auslenkung is biggest.
- Spalt: straight ahead Gangunterschied 0; at the 1st minimum the edge rays differ by λ, edge to middle by λ/2 (500 nm: 250 nm). Mittelfeld 2λa/b: 450 nm, 0,30 mm, 2 m: 6 mm. Minima 1,5 cm apart, b 0,14 mm, 2 m: halve first, λ = x₁b/a = 525 nm.
- Proton and Elektron in the same field: same force, Elektron accelerates more; after the same voltage from rest both have the same energy eU.
- Ball 0,5 kg elastic on a wall, 6 m/s senkrecht, 2 parallel: Δp = 2·0,5·6 = 6 kg m/s (only the senkrechte part turns round).
- Stammfunktion of 1/r² is −1/r. 2 µC and 3 µC from 0,2 to 0,5 m: W = 8,99·10⁹·6·10⁻¹²·(1/0,2 − 1/0,5) = 0,162 J.
- Ampère: the path may have any shape but must be geschlossen; 5 A up and 5 A down: 0. y' = x² − 3y at (−2, 1): 1. One small line in the Richtungsfeld = Linienelement.
### 17-1 trainer (3 of 3) and three reviews (5/5, 5/5, 3/3), day 38, 10:21-10:42: block 17-1 complete
- 65 % of U0: t = −τ·ln 0,35 = 1,05τ. 16 V, τ 4 s, 2 s: 6,30 V.
- Positive and negative Punktladung: E_pot negative (null at infinity), to separate them you must do Arbeit. Draht 100 A at 0,5 m: 40 µT, a bit less than the Erdfeld (about 50 µT). Long Spule: H = NI/L, thickness does not matter; with iron B = µ0·µr·H (200 A/m, µr 2000: 0,50 T).
- Isokline: set the right side equal to c and solve for y (3x + 2y = 6: y = 3 − 3x/2); waagrechte Linienelemente: right side = 0. Straight line as solution: put y = mx + q in, the x must drop out (y' = y − 3x + 2, y = mx + 1: m = 3). Euler: new y = y + h·slope; y' = y, h 0,5, two steps: 2,25 (not e).
## 17-2 Entladen eines Kondensators (day 38; story, 9 scenes, all right; block exam still open)
- Counterpart of charging: the charged Kondensator (U0) loses charge over R. U_C(t) = U0·e^(−t/τ): falls exponentiell to 0, not linear, first fast, then slower and slower. (U0(1 − e^(−t/τ)) is charging.) In equal times by the same factor: 20 V to 10 V in 1 s, after 2 s 5 V (not 0).
- τ = R·C as at charging. Bigger R: less current, slower. Third of R or C: third of τ. Faster discharge: smaller R; the start voltage does not change τ. 1 kΩ, 500 µF: 0,5 s. 2 kΩ, 470 µF: 0,94 s. 6 kΩ, 150 µF: 0,9 s.
- Ladung Q0 = C·U0, Q(t) = Q0·e^(−t/τ); sinks in per cent exactly like the voltage. 470 µF, 10 V: 4,7 mC. U = Q/C: 2 mC on 80 µF: 25 V. 50 µF, 40 V: 2 mC, after τ 0,74 mC.
- Herleitung: current U_C/R = Q/(RC), so Q' = −(1/τ)·Q; the Minus means Q gets less (Q and τ are positive). Trennung der Variablen: Q'/Q = −1/τ; integrate: ln Q = −t/τ + K; e-function: Q = e^K·e^(−t/τ); at t = 0: e^K = Q0. So Q = Q0·e^(−t/τ). Charge flowing off per second |Q'| = Q/τ: 10 mC, τ 4 s: 2,5 mC/s; at half the charge also half.
- After 1τ 37 % is left (63 % gone), 2τ 14 %, 4τ 1,8 %; each τ leaves 37 % of the value before. Fallen to U0·e^(−1) means exactly τ has passed. Other times: first t/τ. 10 V, τ 0,94 s, 1 s: 3,45 V. 30 V, τ 2 s, 3 s: 6,7 V. 50 V, 4τ: 0,9 V.
- Read τ from the curve: U0 at t = 0, take 37 % of it, the time there is τ (8 V: at about 3 V; 30 V: at about 11 V; 19 V would be the 63 % of charging).
- Time down to U_C: t = τ·ln(U0/U_C). No Dreisatz, because not linear. 12 to 3 V, τ 2 s: 2·ln 4 = 2,77 s. 20 to 2 V, τ 1 s: ln 10 = 2,3 s. 24 to 4 V, τ 5 s: 9,0 s.
- Find τ: τ = t/ln(Q0/Q) = t/ln(U0/U_C). Key ln, not log. A quarter after 6 s: 6/1,386 = 4,33 s. Half after 4 s: 4/ln 2 = 5,77 s (bigger than 4 s, because after τ only 37 % is left). 50 to 10 V in 3 s: 1,86 s.
- Entladestrom: opposite direction to the Ladestrom (negative with the Zählpfeil of charging). Biggest at the start: I0 = U0/R; |I(t)| = I0·e^(−t/τ). 10 V, 2 kΩ: 5 mA. 15 V, 3 kΩ, τ 2 s, 4 s: 5·e^(−2) = 0,68 mA. In common with charging: Betrag biggest at the start, falls exponentially.
- Practically empty after 5τ: under 1 %, e^(−5) = 0,7 %. Can be dangerous even when the device is unplugged, so wait. τ 0,94 s: 4,7 s. 1000 µF, 6 kΩ: 30 s. 300 V after 5τ: 2,0 V.
### Eight repetition exercises, day 38, 11:29-12:19 (all right, 30-1 explain 1.5 of 2)
- 43-1 trainer (3/3): mittlere Rendite = sum of the Tagesrenditen : number: (1,5 + 2,5 + 2,5 − 0,5)/4 = 1,5 %; (−2,5 − 2 + 0,5 − 1,5)/4 = −1,375 %. New Kurs = old Kurs·(1 + Rendite): 180 Fr., −8 %: 165,6 Fr.
- 30-1 explain: Störfunktion = the term b(x) on the right side, which does not depend on y. Unbestimmtes Integral ∫ b(x) dx + C stands for a Stammfunktion of b; C free, because F + C is again a Stammfunktion; ∫ 2x dx = x² + C.
- 11-1 mistake: J = J_S + m·d², the distance is squared: 9 + 9·4² = 153; 8 + 5·3² = 53; 7 + 9·2² = 43 kg m².
- 45-2 tangent in four steps: f(x₀), f'(x), m = f'(x₀), put the point in for q. f = −x²/2 + x + 5/2 at 2: y = −x + 9/2. f = x²/2 + 1 at −1: y = −x + 1/2. f = x²/2 + x − 3/2 at 0: y = x − 3/2.
- 25-1: λ = h/(m·v): times v, divided by λ: v = h/(m·λ).
- 01-1 mistake: T = 2π√(m/D), the fraction stands under the root; m in kg. 0,4 kg, 10 N/m: 2π/5. 20 kg, 80 N/m: π. 2,5 kg, 40 N/m: π/2.
- 22-1 guess: E = mc², 1 kWh = 3,6·10⁶ J. Households for one year: 3 g, 4000 kWh each: 18 750; 5 g: 31 250; 1 g, 4500 kWh: 5560. c² is huge: already 1 g corresponds to an Atombombe.
- 42-2 explain: Ende des Todesjahres = time of payment in the model (death between x+k and x+k+1: after k+1 years). Temporäre Todesfallversicherung = protection only for a fixed Laufzeit of n years.
### 40-3 slope exercise (3 of 3), day 38, 12:20-12:25
- The e-Funktion is its own Ableitung; a constant added changes no slope. f = −e^x + 1 and f = −e^x: f' = −e^x; f = e^x − 2: f' = e^x. Values of e^x at −2, −1, 0, 1: 0,1; 0,4; 1; 2,7.
### 17-2 curve exercise (3 of 3), "What do you still know?" (5/5), block exam, day 39, 09:00-09:31
- Set the discharge curve: U0 = start value, τ = R·C: 3 kΩ, 1000 µF: 3 s; 20 kΩ, 100 µF: 2 s. Read τ at 37 % of U0 (10 V: 3,7 V). Double R: double τ, discharging takes twice as long.
- y' = 4x·y + 7 in the form y' + a(x)y = b(x): y' − 4x·y = 7, a(x) = −4x (don't forget the Minus). E_kin = E − E0: 1173 − 938 = 235 MeV. Hohlraumstrahler = box with small hole.
### Three reviews (5/5 each) and 17-2 trainer (3 of 3; block 17-2 complete), day 39, 09:41-10:03
- Linear 1st order but inhomogen: y' + x²y = 5 (x² as coefficient is allowed; y² is not linear; right side 0 is homogen; y'' is 2nd order). y' + 6xy = 0, y(0) = 2: A = 3x², y = 2e^(−3x²). y' − 2xy = 0: A = −x², y = C·e^(x²).
- Spring: |F| = k·|x|, x in m: 40·0,05 = 2 N; it always points to the Ruhelage, whatever the movement. ω0 = √(k/m) = √(45/0,2) = 15 s⁻¹.
- Permanent periodic force from outside: erzwungene Schwingung (right side F0 sin(ωt)); after the Einschwingvorgang the stationäre Schwingung is left: constant amplitude, independent of the start. e^(−0,5·6) = 4,98 %.
- Huygens: sin δ1 = L1/Hypotenuse = 0,5/0,8: 38,7°. Grenzwinkel: sin δg = n2/n1 for n1 > n2, above it Totalreflexion. Spalt, 1st Minimum: Randstrahlen differ by λ (640 nm); 3rd Minimum, 500 nm, 4 µm: 22,0°. Behind the slit: geometrischer Schatten, some light still gets there. Right hand: fingers in Drehrichtung, Daumen = Drehimpuls.
- 17-2 trainer: 390 µF, 10 V: 3,9 mC. 14 V, 9 kΩ, 900 µF (τ 8,1 s), 4 s: 14/9·e^(−4/8,1) = 0,949 mA. 50 to 5 V, τ 10 s: 10·ln 10 = 23,0 s.
## 32-1 Einfache Situationen mit Differentialgleichungen modellieren (day 39; story, 14 scenes)
### Scenes 1 to 5
- Differentialgleichung (DGL) = equation that contains the Ableitung of a searched function; the solution is a function, not a number. Goal: from an assumption about the Änderungsrate write the DGL.
- Natürliches Wachstum: Wachstumsgeschwindigkeit proportional to the Bestand: P' = a·P. Hasen (100: +50, 150: +75): P' = 0,5·P. "Ein Viertel des Bestands pro Stunde": P' = 0,25·P (not 0,25·t, not P + 0,25).
- General solution P = C·e^(at); C is a FACTOR (not added); the Anfangswert fixes C: spezielle Lösung. P' = 0,2P, P(0) = 500: P(3) = 500e^0,6 = 911. P' = 0,1P, 200 fish, 10 years: 543,66. P' = 0,2P, 300, 4 years: 668.
- Zerfall: Q' = −a·Q, a > 0. Halbwertszeit: ½Q0 = Q0·e^(−at), Q0 cancels, ln ½ = −at, ln ½ = −ln 2: t½ = ln 2/a (a often called λ), independent of the start value. a = 0,05: 13,86 days; 0,1: 6,93. a = ln 2/t½: 5 days: 0,139 per day. Three times longer t½: a is a third. 80, 40, 20 kg.
- Directly with Halbwertszeit T: Q(t) = Q0·(1/2)^(t/T). 120 mg, T = 4 h, 6 h: 120·0,5^1,5 = 42,4 mg. T = 5 h, 15 h: 1/8 (halve three times).
### Scenes 6 to 8 (day 39)
- Zeitpunkt: divide by the start value, then ln. 200e^(0,1t) = 600: e^(0,1t) = 3, t = 10·ln 3 = 10,99 years. e^(−0,2t) = 1/4: t = 5·ln 4 = 6,93. e^(0,5t) = 7: t = 2·ln 7. 150e^(0,2t) = 750: 8,05. 60e^(−0,1t) = 6: 10·ln 10 = 23,0 days.
- Newtons Abkühlungsgesetz: T' = −a·(T − U), U = Umgebungstemperatur (constant). Solution T = C·e^(−at) + U, C = T0 − U (difference, not the start temperature). Kaffee 70 °C, room 20, a = 0,2: 50e^(−0,2t) + 20. Tee 90, room 20, a = 0,1: after 10 min 70/e + 20 = 45,75 °C. 85 and 25: 60e^(−0,1t) + 25. Not the temperature but the distance to the room temperature decays.
- Initial cooling speed: put in T0: −0,05·(80 − 20) = −3 °C per min, later less.
- Derivation: D = T − U, U constant, so D' = T' = −a·D: ordinary Zerfall, D = C·e^(−at), C = D(0); then add U again. If the room warms up, D' = T' − U', the step D' = T' fails.
### Scenes 9 and 10 (day 39)
- Warming up (Eistee 6 °C, room 26 °C, a = 0,1): same equation with the minus; T − U is negative, so T' becomes positive. C = 6 − 26 = −20: T = 26 − 20e^(−0,1t). Milch 5 °C, room 22: C = −17. e^(−at) goes to 0: T only approaches U, never goes past it.
- When? t = −(1/a)·ln((T − U)/C): subtract U, divide by C, ln, divide by −a. Eistee 16 °C: 10·ln 2 = 6,93 min; from 16 to 21 °C again 6,93 (distance 10 to 5 halves again). Saft 8 °C, room 24, a = 0,1, 20 °C: 24 − 16e^(−0,1t) = 20: 10·ln 4 = 13,9 min.
### 15 reviews (5/5 each, 75 questions), day 39, 10:04-12:12
- y' + y = 2x: y = 2(x − 1) + Ce^(−x) (the whole fixed part doubles). y' + y = 6e^(2x): c' = 6e^(3x), y = 2e^(2x) + Ce^(−x). y' + (4/x)y = 0, y(1) = 3: 3/x⁴. y = 3 solves y' + 2xy = 6x; y(0) = 5: 3 + 2e^(−x²).
- k = mω0² (3 kg, 4 s⁻¹: 48 N/m). ω_d = √(169 − 25) = 12. Resonance without damping: F0·t/(2mω0) = 4·3/(2·0,5·2) = 6 m, grows linearly. 1st Minimum: x proportional to λ (480 nm: 4 mm; 600 nm: 5 mm).
- L_z = m(x·v_y − y·v_x) = 3(2·4 − 1·1) = 21. L_z < 0: clockwise seen from +z. L = r·p·sin: 3·12·sin 150° = 18. L = mr²ω: double r at the same ω: 4 times; at the same v only double.
- Elektron from rest, 250 V: v = √(2U·e/m) = 9,38·10⁶ m/s; U ~ v² (5v: 25U). Ablenkung y = U·b²/(4d·U_B): 2,5 mm; three times U_B: a third.
- Lorentzkraft: r = v/((e/m)B) = 1,71 cm (6·10⁶ m/s, 2 mT); T = 2π/((e/m)B) = 35,7 ns (1 mT). It is the Radialkraft of the circle, does no work: to make faster only the E-field.
- q = It and v = ℓ/t give qv = Iℓ. Lift a rod: IℓB = mg: 3,92 A (20 g, 0,1 m, 0,5 T).
- Φ = BA cos θ, θ to the Flächennormale: plane 30° to the field: θ = 60°. Generator: Û = N·B·A·ω = 126 V. Φ = 0,6t: constant 0,6 V. 1 Wb = 1 V s = 1 T m².
- E0 Myon = 207·0,511 = 105,8 MeV. E_kin = (γ − 1)E0: γ = 3: 1022 keV. γ at 0,5c = 1,15; γ is never below 1. Wien 1893 Verschiebungsgesetz (derived), 1896 Strahlungsgesetz (card says so again).
- Euler: y' = x − y, y(0) = 2, h = 0,5: 1; 0,75. Needs an Anfangswert. Differenzenquotient (2,5 − 2)/0,2 = 2,5. Residuum = gemessen − berechnet; the plain sum can be 0 though points are far away, so a bad measure.
### 32-1 scenes 11 to 14 (day 40; story complete, 14 scenes)
- Gleichgewicht: nothing changes, set the Ableitung to zero. Newton: T = U. General linear equation f' = a·f + b: Gleichgewicht f = −b/a, solution f = C·e^(ax) − b/a. f' = −3f + 15: 5. f' = −0,5f + 20: 40. f' = −2f + 6, f(0) = 10: 7e^(−2x) + 3.
- Richtungsfeld: at each point put into the DGL, draw a short line with that slope. y' = 3 − y: at y = 1 slope 2, y = 3 slope 0 (waagrecht = Gleichgewicht), y = 5 slope −2. No x in it: all lines in one row (same y) parallel. Solution curves follow the lines and run to y = 3 from above and below. y' = 8 − 4y: waagrecht at y = 2. y' = y − 3: just above 3 it rises, ever steeper, away from 3.
- Logistisches Wachstum: limited space and food; Sättigungsgrenze G: P' = a·P·(1 − P/G). P small: factor almost 1, like natürliches Wachstum; near G factor almost 0. a = 0,2, G = 400, P = 100: 15. P = G: P' = 0, stays. P over G: bracket negative, P falls to G from above (a 0,1, G 500, P 600: −12; a 0,5, G 200, P 300: −75). Not linear, because multiplying out gives P² (aP − (a/G)P²). P' = a·P has no limit, grows for ever.
### "What do you still know?" and review (5/5 each), day 40
- Black body can shine brightly if hot enough (stars almost are black bodies). F = QvB·sin α: 5·10⁻⁶ C, 400 m/s, 45°, 0,2 T: 2,83·10⁻⁴ N. Half C: half τ. y' + x²y = 5 is linear, inhomogen (x² as coefficient allowed). q = 1,0125: 1,25 %. Energiepakete of light = Photonen. Euler x_3 = x0 + 3h.
### 32-1 last questions (5/5) and summary, review 5/5, day 40, 09:43-09:57
- 200 mg, Halbwertszeit 3 h, 7,5 h: 2,5 Halbwertszeiten: 200·(1/2)^2,5 = 35,4 mg. P' = 0,3P, P(0) = 80: 80e^(0,3t).
- Summary: natürliches Wachstum f = C·e^(ax); Zerfall with −a, a > 0; Newton also for warming; Gleichgewicht: Ableitung = 0; logistisch: not linear. Method: think first about the Änderungsrate.
- Review: empty Kondensator and R in series at 9 V: 9 V at R at once. A Photon always flies with c, cannot stand still. Euler y' = x + y, y(0) = 1, h = 0,1: 1,1; 1,22 (exact 1,2428). Regression (0|1), (2|5), (4|3): b = 4/8 = 0,5. 4000 Fr., 2 %, 3 years: 4000·1,02³ = 4244,83 Fr.
### 32-1 proof exercise (3 of 3), four reviews (5/5 each), day 40, 09:58-10:33
- Halbwertszeit derivation: N(t) = N0·e^(−λt); N0/2 = N0·e^(−λT); divide by N0: 1/2 = e^(−λT); ln on both sides: ln(1/2) = −λT; ln(1/2) = −ln 2; divide by −λ: T = ln 2/λ. Start amount drops out, so T is always equally long. Wrong: λ·ln 2 (you divide by λ); 1/(2λ) (ln 2 is not 1/2).
- Newton derivation: T' = −a(T − U). Look at the difference D = T − U; derive (U constant): D' = −a·D; so D = C·e^(−at); T(0) = T0 gives C = T0 − U (not T0); add U: T = U + (T0 − U)·e^(−at). Not the temperature decays exponentially but the difference to the surroundings.
- Reviews: 47 kΩ, 20 µF: τ = 0,94 s. τ = 2 s, 250 µF: R = 8 kΩ. 15 V, 3 kΩ, U_C = 9 V: I = 6/3000 = 2 mA. Current at 20 % of I0: U_C = 80 % of U0 (shares add up to 100 %). 5 eV: 248 nm. λ = 300 nm: p = h/λ = 2,21·10⁻²⁷ kg m/s.
- Sum of residuals is 0 for every b if a = ȳ − b·x̄, so it picks no single line. Sparplan row (nachschüssig): old Stand·q + Einzahlung, 6000 at 4 % + 700 = 6940; (Stand + Einzahlung)·q is wrong. 8 × 900, Endwert 7724,67: Zins 524,67. l_71 = l_70 − d_70 = 72500 − 1900 = 70600. Old Periodentafel is inexact because people live longer today.
### 32-1 block exam (16/16, day 40, 10:34-10:56)
- 500e^(0,2t) > 3000: t = ln 6/0,2 = 8,96 years. f' = −f + 4: 4. 12 kg, after two Halbwertszeiten 3 kg. Cake 100 °C, room 15 °C: 85e^(−at) + 15. a = 0,17: ln 2/0,17 = 4,08 days. Joghurt 4 °C, room 25 °C, a = 0,1, warmer than 15 °C: 25 − 21e^(−0,1t) = 15, t = ln 2,1/0,1 = 7,42 min.
- Logistic a = 0,01, G = 1000, P = 1200: P' = −2,4, falls. f' = −2f + 8: C·e^(−2x) + 4. "Rate is 0,2 times the Bestand", 700: 700e^(0,2t). 400e^(0,3·10) = 8034,21.
### 32-1 trainer (3 of 3; block 32-1 complete) and two reviews (5/5 each), day 40, 10:57-11:15
- Room 20 °C, start 75 °C: C = 55. 60 °C, room 25 °C, a = 0,1: 35e^(−0,1t) + 25. 80 °C, room 15 °C, a = 0,1, until 30 °C: t = ln(65/15)/0,1 = 14,66 min.
- Kondensator: R·I + U_C = U0, I = C·U_C' gives τ·U_C' + U_C = U0; at U_C = 0: U_C' = U0/τ (steepest at the start). 12,6 V of 20 V = 63 %, so 0,6 s = τ; with 3 kΩ: C = 200 µF.
- Light presses on a mirror and on a black surface: Photonen give off Impuls both times (no Ruhemasse needed). E = p·c: 1,5·10⁻²⁷ gives 4,5·10⁻¹⁹ J.
- Rate for Endwert 15 000, 2 %, 6 years: 15000·0,02/(1,02⁶ − 1) = 2377,89. Double time, same goal: Rate less than half (Zins works longer). Annuität must be more than S0/n (30 000 : 6 = 5000). R = S0·(i + anfängliche Tilgung): 250 000·0,04 = 10 000.
### Five repetition exercises, day 40, 11:16-11:46: 25-2 guess (3 of 3), 17-1 explain (1.5 of 2), 19-2, 19-3, 26-1 rearranging (3 of 3 each)
- Unschärfe for an electron: Δv = h/(4π·m·Δx): 1 nm: 57,9 km/s; 0,1 nm: 579 km/s; 0,05 nm: 1160 km/s. The narrower the place, the more unsharp the speed; that is why the electron does not fall into the Kern.
- Vorwiderstand (block's words): Widerstand, der den Einschaltstrom begrenzt, weil der leere Kondensator wie ein Kurzschluss wirkt. RC-Glied: Schaltung aus R und C in Reihe.
- Rearranging, from outside to inside (plus is undone by minus, times by divided, square by root): a letter in the Nenner: first times this letter. r = mv/(QB): B = mv/(Qr), v = rQB/m. QvB = mv²/r: r = mv/(QB). F = μ0·l·I1·I2/(2πr): r = μ0·l·I1·I2/(2πF). F = mg + IlB: I = (F − mg)/(lB) (first minus mg). hc/λ = E: λ = hc/E. hf = E/n²: n = √(E/(hf)).
### Three repetition exercises, day 40, 11:47-12:09: 03-1 guess, 40-1 guess (3 of 3 each), 17-2 explain (2 of 2)
- Ambulanz (c = 340 m/s, km/h first : 3,6): 700 Hz, 120 km/h away: 638 Hz; 400 Hz, 100 km/h towards: 436 Hz; 440 Hz, 140 km/h towards: 497 Hz. When it passes you hear the jump from higher to deeper; the tone of the siren itself does not change.
- 3000 Fr., 20 years, 3 % with Zinseszins: 5418 Fr. Exponential growth is overestimated at the start and underestimated in the long run. Part of a year: 2000 Fr., 2 %, 7 months: 40·7/12 = 23,33 Fr.; 9000 Fr., 1,5 %, 3 months: 33,75 Fr.
- Entladen (block's words): Ein geladener Kondensator gibt seine Ladung über einen Widerstand ab. Zählpfeil: festgelegte Bezugsrichtung für den Strom; mit der Laderichtung ist der Entladestrom negativ.
## 34-1 Resultate einer Modellberechnung interpretieren (day 41; story, 12 scenes)
### Scenes 1 to 6
- Read a model T(t) = 20 + 60e^(−0,1t): Anfangswert: put t = 0 (e^0 = 1): 80. Grenzwert for t → ∞: the e-part goes to 0, so 20 (room temperature). It is never exactly reached, because e^(−0,1t) is never null. T(t) = 22 + 58e^(−0,05t): limit 22. Oven 18 + 162e^(−0,02t): start 180 °C.
- Beschränktes Wachstum: B'(t) = k(S − B(t)). S = Schranke (waagrechte Asymptote). S − B(t) = Sättigungsmanko, the distance to the Schranke. Änderungsrate proportional to it: fastest at the start, then slower and slower. S = 100: at 20 grows 8 per hour, at 60 only 4 (half distance, half rate).
- Start under S: rises (cold drink gets warm: nach oben beschränkt). Start over S: falls streng monoton to S (hot drink: nach unten beschränkt). B0 = 90, S = 60: falls towards 60. Bigger k: nearer faster. S = 0: normal exponential decrease B0·e^(−kt).
- Solution: B(t) = S − (S − B0)·e^(−kt). Eistee 5 °C in 25 °C, k = 0,2: 25 − 20e^(−0,2t), after 5 min 17,6 °C. Saft 10 °C: 25 − 15e^(−0,2t). S = 200, B0 = 50, k = 0,3: 200 − 150e^(−0,3t). Test with t = 0 and big t.
- Anfangsrate: B'(0) = k(S − B0) = slope right at the start. Sign: minus means decrease. Unit: Grösse pro Zeit (cm/h). 0,5(40 − B), B0 = 0: 20. 0,2(30 − B), B0 = 10: 4. Kaffee 85 °C, room 20, k = 0,04: −2,6 °C/min. Find k: 5 = k(80 − 30): 0,1 per week.
- When is a value reached: isolate the e-part, then ln. 20 + 60e^(−0,1t) = 50: 10·ln 2 = 6,93 min. 100 − 80e^(−0,2t) = 60: 5·ln 2 = 3,47 h. Kuchen 20 + 140e^(−0,05t) = 55: 20·ln 4 = 27,7 min. 90 % of the Schranke for 500(1 − e^(−0,1t)): 10 % missing, 10·ln 10 = 23,0.
### Scenes 7 to 12 (day 41; story complete, 39 of 39, last questions 5/5; block exam still open)
- Find k: distance (Sättigungsmanko) halves every 4 min: e^(−4k) = 0,5, k = ln 2/4 = 0,173 per min. From one Messwert: Suppe 80 °C, room 20, after 5 min 50 °C: distance 60 to 30, k = ln 2/5 = 0,139. Tee 90 °C, room 20, after 10 min 55 °C: k = ln 2/10 = 0,069. Thermosbecher: halving in 40 instead of 4 min: k a tenth. Slower cooling = smaller k.
- In equal intervals the distance to the Schranke shrinks to the same fraction. 60 to 20 in 6 min: after 12 min 6,7. 80 degrees over the room (20 °C), after 5 min 60 over: after 10 min 45 over = 65 °C (do not forget to add the room).
- Near the Schranke: 100 − 80e^(−0,2t) at t = 30: 99,8, not 100. If the calculator shows exactly 100 (t = 200), the display is rounded, the value is just below.
- Logistisch: f' = k·f·(G − f), needs many f and much free Platz G − f. Fastest at f = G/2 (Wendepunkt), greatest rate kG²/4. G = 3600: at 1800. Rate at G/4 and 3G/4 is equal (symmetric to the Wendepunkt). G = 500, k = 0,0004: 25 per hour; G = 200, k = 0,001: 10.
- When: t_W = ln(G/f(0) − 1)/(kG). G = 500, f(0) = 50, k = 0,0004: ln 9/0,2 = 11,0 h. G = 600, f(0) = 100, k = 0,0005: ln 5/0,3 = 5,4 h.
- Stationäre Lösungen = Gleichgewichte: constant, f' = 0: f = 0 and f = G (0,001f(750 − f): 0 and 750).
- Reality check: exponential model says 5000 Bakterien, the Schale holds 2000: it fails at Sättigung, take a logistic model. For small f logistic is nearly exponential (G − f ≈ G, f' ≈ kG·f). 40 Kunden doubling monthly, village of 3000: 40·2⁸ = 10 240 is calculated right but impossible.
- Every result needs unit, Antwortsatz and Realitätscheck.
### "What do you still know?" and reviews (all right), day 41, 09:09-09:53
- Emissionsgrad ε: number 0 to 1, what part of the Schwarzkörperstrahlung a real body gives off; grauer Körper: the same for all wavelengths. Quantenobjekt has only an Aufenthaltswahrscheinlichkeit (|ψ|²), a classical particle does not. Elektron λ 0,50 nm: v = h/(mλ) = 1,45·10⁶ m/s. Teilchen B 4 times mass, half speed: λ 100 to 50 pm.
### 34-1 guess (3 of 3) and eight repetition exercises (all right), day 41, 10:26-11:18
- 34-1: new song in a school, B' = k(S − B), S = all people. S 700, B0 35, k 0,3, 7 days: 700 − 665e^(−2,1) = 619. S 300, B0 30: k 0,3, 4 days: 219; k 0,15: 152. Fast at first, then flat: fewer and fewer who don't know it yet.
- Rearrange from outside to inside; the opposite of the square is the root. L = mr²ω: r = √(L/(mω)). E = ½Jω²: ω = √(2E/J). L = ½nλ: λ = 2L/n. f = nv/(2L): L = nv/(2f).
- λ = c/f (not c·f): 100 m/s, 2 Hz: 50 m; high Frequenz = short wave.
- Zufallsauswahl: same Ziehungschance for each element; Vorlieben of the chooser don't distort; often aufwendig und teuer, then Quotenstichprobe. 20 of 2000: Auswahlsatz 1 %.
- Gleichphasig: amplitudes add (8 + 8 = 16 mm); 180° verschoben: subtract (5 − 3 = 2). Δs/λ = 1: Maximum.
- E = Δm·931,5 MeV/u: 4 H to He, 0,0276 u: 25,7 MeV; Uranspaltung 0,186 u: 173,3 MeV. A chemical reaction gives only a few eV per molecule, about a million times less.
- ŷ_i ("y Dach i") = a + b·x_i = computed value of the line at x_i (not an Amplitude like ŝ); y_i is measured. Anfangswert = known function value at the start.
### Seven repetition exercises, day 41, 11:21-12:14 (06-1 proof 2 of 3 at the first go, all others all right)
- 46-1 trainer: 81 = 3·25 + 6. 27, 18: ggT 9, kgV 27·18/9 = 54. ggT(180, 54, 78): first ggT(180, 54) = 18, then ggT(18, 78) = 6.
- 06-1 Brechungsgesetz after Huygens, both waves share the piece s of the Grenzfläche: sin δ₁ = c₁t/s; sin δ₂ = c₂t/s (same time); divide the first by the second (t and s cancel): sin δ₁/sin δ₂ = c₁/c₂; put in c₁ = c/n₁, c₂ = c/n₂: = n₂/n₁; über Kreuz: n₁ sin δ₁ = n₂ sin δ₂. Each angle belongs to the Brechungsindex of its own Stoff. Big n = slow wave = smaller angle to the Lot. Angles are measured to the Lot, so Sinus, not Cosinus. Luft 20° into Diamant (n 2,42): sin β = sin 20°/2,42 = 0,141, β = 8,1°.
- 02-1: 40 N/m, 300 g: T = 2π√(m/D) = 0,54 s; 4 times the mass = double T; the Auslenkung does not matter. Damped: always loses the same Anteil, not the same Betrag: 60·0,95⁷ = 41,9 cm; 10·0,85⁹ = 2,3 cm.
- 02-2 words: Erregerfrequenz ω = Kreisfrequenz of the outer force F₀ sin(ωt). Resonanzfrequenz ω_R = √(ω₀² − 2δ²) = greatest Amplitude. Phasenverschiebung φ = delay of the Auslenkung behind the force: 0° (tief), 90° (Resonanz), 180° (hoch). Gütefaktor Q = 1/(2D), Lehrsche Dämpfung D = δ/ω₀. Stationäre Schwingung = what stays after the Einschwingen, with the Erregerfrequenz, does not depend on the start.
- 40-2 effektiver Jahreszins: i_rel = i/m; factor 1 + i_rel; hoch m (never times m); minus 1. 12 % halbjährlich: 1,06² − 1 = 12,36 %. 6 % monatlich: 1,005¹² − 1 = 6,17 %. 8 % halbjährlich: 8,16 %.
- 33-1: Polygonzug = Streckenzug of the joined Euler points, a Näherung of the Lösungskurve. Integralkurve = graph of a solution; in each of its points it has the Steigung given by the Richtungsfeld.
- 19-1 speed of an Elektron starting at rest through U: F = eE; W = eEd; E·d = U, so W = eU; eU = ½mv²; v² = 2eU/m; v = √(2eU/m). The distance of the plates drops out, only U counts. eE = ½mv² is wrong (force against energy).
### 34-1 block exam (16/16) and trainer (3 of 3; block 34-1 complete), two reviews, day 42, 09:00-09:59
- B(t) = 54 − 12e^(−0,5t) = 51: e-part 1/4, t = 2·ln 4 = 2,77 h. 40(1 − e^(−0,5t)) at 10 h: 39,7, just below the limit. Unit of T'(0): °C/min. G = 1000, f(0) = 10, k = 0,0005: fastest after ln 99/0,5 = 9,2 days. Manko halves every 7 min: k = 0,099 per min.
- Drink 56 °C, room 24, after 5 min 40: distance 32 to 16, k = ln 2/5 = 0,139; after 10 min 24 + 8 = 32 °C.
- Tee and room: with D = T − U is D' = T' only for constant U; if the room warms, D' = T' − U'. "Um ein Viertel des Bestands" per hour: P' = 0,25P. Störfunktion = the term b(x) on the right that does not depend on y.
- Beugungsminimum of electrons: sin α = λ/Δx: 150 pm, 0,5 nm: 17,5°; for 30° with 100 pm the Spalt is 200 pm. Shorter light sees the place sharper, but pushes the electron harder (Photon h/λ).
### Review 4/4, day 42, 10:00-10:04
- Δp ≈ h/Δx: Spalt 2,0·10⁻¹⁰ m: 3,313·10⁻²⁴ kg m/s. Δv ≥ h/(4πmΔx): heavy body, small Δv. Wellenpaket = wave strong only in a limited area: place quite sharp, Impuls not. One single Wellenlänge, endless wave: Impuls sharp (p = h/λ), Ort completely unscharf.
## 39-1 Vertrauensintervall für die Erfolgswahrscheinlichkeit (day 42; story, 11 scenes)
Goal: from n and k a 95-%-Vertrauensintervall with the Normalapproximation.
### Scenes 1 to 4
- Punktschätzung p̂ = k/n (Treffer / Befragte). 100 of 400: 0,25; 150 of 500: 0,3; 15 of 250: 0,06. It almost never hits the wahre Anteil p exactly: p is fixed, the Stichprobe is random, another Stichprobe gives another p̂. So an interval too.
- Standardfehler = Streuung of p̂ = √(p̂(1 − p̂)/n). n 2500, p̂ 0,2: 0,008; n 400, p̂ 0,5: 0,025; n 100, p̂ 0,2: 0,04. Same n: biggest at p̂ = 0,5 (0,25 against 0,1·0,9 = 0,09).
- 95-%-Wald-Intervall (= Normalapproximation): p̂ ± c·√(p̂(1 − p̂)/n), c ≈ 1,96. Between the limits lie 95 % of the Fläche of the bell curve. p̂ 0,2, SF 0,008: [0,18432; 0,21568]. n 900, k 90: SF 0,01, upper 0,1196. n 400, k 80: SF 0,02, lower 0,1608.
- Faustregel: only if k ≥ 50 AND n − k ≥ 50. n 1000, k 970: no (n − k = 30).
- Backwards: Mitte = p̂, halbe Breite = Fehlerschranke E. [0,42; 0,48]: p̂ 0,45, E 0,03. [0,6; 0,7]: E 0,05. [0,12; 0,2]: p̂ 0,16. n 1000, [0,32; 0,38]: p̂ 0,35, k = 350.
### Scenes 5 to 11 (day 42)
- n under the Wurzel: E shrinks with 1/√n. Half E: 4 times n; a third: 9 times (200 at 0,06: 1800 at 0,02); a fifth: 25 times.
- Nötiger Umfang n ≥ c²·p̂(1 − p̂)/E², always aufrunden. p̂ 0,5, E 0,05: 384,16, so 385. p̂ 0,2, E 0,05: 245,9, so 246.
- k < 50 (or n − k < 50): take Clopper-Pearson (from the Rechner). n 400, k 20: Wald [0,0286; 0,0714], CP [0,0308; 0,0762]: not symmetric, reaches further up. n 500, k 30: CP. n 300, k 240 and n 200, k 90: Wald ok.
- Wald is bad for small numbers: n 100, k 1: 0,01 ± 0,0195, lower limit below 0 (impossible), because it goes the same distance both ways. It also often hits p less often than promised.
- Wilson: only a Näherung, but more exact than Wald; extra terms with c²/n, for big n almost the same as Wald (n 20 000: about 0,0002). Agresti-Coull: also only a Näherung.
- Clopper-Pearson = exakt, straight from the Binomialverteilung; keeps the Niveau surely for each p; price: rather wider than needed = konservativ.
- k = 0: lower limit 0, upper still positive (n 100: about 0,036; n 1000: smaller, still positive). Nobody defekt does not prove p = 0.
- Meaning of 95 %: the Verfahren catches the true p in about 95 % of many repetitions. p is fixed, the limits are random. NOT "with 95 % p lies in this one interval". 200 intervals: about 10 miss.
### 39-1 Remember page (day 42; story complete, 37 of 37, last questions 5/5; block exam still open)
- Correction to scenes 3: the screen only says "95 % der Fläche" lie between the limits; "bell curve" was my own word.
- Wald: c = Φ⁻¹(1 − α/2), for 95 % c ≈ 1,96 (Φ, α were not explained in the scenes). Normalapproximation with small k or n − k: interval can be too short or have limits under 0 or over 1. Clopper-Pearson guarantees at least the Niveau γ, but konservativ. Bigger n = narrower.
### Eight repetition exercises, day 42, 10:59-11:53 (all right)
- 12-1 trainer: L = r·p·sin θ: r 4, p 12, 30°: 24. L_z = r_x·p_y − r_y·p_x: r (−2,5,0), p (4,1,0): −22. r (3,3,0), p (0,0,−3): L = (−9; 9; 0).
- 09-1 explain: F-s-Diagramm = Kraft over the Weg, area under the graph = Arbeit. Linienintegral = Aufsummieren of F·dr along a way, gives the Arbeit when the force changes.
- 09-2 explain: Radialfeld = field of a Punktladung, strength falls with 1/r². Elektronvolt = energy an Elementarladung gains through 1 V, 1,602·10⁻¹⁹ J.
- 06-2 guess: width of the bright middle spot behind a slit = 2·λ·L/b: 650 nm, 0,2 mm, 3 m: 19,5 mm; 450 nm, 0,2 mm, 2 m: 9 mm; 532 nm, 0,1 mm, 3 m: 31,9 mm. Narrower slit = wider spot.
- 30-1 trainer: y' + 4y = 0, y(0) = 2: 2e^(−4x). y' + 2y = 8, y(0) = −1: 4 − 5e^(−2x). y' + (4/x)y = x, y(1) = −1, x > 0: c' = x⁵, y = x²/6 − (7/6)x^(−4).
- 28-2 slopes: x(t) = sin(2t): v = 2cos(2t); v = 0 at the Umkehrpunkt, biggest Tempo through the Ruhelage. f = −x³: f'(1) = −3 = limit of the Sekantensteigung for h to 0 (never put in h = 0).
- 08-2 mistake: a_r = v²/r (don't forget the square): 9 m/s, 4 m: 20,25 m/s²; 4 m/s, 5 m: 3,2 m/s². v = 2πr/T (divided by T, not times): 10 m, 2 s: 10π m/s.
- 08-3 trainer: 60 N at 60°: F_x 30, F_y 51,96 N. (−3;−3) + (−5;−2) = (−8;−5), Betrag 9,43 N. 40 N horizontal and 50 N at 60°: (65; 43,30), 78,10 N.
### 39-1 proof exercise (3 of 3), day 43, 09:01-09:10
- Order: p̂ = k/n; SE = √(p̂(1 − p̂)/n); halbe Breite d = 1,96·SE; abtragen both sides. n 100, k 50: SE 0,05, d 0,098, [0,402; 0,598]. n 500, k 350: 0,7; SE 0,0205; [0,66; 0,74]. n 200, k 50: 0,25; SE 0,0306; [0,19; 0,31].
- Typical errors: forget the factor 1 − p̂, forget the Wurzel, take only one SE instead of 1,96.
### 39-1 block exam (16/16, day 43, 09:23-09:45) and two reviews (5/5 each)
- n 600, k 320: 0,5333. n for E ≤ 0,02 at p̂ 0,5: 2401. n 900 to 3600: half Breite 0,03 to 0,015. n 1800, k 990: [0,5270; 0,5730]. p̂ 0,6, n 1000: SE 0,0155. The 95 % belong to the Verfahren, not to one interval.
- y' = 8 − 4y: Strichlein waagrecht at y = 2. Saft 8 °C in 24 °C, a 0,1: 20 °C after 10·ln 4 = 13,9 min. Newton: right digits double each step (3, 6, 12).
### 39-1 trainer (3 of 3; block 39-1 complete) and review 5/5, day 43, 09:46-09:58
- p̂ 0,3, n 1000: SE 0,0145. n 600, k 300: [0,4600; 0,5400]. p̂ 0,3, E 0,01: 8067,36, so n = 8068 (aufrunden).
## 49-1 Lineare Optimierung: Ecken suchen und Simplex rechnen (day 43; 16 scenes)
### Scenes 1 to 4
- Lineares Programm (LP): Zielfunktion z (e.g. Gewinn) should become as big as possible, under Nebenbedingungen (lineare Ungleichungen). No negative amounts: x ≥ 0, y ≥ 0.
- From text: "höchstens" = ≤. Sandwich 1 min, Smoothie 2 min, 60 min: x + 2y ≤ 60. Tische 4 h, Stühle 1,5 h, 60 h, at least twice as many Stühle as Tische: 4x + 1,5y ≤ 60 and y ≥ 2x.
- Ecken = where Randgeraden cross (the axes are Randgeraden too): solve both equations, subtract. x + y = 40, x + 2y = 60: (20|20). x + y = 4, x + 3y = 6: (3|1). On the x-Achse y = 0: 3x + 4y = 48 gives x = 16. x ≤ 5, y ≤ 3: rectangle (0|0), (5|0), (0|3), (5|3).
- Each Ungleichung = Halbebene; Schnitt of all = zulässiger Bereich, a Vieleck. No point fulfils all: LP unzulässig (x + y ≤ 5, x ≥ 4, y ≥ 3). One more condition: Bereich same or smaller, never bigger.
- Niveaulinie = straight line of all points with the same Zielwert (2x + 3y = 60). Shift it parallel to bigger values: it touches the Bereich last in an Ecke = maximum. If there is an optimal solution, at least one Ecke is optimal, so checking the Ecken is enough.
### 49-1 scenes 5 to 8
- Niveaulinie parallel to a Kante: the whole Kante is optimal (Kante on x + 2y = 60, z = 3x + 6y = 3(x + 2y)).
- Method: find all Ecken, put them into z, biggest value wins. z = 2x + 3y, Ecken (0|0), (40|0), (0|30), (20|20): 0, 80, 90, 100: max 100 Fr at (20|20). An intersection counts as Ecke only if it fulfils ALL conditions: (0|40) needs 80 min, falls away; x + y ≤ 10, x ≤ 6: (10|0) is no Ecke.
- z = 3x + 5y, Ecken (0|0), (6|0), (4|4), (0|5): max 32 at (4|4). z = 2x + 3y, Ecken (4|0), (0|2), (3|1): max 9.
- More products: each needs its own axis, no drawing. Then the Simplex-Verfahren: George Dantzig, published 1947. Leonid Kantorowitsch: lineare Optimierung already 1939, Wirtschaftsnobelpreis 1975.
- Schlupfvariable makes an Ungleichung an equation, = capacity still free: x + y ≤ 40: s₁ = 40 − x − y, s₁ ≥ 0. s = 0: used up; negative: condition broken by that much. 60 min, 20 Sandwiches, 10 Smoothies: s₂ = 20. 80 h, 10·3 h + 7·5 h: 15 free.
### 49-1 scenes 9 to 12
- Simplex: all right sides ≥ 0: start in the Nullpunkt (nothing sold, all free, z = 0), walk along Kanten from Ecke to better Ecke. The Innere is allowed but never better than the best Ecke, so never checked.
- Step 1 Pivotspalte: variable with positive Koeffizient in z, with several the biggest. z = 4x − 6y + 3w: x. z = 3x₁ + 7x₂ + 5x₃: x₂.
- Step 2 Pivotzeile (Quotientenregel): divide each right side by the Koeffizient of this variable if positive; smallest Quotient = how far it may grow. Further: a Schlupfvariable gets negative = condition broken. s₁ = 4 − x − y, s₂ = 6 − x − 3y, column y: 4 and 2: 2 wins (y = 4 would give s₂ = −6). s₁ = 24 − 2x − y, s₂ = 30 − 5x − 2y, z = 4x + y: 12 and 6: x to 6. Kiosk: 40 and 30: y to 30.
### 49-1 scenes 13 to 16 (story complete)
- Step 3 rewrite: solve the Pivotzeile for the variable, put it into z. Kiosk: s₂ = 60 − x − 2y gives y = 30 − ½x − ½s₂, z = 90 + ½x − (3/2)s₂, now in Ecke (0|30). ½ > 0: x is the new Pivotspalte. s₂ stays 0: y = 30 − ½x, s₁ = 10 − ½x: s₁ is null at x = 20, y at 60; smaller counts: (20|20), z = 100 − s₁ − s₂.
- Stop when no Koeffizient in z is positive (all ≤ 0): Ecke optimal, the max is the constant. z = 260 − 4s₁ − 3s₂: 260. z = 48 − 2x + 3s₁: go on, let s₁ grow (a Schlupfvariable may be Pivotspalte too). z = 5x + 4y, y = 10 − 2x − s₁: z = 40 − 3x − 4s₁. s₁ = 12 − 3x, y = 18 − 2x: x to 4.
- Example z = 2x + 3y, x + y ≤ 4, x + 3y ≤ 6: after step one z = 6 + x − s₂.
- Unbeschränkt: Zielwert can grow without limit; no positive entry in the Pivotspalte brakes the new variable (y = 3 + x − s₁, s₂ = 8 + 4x). Unzulässig = no allowed point at all.
- Minimise z: maximise −z, Bedingungen stay the same, at the end turn the sign: min z = −max(−z). max(−3x − 8y) = −42: min 42.
### 49-1 Remember page (story 49 of 49, last questions 5/5; block exam still open)
- Zulässiger Bereich = konvexes Vieleck (konvex not explained). Optimum, if there is one, in an Ecke. Pivotspalte: positive Koeffizient in z. Pivotzeile: smallest Quotient b̄_i/ā_is with ā_is > 0 (right side divided by the entry in the Pivotspalte). All in the Zielzeile ≤ 0: optimal. Kiosk: 20 Sandwiches, 20 Smoothies, 100 Fr; Grafik and Simplex give the same Ecke.
### Three repetition exercises, day 43, 11:07-11:26: 05-3 rearranging (3 of 3), 34-1 explain (2 of 2), 04-2 guess (3 of 3)
- 05-3: x = (k + ½)λl/d: ·d, :(λl), −½ gives k = xd/(λl) − ½; for d: ·d, :x gives d = (k + ½)λl/x. Take off from outside to inside: plus with minus, times with divided.
- 34-1: Wendepunkt (logistisch): f = G/2, Wachstumsgeschwindigkeit maximal. Wachstumskonstante k: how fast the Bestand gets near to the Schranke.
- 04-2: Donner 7 s after the Blitz: 340·7 = 2,38 km (3 s are about 1 km; light is there at once). WLAN 2,4 GHz: λ = c/f = 12,5 cm; high Frequenz = short wave; Hindernisse disturb mostly waves shorter than themselves. Ultraschall 5 cm deep, 1540 m/s, there and back: 0,10/1540 = 65 µs.
- 01-2 guess (3 of 3): Uhrpendel 0,3 m: T = 1,10 s; Foucault-Pendel 67 m: 16,42 s. Mass does not matter; 4 times the length doubles T.
### 49-1 guess (3 of 3), "What do you still know?" 5/5, review 5/5, block exam (16/16), day 44, 09:00-09:50 (trainer still open)
- Schreinerei: x Tische, y Stühle: x + y ≤ 48 (Stück), 2x + y ≤ 73 (Bretter), z = 90x + 80y. Subtract: x = 25, y = 23, z = 4090 Fr. (other Ecken 3285 and 3840). 61 Stück, 85 Bretter, 70/60 Fr.: (24|37), 3900. 62, 89, 80/70: (27|35), 4610.
- Exam: z = 5x + 7y, x + y ≤ 9, x + 2y ≤ 12: (6|3), 51. x ≤ 4, y ≤ 8, z = 3x + 4y: 44. x + y = 5, x + 3y = 7: (4|1).
- Maschinen A, B, C: x₁ + 2x₂ ≤ 170, x₁ + x₂ ≤ 150, 3x₂ ≤ 180, z = 300x₁ + 500x₂: (130|20), z = 49 000; Maschine C: 180 − 60 = 120 h free. With z = 300x₁ + 300x₂ the whole Kante (130|20) to (150|0) is optimal. Simplex step y_A = 20 + y_B − x₂, x₁ = 150 − y_B − x₂, y_C = 180 − 3x₂: x₂ may grow to 20 (smallest of 20, 150, 60).
- z = 10 + 3x − s₁, s₂ = 4 + x − s₁, y = 2 + 2x − s₁: nothing brakes x: unbeschränkt. Minimise 2x + 3y = maximise −2x − 3y. Kantorowitsch did not invent the Simplex-Verfahren (Dantzig, 1947).
- x to grow, y stays 0: 3x + y ≤ 36, 4x + 2y ≤ 32, x + 3y ≤ 6: 12, 8, 6: up to 6.
- Reviews: Vorwiderstand limits the Einschaltstrom, because the empty Kondensator acts like a Kurzschluss. To take a Heliumkern apart you need as much energy as was set free when it was formed.
### Two rounds of repetition, day 44, 09:51-10:43 (all right: review 5/5, 08-4, 39-1, 28-1, 10-3, 07-2, 10-4)
- Review: beschränkt S 200, B₀ 50, k 0,3: B(t) = 200 − 150e^(−0,3t). Logistisch: Zuwachs at G/4 and 3G/4 is equal (same product, curve symmetric to the Wendepunkt). Massendefekt = Zp + Nn − m; helium 0,049/6,696 = 0,73 %; 1 Proton + 2 Neutronen: 5,023 − 5,008 = 0,015 (10⁻²⁷ kg).
- 08-4 graphs: area under the v-t-Graph = change of the Ort (Δs = v·Δt), under the time axis it goes back: v = 0, −2, 4 for 2 s each: s = 0, −4, 4. a = slope in v-t; constant v: a = 0 (not "stands still"). Ball s = 10t − 5t²: v = 10 − 10t; at the top v = 0, but a is not zero.
- 39-1 explain: Standardfehler = typical deviation of p̂ from the true p, √(p̂(1 − p̂)/n) (SE = "standard error"), p̂ 0,5, n 100: 0,05. Vertrauensintervall [p_u; p_o]: computed from the Stichprobe, should cover the true p with the chosen Niveau.
- 28-1 trainer: y' = y, y(0) = 5: y(1) = 5e. y'' = −2, y(0) = −5, y'(0) = −1: y = −x² − x − 5.
- 10-3 proof: O_n for x²: factor out 1/n³, Summenformel n(n+1)(2n+1)/6, shorten, split 1/3 + 1/(2n) + 1/(6n²), n to infinity: 1/3. For x: (n+1)/(2n) = 1/2 + 1/(2n), to 1/2. The Untersummen go to the same value, so the Integral exists. ∫ from −2 to −1 of (6x² − 8x): F = 2x³ − 4x², −6 − (−32) = 26; C falls away.
- 07-2: m₁v₁ − m₂v₂ = (m₁+m₂)u (head-on): v₁ = ((m₁+m₂)u + m₂v₂)/m₁; v₂ = (m₁v₁ − (m₁+m₂)u)/m₂ (divide by −m₂, signs turn).
- 10-4 trainer: (3,−2,5)·(−3,−1,−2) = −17. r (2,−1,0), F (10,4,0): M_z = 2·4 − (−1)·10 = 18 Nm. (−1,0,−1) × (2,−4,−2) = (−4, −4, 4).
### Four repetition exercises, day 44, 10:44-11:17 (all right: 08-1 guess, 15-1 explain, 07-3 vector route, 07-1 proof)
- 08-1: W = v₀²·sin 2β/g: 16 m/s 50° 25,7 m; 14 m/s 20° 12,8 m; 10 m/s 60° 8,8 m. Farthest at 45°; 30° and 60° land equally far.
- 15-1: Jahresarbeitszahl JAZ = over one year measured ratio of heat given off to Strom used. Leistungszahl (COP) = Nutzwärme / electrical energy used.
- 07-3: carts that stick: p = m₁v₁ + m₂v₂ per component, divided by the whole mass = common velocity. 2 kg (0,3) and 2 kg (−2,2): p (−4,10), v (−1; 2,5). 2 kg (−1,−2) and 2 kg (3,2): p (4,0), v (1,0). Schiefer Stoss: p₂' = p₁ + p₂ − p₁': (3,3) + (0,−2) − (4,−1) = (−1,2); with 2 kg: (−0,5; 1).
- 07-1 proof: v₁ − u₁ = u₂ − v₂ holds only for equal masses; v₁ − v₂ = u₁ − u₂ is wrong, the direction turns round. With v₁ − v₂ = u₂ − u₁ and the Impulssatz you find u₁, u₂ without a quadratic equation.
### 49-1 trainer (3 of 3; block 49-1 complete) and "What do you still know?" 5/5, day 45, 09:01-09:15
- Corner of x + y = 12 and x + 3y = 18: subtract: 2y = 6, (9|3). Quotientenregel: x grows, y stays 0: x + y ≤ 7, 4x + 2y ≤ 36, 3x + 3y ≤ 18: 7, 9, 6: at most 6.
- Maximise 3x + 5y with x + y ≤ 3, x + 2y ≤ 4: optimum (2|1), z = 11 (other corners: (3|0) 9, (0|2) 10).
- 39-1: 0 defekt of 100: the true part may be small but greater than 0 (exact upper limit about 0,036). Standardfehler greatest at p̂ = 0,5. n 400, k 80: SE 0,02, lower limit 0,2 − 1,96·0,02 = 0,1608. n 100, p̂ 0,2: SE 0,04. Wald-Intervall from k = 50 (and n − k ≥ 50).
