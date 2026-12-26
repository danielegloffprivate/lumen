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
