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
