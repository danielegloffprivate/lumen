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
