# Physik (what I know from Lumen)
## B1 Die sieben SI-Basisgrössen
t s, l m, m kg, I A, T K, n mol, I_v cd. Everything else derived (N, J, C, V). Mechanics = m, kg, s. Charge = current*time.
kg only base unit with prefix; prefixes go on gram. Capital symbols = persons. Lux = illuminance, cd = the source.
Since 20 May 2019 fixed by constants: s Cs-133 frequency 9 192 631 770 Hz, m c=299 792 458 m/s (needs the s), kg h=6.626e-34 Js, A e=1.602e-19 C, K k_B, mol N_A, cd K_cd 683 lm/W. g is not exact, depends on place.
## B2 Abgeleitete Einheiten, Vorsätze, Umrechnen
mega M 1e6, kilo k 1e3, milli m 1e-3, micro 1e-6, nano n 1e-9, pico p 1e-12. One prefix only, space before unit, no plural, mass prefix on gram.
T = t + 273.15 (differences equal in K and °C). km/h : 3.6 = m/s. 1 l = 1e-3 m3. 1 m2 = 10 000 cm2. 1 g/cm3 = 1000 kg/m3. m = density*V.
p = F/A (Pa = N/m2 = kg m-1 s-2). N = kg m s-2, J = kg m2 s-2, W = J/s = kg m2 s-3, Hz = s-1, C = A s, V = W/A = kg m2 s-3 A-1, Ohm = V/A = ... A-2, Bq = s-1 decays per s. Gray (energy dose) and Sievert (harm) = J/kg = m2 s-2.
Q = I*t. W = U*Q (battery V * Ah = Wh). kWh price. s = v*t. Rain: V = A*h with h in metres, 1 m3 = 1000 l (50 m2, 10 mm: 0.5 m3 = 500 l). Torque in N m, not J.
## B3 Vorsätze: Piko bis Tera
da 1e1, h 1e2, k 1e3, M 1e6, G 1e9, T 1e12; d 1e-1, c 1e-2, m 1e-3, µ 1e-6, n 1e-9, p 1e-12. Convert: old power / new power. Smaller unit = bigger number. Area factor squared, volume factor cubed. Put units without prefix into formulas.
R = U/I. Field strength E = U/d (V/m). Number of electrons N = Q/e, e = 1.60e-19 C. 1 year = 3.15e7 s.
## B4 Exponentialschreibweise
a*10^n, 1<=a<10. Multiply: front numbers times, exponents plus; divide: exponents minus; (10^n)^m = 10^(nm); 10^0=1. Bigger front number = smaller exponent. Riddles 0.06 nF = 6*10^x µF: write both sides as powers, set exponents equal. Doubling: d = d0*2^n, 2^10 is about 1000.
### More from B1-B4 (completed from the screens)
- B1: a derived quantity is put together from base quantities (speed = length/time, m/s). I is the quantity sign, A the unit sign: I = 3 A. The old kilogram was a metal cylinder in Paris; a constant is the same everywhere and does not wear out. A metre = way of light in 1/299 792 458 s. N_A says how many particles are in one mol. Rounded values (3.00e8) are only approximations.
- B2: base units of temperature differences: 20 to 50 °C = 30 K. 20 m/s = 72 km/h. A stamp 300 N on 0.005 m2 presses with 60 000 Pa; double area = half pressure. Wood 0.6 g/cm3 = 600 kg/m3, aluminium 2700 kg/m3 = 2.7 g/cm3, cork 0.2 g/cm3. Power = work/time (600 J in 3 s = 200 W). V * A = W; Ohm * A = V. Gray = energy per kg, Sievert also counts how harmful the radiation is. Becquerel after Henri Becquerel, discoverer of radioactivity. 5 V and 2000 mAh: 10 Wh. Cost = kWh * price.
- B3: check by feeling: unit gets smaller, number gets bigger. 5 ms = 5e6 ns. 5 cm3 = 5e-6 m3. 1 m2 = 1e6 mm2 = 100 dm2. 6 V / 0.05 A = 120 Ohm. 200 V over 5 mm = 40 000 V/m.
- B4: comma to the left n places: +n, to the right: -n. Negative exponent does not make the number negative, 10^-1 = 1/10. Compare numbers: exponent first. Light of a star 20 years: 20*3.15e7 s*3e5 km/s = 1.89e14 km; one light year is about 1e13 km. Electrons per second = I*t/e.
## B5 Logarithmus, e und ln
- log_b(c) asks "b to which power gives c?" log10(1000)=3, log2(8)=3, log4(64)=3, log2(1/8)=-3. It is the inverse of raising to a power. Numbers between 0 and 1: negative log. log(1)=0. Only of positive numbers.
- e = 2.71828... Euler's number, base of growth and decay. ln = log with base e. ln(e^4)=4, ln 1 = 0.
- Power rule ln(b^x) = x ln b. Solve b^x = c: x = ln c / ln b (divide, not subtract). Proof base change: a^y = x, take ln.
- Method: first get the power alone (subtract, divide), then ln on both sides, then solve: 2e^(4x)+5=25 -> x = ln10/4 (not ln(10/4)). e^(x-2)=5 -> x=ln5+2.
- ln a - ln b = ln(a/b); ln a + ln b = ln(a b).
- Growth by 8 % = factor 1.08; doubling time x = ln2/ln1.08 = 9.0. Factor b in every time T: N = N0 b^(t/T), t = T ln(N/N0)/ln b. k-fold after doublings: n = ln k/ln 2, time = n*doubling time. With B = A e^(kt): doubling t = ln2/k (k double, time half).
- Half-life T1/2: after each one half of what was left. Number of half-lives n = ln(rest)/ln 0.5; 1/8 = 3, 1/16 = 4. Cs-137 30 years, I-131 8 days, C-14 5730 years (60 % left: 0.737 half-lives = 4220 years).
- Decay law N = N0 e^(-lambda t), N0 nuclei at start; ln(N/N0) = -lambda t; lambda = ln2/T1/2 (T=10 h: 0.0693 per h).
## B6 Vektoren: Pfeile, Komponenten, Betrag
- Scalar: number + unit (temperature, time, mass, energy). Vector: also direction (velocity, force, acceleration).
- Components = end minus start per coordinate. Same vector = same length, parallel, same orientation; the starting place does not matter.
- Sum: hang arrows together, add components. -a = opposite vector (Gegenvektor), all signs change; a-b = a+(-b); a+(-a) = null vector (length 0, no direction).
- Magnitude |v| = sqrt(vx2+vy2(+vz2)) (Pythagoras). |k a| = |k| |a|, negative k turns the direction.
- Angle to horizontal: tan(beta) = |vy|/|vx| (opposite leg/adjacent leg), beta = tan^-1(...), calculator on DEG, drop the minus. If only magnitude and vx known: first |vy| = sqrt(v2-vx2).
- Wind: velocity over ground = velocity in air + wind (vector sum), e.g. 3 and 4 perpendicular give 5 m/s. Add magnitudes only for the same direction. Triangle inequality: |sum| lies between difference and sum of the lengths.
## B7 Vom Mittelwert zum Momentanwert: Grenzwert (scenes 1-4 so far)
- Mean speed = whole distance/whole time (10 km in 6 min = 100 km/h); says nothing about single places.
- Secant = straight line through two points of the graph; slope delta s/delta t = difference quotient = mean rate of change = mean speed.
- Make delta t smaller (s=t^2 at t=1: 3, 2.1, 2.01, 2.001 -> 2): the secant turns into the tangent, whose slope is the instantaneous value.
### B7 rest (scenes 5-13 were played but only partly noted; from the last questions and the summary)
- Delta = change of: Dt = t1-t0, Ds = s(t1)-s(t0). Difference quotient Ds/Dt = mean rate of change = slope of the secant. For Dt->0 (t1 moves to t0) secant becomes tangent; the limit is the derivative (Ableitung, Differentialquotient) ds/dt = lim Ds/Dt = instantaneous speed. Never insert Dt = 0; look where the quotients go.
- ds/dt is no ordinary fraction: d cannot be cancelled. Notation by Leibniz (17th century, tangent problem); Newton (instantaneous speed) writes s with a dot, still used in mechanics.
- For s = a t^2: v(t0) = 2 a t0 (s=4t^2, t=3: 24 m/s; s=0.5t^2: v=t). With time span h: (a(t0+h)^2 - a t0^2)/h = 2 a t0 + a h (3t^2 at 2: 12+3h), then h->0. (t0+h)^2 = t0^2+2 t0 h+h^2.
- Mean 78 km/h: the car may have been faster than 80 at places.
- lim = Limes (limit). Dt -> 0 read "Delta t goes towards zero". Dt=0 would give 0/0, no value. Quotient of t^2 is t1+t0 -> 2 t0. Straight s-t graph: secant and tangent have the same slope.
- Vectors (B6): |a| = "Betrag von a", letter without arrow also means the length. Column vector: x part on top, y part below.
## B8 Ort und Geschwindigkeit: Skalar und Vektor
- Kinematics basics. Position vector (Ortsvektor) r: arrow from origin O to the point (never the reverse); components = coordinates (origin as reference). x east, y north; west/south negative.
- Vector AB = rB - rA (goal minus start). Displacement Dr = r(t+Dt)-r(t), the chord between two points of the path (Bahn). Mean velocity = Dr/Dt (vector, direction of Dr). Instantaneous velocity v(t) = lim Dr/Dt = dr/dt, direction of the tangent to the path.
- Speed (Tempo) v = |v| = sqrt(vx2+vy2+vz2), scalar. v with bar = mean value. Car on a roundabout with constant 50 km/h: velocity not constant, direction changes.
- Straight motion: r(t) = r0 + t*v (start value counts). Time to goal: difference / matching component, check with the other component.
- Average speed = total distance / total time. Equal distances: slow part lasts longer and counts more (25 km at 50 + 25 km at 100: 66.7 km/h). Mean of the two speeds only when both parts last equally long.
- 1 m/s = 3.6 km/h.
- Round trip: displacement 0 (also mean velocity = null vector), distance (Strecke) not. 300 m east, 100 m back in 200 s: |mean velocity| 1 m/s, average speed 2 m/s.
- Bike computer measures time per wheel turn: also a mean value, but time so short that it is nearly the instantaneous one.
- Displacement = ∫ v dt (add up many small pieces v*dt; back cancels), distance s = ∫ |v| dt (nothing cancels: 10 s at 3 m/s there and back = 60 m).
- Instantaneous velocity always tangential to the path; on a circle perpendicular to the radius (stone, string breaks: flies along the tangent). Position vector turns although its length stays. Scalar = number + unit, no direction.
- s-t diagram: slope = velocity; steeper = faster (height says nothing). Falling line: v negative = moving back (not braking); straight line = constant v.
- Curved line: slope changes; shrink Dt. Derivative rules: t^2 -> 2t, t^2/2 -> t, 2t -> 2, number alone falls away. s=t^2+2t: v=2t+2. s=t^2-6t+10: v=0 at t=3 s, there the motion turns round.
- SI unit of velocity m/s (km/h is not SI). 18 km/h = 5 m/s; 7.5 m/s = 27 km/h; compare only in the same unit.
- A velocity holds only relative to a reference frame (Bezugssystem): walking forward in the train 80+4, backward 80-4 km/h over ground. First same unit.
- Ferry: velocity over ground = through water + current, components added: (2,3)+(4,-1) = (6,2), speed sqrt40 = 6.32 m/s. Perpendicular: Pythagoras (8 and 6: 10). Time across uses only the cross component: 120 m / 4 m/s = 30 s, drift = current*time = 90 m.
## B9 Beschleunigung: mittlere und momentane, Skalar und Vektor
- Acceleration = change of velocity per time, m/s^2 (1 m/s more each second). Mean a = Dv/Dt = (v2-v1)/(t2-t1) = slope in the v-t diagram. Dv = a*t; new v = v0 + a t (6 m/s, 3 m/s2, 4 s: 18 m/s).
- As vector: mean a = (v(t2)-v(t1))/(t2-t1); draw both v from the same point, Dv goes from tip to tip, a points in direction of Dv. Braking = arrow Dv backwards. Also a change of direction is an acceleration (roundabout, carousel).
- Instantaneous a = lim Dv/Dt = dv/dt = d^2r/dt^2 (second derivative of position). Magnitude a = sqrt(ax2+ay2).
- Centripetal acceleration in uniform circular motion a_Z = v^2/r = omega^2 r, points inward, perpendicular to v. omega = angular velocity = swept angle per time, 1/s. Faster and tighter circle = bigger.
- Force: F = m a (vectors), only mentioned.
- Always after minus before: 14 m/s to 0 in 3 s: -4.67 m/s2; 20 to 8 in 3 s: -4. Braking = a against v. Same sign of a and v: speed grows; different signs: speed falls. Minus alone is not "braking" (backwards faster: v and a both negative).
- 0 to 100 km/h (27.8 m/s) in 5.0 s: 5.6 m/s2. km/h per second = m/s2 * 3.6. ICE about 0.5 m/s2; free fall g about 9.81 m/s2. Convert to m/s first (144 km/h = 40 m/s at 0.5: 80 s).
- Circle with constant speed: only direction changes, a perpendicular to v, towards the centre: Zentripetalbeschleunigung a_Z = v^2/r (20 m/s, 80 m: 5; 30 m/s, 150 m: 6 m/s2). Do not forget the square.
- Quarter curve (4,0) -> (0,4) m/s in 2 s: Dv = (-4,4), mean a = (-2,2), size 2.83 m/s2 although speed is the same. Turn round 5 east -> 5 west: Dv = -10 m/s.
- Position derived once = velocity, twice = acceleration. Mean and instantaneous a are equal only when a is constant; real start: strong first, so a at the beginning is above the mean.
- a parallel to v: faster; antiparallel: slower, same direction; perpendicular: only the direction changes; oblique: both (front-left = faster + turns left).
- v-t diagram: slope = acceleration; horizontal line: a = 0, the car goes on with the same speed (does not stand still). Curved: shrink Dt (v=t^2+t at 2: 5.1, 5.01, 5.001 -> 5).
- Derivative of v gives a: t^2 -> 2t, t^2/2 -> t, t -> 1, number falls away. v=t^2-6t+15: a=2t-6. a = 0 can go with speed not 0 (v=t^2-8t+20 at t=4: a=0, v=4).
## B10 Grössen, Einheiten und Dimensionen
- Quantity value G = {G}*[G]: number value {G} (pure number) times unit [G]. U = 9 V: {U} = 9, [U] = V.
- Add/subtract only quantities of the same kind and in the same unit (2 km + 300 m = 2300 m); multiply/divide all (6 m : 3 s = 2 m/s). Treat units like factors, carry them along (F = m*a as example of a quantity equation).
- 1 km/h = 1000 m/3600 s = 1/3.6 m/s. Powers: factor is raised too: 1 km2 = (1000 m)^2 = 1e6 m2.
- Dimension dim Q = which base dimensions a quantity is built of. Signs: T time, L length, M mass, I current, Theta temperature, N amount of substance, J luminous intensity. dim v = L T^-1. General: dim Q = product of powers of the seven (T^alpha L^beta M^gamma ...), notation in the ISQ. Used to check a formula.
- (B10 scenes 1-8 of 14 done, scene 9 only read) 600 m in 5 min = 2 m/s = 7.2 km/h. Exponent acts on number and unit: (3 m)^2 = 9 m2, (4 s)^-1 = 0.25 s^-1. 1 m3 = 1e6 cm3, 1 cm3 = 1e-6 m3; 0.02 m3 = 20 000 cm3. Rain 8 mm on 75 m2 = 0.6 m3 = 600 l.
- Light: s = v*t with t in seconds (300 000 km/s): 8 min = 144 million km; 8 years = 7.57e13 km.
- F = m*a: 12 kg, 3 m/s2: 36 N; a = F/m (50 N, 25 kg: 2 m/s2); mass in kg (400 g = 0.4 kg). First calculate with letters, put numbers with units in at the end.
- ISQ = international system of quantities, 7 base dimensions ("Grössensystem siebten Grades"). T is time, NOT temperature (Theta). dim: velocity L T^-1, force M L T^-2, work M L^2 T^-2, area/time L^2 T^-1, density M L^-3, frequency T^-1, Theta T^-1 = how fast something warms up. Period = time (T).
- Radius, height, wavelength all L. Same dimension is not the same kind: torque and energy both M L^2 T^-2 but different things.
- (rest of B10, scenes 9-14) Dimension check: both sides of an equation must have the same dimension, else the formula is surely wrong, in any units (s = v*t^2 wrong: L vs L T). Pure numbers like 1/2 or 2 have no dimension and don't count (so the check doesn't find a wrong number). a has L T^-2; v^2 = 2*a*s fits.
- sin, exp, log only of dimensionless quantities (pure numbers): sin(pi/2)=1 ok, sin(3 m) no, exp(t/T) ok.
- Dimensionless = all exponents zero, e.g. ratio of two lengths (0.1 m : 4 m = 0.025), percent = 0.01. Shares of shares: multiply (0.6*0.25 = 15 %).
- Zahlenwertgleichung ("Weg in km = Zeit in h mal Tempo in km/h"): only numbers go in, only valid with the prescribed units. Grössengleichung (F = m a, s = v t): valid in any unit.
- Coherent derived unit: comes from base units without a number factor (1 N = 1 kg m/s2, m/s2). km/h, km/s, m/min are not coherent to m and s.
- 1 mm rain = 1 litre per m2. One light year is about 10^13 km. (B10 exercise)
## B11 Signifikante Stellen
- Count from the first digit that is not zero; leading zeros never count, zeros between digits and at the end after the comma do: 0.009876 -> 4, 0.0450 -> 3, 0.00708 -> 3. Rounding to 2: 0.04738 -> 0.047, 0.06352 -> 0.064.
- 9 876 000 is ambiguous (4 to 7). Clear with power of ten (the power itself never counts): 9.876e6 = 4; 60 with 2 digits = 6.0e1. Or other unit: 5 km to the metre = 5.000 km. Don't replace omitted digits by zeros.
- Add/subtract: only decimal places (Nachkommastellen) count, the value with the fewest decides: 12.4+3.256 -> 15.7; 105 g + 0.32 g = 105 g.
- Multiply/divide: as many significant digits as the factor with the fewest: 3.21*2.4 = 7.7; 36.5/15 = 2.4. Round only at the very end, intermediate results keep at least one digit more.
- Exact numbers (counts, fixed constants) don't limit: 3 boards * 1.234 m = 3.702 m. Measured values do.
- More digits of pi don't help; calculating never makes a measurement more exact. r = 17.5 cm +- 0.1: U = (110 +- 1) cm or 1.10 m. d = 24 cm: U = 75 cm.
- Bracket in data sheets: 5.0314(12) g = (5.0314 +- 0.0012) g; 2.456(7) m = +-0.007: uncertainty in the last digits. GUM = international rules: round the uncertainty to at most 2 significant digits, the value to the same decimal place (7.38462, 0.0523 -> 7.385 +- 0.052). No uncertainty given: rounded to the last digit (4512 = between 4511.5 and 4512.5).
- Repeat B3: prefixes for multiples have capital letters except da, h, k.
## B12 Abschätzen wie Fermi
- Fermi-Problem = question where almost all data are missing at the start. Enrico Fermi estimated the explosive force of the Trinity test with bits of paper before the instruments were read. Estimating is not guessing: step by step, with reasons.
- Method: 1 split into sub-problems you know more about; 2 write down and justify every assumption (so each can be checked and improved); 3 estimate each; 4 combine; 5 give a rounded result (about 100, not 93.75).
- Piano tuners in Chicago: demand / supply. 3 million people / 2 per household = 1.5 million households, every 20th has a piano, tuned once a year = 75 000. One tuner 40 weeks*5 days*8 h = 1600 h, 2 h per tuning = 800 a year. 75 000/800 = 94, about 100. Tuning takes twice as long -> twice as many tuners.
- Works although rough: errors mostly not systematic, once too high, once too low, they often cancel.
- 1 year = 525 600 min, about half a million. 15 breaths/min in 40 years: about 315 million. Heart 70/min: 36.8 million a year. Toothpaste Chicago 2.7e6*0.8*2*1 g = 4.3 t a day. Share of the day = share of life: 90 min/1440 min = 0.0625, in 40 years 2.5 years; 8 h sleep = 1/3.
- Bounds (Schranken): smallest plausible values give the lower, largest the upper bound (every 40th: 47, every 10th: 188). For a fraction: upper bound = large numerator, small denominator.
- Estimate enough: order of magnitude, plausibility, missing data. Exact needed: e.g. dose of a strong medicine.
- Estimate = check of the exact result: a difference of a factor 10 nearly surely means a calculation mistake (shifted comma): check the way again. Estimate FIRST, else the exact result influences the estimate and it is no independent check. The estimate also shows how exact the calculation must be and which effects count (particle at 90 % of the speed of light: theory of relativity needed, important near the speed of light).
## B13 Exakt rechnen mit Messwerten (mostly the same as B11)
- Count: 0.03050 -> 4, 1.30 -> 3, 0.052 -> 2, 0.0007 -> 1. 45 000 ambiguous. 45 km exact to 100 m = 45.0 km; 3000 m pretends to be exact to the metre.
- 28*pi = 88 (pi exact); 8.5*12.25 = 1.0e2 cm2; density 25.5 g/3.0 cm3 = 8.5 g/cm3; 12.00+1.234 = 13.23; 9.8+0.45 = 10.3; 48.6+5.482 = 54.1.
- Exact: 2, pi, 1/2 in E = 1/2 m v^2, scale 5:1, counts. Times an exact number: number of significant digits stays: 1.35 m*2 = 2.70 m; 6*2.35 = 14.1 m.
- Circumference U = 2 pi r = pi d. Wheel: rolls one circumference per turn; turns per second = v/U (d 0.60 m, 18 km/h = 5 m/s: 5/1.885 = 2.65 per s, 159 per min). Bigger wheel, same speed: fewer turns.
- Ring at distance h round a ball/tank: longer by 2 pi h, radius falls away (5 cm: 0.31 m; 1 m: 6.28 m).
- Round as late as possible; needed 3 digits -> go on with at least 4 (2.718). Rounding every step piles up rounding errors. Rundungsstelle = last digit still written.
## B14 Bewegungsarten und ihre Diagrammformen
- t on the horizontal axis, s, v or a upwards. ALWAYS look at the axis first: horizontal line in s-t = at rest; horizontal line in v-t (not zero) = constant speed.
- At rest (Ruhe): s-t horizontal, v = 0 and a = 0 (lines on the time axis).
- Uniform (gleichförmig): v constant on a straight way, a = 0; s-t straight line, steeper = faster, slope = v; v-t horizontal above the axis. Backwards uniform: s-t falls from upper left to lower right, v-t horizontal below the axis, a = 0.
- Two s-t lines cross: same place at the same time; equally fast only with the same slope.
- Uniformly accelerated (gleichmässig beschleunigt): a constant, a-t horizontal (above axis if positive), v-t straight line (steeper = bigger a), s-t parabola getting steeper (s ~ t^2). E.g. free fall. With start velocity v0: v-t line starts at v0 on the v axis. Bus starting: v-t curved = not uniform acceleration.
- Read numbers: s-t: start place s0 at t=0, v = (s2-s1)/(t2-t1) (10 m to 18 m in 4 s: 2 m/s, s = 10+2t; 20 to 8 in 4 s: -3). Subtract the start place. v-t: start velocity at t=0, slope = a (12 to 8 m/s in 8 s: -0.5 m/s2).
- From rest: s = 1/2 a t^2 + s0. s0 = 4 m, 10 m after 2 s: 6 m = 1/2 a 4 -> a = 3 m/s2. Double time = four times the way (6 m, 24 m).
- (B14 rest) Way grows with the SQUARE of time from rest: 3x time = 9x way (5 m in 2 s -> 45 m in 6 s). Parabola from 3 m to 35 m in 4 s: 32 = 1/2 a 16, a = 4.
- s-t parabola getting flatter until horizontal = braking to a stop, v-t falling line ending at 0. s-t curve falling and getting steeper: v negative and becoming faster (backwards).
- Parallel v-t lines = same acceleration; v0 only shifts the line up; the speed difference stays the same.
- Negative constant a = horizontal a-t line below the axis. Real car start: a strong first, then weaker: v-t curved, steep first, then flatter = ungleichmässig beschleunigt.
- Position is not the way covered: 8 m forward, 5 m back: way 13 m, position 3 m from start. The graph of the way covered never falls.
- a-t line on the time axis: rest OR uniform motion; only sure that v doesn't change.
- Spickzettel: uniform forward: s-t rising line, v-t horizontal above axis, a-t on the axis. Uniformly accelerated from rest: s-t parabola, v-t rising line through the origin, a-t horizontal above the axis.
## B15 Steigung und Fläche: Werte aus Diagrammen ablesen
- Slope triangle (Steigungsdreieck): change upwards / change to the right, always "later minus earlier". s-t: slope Ds/Dt = velocity (2 m to 5 m in 6 s: 0.5 m/s; 20 m to 12 m from t=1 to 5 s: -2 m/s). v-t: slope Dv/Dt = acceleration (2 to 5 m/s in 6 s: 0.5 m/s2). Sign stays. Height difference alone says nothing, divide by the time. Secant = average.
- Start place s0 = value at t=0. Line through (2 s, 11 m), (5 s, 20 m): v=3, back 2 s: 11-6 = 5 m. s = s0 + v t.
- Area under the v-t graph = way covered. Constant v: rectangle s = v*t. From rest: triangle s = 1/2 * t * v_end (4 s, 6 m/s: 12 m). Standing: area 0. Several parts: add the areas. v_end = 2s/t (24 m in 6 s: 8 m/s, mean speed only 4).
- With start speed: trapezium = rectangle + triangle (3 to 8 m/s in 4 s: 12+10 = 22 m) = mean speed (v1+v2)/2 * t (only for uniform change). Also when v falls (12 to 4 in 4 s: 32 m).
- Area below the time axis counts negative for the distance from the start, positive for the way driven (4 s at 3, 3 s at -2: 6 m from start, 18 m driven). v from -2 to 2 in 4 s: -2+2 = 0, back at the start.
- Unit of an area = unit y-axis * unit x-axis (m/s*s = m; m/s2*s = m/s), unit of a slope = y unit / x unit.
- Start, drive, brake: triangle + rectangle + triangle (4 s to 10 m/s, 10 s, 2 s to 0: 20+100+10 = 130 m).
- Only a known, from rest: v = a t, s = 1/2 a t^2 (a=4, 3 s: 18 m; 5 s: 50 m); only the time is squared. km/h first : 3.6 (0 to 90 km/h = 25 m/s in 5 s: 5 m/s2).
- Backwards from way to speed: mean = s/t, lies in the middle between start and end speed: start 10, 78 m in 6 s: mean 13, end 16, a = 1.
- Area under the a-t graph = change of velocity Dv = a*Dt (not the way), below the axis negative; start speed counts too (5 + 2*4 - 3*3 = 4 m/s). a = 0: v stays.
- Curved s-t: tangent (touches in one point) slope = instantaneous speed: tangent through (3 s, 9 m), (5 s, 21 m): 6 m/s. Secant (two points) = mean speed in the interval, not the speed at an end point. Curved v-t: count the little boxes under the curve; exactly with an integral.
## B16 Träge und schwere Masse
- Träge Masse m_t = F/a: how strongly a body resists a change of its motion (glider without friction: F and a are proportional, F/a constant; 1 N: 2 m/s2 -> 3 N: 6 m/s2). Same force, smaller a = bigger inertial mass (half the a = double m). Predict: a = F/m, F = m*a (12 N, 1.5 m/s2: 8 kg; 0.8 N/0.4 = 2 kg, for 1.5 m/s2 needs 3 N).
- Schwere Masse m_s = F_G/g: how strongly gravity pulls at a body; no motion needed, hang it still on a Kraftmesser (19.62 N / 9.81 = 2 kg). Every experiment with a change of motion measures the inertia.
- Experiments show m_s = m_t = m (Äquivalenz): inertial mass can be found with the scale; twice as heavy = twice as inert. Unit kg, SI base unit.
- Ortsfaktor g = newtons on each kilogram: Earth 9.81 N/kg, Moon 1.62, Mars 3.71, Venus 8.87. Gewichtskraft F_G = m*g, in N (Moon: 10 kg 16.2 N, Earth 98.1 N; 40.5 N on the Moon = 25 kg = 245.3 N on Earth). Moon pulls about 1/6.
- Mass = property of ONE body, same everywhere, independent of place and speed in classical mechanics (Erhaltungsgrösse). Gewichtskraft = interaction (Wechselwirkung) between two bodies, depends on the place.
- Mass in kg: Waage. Gewichtskraft in N: Kraftmesser. Balkenwaage works with the Hebelgesetz F1*l1 = F2*l2 (force times arm length), compares masses; equal arms: equal masses; g cancels, so it shows the same on the Moon, the Kraftmesser less. Unequal arms 10 cm/25 cm: 5 kg left needs 2 kg right (longer arm needs less).
- B12 words: Schranke = result with the smallest/largest plausible values of all parts; exakte Rechnung = detailed, with given or measured data, precise result.
- (review B10) (5 s)^-1 = 0.2 s^-1: the power acts on number and unit. Light 300 000 km/s: 144 million km in 8 min.
## B17 Mit der Dichte rechnen
- Dichte rho (Greek letter) = m/V, mass per volume. m = rho*V, V = m/rho (check: more mass needs more room, m on top). Iron cube 10 cm: V = (0.1 m)^3 = 0.001 m3, 7.874 kg; edge doubled = volume and mass 2^3 = 8 times. 540 g/200 cm3 = 2.7 g/cm3. Oil 0.8 g/cm3, 600 g: 750 cm3. Volume of a ring = water it displaces (verdrängt).
- 1 g/cm3 = 1000 kg/m3 (1 m3 = 1 000 000 cm3; a million g = 1000 kg). SI unit kg/m3. Back: divide by 1000. Make units fit first (wood 0.7 g/cm3 = 700 kg/m3, 0.3 m3: 210 kg).
- Property of the substance (Stoffeigenschaft): does not depend on size or shape; half a piece has the same density.
- Values kg/m3: air 1.29, lithium 534, water 1000, concrete 2400, aluminium 2700, iron 7874, silver 10 500, mercury 13 595, wood 200-1200. Same volume: masses in the ratio of the densities (mercury/iron 1.73).
- Homogen = same density everywhere; only then m = rho*V with one value. Otherwise add up small pieces: m = ∫ rho dV. Stone with holes: rho_rock*V is too big.
- m over V diagram for one substance: straight line through zero, slope = density ((40 cm3, 100 g): 2.5).
- Density smaller than water: floats (schwimmt); bigger: sinks; equal: hovers (schwebt). Density decides, not mass.
- Air in a room: length*width*height*1.29 (5x4x2.5 m = 50 m3: 64.5 kg). Pool 80 m3 water = 80 t.
- Heating: most substances expand, mass stays, density falls in the same ratio (3x volume: 1/3). Exception water, Dichteanomalie: between 0 and 4 °C it gets denser when heated (volume smaller). Density depends on temperature and pressure, strongly for gases (easy to compress; to 1/4 volume: 4x density); air on a mountain is thinner because the pressure is lower.
- (review B6) Diagonal distance in space sqrt(x2+y2+z2) (80, 40, 10 m: 90 m); longer than the longest part, shorter than the sum.
- (review B7) Cancelling by Dt is allowed because every term on top contains Dt and Dt is not zero yet. (review B8) speed computer: mean value over a very short time, almost the instantaneous value.
- (B14 words) Bewegungsdiagramm = graph of place, velocity or acceleration as a function of time; v0 = velocity at t = 0.
## B18 Elektrische Ladung und Stromrichtung
- Two kinds of charge Q: positive, negative. Like charges repel, unlike attract. Repelling: both charged, same sign. A attracts B, B repels C, C positive: A negative.
- Proton +e, electron -e. Elementarladung e = 1.602*10^-19 C = smallest free charge. Unit coulomb C; 1 C = about 6.24*10^18 elementary charges. Free particles only carry whole multiples of e.
- Charge of a particle Q = (n_p - n_e)*e (8 p, 10 e: -2e; 16 p with -2e: 18 electrons). Neutral = equally many + and -.
- Rubbing (Reibung): only electrons change place, from one body to the other. Takes electrons = negative (balloon, plastic rod), gives = positive (hair, wool cloth); then they attract.
- Ladungserhaltung: in a closed system the total charge stays the same, no new charge arises (balloon -4000e, pullover +4000e; +500e takes 800 electrons: -300e).
- n electrons too many: Q = -n*e (too few: +n*e); 3*10^13: -4.8 µC. Backwards n = Q/e (2.403*10^-18 C: 15).
- Metal: positive Metall-Ionen (fixed, only vibrate, the frame) + free electrons (Elektronengas). Without voltage the electrons move without order: no current. With voltage also in one common direction: electric current = moving charge.
- Stromstärke I = DQ/Dt, ampere: 1 A = 1 C per second. Slope of the Q-t line (1 to 7 C in 3 s: 2 A; -2 to 10 C in 4 s: 3 A). Q horizontal: no current; Q falls: I negative = charge flows away (9 to 1 C in 4 s: -2 A). DQ = I*Dt (6 C, -1.5 A, 3 s: 1.5 C).
- Electrons per second N = I*t/e, first mA to A (80 mA = 0.08 A: 5*10^17; 160 mA: 10^18; 2*10^18 per s = 320 mA).
- Technische Stromrichtung = direction of positive charge: outside the source from plus to minus. Fixed before electrons were known, and kept. Electrons flow the opposite way: leave the battery at the minus pole, minus to plus.
- Charge is the basis of electricity: current, Coulomb force, magnetic fields build on it.
- (B18 workshop) From a Q-t graph draw the I-t graph: for each phase I = slope DQ/Dt (3 to 11 C in 2 s: 4 A; flat: 0; 4 to 2 C in 2 s: -1 A).
- (review B8) s = t^2-6t+10: v = 2t-6, zero at t = 3 s, there the motion turns round. (s = t^2+2t at t=1: 4 m/s.) (review B9) Braking: a and v have different signs; both minus = faster backwards. Turning round from 5 m/s east to 5 m/s west: Dv = -10 m/s.
- (review B3) Hair 14 cm per year = 4.4 nm/s. An atom is about 0.1 nm big. 1 mm rain = 1 litre per m2.
- (B13 words) Messunsicherheit = possible range of error of a measured value, e.g. +-1 mm. Fehlerfortpflanzung = the uncertainties of the input values are passed on through the calculation into the result.
## B19 Stromstärke: Ladung pro Zeit
- I = charge per time through the cross-section (Leiterquerschnitt) of a conductor. Constant current: I = Q/t, Q = I*t, t = Q/I. Unit ampere (André-Marie Ampère), SI base unit; 1 A = 1 C/s; coulomb is derived: 1 C = 1 A*s. 6 C in 3 s: 2 A; 45 C in 30 s: 1.5 A; 24 C at 0.4 A: 60 s. Phone charging about 2 A, lightning over 100 000 A.
- Changing current: instantaneous value I(t) = dQ/dt = derivative (Q = 3t^2: I = 6t, at 2 s 12 A). Q/t only for constant current.
- Convert first: 1 A = 1000 mA, 1 min = 60 s, 1 h = 3600 s, 1000 ms = 1 s. 40 mA for 3 min: 0.04*180 = 7.2 C. 36 C at 20 mA: 1800 s = 30 min.
- Amperemeter (Strommesser): in series (in Reihe) with the device, the whole current must pass through it. Start with the largest range (Messbereich), then smaller step by step, else overload. More than 25 mA through the body counts as life-threatening.
- I-t diagram: area under the graph = charge that flowed, also when I changes. 3 A for 4 s (12 C) then falling evenly to 0 in 2 s (triangle 2*3/2 = 3 C): 15 C.
- Q-t diagram: slope = current, I = DQ/Dt (3 to 11 C in 4 s: 2 A); the change counts, not the end value. Horizontal I = 0, falling I negative (12 to 3 C in 6 s: -1.5 A).
- Back: DQ = I*Dt, add phase by phase, don't forget the start value (5 C; 2 A 4 s; -3 A 2 s: 7 C). Time: t = (Q - Q0)/I (2 to 14 C with 3 A: 4 s; 10 to 4 C with -2 A: 3 s).
- Ampere since 2019 fixed by the exact elementary charge e = 1.602176634*10^-19 A s (charge of an electron without sign): fixes how many elementary charges per second are 1 A, 1/e = 6.2*10^18. Before (1948-2019) by the force between two parallel conductors: 2*10^-7 N per metre at 1 m distance.
- Number of electrons N = Q/e = I*t/e: 1 mA 6.2*10^15 per s, 10 mA 6.2*10^16; 1 µA = a millionth of an ampere; 250 mA for 4 s: 6.25*10^18. Half the current, twice the time: same number. Back Q = N*e (5*10^18 per s: 0.8 A).
- No branching: current the same everywhere, before and after the lamp; the lamp uses up no charge. Branch (Knoten): I = I1 + I2; what flows in flows out (1.5 A, one branch 0.4 A: other 1.1 A).
- (B19) 1 A = 1 000 000 µA. Arrows in the circuit plan: technical direction, plus to minus = direction positive charge would move; electrons in the cable opposite (electrons left: current arrow right).
- (B19 trainer) 20 mA for 9 s: Q = 0.18 C, N = 1.12*10^18 = 1123.47 Billiarden (Billiarde = 10^15).
## B20 Die vier Kenngrössen einer Welle
- Schwingungsdauer T = time for one full oscillation (s). Frequenz f = oscillations per second, hertz (Hz). f = 1/T, T = 1/f (T 2 s: 0.5 Hz; 4 ms: 250 Hz; 15 oscillations in 6 s: T 0.4 s, f 2.5 Hz).
- Elongation y = momentary displacement (Auslenkung) of an oscillating particle. Amplitude y_max (A) = biggest displacement, from the middle line to the crest, not trough to crest (14 cm trough to crest: 7 cm).
- Wellenlänge lambda = smallest distance of two points in the same state of oscillation (same displacement and same direction of motion), crest to crest, m. Ausbreitungsgeschwindigkeit v (Phasengeschwindigkeit) = speed with which a state of oscillation travels, m/s.
- y-x diagram = photo, snapshot of all particles: crest distance = lambda. y-t diagram = one particle at a fixed place over time: crest distance = T.
- Curve in y-t: s(t) = A*sin(2 pi t/T) (between -5 and 5 cm, crests 2 s apart: A 5 cm, T 2 s). Sinus = angle function, makes the crest-trough form.
- v = lambda*f = lambda/T: in one T the wave moves on by one lambda. Holds for every wave (water, sound, rope). 4 m, 0.5 Hz: 2 m/s; 0.8 m, 15 Hz: 12 m/s; same lambda, double T: half as fast.
- Light in a medium: lambda' = lambda0/n (lambda0 = wavelength in vacuum, n = Brechzahl of the medium, no unit), f stays the same; 600 nm/1.5 = 400 nm; light is slower there, crests closer together.
- Wellengleichung (harmonic wave): y = y_max*sin[2 pi (t/T - x/lambda)] = displacement at place x at time t.
- Kammerton a has 440 Hz, in air wavelength just under 78 cm.
- m/s to km/h: times 3.6 (3600 s per h, 1000 m per km), back divide (36 km/h = 10 m/s). Crests 12 m apart, one every 5 s: 2.4 m/s = 8.6 km/h.
- Amplitude is not in v = lambda*f: higher waves are not faster.
- lambda = v/f, f = v/lambda. Sound in air 343 m/s: 440 Hz 0.78 m; 250 Hz 1.37 m; 20 kHz 17 mm. In the same medium v is constant: lambda and f inversely proportional (3x f: 1/3 lambda); higher tone = shorter wave.
- Kreisfrequenz omega = 2 pi f = 2 pi v/lambda, lambda = 2 pi v/omega (100 Hz: 628 s^-1; 1000 s^-1 at 343 m/s: 2.16 m).
- kHz 10^3, MHz 10^6, GHz 10^9 Hz. Radio runs at the speed of light 3*10^8 m/s: 100 MHz 3 m; 2.4 GHz 12.5 cm; lowest frequency = longest wave.
- Change of medium: f stays (the source sets the beat), lambda changes like v. f = v1/lambda1, then lambda2 = v2/f. Sound in water about 1484 m/s: 0.50 m in air (686 Hz) becomes 2.16 m.
- Light: c = lambda*f, c0 = 3*10^8 m/s in vacuum. 500 nm (green) 6*10^14 Hz; 1000 nm (infrared) 3*10^14; 400 nm (violet) 7.5*10^14.
- Visible light: violet (about 380 nm) to red (about 780 nm); all colours equally fast in vacuum: shorter wavelength = higher frequency (blue shorter and higher f than orange).
- Brechzahl n = how many times slower light is in the medium: f stays, v and lambda both divided by n. Water n 1.33: 500 nm becomes 376 nm; glass n 1.5: 2*10^8 m/s. Back into air: lambda bigger again, f same.
- (B18 words) gleichnamig = both + or both - (repel); ungleichnamig = one +, one - (attract). The sign ≈ = value is rounded, not exact.
- (B20 exam/exercise) lambda ~ 1/f in one medium. T = lambda/v (solve: times T, then divide by v). 600 nm light: 5*10^14 Hz; 16 Hz in water 92.75 m.
- (B20 trainer) f = 340 m/s : 1 m = 340 Hz; air 350 m/s, 0.5 m -> 700 Hz; water 1420 m/s: 2.03 m.
- (B8 exercise, day 7) s(t) = 2t^2+t+1: Ds/Dt at t = 2 gets 13, ... 9.2, limit 9 m/s; v(t) = derivative of s = 4t+1. s = t^2+t+1: v = 2t+1, at 2 s 5 m/s. Secant = mean, tangent = momentary velocity.
## B21 Längswelle oder Querwelle?
- Compare two directions: where the particles swing and where the wave runs. Transversalwelle = Querwelle (also Schubwelle, Scherwelle): swinging senkrecht (at right angles) to the direction of propagation (Ausbreitungsrichtung). Longitudinalwelle = Längswelle (Druckwelle): swinging parallel to it, to and fro.
- Transversal: rope, plucked guitar string (string up and down, wave along it), La-Ola in the stadium, people crouching one after another, light and other electromagnetic waves, S-waves. Longitudinal: sound, push through a row of people shoulder to shoulder, P-waves.
- Sound: membrane pushes air to and fro; Verdichtungen (overpressure, Überdruck) and Verdünnungen (underpressure, Unterdruck) travel. In gases and liquids sound is only longitudinal (whale song going north: water particles swing north-south).
- In every wave the particles swing around their rest position (Ruhelage) and stay; only the disturbance (Störung) and with it the energy travels, no matter (Stoff). Cork stays about where it was.
- Surface waves on water = mixed form (Mischform) of both: up and down and also a bit to and fro.
- Polarisation: only transversal waves can be polarised (light: the swinging can lie in any direction at right angles to propagation; a longitudinal wave has only one possible direction). Linear polarisiert = one fixed direction; zirkular = direction turns evenly. Polarisationsfilter for light.
- Light needs no medium, runs through vacuum (Sun to us); sound, rope and earthquake waves need a substance that swings (impact on the Moon: seen, not heard).
- Earthquake: P-waves (longitudinal) arrive first, then S-waves (transversal); in the same solid medium longitudinal waves are faster. 210 km, 6 and 3.5 km/s: 35 s and 60 s, difference 25 s.
- (B6 words) Spaltenvektor = vector as a column of its components: x-part on top, y-part below; short also (a_x, a_y).
## B22 Proportional, linear, Potenz: Graphen lesen
- Quotiententest: y/x the same for all pairs = proportional (oil 0.8/1 = 2.4/3 = 0.8 t/m3). x = 2, 3, 5 with y = 7, 10.5, 17.5: 3.5 each; equal steps in y are not enough. Real values scatter (0.79, 0.81): näherungsweise (approximately) proportional.
- Other way round: volume per mass = spezifisches Volumen (5 m3 / 4.5 t = 1.11 m3/t).
- Graph: straight line through the zero point = Ursprungsgerade; slope Dy/Dx = Proportionalitätsfaktor (mass over volume: density). Slope triangle gives the same everywhere. Through (6|15): 2.5, at x = 10 y = 25. Double x, double y.
- Circle: circumference/diameter = pi always, circumference proportional to diameter.
- Floating: smaller density than the liquid floats. 1 g/cm3 = 1 t/m3. Ice 0.92: floats in water, sinks in oil (0.8). Stone 15 g/6 cm3 = 2.5 sinks.
- Line with a base (Sockel): spring 6 cm without weight, 12 cm with 3: slope (y2-y1)/(x2-x1) = 2 cm per weight; linear, not proportional, only the changes are proportional. Only a line through the origin shows proportionality. Taxi 8 Fr. + 4 Fr./km: slope 4, start 8. (2|11),(6|23): slope 3. Start value: go back with the slope (candle 17 cm at 2 h, 11 cm at 6 h: -1.5 cm/h, start 20 cm).
- Quadratic: kinetic energy (Bewegungsenergie) against speed = parabola, r = 2: speed x2 -> energy x4, x3 -> x9, x5 -> x25. Back with the root: 8 J at 3 m/s, 200 J = 25x -> 5x speed = 15 m/s.
- Umgekehrt proportional: product x*y constant, graph = Hyperbel, r = -1; falls, comes near the axis, never through the origin (no dividing by zero). 60 km/h*3 h = 90*2 = 180 km; 45 km/h: 4 h. 6 pumps 10 h, 4 pumps 15 h.
- Potenzfunktion f(x) = a*x^r: r = 1 line through origin, 2 parabola, -1 hyperbola, 1/n roots (sqrt x = x^(1/2), third root x^(1/3)), 0 horizontal line f = a.
- One rule: x times k -> y times k^r (a does not matter). r = 5, double: 32x; r = -2, double: 1/4; r = 4, triple: 81x. For big x the smaller positive exponent grows slower.
- Even exponent: symmetric to the y-axis ((-2)^4 = 16); odd exponent: symmetric to the origin (-2x^5).
- a stretches in height; minus mirrors at the x-axis (-x^2 opens downwards, vertex stays in the origin); nothing is shifted.
- Find r from a table: double x, look at the factor of y: 2 -> r 1; 4 -> 2; 8 -> 3; about 1.4 -> 1/2; half -> -1. (1,2,4 / 3,12,48: y = 3x^2.) Triple x, y 9x: r = 2.
- a: read it at x = 1 (1^r = 1), then test with another pair. (1,2,4 / 8,4,2: y = 8x^-1; 7,28,112: y = 7x^2.)
- Same shape, all lengths times k: area k^2, volume and mass (same material) k^3. Pizza 20 -> 30 cm: 1.5^2 = 2.25x = 225 %, i.e. 125 % more. Cheese cube 2 cm 8 g -> 3 cm 27 g; statue 20 cm 1.5 kg -> 60 cm 40.5 kg.
- Steepness of a curve = derivative (Ableitung) f'(x). Parabola open upwards: left of the vertex (Scheitel) slope negative, 0 in the vertex, right positive and steeper.
- Rule: exponent comes to the front as factor, exponent minus 1: x^2 -> 2x, x^3 -> 3x^2. Factor stays (5x^3+7 -> 15x^2); a number alone falls away (only shifts the curve). f = 2x^2+4: f' = 4x, at -1: -4, at 2: 8; derivative of a parabola is a straight line. 3x^2-1 at -2: -12.
- Proportional y = m*x (m not 0) is a special case of linear.
- (B22 trainer/exercise) x times 3 with r = -1: y times 1/3. Doubled x, 8x y = kubisch (cubic), r = 3. 24 g/4 cm3 = 6 g/cm3: sinks in water. Table without x = 1 (2,4,6 / 2,8,18): r = 2, a = y/x^2 = 0.5.
- (B5 exercise, day 7) 5500 people +6 %/year to 16 500: ln3/ln1.06 = 18.9 years; C-14 85 % left: 5730*ln0.85/ln0.5 = 1340 years; paper 0.1 mm folded to 126 m: 20.3 doublings; ten doublings = about factor 1000.
## B23 Exponentielle Verläufe: Verdopplung und Halbwertszeit
- Exponential = the same factor in every equal time step (B_n+1 = B_n*b); linear = the same amount added each step (100, 108, 116). The change is proportional to the size present now, so the growth per step gets bigger.
- p percent interest: factor 1 + p/100 (3.5 % -> 1.035), n years: to the power n. 100*1.08^9 = 199.90; 250*1.04^10 = 370.06. Falling 20 % per year: factor 0.8.
- Verdopplungszeit = time until double. Count doublings: 1000 cases, every 3 days, 27 days = 9 doublings: 1000*2^9 = 512 000; 16 times = 2^4 = 4 doublings, 64 times = 6.
- Halbwertszeit = time until half; does not depend on the starting amount. After n: rest (1/2)^n: 1/2, 1/4, 1/8 = 12.5 %. Per year less and less decays, curve gets flatter, never reaches zero. 8 g, 30 years: between year 30 and 60 2 g decay.
- Formula B(t) = A*b^(t/T_b): A start value, b factor per time step T_b, exponent t/T_b = how often the factor acts. b > 1 increase, b < 1 decrease (0.9 per h: minus 10 % per h). 60*4^(9/6) = 480.
- Factor for one year from half-life T: b = 2^(-1/T): T = 10: 0.933 (6.7 % decay per year, not 5 %), T = 5: 0.871.
- Find the time: divide by N0 first, then ln: t = T*ln(N/N0)/ln b. Cs-137 (30 y), 20 % left: 69.7 y. Village +5 %, 2000 -> 3000: ln1.5/ln1.05 = 8.3 y. 12 000 -> 20 000 at 3 %: 17.3 y.
- Doubling time from the factor: T = ln2/ln b (5 %: 14.2 y; 10 %: 7.3 y). Half at factor 0.8: ln0.5/ln0.8 = 3.11 y.
- With e: B(t) = A*e^(lambda t), lambda = Wachstumskonstante, positive for growth, negative for decay; lambda = ln(b)/T_b. T2 = ln2/lambda (0.02 per year: 34.7 y); lambda double -> T2 half.
- Physics way of writing decay: N(t) = N0*e^(-lambda t), minus already written, so Zerfallskonstante lambda is positive. Derivation: N0/2 = N0 e^(-lambda T) -> 1/2 = e^(-lambda T) -> ln(1/2) = -ln2 = -lambda T -> T1/2 = ln2/lambda (0.1 per h: 6.9 h; 0.25: 2.77 h). N0 cancels.
- Rule of thumb: small growth p per step: doubling takes about 0.7/p steps (2 %: 35 y, 1 %: 70 y; double in 14 y: 5 %).
- In the long run exponential growth overtakes every line and every power (1.01^x beats x^10).
- Reading a graph without start value: 30 at 2 h, 240 at 8 h: 8 times = 3 doublings in 6 h -> 2 h; back to 0 h: 15. Decay 80 -> 20 in 10 min: two half-lives, 5 min each. 40 mg at 3 h, 10 mg at 9 h: half-life 3 h, start 80 mg.
- (B23 exercise) After n half-lives divide by 2^n, not by 2n: 1920 nuclei, 5 days, after 20 days: 1920/2^4 = 120.
- (B15/B16 recall, day 8) Area under the time axis counts negative for the distance from the start, positive for the way. Unit of an area = axis units multiplied, unit of the slope = divided. Slope of the tangent = Momentanwert. v falls evenly 12 -> 4 m/s in 4 s: mean 8, way 32 m. Moon: beam balance shows the same, spring force meter less.
## B24 Gleichförmige Bewegung: konstantes Tempo
- Gleichförmig geradlinig = v constant in size and direction, acceleration null, dots per second equally spaced (same way added every second: 3,5,7,9 m). Forces: drive and braking forces cancel exactly (sum of forces zero); no total force on a body -> it moves uniformly. If the drive were bigger it would get faster.
- v = s/t, s = v*t, t = s/v. First change to m and s (km/h : 3.6 = m/s; 126 km/h = 35 m/s; 2 s on the phone = 70 m). 25 m/s for 4 min = 6 km.
- Rearranging: what is in the denominator, first multiply it up: a = v/t -> a*t = v -> t = v/a.
- Law with Anfangsweg s0: s = v*t + s0. v = (s - s0)/t, t = (s - s0)/v: first subtract the head start. Start before the zero point: s0 negative (s = 5t - 15 reaches 0 after 3 s).
- Average speed = total way / total time, not the mean of the speeds: 30 km at 60 and 30 km at 30 km/h: 60/1.5 = 40 km/h (longer time in the slow part counts more). 12 km at 6 and at 4 km/h: 4.8.
- Thunder: sound 340 m/s, 3 s after the flash = about 1 km.
- s-t diagram: straight line, slope = v (steeper = faster), crossing with the s-axis = Anfangsweg s0 (says nothing about speed). Falling line: v negative, drives back. v-t diagram: horizontal line.
- From two points: v = Ds/Dt, then s0 = s1 - v*t1 (4 s 30 m, 9 s 50 m: v = 4, s0 = 14 m).
- Meeting: write a law for each, minus for the one driving towards zero (s_B = 1000 - 25t), set equal, solve t, put t into one law for the place, test with the other. 15t = 1000 - 25t: 25 s, 375 m. Overtaking: 11t = 90 + 5t: 15 s, 165 m.
- v-t: way = rectangle area; below the time axis negative for the distance from the start, positive for the way driven (6 s at 5, 4 s at -2: 22 m away, 38 m driven).
- (B24 exercise) s = s0 + v*t: t = (s - s0)/v; s0 = s - v*t. Undo from outside to inside: plus with minus, times with divide. Meeting head-on: t = distance/(vA + vB) from the set-equal equation (592 m, 9 and 28 m/s: 16 s, at 144 m).
- (B11 repeated, day 8) GUM steps in order: measure and find the uncertainty; round the uncertainty to at most 2 significant figures; round the value to the same decimal place; give the result with uncertainty.
## B25 Gleichmässig beschleunigte Bewegung
- Gleichmässig beschleunigt = a constant: in equal times the speed changes by the same amount (3,5,7,9 m/s; not 0,1,4,9; 5,5,5,5 is gleichförmig). Cause: constant resultant force gives constant acceleration; no resultant force: v stays the same. Free fall = falling without air resistance, a = g = 9.81 m/s^2.
- Speed: v = a t + v0 (v0 = Anfangsgeschwindigkeit; from rest v = a t, a = v/t). Way: s = 1/2 a t^2 + v0 t + s0 (what you would do without gas + what the acceleration adds + Anfangsweg). 6 m/s, 2 m/s2, 4 s: 16+24 = 40 m.
- From rest s = 1/2 a t^2: only the time is squared; 2x time = 4x way, 4x time = 16x. a = 2s/t^2 (20 m in 4 s: 2.5). t = sqrt(2s/a) (times 2, divide by a, root; only the positive result): 50 m, a=4: 5 s. Falling 20 m: 2.02 s; 1.5 s falling: 11 m, 3 s: 44 m.
- a with start speed: subtract v0*t from the way, rest = 1/2 a t^2 (5 m/s, 4 s, 44 m: rest 24, a = 3).
- Choosing the formula: what is given, wanted, missing? From rest, a missing: s = 1/2 v t (1/2 from the mean speed). t missing: s = v^2/(2a), v = sqrt(2as). Time: t = (v - v0)/a, only the difference counts (0->12 takes as long as 20->32).
- Without time with start speed: v^2 = v0^2 + 2as. Derivation: solve v = v0 + a t for t = (v-v0)/a, put into s = v0 t + 1/2 a t^2, times 2a, multiply out: 2as = v^2 - v0^2. Add the squares, root at the very end: v0 = 6, 2as = 64: sqrt(100) = 10, NOT 6+8. 5 m/s, 24 m, 3 m/s2: 13 m/s.
- Braking: a points against the direction of travel, therefore minus: v = v0 - a t, s = v0 t - 1/2 a t^2 (20 m/s, 3 s, 4 m/s2: 42 m). Even braking is also gleichmässig beschleunigt. Standstill v = 0: t = v0/a (30 m/s, 1.5: 20 s). a = Dv/Dt after minus before: 25 -> 10 in 5 s: -3.
- Bremsweg to standstill = starting backwards: s = v^2/(2a). Reaktionsweg = v * t_R (not braked yet). Anhalteweg = v t_R + v^2/(2a). 54 km/h = 15 m/s, 1 s, 5 m/s2: 15 + 22.5 = 37.5 m; 72 km/h, 8 m/s2: 20+25 = 45 m. Double speed: Reaktionsweg x2, Bremsweg x4 (8+8 -> 16+32 = 48).
- v-t: slanting line, slope = a, area = way (triangle 1/2*t*v; with start speed rectangle v0 t + triangle 1/2 a t^2). s-t: branch of a parabola, slope = v. Area under a-t = change of v (add the start speed).
- Derive: s = 2t^2+3t+1 -> v = 4t+3 -> a = 4 (t^2 -> 2t, t -> 1, number falls away).
- Ball thrown up (g about 10): s = 20t - 5t^2, v = 20 - 10t; at the top v = 0 (after 2 s), afterwards v negative; a is -10 m/s2 all the time, also at the top.
## B26 Gleichförmige Kreisbewegung: T, f, omega, v und a
- Gleichförmig = radius and size of the speed stay constant, only the direction changes. Umlaufdauer T (s) = time for one round. Frequenz f = N/t = 1/T, unit hertz, 1 Hz = 1/s (40 rounds in 8 s: 5 Hz, T = 0.2 s; 18 rounds in 45 s: T = 2.5 s, not 0.4).
- Winkelgeschwindigkeit (Kreisfrequenz) omega = angle per time = 2pi/T = 2pi*f, unit 1/s. Angle in Bogenmass: a full round 360 degrees = 2pi, has no unit; never use degrees for omega. T = 10 s: 0.628 1/s. U/min: first divide by 60 to get f (1200 U/min = 20 Hz, omega 125.7; 30 U/min: 3.14).
- Bahngeschwindigkeit v = 2pi r/T = 2pi r f = omega*r (circumference per round time). All points of a disc have the same T and omega; double radius = double v. omega = v/r, T = 2pi/omega (12 m/s, r 24 m: 0.5 1/s, 12.6 s). r in metres; for the Earth km and h allowed: Central Europe r 4300 km, 24 h: 1126 km/h; at the equator faster because the circle is bigger with the same T.
- Why accelerated although the tempo is the same: direction of v changes all the time, a change of velocity is an acceleration. Zentripetalbeschleunigung (Radialbeschleunigung) points to the centre: a = v^2/r = omega^2*r = 4pi^2 r/T^2. (6 m/s, r 12 m: 3 m/s2; omega 5, r 0.4: 10.) Same v, half radius: double a. Same omega, double radius: double a. omega x3: a x9; half T: a x4. No mass in it: child and adult the same.
- T from a: T = sqrt(4pi^2 r/a) (r 2 m, a 9.81: 2.84 s).
- Wheel: per turn it goes pi*d; f = v/(pi d); times 60 = turns per minute (70 cm, 5.5 m/s: 150). Double tempo: T halved.
- How many times g: a/9.81 (salad spinner 600 U/min, r 0.1 m: 395 m/s2 = 40 g; centrifuge 3000 U/min, 0.1 m: 1006 g). Watch out: diameter given -> halve it.
- Direction: v lies tangential to the path (radius turned 90 degrees in the turning direction), a perpendicular to it, to the centre. Clockwise, sitting right: v down, a to the left. Anticlockwise, right: v up; at the top: v left.
- Zentripetalkraft (Radialkraft) to the centre keeps the body on the circle; without it the body flies straight on tangentially. F_r = m*v^2/r = 4pi^2 m r/T^2 (mass times acceleration). 1000 kg, 15 m/s, r 45: 5000 N; 30 kg, 5 m, 10 s: 59 N. Half radius (same v): F x2; T doubled: F a quarter.
- (B19 recall, day 9) Current through the body counts as life-threatening above 25 mA (40 mA dangerous, 5 mA not). B17: water warmed from 1 to 3 °C gets smaller and denser.
## B27 Die Kraft als Vektor
- Kraft is a vector: Angriffspunkt (where the arrow starts), Richtung, Betrag (length of the arrow, proportional). Unit newton, 1 N = 1 kg m/s^2. Massstab: length = force / (N per cm): 1 cm = 20 N: 60 N is 3 cm; 4.2 cm at 15 N/cm = 63 N.
- Resultierende = one force that replaces all single forces with the same effect = vector sum. Same direction: add (60+90 = 150 N). Opposite: subtract, direction of the bigger one; with more than two first add all to the right, all to the left, then the difference (125 right, 150 left: 25 N left).
- Perpendicular: Pythagoras, F = sqrt(F1^2+F2^2) (60, 80: 100 N; 50, 120: 130 N); backwards sqrt(25^2-7^2) = 24 N. Any angle: Kräfteparallelogramm, both arrows from the same point, the diagonal is the resultant; also used backwards to split a force into two parts.
- The resultant lies between |F1-F2| (180 degrees) and F1+F2 (0 degrees); 5 and 8 N: 3 to 13 N. Range 6 to 20 N: forces 13 and 7.
- Grid/components: put the foot of the second arrow at the tip of the first, add components: (2,1)+(3,-1) = (5,0). Betrag = sqrt(x^2+y^2) times the N per box.
- Gewichtskraft F_G = m*g, g = 9.81 m/s2 (mass in kg, weight in N, not the same); m = F_G/g. 850 g: 8.34 N. Rope for 500 N carries about 51 kg. Normfallbeschleunigung g_n = 9.80665 m/s2; 1 kp (Kilopond) = weight of 1 kg at g_n = 9.80665 N (old spring balances).
- Kräftegleichgewicht: vector sum of all forces is zero, the motion does not change; forces do act (box on table: weight down, table force up, same size). Lamp 3 kg on two vertical cables: 14.72 N each.
- Wirkungslinie = straight line through the force arrow, lengthened both ways. On a rigid body the Angriffspunkt may be moved along the line, not across. Two equal opposite forces on the same line: no turning; on two different parallel lines: the body turns although the sum is zero.
- Three components (x,y,z), z up: weight 30 N = (0,0,-30) N; Auftrieb (buoyancy) A = (0,0,A). Balloon 20 N weight, 26 N Auftrieb: (0,0,6) N.
- Missing force so that a ring rests: add the known ones, turn all signs: (4,1)+(-1,3) = (3,4) -> F3 = (-3,-4), 5 boxes. Check: all arrows in a row end at the start.
## B28 Die drei Newton-Axiome
- 1. Axiom, Trägheitsprinzip: without a resultant force a body stays at rest or moves uniformly in a straight line (puck, space probe; no drive needed). Holds only in Inertialsysteme = reference systems that are not accelerated themselves (ball in a starting train rolls backwards: not one). Phone slides forward when the car brakes: it keeps its tempo. It is the special case of the 2. Axiom: F_res = 0 -> a = 0.
- 2. Axiom, Aktionsprinzip: F_res = m*a; a = F/m, m = F/a. 600 N on 80 kg: 7.5. Force and mass both doubled: a the same. First form the resultant (push minus friction): 200-50 = 150 N on 50 kg: 3 m/s2. Needed push = m*a + friction (40 kg, 1.5, 70 N: 130 N). Only tempo given: a = Dv/Dt first, km/h : 3.6 (1400 kg, 0-90 km/h in 10 s: 3500 N).
- Only äussere Kräfte count; innere Kräfte (pushing the dashboard from inside) don't change the motion of the whole system.
- a points in the direction of the resultant force, not of v. Force parallel to the motion changes only the tempo, perpendicular only the direction (curve, same tempo), slanting both. Components: add, Betrag by Pythagoras, divide by m ((3,4) N, 0.5 kg: 10). To keep at rest: third force with both signs turned.
- 3. Axiom, Wechselwirkungsprinzip (actio = reactio): if A acts on B, B acts on A with an equally big, opposite force. They act on different bodies, so they do NOT cancel. Pair: swap the roles (branch pulls apple, apple pulls branch; earth pulls book, book pulls earth). Weight and table force on the book are a Kräftegleichgewicht on the same body, no pair. Anna 50 kg pushes Ben 100 kg with 80 N: both feel 80 N, a = 1.6 and 0.8.
- Feste Rolle: load at rest or lifted at constant tempo: rope force = weight.
- Lift (up positive): F_S - m g = m a -> F_S = m(g+a). 6 kg, 1.5 up: 67.86 N; constant tempo: F_S = mg. Rope force smaller than weight: a points down.
- Free fall: m a = m g, mass cancels, a = g for all bodies without air resistance (heavier: more force but also more Trägheit).
- Bewegungsgleichung: x with two dots = a = second derivative of place. Put the force into m x'' = F, all on one side. Fall: m x'' + m g = 0. Spring F = -D x (D in N/m, pulls back, grows with the Auslenkung x): m x'' + D x = 0. D 40, x 0.1 m, 0.5 kg: 4 N, a = 8.
- Principia 1687 by Newton: he only wrote force proportional to change of motion; F = m a comes from Hermann, Euler, d'Alembert.
- Impuls p = m*v. General 2. Axiom F = dp/dt; with constant mass F = m a. Rocket loses mass: use dp/dt. Aufprall: F = m*Dv/Dt (50 kg, 15 m/s, 0.1 s: 7500 N; three times the time: a third, 2500 N). Ball 0.4 kg, 20 m/s, 0.05 s: 160 N.
## B29 Sinus, Kosinus und das Zerlegen von Kräften
- Right-angled triangle: Hypotenuse = longest side, opposite the right angle. The two others are Katheten: Ankathete touches the angle alpha, Gegenkathete lies opposite it. Changing to the other acute angle swaps An- and Gegenkathete; Hypotenuse stays. Ramp: slanting surface = Hypotenuse, back wall = Gegenkathete, ground = Ankathete of the Neigungswinkel.
- sin a = Gegenkathete/Hypotenuse, cos a = Ankathete/Hypotenuse, tan a = Gegenkathete/Ankathete. Hypotenuse always below, so sin and cos of acute angles lie between 0 and 1 (1.25 = fraction upside down). Sides 5, 12, 13, a opposite 5: cos = 12/13 = 0.923. 3 m wall, 5 m surface: sin 0.6.
- Turned round: Gegenkathete = Hyp*sin a, Ankathete = Hyp*cos a. Board 3 m, 20 deg: 1.03 m high, 2.82 m ground. Ladder 5 m, 70 deg: 4.70 m high.
- Angle from the ratio: sin^-1, cos^-1, tan^-1 (SHIFT or 2nd). sin a = 0.6: 36.9 deg. Ramp 4 m long, 0.5 m high: 7.2 deg.
- Calculator on DEG for degrees. RAD = Bogenmass, full circle 2 pi = about 6.28 instead of 360; pi/4 = 45 deg. sin 30 = -0.988 shows: RAD is on.
- By heart: sin 0 = 0, sin 30 = 0.5, sin 90 = 1; cos 0 = 1, cos 60 = 0.5, cos 90 = 0. cos a = sin(90 deg - a). sin^2 a + cos^2 a = 1.
- Kräftezerlegung: replace one force by two partial forces with the same effect (Kräfteparallelogramm backwards); added as vectors they give the original again. Part AT the angle = F cos a, part OPPOSITE the angle = F sin a. Angle to the ground: horizontal = F cos, vertical = F sin. Trap: angle measured to the vertical wall: sin and cos change places (vertical = F cos b, horizontal = F sin b; 50 N, 35 deg to the wall: horizontal 28.7 N).
- Examples: 60 N at 60 deg: horizontal 30 N; 80 N at 25 deg: 72.5 N. Horizontal part wanted 100 N at 40 deg: F = 100/cos 40 = 130.5 N (you always pull harder than the horizontal part).
- Check with Pythagoras: F = sqrt(F_par^2 + F_perp^2): 6 and 8 give 10; 15 and 20 give 25 (not 35).
- Velocity: components = Katheten, magnitude = Hypotenuse. v_y = sqrt(v^2 - v_x^2) (13 and 5: 12); flying down: minus in front, to the left: v_x minus. Angle to the horizontal: tan b = |v_y|/|v_x|, b = tan^-1 (12/5: 67 deg; 4/4: 45 deg; v 10, v_x 6: v_y 8, 53.1 deg).
- Schiefe Ebene, angle a: weight F_G = m g is split into Hangabtriebskraft F_H = m g sin a (parallel, drives down the ramp) and m g cos a (perpendicular, presses into the ramp). Normalkraft F_N = m g cos a: equally big, points away from the ramp. The parts replace the weight, never count them in addition to it. 20 kg, 30 deg: F_H 98.1 N; 10 kg, 25 deg: 41.5 N and F_N 88.9 N; 200 N, 20 deg: 187.9 N perpendicular.
- Without friction: m a = m g sin a, mass cancels, a = g sin a (30 deg: 4.91 m/s2).
- Test sin or cos with the limit case: flat ramp 0 deg: F_H = 0 (sin), F_N = whole weight (cos). Steeper: F_H grows, F_N shrinks. 90 deg: F_H = m g, F_N = 0. Equal at 45 deg. At 30 deg F_H = half the weight; after that the share grows more slowly.
- Angle from the force: sin a = F_H/F_G, then sin^-1 (5 kg, 15 N: 17.8 deg; 10 kg, 80.36 N: 55.0 deg).
- On a grid: from the start of the weight arrow a line perpendicular to the ramp, from its tip a parallel to the ramp; they meet at the tip of the perpendicular component. Rest = weight minus that component: (0,-5) = (-2,-4) + (2,-1); lengths by Pythagoras times the scale (1 square 10 N: 44.7 N and 22.4 N).
- Lamp in the middle of a rope, both halves a below the horizontal: 2 F sin a = m g, F = m g/(2 sin a). 3 kg, 10 deg: 84.7 N (nearly 3 times the weight); 4 kg, 25 deg: 46.4 N; person 75 kg on a slackline, 19 deg: 1130 N. Flatter rope = bigger force; never quite horizontal, since a horizontal rope has no part upwards.

## B30 Gewichtskraft und Federkraft
- Gewichtskraft F_G = m g, g = 9.81 m/s2 on Earth. Mass in kg and weight force in N are different quantities, g links them. 4 kg: 39.24 N; 2 kg: 19.62 N. Backwards: m = F_G/g (29.43 N: 3 kg), g = F_G/m (2.5 kg, 60 N: 24 m/s2).
- Other planet: take its g; the mass stays the same, only the weight force changes. Mars g about 3.7 (3.71): 4 kg: 14.8 N, 180 kg: 666 N, 85 kg: 315 N. Venus g = 8.87: 50 kg: 443.5 N.
- F_G always points vertically down to the ground: lying, hanging, on a slope, rolling, thrown up (that is why the ball gets slower).
- Hookesches Gesetz: F = D * delta x. Force and change of length are proportional (3 times the force, 3 times the stretch; multiply, do not add: 4 N 5 cm, so 10 N 12.5 cm). D = Federkonstante in N/m: how many newton per metre of change of length.
- Always convert to metres first. D 50, 8 cm: 4 N; D 250, 6 cm: 15 N; D 0.02, 15 cm: 0.003 N. delta x = F/D (2 N, D 80: 0.025 m = 2.5 cm). D = F/delta x (4 N, 10 cm: 40 N/m; 9 N, 4 cm: 225; 0.003 N, 0.04 m: 0.075).
- delta x = x - x_0 = new length minus length without load, never the whole length (10 cm to 16 cm: 0.06 m; 20 to 24 cm with D 100: 4 N). New length x = F/D + x_0 (6 N, D 200, x_0 0.10 m: 0.13 m; 6 N, D 120, 15 cm: 20 cm). Without load: x_0 = x - F/D (3 N, D 50, 22 cm: 16 cm). Double force doubles delta x only, not the whole length.
- Hard spring = big D = small stretch for the same force (D 80 against 20: B stretches 4 times as far). In the diagram F over delta x, D is the slope of the line: steeper = harder.
- Direction: the spring force always points against the displacement (Auslenkung), back to the Ruhelage (position without stretch or compression): F = -D s. Pressed together upwards: force points down.
- Spring as a scale: at rest D delta x = m g. delta x = m g/D (0.5 kg, D 50: 9.8 cm; 5.5 kg, D 150: 36 cm; 0.4 kg, D 160: 2.45 cm). Mass: first F = D delta x, then m = F/g (D 40, 12 cm: 4.8 N, 0.49 kg). Three times the stretch = three times the mass.
- Hooke holds only in the elastic range (spring goes back to its old form after letting go; for stretching and compressing). Pulled too far: it stays longer, no longer linear, the law no longer holds. Table 1 N 2 cm, 2 N 4 cm, 3 N 6 cm, 4 N 11 cm: no longer valid at 4 N (would be 8 cm).
### For B27 (from the explain round)
- Nullvektor: vector with length zero. Sum of all F = Nullvektor means: the forces cancel completely (Kräftegleichgewicht), the motion does not change.

## B31 Normalkraft und Reibungskraft
- Normalkraft F_N: force of the support on the body. Kontaktkraft (without contact it is gone at once; the weight force acts without contact too). Perpendicular to the surface, points AWAY from the support (typical mistake: drawn into the support). On a slope it stands slanted: the surface counts, not the ground of the Earth.
- Horizontal, at rest: F_N = m g (4 kg: 39.24 N; 10 kg: 98.1 N). Support balances everything that presses down: crate 6 kg + parcel 2 kg: 78.48 N; book 10 N + push 5 N: 15 N. So F_N is not always the weight.
- Schiefe Ebene: F_N = m g cos a, F_H = m g sin a (parallel, down the slope). F_H is no extra force, only a component of the weight; F_N is an own contact force of the table. 4 kg, 10 deg: F_N 38.64 N, F_H 6.81 N; 15 kg, 25 deg: F_N 133.4 N. Steeper: F_H grows, F_N shrinks (0 only at 90 deg); double angle is not double F_H.
- Weight from the parts: F_G = sqrt(F_H^2 + F_N^2) (30 and 40: 50 N).
- Grid: weight (0,-10), ramp falls 1 on 3 to the right: perpendicular component (-3,-9), rest (3,-1) = F_H. Both add up to the weight. Length by Pythagoras times scale: sqrt(90) = 9.49 squares of 10 N = 94.9 N = size of F_N, which points the other way. (-2,-6): 63.2 N.
- Reibungskraft: F_R = mu * F_N, mu = Reibungszahl (no unit). First F_N, then F_R. F_G 100 N, cos a 0.8, mu 0.5: F_N 80, F_R 40 N. On a slope F_R = mu m g cos a (3 kg, 15 deg, mu 0.5: 14.2 N; 4 kg, 10 deg, mu 0.2: 7.73 N). Friction acts against the (threatening) motion: body wants to slide down: uphill; block sliding UP: downhill, together with F_H.
- mu belongs to a PAIR of surfaces (rubber on asphalt); mass, angle, g do not change it. Second equal crate on top: F_N and F_R double, mu stays.
- Measure mu: pull horizontally at constant speed, then pull = F_R, mu = F_R/F_N (2 kg, 7.85 N: 0.4; 8 kg, 19.62 N: 0.25). If it gets faster, the scale shows more than the friction.
- Two crates: F = mu (m1+m2) g, m2 = F/(mu g) - m1 (58.86 N, mu 0.3, m1 12 kg: 8 kg; sledge 5 kg, 29.43 N, mu 0.1: child 25 kg). Three times the force = three times the total mass.
- Slanted rope, constant speed: up/down sum zero: F_N + upward pull = weight (weight 60, up 15: F_N 45 N); friction = forward pull. 80 N, 18 forward, 20 up: F_N 60, mu 0.3. Pulling upwards relieves the ground (less friction), pushing slantwise down loads it (more); mu stays.
- Sliding starts only when F_H > maximal F_R. At rest friction is exactly as big as F_H (F_H 25 N, max 40 N: friction 25 N); mu F_N is only the upper limit. Limit angle: sin a = mu cos a, tan a = mu, mass cancels (mu 0.4: 21.8 deg).
- Haftreibung: surfaces do not move against each other; Gleitreibung: one slides over the other (sledge on snow, blocked wheels in full braking); Rollreibung: something rolls, much smaller (well pumped tyre deforms less: even smaller; cart instead of dragging). Maximal Haftreibung > Gleitreibung, so starting is harder than keeping on. Haft max 120 N, Gleit 90 N, push 100 N on a resting crate: it stays; once moving 100 N would be enough.
## B32 Kräfte als Pfeile: zeichnen und benennen (Freikörperbild)
- A force is fixed by Betrag, Richtung, Angriffspunkt. Arrow starts at the Angriffspunkt (where the rope grips), length = Betrag, unit N, 1 N = 1 kg m/s^2. 1 cm for 20 N: 50 N = 2.5 cm. Same size and direction but other place: differ only in the Angriffspunkt.
- Freischneiden: separate the body in thought from its surroundings, replace every influence from outside by a force. Result = Freikörperbild: drawing of ONE body with all forces that act on it from outside. Do not draw the floor: its effect would be counted twice (as body and as Normalkraft). A coordinate system is allowed.
- Normalkraft = Kontaktkraft, always perpendicular to the contact surface, away from it (also on a ramp). Without friction every contact force is perpendicular to the surface: smooth vertical wall pushes a ladder horizontally, away from the wall.
- Reibungskraft: tangential (along the surface), against the motion; crate slides left: friction right; sliding down the ramp: friction up the ramp; pushed up: friction down the ramp. F_R = mu F_N, horizontal floor F_N = m g. 5 kg, mu 0.2: 49.05 N -> 9.81 N; 8 kg, 0.25: 19.62 N. mu = F_R/F_N (24/60 = 0.4), no unit.
- Pulled slantwise up at constant speed (= equilibrium): F_N + upward part = F_G (80 N, 20 up: F_N 60 N; 120 N, 35 up: 85 N; the forward part does not count here); friction = forward part exactly.
- Federkraft F_S = D*s, s = only the lengthening against the unstretched spring, in metres (5 cm = 0.05 m). 200 N/m, 0.05 m: 10 N; s = F_S/D: 20 N, 250 N/m: 8 cm.
- Seil (also Kette, Riemen): only Zugkräfte, along the rope; cannot push, goes slack. Pendelstab = straight bar with a Gelenk (joint) at both ends, can turn there, so only forces along the bar, but Zug or Druck. Supporting a shelf from below = pushing: only the bar.
- F_G = m g, straight down; mass (kg) and weight (N) are different quantities, linked only by g. Moon g = 1.62: 2 kg weigh 3.24 N, 5 kg 8.1 N, mass stays. m = F_G/g (58.86 N: 6 kg).
- Ring at rest: add the known components, turn both signs, Pythagoras, times N per box. (3,2)+(-4,1) = (-1,3) -> F3 = (1,-3), sqrt10 = 3.16 boxes = 31.6 N. Three known: the same, (1,3)+(2,-4)+(-5,0) = (-2,-1) -> (2,1), 22.4 N.
- Only forces ON the body belong into its Freikörperbild, not those it exerts on others. Crate on floor / floor on crate = Wechselwirkungspaar: equal size, opposite, on two different bodies, always between the same two bodies. Weight and Normalkraft both act on the book: no pair (partner of F_N = force of the book on the table).
- Recipe: go round the body and ask who acts on it. First the weight, then one force for every contact: rope = Seilkraft, surface = Normalkraft, rough surface also Reibung. Roller on smooth slope with a ledge: weight + 2 contact forces. Lamp on two slanted ropes: 3. Crate on rough ramp with rope: 4. Ball in a smooth V channel: weight + 2 Normalkräfte. Barrel on ramp with rope: weight, Normalkraft, Seilkraft.
### From the recall questions
- s(t) of a runner 15 m BEFORE the zero point going in positive direction with 5 m/s: s = 5t - 15 (at zero after 3 s).
- v from v(t): v = t^2/2 + t + 3 gives a = t + 1. s = -t^2 + 6t gives v = -2t + 6: parabola in s-t gives a straight line in v-t, its slope is a.
- Pressure = force/area in m^2: 200 N on 4 cm^2 = 0.0004 m^2: 500 000 Pa.

## B33 Kräfte an der schiefen Ebene zerlegen
- Neigungswinkel a = angle between ramp and horizontal ground. Weight F_G = m g always points vertically down; tilting the ramp (10 to 40 deg) changes neither its size nor direction, only how it is split.
- Superpositionsprinzip: forces may be added and split; the two components (perpendicular to each other) together have the same effect as F_G.
- Hangabtriebskraft F_H = m g sin a: parallel to the ramp, downwards. 4 kg, 10 deg: 6.81 N; 6 kg, 15 deg: 15.23 N; 10 kg, 30 deg: 49.05 N.
- Normalkraft F_N = m g cos a: ramp pushes back perpendicular, away from the ramp; same size as the perpendicular component of F_G, opposite direction. Smaller than on flat ground, because only the part perpendicular to the plane counts; at 0 deg F_N = F_G. 4 kg, 10 deg: 38.64 N; 8 kg, 25 deg: 71.13 N. Angle: cos a = F_N/F_G (40/80: 60 deg).
- Grid: F_H lies ON the ramp, from its tip go perpendicular to the ramp to the tip of F_G. (0,-5), ramp 1 down on 2: F_H = (2,-1), rest (-2,-4). (0,-10), 1 on 3: (3,-1) and (-3,-9). Size by Pythagoras (root!) times the scale: sqrt5 = 2.24 squares: 22.4 N at 10 N, 224 N at 100 N per square. Ramp at 45 deg: (0,-6) = (3,-3) + (-3,-3), 42.43 N each. Steep ramp 2 down on 1 to the left: (0,-10): perpendicular part (4,-2) = 44.72 N.
- sin a and cos a given: no angle needed. F_G 50 N, sin 0.6, cos 0.8: F_H 30, F_N 40 N. F_G 50, cos 0.6, mu 0.3: F_N 30, F_R 9 N.
- Maximal friction F_R = mu F_N = mu m g cos a, parallel to the ramp, against F_H (upwards). 4 kg, 10 deg, mu 0.2: 7.73 N; 5 kg, 20 deg, mu 0.4: 18.44 N. mu doubled (rubber): only the maximal friction doubles, F_N and F_H stay.
- Verdict: F_H <= F_R (maximal): it stays, and the friction is exactly as big as F_H (F_H 9 N, max 14 N: friction 9 N). F_H > F_R: it slides. 5 kg, 25 deg, mu 0.3: 20.73 > 13.34, slides. 2 kg, 35 deg, mu 0.3: 11.25 - 4.82 = 6.43 N too much.
- Steeper: sin a grows, so F_H grows; cos a falls, so F_N and the possible friction fall; weight and mu stay. At some angle it slides.
- Freikörperbild of the resting block: only F_G, F_N, F_R. F_H is a component of F_G, no own force; drawing both counts the weight twice. Rope added: one new force, the Seilkraft.
- Grenzwinkel: m g sin a = mu m g cos a; divide by m g, then by cos a; sin a / cos a = tan a, so tan a = mu. Mass is gone: heavy and light blocks slide at the same angle. a = tan^-1(mu), calculator on DEG: mu 0.5: 26.6 deg; 0.3: 16.7 deg. Starts to slide at 45 deg: mu = 1.
- Steeper than the Grenzwinkel a force is left: F = m g sin a - mu m g cos a. For mu: mu = (m g sin a - F)/(m g cos a). mg 100, sin 0.6, cos 0.8, F 20: 0.5; mg 50, F 14: 0.4. Oil: smaller mu, F gets bigger.
### From recall and explain questions
- Äquivalenzpfeil <=> : read "genau dann, wenn": the left statement follows from the right one and the other way round. F_res = 0 <=> v = constant (B28).
- Freikörperbild = sketch of the freigeschnittener body with all forces the surroundings exert on it. Federkraft: force of a stretched or compressed (gestaucht) spring, D*s.
- Umlaufdauer T is the Kehrwert of f. 500 Mg instead of 500 mg: factor 10^9. 1 m^2 = 10^6 mm^2. Signs of prefixes for multiples are capital except da, h, k.
- Rearranging I = (Q-Q0)/t: times t, then plus Q0 or divide by I: Q = I t + Q0, t = (Q-Q0)/I; I = n q/t: n = I t/q.
## B34 Mechanische Arbeit: Hub-, Beschleunigungs- und Reibungsarbeit
- Arbeit W = F*s for a constant force in the direction of the way; unit joule, 1 J = 1 N*m. Backwards F = W/s, s = W/F. No way, no work (holding a bag, pushing a wall, supporting a shelf: 0, tiredness does not count).
- Force at an angle a to the way: W = F*s*cos a; only the component along the way works. 50 N, 20 m, 30 deg: 866 J, 60 deg: 500 J. Angle: cos a = W/(F*s) (4000/(500*10) = 0.8: 36.9 deg).
- Sign: a < 90 deg positive, = 90 deg zero, > 90 deg negative. Perpendicular forces do no work: weight and Normalkraft when rolling horizontally, attraction of the Earth on a satellite in a circle. Reibungskraft: 180 deg, cos = -1, negative, the body gives energy away.
- Hubarbeit W_H = F_G*h = m*g*h: only the height counts, not the length of the stairs; it then is in the body as potenzielle Energie. 20 kg, 3 m: 588.6 J. m = W/(g h), h = W/(m g) (1962 J, 25 kg: 8 m). 60 kg, 500 m: 294 kJ = 29 % of a bar with 1000 kJ; double height, double work. Percent = m g h / energy of the food. (Muscles turn only about 25 % into work, the body needs about 4 times as much.)
- Beschleunigungsarbeit W_B = F*s = m*a*s, raises the kinetic energy 1/2 m v^2. Derivation from rest: F = m a, s = v^2/(2a) (from v^2 = 2 a s), a cancels: W = 1/2 m v^2. Only the final speed counts: same car, same speed, double acceleration = same work (double force, half way). 1000 kg, 2 m/s2, 25 m: 50 000 J.
- Already moving: W_B = 1/2 m v^2 - 1/2 m v0^2; square each speed alone, never (v - v0)^2. 1000 kg 10 -> 20: 150 000 J (three times 0 -> 10). 80 kg 4 -> 7: 1320 J. Final speed: v = root(2W/m + v0^2), v0^2 under the root (W 48, m 2, v0 4: 8 m/s).
- Reibungsarbeit W_R = F_R*s = mu*F_N*s, becomes heat; horizontal floor F_N = m g. 25 kg, mu 0.4, 4 m: 392.4 J. mu = W/(s*F_N) (360 J, 6 m, 200 N: 0.3).
- Which kinds of work? Ask: higher (Hub), faster (Beschleunigung), rubbing (Reibung)? Constant tempo on a flat floor: Zugarbeit = Reibungsarbeit, all heat. Ramp with constant tempo: Hub + Reibung (900 - 620 = 280 J friction). Lift, constant tempo, no friction: only Hub.
- Energie = Zustandsgrösse (how it is now); Arbeit = Prozessgrösse (a process that transfers energy). The suitcase upstairs has energy, not work.
- Force not constant: work = area under the F-s-Diagramm. Even growth from 0 = triangle: 0 -> 10 N over 2 m: 10 J; falling 40 -> 0 over 6 m: 120 J. Steps = rectangles added: 40*3 + 10*2 = 140 J (never add forces and ways first).
- Spring: F = D*s, Spannarbeit W = 1/2 D s^2, s in metres, squared (1, 2, 3 m: 1, 4, 9 J at D = 2). D 500, 12 cm: 3.6 J. Stretch further from s1 to s2: W = 1/2 D (s2^2 - s1^2), NOT 1/2 D (s2-s1)^2, because the spring pulls already at the start (rectangle + triangle): D 200, 0.2 -> 0.5: 12 + 9 = 21 J; D 400, 0.1 -> 0.3: 16 J.
- Electrons per second (B18): number = I/e, 1.25*10^19 at 2 A.

## B35 Bewegungs-, Lage- und Spannenergie
- All energies in joule, 1 J = 1 N*m. Three kinds: Lageenergie (E_pot), Bewegungsenergie = kinetische Energie (E_kin), Spannenergie (E_Spann).
- Lageenergie E_pot = m g h = F_G*h, equal to the Hubarbeit done going up. Grows like m and like h (double mass, three times as high: 6 times). 55 kg, 10 m: 5395.5 J; 40 kg, 5 m: 1962 J; 1.5 kg, 4 m: 58.86 J.
- h is measured from a freely chosen Nullniveau: state it and keep to it; other zero level, other value, both right. Book on a shelf 1.8 m, zero = table 0.8 m: h = 1 m. m g h holds only near the surface of the Earth, because g gets smaller far away (satellite at 20 000 km: not allowed).
- 50 kg up 300 m: 147 kJ = about 25 % of a bar with 600 kJ.
- Kinetische Energie E_kin = 1/2 m v^2, v in m/s (km/h : 3.6). Speed is squared: double v = 4 times E (100 km/h against 50), half v = a quarter. 70 kg, 36 km/h: 3500 J; 18 km/h: 875 J; 60 kg, 27 km/h: 1687.5 J.
- E_kin depends on the Bezugssystem (speed is relative to something): child on the bike / traveller in the train: zero seen from the vehicle, not zero from the ground.
- Why 1/2 m v^2: W = F s, F = m a, s = v^2/(2a), a cancels. Only m and final speed count, not how fast you accelerated. But same way with double a: double force, double energy, also faster. 12 N over 3 m: 36 J (no mass needed). 25 N, 4 kg, 8 m: 200 J, v = 10 m/s.
- Without friction/air: E_pot + E_kin = constant. What is missing in E_pot is E_kin (80 J on top, 30 J left: 50 J kinetic).
- Fall from rest: m g h = 1/2 m v^2, v = root(2 g h), mass cancels. 5 m: 9.9 m/s; 10 m: 14.01; 3 m: 7.67.
- Throw straight up: h = v^2/(2g), no mass (heavy and light ball equally high); double speed = 4 times as high. 6 m/s: 1.8 m; 12 m/s: 7.34 m.
- Spannenergie E = 1/2 D s^2 = 1/2 F_E s (F_E = final force), equal to the Spannarbeit. D = F/s in N/m, s in metres. The 1/2: force grows evenly from 0 to D s, so mean force 1/2 D s times s (triangle under the line in the F-s diagram). D 3000, 3 cm: 1.35 J; D 200, 5 cm: 0.25 J; 10 N at 4 cm: D = 250 N/m; bow 120 N, 0.5 m: 30 J.
- s squared: 2x stretch = 4x, 3x = 9x, 4x = 16x energy; D counts simply. D 3 times, s half: 3/4.
- Solve: v = root(2E/m) (50 J, 4 kg: 5 m/s; take the root, don't halve); m = 2E/v^2 (54 J, 3 m/s: 12 kg); s = root(2E/D) (2 J, 400: 0.1 m; 4 J, 800: 10 cm; 4 times E = 2 times s); D = 2E/s^2 (0.09 J, 3 cm: 200 N/m).
- Spring shoots a body: 1/2 D s^2 = 1/2 m v^2, v = s*root(D/m). D 400, 5 cm, 0.04 kg: 5 m/s; D 800, 10 cm, 2 kg: 2 m/s. Double s = double v (energy 4x); 4 times the mass = half v.
- Stretch further from s1 to s2: 1/2 D s2^2 - 1/2 D s1^2 = rectangle + triangle. D 300, 0.1 -> 0.3: 6 + 6 = 12 J; D 100, 0.2 -> 0.4: 6 J; force 20 -> 40 N over 0.1 m: 2 + 1 = 3 J. The second 10 cm cost three times the first. D = 2: 1, 4, 9 J, so the third metre alone 5 J.
### From recall
- tan(beta) = |v_y|/|v_x| (Gegenkathete/Ankathete), angle to the horizontal; angle measured to the vertical: Gegenkathete is |v_x|.
- (B35 exercise/exam/trainer) v^2 = 36 -> v = 6 (root, not half). Put v squared into the numbers too: 1/2*8*5^2 = 100 J. 1000 kg at 50 km/h: about 96 kJ. Spring D 3000, 10 cm, 1 kg: 5.48 m/s; D 1000, 14 cm, 3 kg: 2.56 m/s.
- (B17 again) Solve rho = m/(pi r^2 h) for r: times r^2, divide by rho, root: r = root(m/(pi h rho)). For h: times h, divide by rho: h = m/(pi r^2 rho). Work from outside to inside.

## B36 Temperatur, Celsius- und Kelvinskala
- Temperatur = Mass für die mittlere kinetische Energie (Bewegungsenergie) der Teilchen, T ~ mean E_kin. Warmer = on average more violent motion, cooler = slower (langsamer). Only the mean: at 20 °C single particles are faster or slower, not all equal.
- Celsius scale, symbol ϑ. Historic Fixpunkte of water at Normdruck: 0 °C Gefrierpunkt, 100 °C Siedepunkt. On a mountain (less air pressure) water boils already at about 90 °C. Anders Celsius 1742: boiling 0, freezing 100; Carl von Linné turned it round 1744 (today's 30 °C was 70 there: 100 - 30).
- Kelvin scale, 19th century, William Thomson = Lord Kelvin. Absolute Temperatur T in K. A Kelvin step is as big as a Celsius step, only the Nullpunkt is different.
- T = ϑ + 273.15 K; ϑ = T - 273.15 K (often 273 roughly). 20 °C = 293.15 K, 37 = 310.15, -40 = 233.15 (also add with minus degrees); 77 K (liquid nitrogen) = -196.15 °C, 90.15 K (oxygen boils) = -183 °C, 500 K = 226.85 °C.
- Difference: same number in K and °C, mostly written in K, never add 273.15 (cancels). Delta T = end - start, cooling negative (20 -> 14: -6 K); -8 -> 17: 25 K. Backwards: after 15 K warming 8 °C: before -7; after cooling by 12 K 5 °C: before 17.
- Absoluter Nullpunkt 0 K = -273.15 °C, nothing lower, so no negative kelvin values; no limit upwards. Found by extrapolieren (extending a line beyond the measured points): V against temperature of gases at constant pressure, all lines meet there. Never measured directly.
- Ratios only in kelvin, because the Celsius zero is arbitrary (willkürlich). Multiply: to K, multiply, back. Double of 30 °C = 606.3 K = 333.15 °C; triple of 20 °C = 606.3 °C. 126.85 °C and -73.15 °C: 400/200 = 2 times.
- Tripelpunkt of water: ice, water, steam together, 273.16 K = 0.01 °C; earlier defined the kelvin. Since 2019 kelvin defined by the Boltzmann-Konstante (links temperature and energy of the particles). Celsius is now defined by the kelvin, so water melts at about 0.0025 °C and boils at about 99.984 °C.
- Gas at equal pressure: V proportional to absolute T, V2 = V1*T2/T1, always kelvin (Celsius gives nonsense, e.g. negative volume). 6 L, -33 -> 47 °C: 6*320/240 = 8 L; 3 L, 27 -> 127: 4 L; 12 L, 87 -> 27: 10 L; 7 L, 7 -> 147: 10.5 L. 20 -> 40 °C: only factor 313/293 = 1.07.
- Heat Q = c*m*Delta T (difference, so °C is fine). c = heat for 1 kg per kelvin, from the table: iron 0.45, aluminium 0.9 kJ/(kg K). 2 kg iron -10 -> 30: 40 K, 36 kJ (minus a negative = plus). 4 kg aluminium -15 -> 25: 144 kJ. Backwards Delta T = Q/(c m): 2 kg iron, -10 °C, 45 kJ: 50 K, ends at 40 °C.
### From recall and explain
- sin^2 a is short for (sin a)^2. F_parallel = part of a force parallel to ANY chosen direction, e.g. along the ramp.
- Verschiebung = displacement (goal minus start); Strecke counts every metre. Spring: new length = empty length + F/D (15 cm, 120 N/m, 6 N: 20 cm). s = a t^2: v = 2 a t. Rain 8 mm on 75 m2 = 600 l.
- f = x^2/2 - 2x + 4: f' = x - 2; -x^2 + 2x + 1: -2x + 2 (parabola -> straight line, 0 at the vertex).
- (B36 exam/trainer) After warming, asked in K: add first, then 273.15 (35 °C + 54 K: 362.15 K; 20 + 52: 345.15 K). 4 K = -269.15 °C, 3 K = -270.15 °C. 27 °C doubled: 327.15 °C; -33 °C doubled: 480.3 K = 207.15 °C. To compare 300 K with 25 °C bring both to the same scale (300 K = 26.85 °C, warmer).
- (B35 words) Mechanische Energie = ability of a body to do mechanical work because of its position or motion, in joule. Endkraft F_E = spring force at the end of the stretch, F_E = D*s (8 N at 0.2 m).
## B37 Wie misst man Temperatur? (Thermometer)
- Flüssigkeitsthermometer: Vorratsgefäss + dünne Kapillare + Skala. Liquid (gefärbter Alkohol, older: Quecksilber) sich ausdehnt when warm and rises. Both expand evenly and stay liquid in frost. Besides the electronic ones the most common type. One line per °C: read to 1 °C, estimate to 0.5 °C. Same liquid volume, thinner Kapillare: column rises higher, finer display.
- No water in it: freezes at 0 °C, expands unevenly (Anomalie below 4 °C).
- Bimetallthermometer: strip of two different metals joined; at equal warming they expand differently, the side that expands more gets longer, strip bends (Krümmung) and moves the pointer. Back at the old temperature it is straight again. Two equal metals: no bending, no display.
- Elektronisches Thermometer (e.g. Fieberthermometer): Heissleiter (NTC) = Halbleiter; warmer -> Widerstand sinks -> at constant voltage more current. Less current = colder. Sensor tiny, can be far from the display (cable or radio).
- Widerstandsthermometer: metal; its resistance rises with temperature.
- Galilei-Thermometer: glass cylinder with balls of slightly different weight, each with a temperature label. Density of the liquid changes with temperature, balls rise or sink; warmer: one after the other sinks when its temperature is reached. Read the LOWEST ball that still floats at the top (26, 24, 22 up, 20, 18 down: 22 °C).
- Gasthermometer: Quecksilbertropfen shuts in some air; gas warmer -> expands, drop moves outwards; colder -> drop moves inwards. The first thermometers of all.
- Segerkegel: ceramic cones for the Keramik-Brennofen; the tip bends over at a certain high temperature. Several cones narrow it down (1000 and 1100 bent, 1200 not: between 1100 and 1200 °C).
- Thermofarben: dyes that change colour at certain temperatures (Postkartenthermometer). Glühfarben: the hot metal itself glows; steel dunkelrot -> hellrot -> gelb (hottest).
- Feeling is subjektiv: metal rail feels colder than wood at the same temperature. Gefühlte Temperatur depends on wind, humidity, sun, clothes; the air keeps the temperature the thermometer shows.
### From recall
- Circular motion rearranged: a = w^2 r -> w = √(a/r); a = v^2/r -> r = v^2/a; a = 4 pi^2 r/T^2 -> r = a T^2/(4 pi^2).
- Pulling a sledge at constant speed: F = mu*m*g, so total mass m = F/(mu g) (29.43 N, mu 0.1: 30 kg; minus sledge 5 = child 25 kg).
## B38 Temperatur und Wärme unterscheiden
- Temperatur = Zustandsgrösse: how warm something is at one moment, in °C or K (SI-Einheit). Wärme Q = Prozessgrösse: energy that is transferred because of a temperature difference; in J. Heat exists only during a transfer: not "the coffee contains much heat" but "the coffee is hot and gives off energy as Wärme to the cooler surroundings". Temperature is never transferred. Heat is no invisible substance.
- Heat flows by itself always from the warmer to the colder system, contact is enough. Same temperature: nothing flows, no matter how heavy (1 kg stone of 40 °C on a 500 kg stone of 15 °C: from the small to the big one).
- A thermometer shows only the temperature, not heat or energy (for the energy you would also need e.g. the amount of water).
- Temperature is a measure of the mittlere kinetische Energie of the particles, an average (Durchschnitt): warmer = faster on average; it says nothing about a single particle (some in the 20 °C gas can be faster than some in the 60 °C gas). Particles do not get bigger.
- Thermische Energie = Summe der Bewegungsenergien aller Teilchen, stored in the body; depends on temperature and mass. Cup and lake at 12 °C: same average, the lake has far more particles, so far more thermal energy. Spark 1000 °C has less than a bathtub of 40 °C. Delta E_therm = Q.
- Grundgleichung Q = c*m*Delta T. c = spezifische Wärmekapazität: heat that 1 kg of a substance needs for 1 K. Water (liquid, 20 °C) 4.18 kJ/(kg K) = 4180 J/(kg K); air 1.005 kJ/(kg K) = 1005 J/(kg K). Use the difference Delta T, not the end temperature. Same formula for cooling (heat given off).
- Examples: 3 kg water, 10 K: 125 400 J; 0.25 kg 20 to 80 °C: 62 700 J; 1.5 kg 15 to 55 °C: 250 800 J; 0.4 kg tea 80 to 30 °C: 83 600 J given off; 60 kg air, 10 K: 603 kJ.
- Rearranged: Delta T = Q/(c m); m = Q/(c Delta T); c = Q/(m Delta T). 41 800 J in 1 kg water: 10 K, in 0.5 kg: 20 K; 83 600 J, 10 K: 2 kg; 62 700 J, 5 K: 3 kg. Delta T is umgekehrt proportional to m: triple mass, a third of the warming (2 kg 12 K -> 6 kg 4 K).
- Big c = needs much heat until the temperature rises noticeably: a lake is träge. 40 200 J: 1 kg air 40 K, 1 kg water only about 9.6 K. 2 kg air, 60 300 J: 30 K.
- Leistung P = Q/t, 1 W = 1 J/s; t = Q/P; Q = P*t. First kJ to J (times 1000), min to s (times 60). 62 700 J at 1500 W: about 42 s; 240 kJ at 2000 W: 120 s; 1200 W for 3 min: 216 kJ; 0.5 kg water by 60 K at 1000 W: 125.4 s (without losses).
- 1 kWh = 1000 W during one hour = 3600 kJ. kJ to kWh: divide by 3600. Cost = kWh times price: 50 kg water, 20 K: 4180 kJ = 1.16 kWh, at 0.30 Fr. about 0.35 Fr.; 7200 kJ = 2 kWh: 0.60 Fr.; 2.5 kWh = 9000 kJ; 2000 W, 3 h = 6 kWh at 0.25: 1.50 Fr.
- Q = c m Delta T holds only as long as the Aggregatzustand does not change. Umwandlungswärme = heat a substance needs for the change of state, comes in addition; when melting it is called Schmelzwärme. During melting the temperature stays the same (ice-water mixture: 0 °C although heat flows in).
- Erster Hauptsatz: Delta U = Q + W, U = innere Energie. What goes in is positive, what goes out negative. Air pump gets warm because of work, not heating. W 60 J on the air, gives off 20 J heat: +40 J; W 30, gives off 50: -20 J. Q = Delta U - W (15 - 40 = -25 J: gives off 25 J).
- Isoliertes System: exchanges nothing with the surroundings: no particles, no work, no heat; Q and W are zero, inner energy stays the same.
### From recall
- Unsicherheit gets at most 2 significant digits, the measured value the same last decimal place: (7.385 ± 0.052) g.
- 8 kg measured to the gram: 8.000 kg (8000 g leaves open which zeros are measured). 45 km to 100 m: 45.0 km. An exact number (count) does not limit the digits: 20.35 g times 5 = 101.8 g.
- s-t lines crossing: same place at the same time; same slope would be same speed. Drawing the table AND the Normalkraft in the Freikörperbild counts the table twice.
### For B38 (from "Guess first" and the exam)
- 1 kg water 20 to 100 °C at 1500 W: Q = 334.4 kJ, about 223 s. Bath 80 kg, 10 to 40 °C: 10 032 kJ = 2.79 kWh, 0.84 Fr. at 0.30; 90 kg, 14 to 36 °C: 0.69 Fr. Hot water is one of the biggest electricity users at home. Boil only as much as needed.
- Wärme is the exchanged amount that changes the thermal energy (not the same thing). Same Q: half a litre warms twice as much as one litre.
### From recall
- Fermi: a job takes twice as long, each tuner does half as many: twice as many tuners are needed. Demand / work per person: 60 000/1200 = 50 people.
- In E = 1/2 m v^2 the factor 1/2 is exact, only m and v limit the precision. Turns per second of a wheel = v/(pi*d): 5.5 m/s, d 0.70 m: 2.5.
## B39 Festkörper: Länge und Volumen wachsen mit
- Why: atoms swing around their Ruhelage. Warmer: they swing more; repulsion rises more steeply when they come close than attraction when they move apart, so the mean distance (mittlerer Abstand) grows. The atoms themselves do NOT get bigger. Cooling: swing less, move closer together on average.
- Length: Delta l = alpha * l0 * Delta T. alpha = Längenausdehnungskoeffizient, depends on the material, unit K^-1 (metres cancel). Proportional to l0 and Delta T: 3 times as long and 2 times the heating = 6 times (3 mm -> 18 mm). l0 in m gives Delta l in m; times 1000 = mm.
- alpha in 10^-6 K^-1: Zink about 30, Aluminium 23.1, Kupfer 16.5, Beton 12, Stahl 12, Eisen 11.8, Invar (alloy of iron and nickel, for precision parts) about 1, Quarzglas 0.54. Metals typically 10 to 30. Wood: across the fibre about 10 times more than along it.
- Examples: Al 8 m, 70 K: 12.9 mm; Al 4 m, 50 K: 4.62 mm; Cu 6 m, 50 K: 4.95 mm; 1000 m Al, 1 K: 2.3 cm. Al and iron 2 m each, 50 K: 2.31 and 1.18 mm, difference 1.13 mm.
- Comparing rods: the product alpha*l0 counts. A 4 times as long with half the alpha: grows twice as much. Al replaced by Invar: 1/23.
- Two materials fixed together with different alpha: mechanische Spannungen. Iron and concrete fit (11.8 and 12).
- Delta T in °C = same number in K, never add 273 to a difference. -10 to 30 °C = 40 K. Concrete 30 m, 40 K: 14.4 mm.
- alpha in mm/(m*K): times 1000, so 12*10^-6 = 0.012, iron 0.0118. Put in m and K, get mm: 25 m, -15 to 35 °C: 15 mm. 40 m slab, joint 12 mm: 0.48 mm per K, max 25 K.
- Backwards: Delta T = Delta l/(alpha*l0), first Delta l in m. Cu 5 m, 3.3 mm: 40 K; steel 10 m, 6 mm: 50 K.
- New length: l1 = l0(1 + alpha*Delta T). Steel 2 m, 30 K: 2.00072 m; 4 m, 50 K: 4.0024 m (0.0024 m is only the growth). Cooling: Delta T negative, minus in the bracket. Both formulas are linear approximations, very good for small temperature changes.
- Find the material: alpha = (l1/l0 - 1)/Delta T = Delta l/(l0*Delta T). 5 m to 5.004 m at 40 K: 2*10^-5; 2 m, 1.6 mm, 40 K: 20*10^-6. Only the growth counts, not the whole length (5.002 m: half the alpha).
- Volume: gamma (Raumausdehnungskoeffizient) about 3 alpha, because all three edges grow. Delta V about 3 alpha*V0*Delta T. Exact V1 = V0(1+alpha*Delta T)^3; terms with (alpha Delta T)^2 and ^3 are tiny and dropped. gamma: Al 69.3, Cu 49.5, iron 35.4 (10^-6 K^-1). Al 1000 cm3, 50 K: 3.465 cm3; Cu 2000 cm3, 20 K: 1.98 cm3.
- Bimetall (brass + steel): heated, the metal with the larger alpha gets longer and lies outside; the strip bends towards the metal with the SMALLER alpha (steel). Cooled: larger alpha shrinks more, lies inside, bends towards it. Al on top, iron below, clamped left, heated: right end goes down. Used in kettle, iron, Leitungsschutzschalter, pointer thermometer.
- Bolzensprengversuch: hot rod clamped, cools, wants to shrink, may not: the stress breaks the bolt. Hindered expansion or shrinking = big forces. Remedies: Dehnungsfugen between slabs, play (Spiel), Kompensatoren (bows or bellows) in long pipes, fitting materials, bridge fixed at one end and on rollers at the other. Never clamp rigidly on both sides.
### From recall
- Weg counts every metre (8 forward, 5 back: 13 m), place is only 3 m from the start. Holding or pushing without movement: no Arbeit, the Weg is zero. Rope up a ramp at constant speed: Reibungsarbeit = total work - Hubarbeit (900 - 620 = 280 J). Frictionless glider: F/a constant, F and a proportional.
### For B39 (rearranging)
- l = l0(1+alpha*Delta T) for alpha: divide by l0, minus 1, divide by Delta T: alpha = (l/l0 - 1)/Delta T. l = l0 + l0*alpha*Delta T: minus l0, divide by (l0*Delta T): alpha = (l - l0)/(l0*Delta T). From outside to inside: plus is undone by minus, times by divide.
- Zinc + steel strip cooled: bends to the zinc side. Al frame in concrete: Al expands about twice as much. Steel tape 70 m, 10 K: 70.0084 m.
## B40 Flüssigkeiten und Gase: viel stärkere Ausdehnung
- Liquids have no fixed shape, a length makes no sense, only the volume counts: Delta V = gamma*V0*Delta T. gamma = Raumausdehnungskoeffizient, unit K^-1. Benzin 50 L, 20 K: 1 L more; Ethanol 2 L, 30 K: 0.066 L = 66 mL (times 1000 for mL).
- In percent: gamma 1.0*10^-3 per K = 0.1 % per K. Benzin 15 K: 1.5 %, 40 L: 0.6 L more; 60 L, 25 K: 1.5 L. Tank 80 L, petrol gets 20 K warmer (2 %): fill in at most about 78 L.
- Backwards: V1 = V0 + V0*gamma*Delta T, so gamma = (V1 - V0)/(V0*Delta T). On top only the growth, not V1. 10 L to 10.2 L, 20 K: 10^-3; 4 L to 4.03 L, 15 K: 0.5*10^-3 K^-1.
- Order: Gas > Flüssigkeit > Festkörper. Solids: strong Bindungen hold the particles; liquids: attraction (Anziehungskräfte) still brakes clearly; gases: almost none. The weaker the attraction, the stronger the expansion. Metals alpha about 10^-5, liquids gamma mostly about 10^-3 K^-1, gases above. Unknown 0.9*10^-3 at 20 °C: a liquid.
- gamma in 10^-3 K^-1: Methanol 1.49, Ethanol 1.10, Benzin 1.0, Glycerin 0.52, Wasser at 20 °C 0.206, Quecksilber 0.18. Glycerin 100 L, 10 K: 0.52 L; Methanol 20 L, 10 K: 298 mL. Comparing: the product gamma*V0 counts (Ethanol 10 L: 11 beats water 50 L: 10.3).
- Gas at constant pressure: V2 = V1*T2/T1, T in KELVIN (volume lies on a straight line through the absolute zero). °C + 273.15 (or 273). 4 L, 300 to 450 K: 6 L; 3 L, 273 to 300 K: 3.30 L; 5 L, 20 to 60 °C: 5.68 L; 9 L, 87 to 7 °C: 7 L; 2.4 L, -23 to 52 °C: 3.12 L; -13 to 52 °C: factor 1.25.
- Celsius trap: 10 to 20 °C is not double, only 3.5 % more (293.15/283.15). 100 to 200 °C: factor 1.27. Double volume = double Kelvin: -73 °C (200 K) to 400 K = 127 °C. Triple from 27 °C (300 K): 900 K = 627 °C.
- Ideal gas at constant pressure: gamma = 1/T, only depends on temperature, not on the kind of gas. 0 °C: 1/273.15 = 3.66*10^-3 K^-1; 50 °C: 3.09*10^-3; 127 °C: 2.5*10^-3. Warmer: smaller gamma; 250 to 500 K: halved.
- Rigid gas bottle: the gas cannot expand, the pressure rises instead; no gas bottles in the sun.
- Hot-air balloon: burner heats the air, it expands, part flows out below, the rest has a smaller density than the cold air outside: it rises. Burner off: air cools, gets denser, balloon sinks. Konvektion = currents caused by differences in density (warm air/water rises, cold sinks); drives winds and sea currents. Cooler for a room: high on the wall, cold air sinks.
- Liquid thermometer: glass expands too, but much less than the liquid. If equally: the column would stay at the same height. Hg 1 cm3 = 1000 mm3, 100 K: 18 mm3; Ethanol 500 mm3, 40 K: 22 mm3.
- Anomalie des Wassers: between 0 and 4 °C gamma is negative, water shrinks when heated; at 4 °C gamma = 0, density maximal; above 4 °C normal. Volume and density go opposite ways. 1 to 4 °C: volume smaller. Cooling 8 to 1 °C: first smaller (to 4 °C), then bigger again.
### For B40 (from "Guess first", exam, trainer)
- Heizöl gamma 0.96*10^-3 K^-1: 60 L, 25 K: 1.44 L. Water 200 L, 30 K: 1.24 L. Ethanol 12 L, 20 K: 264 mL; 18 L, 25 K: 495 mL; 4 L, 30 K: 132 mL. Ideal gas at 20 °C: gamma about 3.41*10^-3 K^-1.
- Gas, constant pressure: 2 L, 0 to 100 °C: 2.73 L; 4 L, -18 to 60 °C: 5.22 L; 8 L, 4 to 90 °C: 10.48 L; 9 L, 0 to 60 °C: 10.98 L; 10 L, 0 to 30 °C: 11.10 L; 8 L, 300 to 250 K: 6.67 L (cooling: smaller). From 0 to 27 °C only about 10 % more.
### For B23 (from "Hit the curve")
- Two points of a decay/growth: how often is it halved/doubled between them? Time between / that number = T. Then go back to t = 0 for N0. 30 mg at 4 h, 15 mg at 8 h: T = 4 h, N0 = 60 mg. 40 at 4 h, 160 at 12 h: doubled twice in 8 h, T2 = 4 h, N0 = 20. From a curve: read N0 at t = 0, then the time where half is left. After three half-lives (1/2)^3 = 1/8 is left.
### From recall
- Eine Balkenwaage works by the Hebelgesetz: F1*l1 = F2*l2. The slope of the Tangente gives the Momentanwert; the tangent touches the graph in one point. F_G 49.05 N: 5 kg.
## B41 Drei Wege der Wärme: Leitung, Strömung, Strahlung
- Wärme always flows from the warmer to the colder body, no matter which is bigger (warm hand on a huge rock at 10 °C: hand to rock). Temperatur = how fast the particles of a body move.
- Wärmeleitung: fast particles bump into slow neighbours and pass on the Bewegung (motion), not the substance; all particles stay in their place. The fast ones in the warm part get slower, the ones in the cold part faster. In solids, liquids and gases; within one body or between bodies that touch (berühren). Examples: metal rod in a flame (wax drop nearest the flame, 5 cm, melts first), hot glass in the hand, hot coin on a cold stone.
- Wärmeströmung = Konvektion: the heated substance itself flows and carries the heat along. Only in liquids and gases (Fluid); not in solids, because their particles sit in fixed places and cannot flow (fliessen). Warm water/air expands, has a smaller density, rises; colder is denser and sinks: a cycle. Examples: pot with rice, soup, warmer under the ceiling of a heated room. Heated only at the top (immersion heater): warm water stays on top, below it stays cold for long, so heat from below.
- Heizkörper: first Leitung to the air touching it, then Strömung of the warm air through the room.
- Wärmestrahlung = elektromagnetische Welle, a kind of light, mostly Infrarot, invisible to the eye; some snakes sense it and find warm prey. Needs no medium: the only way that works in Vakuum (no particles: no bumps, nothing that flows). Sun to Earth; a satellite can give off heat only by radiation. Goes straight and can be shielded: sheet of paper under a light bulb, person in front of a campfire. Under a lamp it is not convection: warm air rises, away from the hand.
- Metals are good Wärmeleiter, wood a bad one: wooden spoon keeps a cool handle, sauna benches of wood (passes heat only slowly to the skin). Water conducts much better than air: a hot spoon cools faster under the cold tap than in air.
## B42 Wärmewege im Alltag erkennen und bremsen
- Hot object in cool air: first Leitung (contact) to the air, then the moving air carries it off (Strömung). Kühlrippen enlarge the surface, so more heat goes to the air; laptop: ribs + fan. Dust in the slots: less air flows, chip hotter. Car engine: cooled by water, the water is cooled in the Kühler (large surface) by air.
- Thermoskanne: Doppelwand brakes Leitung and Strömung (air cannot circulate), hardly Strahlung (goes through an empty gap too); mirrored inside wall reflects Strahlung. Works in both directions (cold tea stays cold); it does not cool actively.
- Helle, glatte Flächen reflektieren Wärmestrahlung, dunkle, raue swallow it (black canister in the sun warms faster than silver). Fernwärmerohre have a smooth aluminium cover.
- Luft is a very bad Wärmeleiter: materials with much enclosed, still air insulate (Styropor, Glaswolle, jacket, two thin pullovers, fur, fluffed feathers). They brake Leitung. Glass conducts better than air: Doppelfenster insulates by its air layer, one thick pane is worse. Pressed Glaswolle: less air, worse. Wet jacket: water has pushed out the air, conducts much better.
- Dichtungen at windows and doors stop moving air: brake Strömung (Zugluft). Tight rooms still need Luftaustausch (air gets damp and used).
- Body loses heat mostly by Strahlung; in wind also much by Strömung (warm air at the skin blown away). Windjacke stops that. Clothes make no heat.
- Animals: Gämse fur, Schneehuhn feathers; Wale, Robben thick Fettschicht (brakes Leitung to the water). Humans sweat, dogs hardly: they hecheln.
## B43 Fest, flüssig, gasförmig – und wann ein Stoff wechselt
- Teilchenmodell. Fest: ordered, small distance, particles vibrate at fixed places; keeps Form and Volumen. Flüssig: dense, but particles slide past each other; keeps Volumen, Form fits the vessel (water from glass to bowl: only volume stays). Gasförmig: large distances, fast straight flight until they collide; fills every room, komprimierbar (particles far auseinander).
- Mean kinetic energy of the particles = measure of temperature, in all three states. Gasdruck = Stösse of particles against the wall (not weight). Closed rigid tin heated: pressure rises, bumps more often and stronger.
- Table method at Normaldruck (1013.25 hPa = mean air pressure at sea level): T below Schmelztemperatur = fest; between Schmelz- and Siedetemperatur = flüssig; above = gasförmig. Wasser 0/100 °C; Brom -7/59 °C (liquid over 59-(-7) = 66 K; from 25 °C still 34 K to boiling); Quecksilber -39/357 °C (at -50 °C fest).
- Six changes: fest->flüssig Schmelzen; flüssig->fest Erstarren; flüssig->gasförmig Verdampfen (Sieden); gasförmig->flüssig Kondensieren; fest->gasförmig Sublimieren (frozen puddle or laundry dries at -10 °C, Trockeneis = solid CO2); gasförmig->fest Resublimieren (Raureif).
- During a change the temperature stays constant (constant pressure), though heat goes in: it changes the arrangement of the particles, not their speed. Melting breaks up the solid Verband, boiling separates the particles fully. In the T-t diagram: waagrechtes Stück; solid to gas = two pieces, one per change (wax stands at 55 °C: it melts). Only when all has changed does T rise again.
- Siedeverzug: very pure, still water (no dust, no bubbles = no start point for Dampfblasen) gets hotter than 100 °C without boiling; a shake makes it verdampfen suddenly. Siedesteinchen prevent it: bubbles can form on them.
- Dampfdruck = pressure of the vapour that wants out of a liquid; grows with T. Sieden starts when Dampfdruck = Umgebungsdruck. More pressure outside: higher Siedepunkt (Schnellkochtopf about 120 °C; double Normaldruck: over 100 °C). Less: lower (mountain; with a Vakuumpumpe even at room temperature).
- Mountain rule: 1 °C less per 300 m: T = 100 - h/300 (1500 m 95 °C, 2400 m 92, 4500 m 85). Back: h = (100-T)*300 (96 °C: 1200 m; 94 °C: 1800 m). Potatoes take longer there: boiling water is less hot.
- Dichteanomalie: nearly all substances shrink on cooling; water is densest at 4 °C, below that it expands again. Lake under ice: 4 °C water at the bottom, colder water and ice above.
- Verdunsten = flüssig->gasförmig below the Siedepunkt. At the surface the fastest particles leave first (some are fast enough even at 20 °C), slower ones stay, mean energy smaller: liquid cools.
- Energy: at 20 °C evaporating 1 kg water needs about 2450 kJ; condensing frees exactly the same. E = m*2450 kJ (2 kg 4900; 0.5 kg 1225), m = E/2450 (9800 kJ: 4 kg).
- Sweat: m = P*t/(2450 kJ/kg), P*t in kJ, t in s (h*3600; W*s = J; /1000 = kJ). 300 W for 2 h: 2160 kJ, 0.88 kg; 600 W for 1 h the same; 350 W for 3.5 h: 4410 kJ, 1.8 kg.
- Phasendiagramm (p-T): temperature below, pressure at the side; three lines separate fest, flüssig, gasförmig. Tripelpunkt: the lines meet, all three states at once. The line flüssig/gasförmig ends at the kritischer Punkt; above it gas and liquid cannot be told apart. Below the Tripelpunkt pressure no liquid: solid heated sublimates. CO2: air pressure lies below its Tripelpunkt pressure, so Trockeneis never gets liquid there; at higher pressure liquid CO2 exists.
### From recall
- For B35: throw twice as fast: 4 times as high, h = v^2/(2g). mgh not for satellites: g is clearly smaller there. For B38/B36: in air of 20 °C single particles are faster or slower, T is only the mean.
### For B43 (from "Guess first", exam, trainer)
- 400 W for 3 h: 4320 kJ, 1.76 kg sweat; 500 W for 1 h: 1800 kJ, 0.73 kg. 6125 kJ: 2.5 kg; 1.1 kg: 2695 kJ; 0.2 kg: 490 kJ. Jungfraujoch 3463 m: water boils at 88.5 °C; 98 °C: 600 m.
- Helium melts at -272 °C, boils at -269 °C: at -270 °C it is liquid.
### For B27 (from "Guess first")
- Two perpendicular forces: resultant sqrt(F1^2+F2^2), always between the bigger force and the sum (550 and 450 kN: 711 kN; 100 and 450: 461; 300 and 400: 500).
### From recall
- For B19: 20 mA until 36 C: t = Q/I = 1800 s = 30 min. 3 A = 3 C per s = 3/(1.602e-19) = 18.7e18 elementary charges per second. 1 C = 1 A*s. For B18: 16 protons, charge -2e: 18 electrons.
## B44 Impuls und Impulserhaltung in einer Dimension
- Impuls p = m*v, vector, points in the direction of motion (same as v). Unit 1 kg*m/s = 1 N*s (1 N = 1 kg*m/s^2). The product counts: 1 kg at 9 m/s has more than 3 kg at 2 m/s. Back: v = p/m, m = p/v.
- In 1D choose a positive direction (e.g. right); motion against it: v and p negative (2 kg at 3 m/s to the left: -6). Gesamtimpuls = sum of all p with their signs (4 kg*2 + 3 kg*(-5) = -7: to the left). Two equal carts with opposite velocities: same amount, different sign, sum 0.
- Kraft = change of p per time: F = dp/dt; constant F: Delta p = F*Delta t (30 N for 0.2 s: 6 N*s). Three times the time: three times Delta p. Kick 600 N, 0.02 s, ball 0.4 kg at rest: 12 N*s, v = 30 m/s.
- Aufprall: F = m*Delta v/Delta t, first km/h : 3.6. 40 kg from 45 km/h (12.5 m/s) in 0.25 s: 2000 N; in 0.5 s only 1000 N (same Delta p over double time: half the force; that is what a giving belt/airbag does). Head 5 kg, 36 km/h, 0.1 s: 500 N.
- Speed before: F*t = m(v - v0), so v0 = v - F*t/m (12 N, 2 s, 4 kg, v = 9: v0 = 3; with 8 kg: 6). A heavier cart gains less speed.
- F-t diagram: Fläche under the line = Impulsänderung. Triangle 1/2*width*height, rectangle width*height, add. Force 0 to 20 N in 3 s, back to 0 in 2 s: 30+20 = 50 N*s; 10 kg from rest: v = Delta p/m = 5 m/s. 0 to 30 N in 2 s, then 3 s constant: 30+90 = 120 N*s.
- Names: v before, u after the collision. Always (without outer forces): m1 v1 + m2 v2 = m1 u1 + m2 u2.
- Start from rest (spring between carts): total 0: m1 u1 + m2 u2 = 0, u2 = -m1 u1/m2. Momenta equally big and opposite; speeds inverse to the masses: lighter is faster (4 times as heavy: a quarter of the speed). 2 kg at -1.5: 3 kg at +1 m/s.
- Rückstoss (every shot, cannon, rocket): u_catapult = -m_ball*u_ball/m_catapult (0.05 kg at 20 m/s, 2 kg: -0.5 m/s). Girl 50 kg throws 2 kg at 10 m/s: 0.4 m/s backwards. Jump from a boat to the shore: boat glides away from the shore.
- Stick together (Klett; vollständig unelastischer Stoss): common speed u = (m1 v1 + m2 v2)/(m1+m2), speed to the left negative. 1 kg at 6 on 2 kg at rest: 2 m/s. Equal masses, one at rest: half the speed. 3 kg at +2 and 1 kg at -4: 0.5. Equal masses, equal speeds head-on: both stand still.
- Bounce off: different speeds, sum before = sum after. 1 kg at 6 hits 4 kg at rest, returns with -2: u2 = (6-(-2))/4 = 2 m/s. Puck 0.5 kg at 8, back with -4, disc 2 kg: 3 m/s.
- Unelastischer Stoss: Impuls stays, kinetic energy does not (part becomes Wärme and Verformung). Lost: E = 1/2 m v^2 before (sum of both if both move) minus 1/2 (m1+m2) u^2. Find u first. 4 kg at 5 on 1 kg: u = 4, 50 J - 40 J = 10 J. 3 kg at 4 on 3 kg: 24-12 = 12 J. 1 kg at 4 on 1 kg: 8-4 = 4 J.
- Why conserved: the two forces in a collision are equally big, opposite and act equally long: one gains what the other loses. Innere Kräfte (between bodies of the system) cancel in pairs, never change the total. Only äussere Kräfte do (a hand, a third skater; not a rope between the two or friction between their hands).
- Abgeschlossenes System = no outer forces. Impulserhaltungssatz: there the Gesamtimpuls stays constant, whether bodies stick or bounce. Inner forces cannot move the common Schwerpunkt either: spring carts, explosion of a resting body in space: it stays where it was, pieces fly apart around it.
- km/h allowed in m1 v1 = (m1+m2) u if used everywhere: 3.6 stands on both sides and cancels. 1200 kg at 60 km/h on 800 kg: 36 km/h; 2400 kg at 50 on 1600 kg: 30 km/h.
### From recall and explain
- For B17/B18 charge: 3*10^13 electrons too many: Q = -n*e = -4.8 µC (minus!). For B41: "The block says": Konvektion = Wärmetransport durch die Bewegung eines Fluids (Flüssigkeit oder Gas); Wärmeübertragung = Transport von Wärme vom wärmeren zum kälteren Körper.
### For B44 (from "Find the mistake", exam, trainer)
- Head-on and stick: the cart to the left gets a minus: 1 kg at 8 right, 3 kg at 2 left: p = 1*8 - 3*2 = 2, v = 2/4 = 0.5 m/s (adding is the typical mistake). 6 kg at 9, 1 kg at -5: 7 m/s.
- Impuls is a vector, not a scalar. Rifle 4 kg, bullet 0.01 kg at 400 m/s: Rückstoss -1 m/s. 0.2 kg at 5 m/s bounces back with -1 from 0.3 kg at rest: 4 m/s.
## B45 Druck: Definition, Einheiten, Rechnen mit p = F/A
- Druck = Kraft pro Fläche: p = F/A. Only the force senkrecht (perpendicular) to the area counts. Druck has no direction: Skalar = a plain number with unit.
- Same force: double area = half the pressure; a quarter of the area = 4 times. Pfennigabsatz (stiletto) dents the wooden floor, trainers do not; the weight is similar. Snowshoes: bigger Fläche, less pressure. Table legs with 5 times smaller area: 5 times the pressure. Force and area both 1.5 times: pressure stays.
- SI unit Pascal: 1 Pa = 1 N/m^2 = 1 kg m^-1 s^-2 (put in 1 N = 1 kg m s^-2, divide by m^2). 600 N on 0.03 m2 = 20 000 Pa; 450 N on 0.15 m2 = 3000 Pa.
- A mass given: first F = m*g (9.81), never put in the mass directly. Aquarium 80 kg on 0.2 m2: 784.8 N, 3924 Pa.
- Area in m2: safest turn the sides into m first (10 cm x 40 cm = 0.1*0.4 = 0.04 m2). cm2 given: divide by 10 000 (1 m2 = 100*100 cm2), not by 100. 50 cm2 = 0.005; 250 cm2 = 0.025 m2. 60 N on 3 cm2 = 0.0003 m2: 200 000 Pa. 5 x 8 cm, 20 N: 5000 Pa.
- Units: 1 bar = 100 000 Pa (10^5) = 1000 hPa = 100 kPa. hPa Hektopascal = 100 Pa, kPa Kilopascal = 1000 Pa. 3.5 bar = 350 000 Pa; 980 hPa = 98 000 Pa; 4 bar = 4000 hPa. To compare: all into the same unit (250 kPa = 2.5 bar > 2.4 bar > 2000 hPa > 90 000 Pa).
- Normal air pressure 1 atm = 101 325 Pa = 101.325 kPa = 1013.25 hPa, a little more than 1 bar. Barometer hangs on the wall and shows air pressure; Manometer is on pump/tyre.
- Relativer Druck = measured against the surrounding air (manometer; zero = Umgebungsdruck). Absoluter Druck counts from the vacuum (nothing presses). Absolut = relativ + Umgebungsdruck (about 1 bar outside); relativ = absolut - Umgebung. Tyre 2 bar relative: 3 absolute. 4 relative: 5. Bottle 8 absolute: manometer 7. Flat open tyre shows 0 bar: same pressure as outside (about 1 bar absolute), no vacuum.
- Force: F = p*A, p in Pa, A in m2. 150 kPa on 0.02 m2: 3000 N; 200 kPa on 0.01: 2000 N; 400 kPa on 0.005: 2000 N; 100 kPa on 30 cm2 (0.003 m2): 300 N. Air on a table 1.2 x 0.5 m: 60 000 N (from below the air presses just the same).
- Area needed: A = F/p, smallest allowed (smaller: pressure rises). 1500 N, max 5000 Pa: 0.3 m2; 2700 N, 6000 Pa: 0.45 m2. Double force at the same pressure: double area. Check by putting back in.
- First convert kPa and cm2, then calculate. Heel: 60 kg, 588.6 N on 2 cm2 = 0.0002 m2: 2 943 000 Pa, : 100 000 = about 29 bar; on two such heels about 15 bar.
- Round area: A = pi r^2, p = F/(pi r^2), r = sqrt(F/(pi p)) (times r^2, divide by p, root; result in m). 314 N, 10 000 Pa: r = 0.1 m. Double radius: 4 times the area, a quarter of the pressure. r = 2 cm (0.02 m), 200 N: A about 0.001257 m2, 159 000 Pa = 159 kPa.
- Rearranging: p = F/A, times A: p*A = F, divide by p: A = F/p.
### For B45 (from exam, trainer)
- 1 atm is not exactly 1 bar (1013.25 hPa). Same force, area a third: 3 times the pressure. 50 N on 5 cm2 (0.0005 m2): 100 000 Pa. 240 N on 20 cm x 30 cm (0.06 m2): 4000 Pa. 800 N, max 4000 Pa: 0.2 m2. 60 kPa on 50 cm2: 300 N. Manometer 2.2 bar at 1.0 bar outside: absolute 3.2 bar = 320 000 Pa.
### From recall
- Zones of a sound wave: Verdünnung = Unterdruck, Verdichtung = Überdruck; they travel, so Längswelle = Druckwelle. String plucked upwards: particles up and down, wave along the string (Querwelle).
- Rod 3 times as long, warmed twice as much, same material: 3*2 = 6 times the lengthening. Proportional check: y/x always the same (7/2 = 10.5/3 = 17.5/5); equal steps in y are not enough.
- Drop of a gas thermometer further in (near the gas): colder. Wellenlänge of 250 Hz in air: 343/250 = 1.37 m.

## B46 Schweredruck in Flüssigkeiten: p = ρ·g·h
- Schweredruck = pressure that a liquid makes by its own weight (Gewichtskraft of the column of liquid above). p = rho*g*h: rho density in kg/m3, g = 9.81 m/s2, h = depth below the surface in m, NOT the height above the ground (fish 3 m below the surface in a 10 m deep lake: h = 3 m).
- Herleitung from p = F/A: column with base A, height h: V = A*h, mass m = rho*V = rho*A*h, weight F_G = rho*A*h*g. p = F_G/A = m g/A = rho V g/A = rho A h g/A = rho g h. The area A cancels because V = A*h (A twice as big: column twice as heavy too). Mass of a water column 0.02 m2, 3 m high: 1000*0.06 = 60 kg.
- Units: kg/m3 * m/s2 = N/m3 (kg m/s2 is one newton); times m = N/m2 = Pa.
- Water rho about 1000 kg/m3: about 10 kPa more per metre (exactly 9810 Pa), about 100 kPa per 10 m. 1 m: 9810 Pa; 2 m: 19 620; 7 m: 68 670; 40 cm = 0.4 m: 3924; 50 cm: 4905; 30 m: 294 300 Pa = about 2.9 bar. Depth always in metres first.
- At one depth the Schweredruck acts equally in all directions (from above, from the side); turning your body changes nothing. 6 m: 58 860 Pa from above and also from the side. Bucket with two holes in the side: water squirts stronger from the lower one (more depth).
- Gesamtdruck with the air on the surface: p(h) = rho g h + p0 (p0 = Luftdruck at the surface). Graph p against h: straight line that starts at p0 and rises evenly. 5 m, p0 = 100 000: 49 050 + 100 000 = 149 050 Pa. 10 m: 198 100 Pa, about double the surface. 4 m, p0 = 95 000: 134 240 Pa.
- Kolben (piston) pressing on the liquid instead of air: p = F/A + rho g h. 500 N on 0.05 m2, 2 m deep: 10 000 + 19 620 = 29 620 Pa. For F: first subtract rho g h, then times A: (30 000 - 9810)*0.01 = about 202 N.
- Depth: h = p/(rho g). kPa into Pa first. 49 050 Pa: 5 m; 78 480: 8 m; 30 kPa: 3.06 m; 117.72 kPa: 12 m. If the Gesamtdruck is given, first subtract p0: 250 000 - 100 000 = 150 000 Pa, : 9810 = 15.3 m.
- Density: rho = p/(g h). 17 658 Pa in 2 m: 900 kg/m3, probably oil. 6376.5 Pa in 0.5 m: 1300 kg/m3.
- p is proportional to density and to depth: change of both = multiply the factors (3 times depth, 2 times density: 6 times; double depth, half density: the same). Denser liquid presses more at the same depth. Quecksilber 13.6 times as dense as water: 0.5 m of it = 6.8 m of water.
- Force on a hatch/flap: first p = rho g h, then F = p*A. 4 m, 0.25 m2: 39 240 Pa, 9810 N (weight of a tonne). 5 m, 0.2 m2: 9810 N. Double area at half the depth: same force.
- Megapascal: 1 MPa = 1 000 000 Pa = 1000 kPa. 2000 m deep: 19.6 MPa. Diving robot stands 30 MPa: 30 000 000/9810 = 3058 m. Deepest point of the sea about 110 MPa.
- Hydrostatisches Paradoxon: narrow, wide, funnel-shaped vessels filled equally high with the same liquid have the same pressure at the bottom; only depth and density count, not shape or amount of water. Seems contradictory because the wide one holds much more water. Dam: lake twice as long but not deeper: same pressure at the bottom of the dam.
### For B43 (from explain)
- Latente Wärme: heat taken in or given off at a Phasenübergang without the temperature changing (today mostly called Umwandlungsenthalpie).
### For B46 (derivation, from "Show me how it works")
- Order: 1. m = rho*A*h (mass from density and volume); 2. F_G = m*g (weight of the column); 3. p = F_G/A; 4. put in: p = rho*A*h*g/A; 5. cancel A: p = rho*g*h. rho*g*h*A is the force on the bottom, not the pressure.
### For B46 (from exam, trainer)
- 107 910 Pa: 11 m; 100 000 Pa: 10.2 m; 50 kPa: 5.10 m; 176 580 Pa: 18 m. 11 000 m: about 108 MPa. 31 392 Pa in 4 m, 11 772 Pa in 1.5 m: 800 kg/m3. Window 0.5 m2 in 3 m: 14 715 N; hatch 0.5 m2 in 16 m: 78 480 N. 10 m with p0 101 325: 199 425 Pa; 24 m with 100 000: 335 440 Pa. Depth and density both doubled: 4 times.
- Straight line through the origin and (6|15): y = 2.5x, at x = 10: 25 (B22).
## B47 Pascalsches Prinzip und hydraulische Presse
- Druck p = F_senkrecht/A; only the part of the force at right angles to the area counts (pressing obliquely: less pressure). Same force on double area: half the pressure; tiny area (knife blade): huge pressure. 1 Pa = 1 N/m2, very little; 1 bar = 10^5 Pa = 100 000 Pa. 350 000 Pa = 3.5 bar. Air pressure is about 1 bar.
- Units first: all into N and m2. 1 kN = 1000 N, 1 m2 = 10 000 cm2 (cm2 : 10 000). Pa : 10^5 = bar. 10 kN on 40 cm2 = 10 000/0.004 = 2.5*10^6 Pa = 25 bar. 5 kN on 25 cm2: 20 bar. 600 N on 0.03 m2: 20 000 Pa = 0.2 bar. 500 N on 0.02 m2: 25 000 Pa.
- F = p*A: 80 bar on 0.001 m2: 8*10^6*0.001 = 8000 N. 120 bar on 30 cm2: 36 kN. A = F/p: 240 N, 60 000 Pa: 0.004 m2 = 40 cm2.
- Pascalsches Prinzip (Blaise Pascal): pressure on an enclosed liquid spreads unchanged to every place in it; in equilibrium it is the same everywhere. Why: if it were higher somewhere, oil would flow to the lower pressure until the difference is gone. The PRESSURE is transferred, not the force; it is not bigger at a bigger piston (3 bar small = exactly 3 bar large). Oil can hardly be compressed. Bremsleitung: near and far, big and small brake pistons feel the same pressure.
- Hydraulische Presse (Wagenheber): F1/A1 = F2/A2, so F2 = F1*A2/A1. Factor 40, 50 N: 2000 N. 5 and 400 cm2, 30 N: 2400 N. In the ratio both areas may stay in cm2.
- Wanted area: cross-multiply F1*A2 = F2*A1; A1 = F1*A2/F2. 60 N, 3000 N, A2 = 200 cm2: 4 cm2; with 30 N: 2 cm2. 80 N to 4000 N (50 times), A1 = 6 cm2: A2 = 300 cm2.
- Mass lifted: m = F2/g. 200 N, 4 and 300 cm2: 15 000 N, about 1529 kg. 19 620 N: 2000 kg (N and kg are not the same).
- Car on the piston: F2 = m*g, p = F2/A2, F1 = p*A1. 1200 kg on 0.40 m2: 11 772 N, 29 430 Pa; A1 = 0.004 m2: 117.72 N. 1500 kg on 0.3 m2, A1 = 0.002 m2 (ratio 150): 98.1 N. Double load: pressure AND F1 double.
- Flächenfaktor: F1 = F2*A1/A2. Also for loads in kg: factor 50, 3 kg holds 150 kg.
- Diameter counts squared (circle area): diameter 3 times = 9 times area and force; 5 times: 25; 2 cm and 16 cm: 8^2 = 64 times.
- Kraft sparen, Weg bezahlen: s2 = s1*A1/A2. Factor 100: 100 cm gives 1 cm; factor 40: 80 cm gives 2 cm; 2 and 40 cm2: 60 cm gives 3 cm; 3 and 90 cm2: 45 cm gives 1.5 cm. Without friction the work (force times way) is the same at both pistons. The oil that leaves the small side is a thin layer on the large one.
- History: Joseph Bramah (Englishman) invented the hydraulic press, patent 1795 (not Pascal). Then water, today mostly oil. Uses: Tiefziehen and Stanzen of sheet metal, testing strength of materials, pressing bales of straw or waste paper. Friction in the cylinders makes the real force a bit smaller than the ideal one: 5000 N minus 8 % = 4600 N.
### From recall
- Wave: in one medium v is constant, lambda ~ 1/f; 20 kHz in air: 343/20 000 = about 17 mm. Earthquake 210 km: P (6 km/s) 35 s, S (3.5 km/s) 60 s, difference 25 s.
- Lengths 2.5 times: area 2.5^2 = 6.25 times. -x^2 is the parabola mirrored at the x-axis, open downwards, vertex stays. Upward parabola left of the vertex: slope negative, 0 at the vertex, right positive. x*y constant (8): inversely proportional. Floats if m/V is below 1 g/cm3 (12 g, 15 cm3), not if just light.
### For B47 (from rearranging and exam)
- Rearranging with two fractions, unknown below: first multiply by the unknown, then by the other area, then divide by what is left: F1/A1 = F2/A2 gives A2 = F2*A1/F1, A1 = F1*A2/F2; with a mass on the big piston F1/A1 = m*g/A2 gives A2 = m*g*A1/F1. Work from outside to inside.
- 800 kg on 0.50 m2: 7848 N, 15 696 Pa; A1 = 0.005 m2: 78.48 N. 180 bar = 18 000 000 Pa. 300 bar on 0.01 m2: 300 000 N. 30 kN on 150 cm2 = 20 bar. 3 and 150 cm2: 30 cm gives 0.6 cm. Diameter of the big piston doubled: F2 four times.
### From recall
- Latente Wärme = heat taken in or given off at a phase change without a change of temperature (today mostly called Umwandlungsenthalpie). Verdampfen = liquid to gas. Table legs with 5 times smaller area: 5 times the pressure.
- Mechanische Energie = ability of a body to do mechanical work because of its position or motion, in J. Invar instead of aluminium rod: 1/23 of the expansion. 60 L petrol (gamma 1.0*10^-3), 25 K warmer: +1.5 L.
- Ring at rest: F3 = minus (F1 + F2); all arrows in a chain end at the start. a = resultant/m, in the direction of the resultant (5 N, 2 kg: 2.5 m/s2).
## B48 Spezifische Wärmekapazität
- Definition: c = heat that warms 1 kg of a substance by 1 K = Wärmekapazität bezogen auf die Masse. Unit J/(kg K), in tables often kJ/(kg K) (times 1000 = J). c says nothing about boiling temperature or "contained heat".
- Formula: Delta Q = c*m*Delta T. Delta T = Endtemperatur minus Anfangstemperatur; differences have the same number in K and °C, add 273 only to temperatures, never to differences. Watch the sign: -18 to 22 °C: 40 K; 5 to -15 °C: -20 K (minus = gets colder).
- It is a product: double m double heat, half Delta T half the heat; 3 times the mass and half Delta T: 1.5 times.
- Cooling: a body gives off as much as it took in when warming; use the Betrag of Delta T.
- Table c in J/(kg K): Blei 129, Silber 235, Kupfer 382, Aluminium 900, Eis 2060, liquid water 4180 (4.18 kJ, about 4.2); olive oil about 2000. Metals need far less than water. Ice has about half of water, though the same substance.
- Rearranged: Delta T = Q/(c m); m = Q/(c Delta T); c = Q/(m Delta T), then look in the table which substance it is. End temperature T2 = T1 + Q/(c m) (do not forget T1).
- Same mass, same heat: smallest c warms most (Kupfer more than Aluminium); c 10 times smaller: Delta T 10 times bigger. A 600 warms 10 K: B 150 warms 40 K. 1 kg ice (-20 °C) and 1 kg water, 10 kJ each: ice about 4.9 K, water 2.4 K.
- Time: P = energy per second, 1 W = 1 J/s, Q = P*t, t = Q/P (kJ to J first, min to s), if all heat goes into the water. 418 kJ at 2000 W: 209 s; 150 kJ at 1000 W: 150 s; 1500 W for 4 min: 360 kJ.
- Cost: 1 kWh = 1000 W during 3600 s = 3600 kJ; kJ : 3600 = kWh, times price. 10 kg water, 60 K: 2508 kJ, about 0.70 kWh, 0.21 Fr. at 0.30; 5400 kJ = 1.5 kWh, 0.60 Fr. at 0.40; 9000 kJ = 2.5 kWh; 20 kg, 45 K: 3762 kJ = 1.045 kWh, 0.42 Fr. at 0.40.
- Examples: 1 kg water 25 K: 104.5 kJ; 2 kg 20 to 70 °C: 418 kJ; 1.2 kg 25 to 75 °C: 250.8 kJ. Al pan 0.5 kg, 200 K: 90 kJ; Al 2 kg 200 to 50 °C: 270 kJ given off. Copper 0.5 kg -10 to 40 °C: 9550 J; copper 3 kg, 11 460 J: 10 K; Al 2 kg, 27 000 J: 15 K; lead 12 900 J, 20 K: 5 kg; water 41 800 J, 5 K: 2 kg. 2 kg water of 15 °C + 83.6 kJ: 25 °C, 4 kg: 20 °C; 3 kg of 20 °C + 250.8 kJ: 40 °C. Spoon 0.4 kg, 4700 J, 50 K: 235, silver; 0.2 kg, 1800 J, 10 K: 900, aluminium; 0.25 kg, 4775 J, 50 K: 382, copper.
- Melting: ice stays at 0 °C although heat flows in; Delta T = 0, you would divide by zero, so c is not defined (no finite value) and the formula does not hold. It holds only inside one Aggregatzustand. c depends on the substance and its state (a little on temperature), not on the size of the body.
### For B47 (trainer)
- 300 N on 0.03 m2: 10 000 Pa. Car 600 kg, 4 and 360 cm2: 65.40 N. 90 kN on 400 cm2: 2 250 000 Pa = 22.5 bar, with A1 = 3 cm2: F1 = 675 N.
### From recall
- Concrete 40 m, 0.012 mm/(m K), gap 12 mm: 25 K. Steel 10 m, 6 mm longer: 50 K. a = v/t gives t = v/a.
### For B46 (from explain)
- Statisch: the liquid is at rest and does not move. Schweredruck = pressure in a liquid from the weight of the column of liquid above it.
### For B48 (from "Guess first", exam, trainer)
- Bath 120 kg, 8 to 38 °C, 0.25 Fr. per kWh: 15 048 kJ = 4.18 kWh, about 1.04 Fr.; 200 kg, 10 to 36 °C at 0.30: 1.81 Fr. Warm water is one of the biggest users of electricity in the household. Kettle 1500 W, 1.5 kg, 15 to 100 °C: 532.95 kJ, 355 s; boil only as much as you need.
- m: 8360 J, 4 K, water: 0.5 kg; 501 600 J, 20 to 50 °C: 4 kg. c: 13 600 J, 1 kg, 40 K: 340; 26 800 J, 2 kg, 20 K: 670; 2580 J, 0.2 kg, 100 K: 129, lead. Delta T: 384 560 J, 4 kg water: 23 K.
- Q: 3 kg water 10 to 60 °C: 627 kJ; 2 kg water 25 to 80 °C: 459.8 kJ; Al 1.5 kg 80 to 20 °C: 81 kJ given off; Al 3.5 kg, 20 K: 63 kJ; Al 3 kg, 50 K: 135 kJ. Copper warms about eleven times as much as water (same mass, same heat). m doubled and Delta T halved: Q unchanged.
### From recall
- 329 mA = 0.329 A; 0.5 A for 50 s: 25 C; 72 km/h = 20 m/s; 126 km/h for 2 s: 70 m.
- Hand below a hot lamp: heat comes by Strahlung, warm air rises away from the hand. From rest, a = 2 m/s2, 16 m: t = √(2s/a) = 4 s.
## B49 Schmelzwärme und Verdampfungswärme
- While melting (0 °C) or boiling (100 °C) the temperature stays constant although heat flows in: the energy overcomes the attraction between the particles (loosens them from their fixed places), their mean Bewegungsenergie stays the same, so T too. Heating twice as hard: still 0 °C while ice is left, it only melts faster. T rises only when all ice is gone.
- Spezifische Schmelzwärme q_S = heat to melt 1 kg of a solid at its melting temperature. Q_S = q_S*m, m = Q_S/q_S. Ice: q_S = 334 kJ/kg.
- Spezifische Verdampfungswärme q_V = heat to turn 1 kg of liquid into gas. Q_V = q_V*m, m = Q_V/q_V. Water at 100 °C: q_V = 2257 kJ/kg.
- No Delta T in these formulas (temperature does not change), so unit only kJ/kg, no kelvin. Compare for 1 kg water: melt 334, 0 to 100 °C 418, evaporate 2257 kJ (evaporating almost 7 times melting, by far the biggest part).
- Method for a whole way: split into steps, each its own formula, then add. Warming: c*m*Delta T; change of phase: q*m. Ice has its own c = 2.06 kJ/(kg K), water 4.18. T-against-heat graph: flat while melting, then rising.
- 1 kg ice -5 °C to steam 100 °C: warm ice 10.3 + melt 334 + warm water 418 + evaporate 2257 = 3019.3 kJ. Start at -15 °C: only the first step changes, +20.6 kJ. Water of 40 °C to steam: warm (60 K) and evaporate, no melting.
- Looking for the start temperature: T1 = T2 - Q/(c*m). 1 kg water, 125.4 kJ, now 50 °C: before 20 °C; 2 kg, 167.2 kJ, now 65 °C: before 45 °C.
- Kondensieren: the Verdampfungswärme is set free again; Kondensationswärme = Verdampfungswärme in amount (steam on a cold window). Erstarren happens at the same temperature as melting; Erstarrungswärme = Schmelzwärme in amount, set free (goes into the freezer). Particles give off energy and swing (schwingen) round fixed places again, never quite still.
- Schweiss verdunstet and takes the Verdampfungswärme from the skin, so the skin cools. At skin temperature about 2450 kJ/kg (a bit more than at boiling). m = P*t/q_V: 300 W for 2 h = 2160 kJ: 0.88 kg; 245 W, 2 h = 1764 kJ: 0.72 kg. Only sweat that evaporates cools: if half drips off, you must sweat double (1.76 kg).
- Examples: melt 2 kg: 668 kJ; 0.75 kg: 250.5 kJ; 1002 kJ melt 3 kg; 835 kJ: 2.5 kg. Evaporate 0.5 kg: 1128.5 kJ; 1.5 kg: 3385.5 kJ; 6771 kJ: 3 kg. 1 kg ice 0 °C to water 20 °C: 417.6 kJ; 0.5 kg to 40 °C: 250.6 kJ. 2 kg ice -10 °C to water 0 °C: 41.2+668 = 709.2 kJ. 0.5 kg water 60 °C to steam: 83.6+1128.5 = 1212.1 kJ. Freezing 3 kg at 0 °C: 1002 kJ free; 1.5 kg water 10 °C to ice 0 °C: 62.7+501 = 563.7 kJ given off.
### From recall
- Ethanol 500 mm3, gamma 1.10*10^-3 per K, 40 K: +22 mm3. Water from 8 to 1 °C: volume first smaller (to 4 °C), then bigger. Sauna benches of wood: bad conductor, gives heat to the skin only slowly.
- 12 km at 6 km/h and 12 km back at 4 km/h: 24/5 = 4.8 km/h, not 5. Braking 30 m/s with 1.5 m/s2: 20 s. Highest point of a ball: v = 0, a = -10 m/s2. v is the derivative of s: s = 3t^2+2t+5 gives v = 6t+2. 2 m/s, 3 s, 4 m/s2: 6+18 = 24 m.
- Schwere Masse: hang the body quietly on a Kraftmesser, m_s = F_G/g; every test with a change of motion measures the Trägheit. Bacteria 500, double every 20 min, 2 h: 32 000. lambda 0.035 per year: doubling 19.8 y.
### For B49 (from rearranging and exam)
- Q = c m Delta T + m L (L = latent/phase change heat per kg): c = (Q - m L)/(m Delta T); Delta T = (Q - m L)/(m c). Peel off from outside to inside: plus with minus, times with divide; 2 steps.
- 3 kg ice 0 °C to water 80 °C: 3*(334+334.4) = 2005.2 kJ. 0.2 kg ice -10 °C to steam 100 °C: 0.2*(20.6+334+418+2257) = 605.92 kJ. 1.2 kg evaporate: 2708.4 kJ; 1670 kJ melt 5 kg; condensing 0.1 kg: 225.7 kJ free; 167 kJ melt 0.5 kg.
### For B28 (from "Guess first")
- Pushing a crate evenly on a level floor: push = friction = mu m g (120 kg, 0.2: 235 N; 80 kg, 0.4: 314 N). Mercury g = 3.7: 75 kg weighs 278 N; mass is the same everywhere.
- (Note to the line above: the screen did not name L; from its place it must be what is called q_S or q_V here.)
### For B49 (from trainer), B48 (from explain), From recall
- 1.7 kg water at 100 °C evaporate: 3836.9 kJ; 668 kJ melt 2 kg ice; 3 kg water 50 °C to steam: 3*(209+2257) = 7398 kJ.
- Delta Q = heat taken in or given off, in joule. c = Wärmekapazität pro Masse.
- Quecksilber melts at -39 °C, boils at 357 °C: at -50 °C solid. Gas is easy to compress: its particles are far apart. Closed rigid can warmed: pressure rises (faster particles hit the wall more often and harder). Horse and cart: Actio and Reactio act on different bodies, so they do not cancel. 45 N on 18 kg: 2.5 m/s2.

## B50 Coulomb-Kraft formulieren und berechnen
- Gleichnamige Ladungen (++ or --) stossen sich ab, ungleichnamige (+-) ziehen sich an. A repels B, B repels C: A and C have the same sign, repel. The force lies on the Verbindungslinie of the charges.
- Coulombsches Gesetz (Charles Augustin de Coulomb, about 1785): F = 1/(4 pi eps0) * q1 q2 / r^2 = k q1 q2 / r^2, in newton. Coulomb-Konstante k = 1/(4 pi eps0) = 8.99*10^9 N m^2/C^2; elektrische Feldkonstante eps0 = 8.854*10^-12 As/(Vm).
- Conditions: ruhende charges, punktförmig or kugelsymmetrisch verteilt. r = Mittelpunkt to Mittelpunkt, not between surfaces: radii 1 cm each + 8 cm gap: r = 10 cm; r = 30 cm, radii 4 and 6 cm: gap 20 cm.
- Method: µC -> C (1 µC = 10^-6 C, 1 nC = 10^-9 C), cm -> m, square r. For the Betrag leave out the signs; the sign only tells the direction (minus = attraction).
- Examples: 1 µC, 1 µC, 0.1 m: 0.899 N (weight of about 100 g chocolate). 2 and 8 µC, 0.2 m: 3.596 N. 3 and 4 µC, 30 cm: 1.2 N. 5 nC and -20 nC, 5 cm: 3.6*10^-4 N = 0.36 mN.
- Proportions: F ~ q1 q2 and F ~ 1/r^2 (umgekehrt proportional to the square of the distance). Distance x2: 1/4; x3: 1/9; x4: 1/16 (Sechzehntel); half: 4 times. Charge x5: force x5. Several changes: factor m1*m2/n^2 (charges times m1, m2, distance times n). Both charges and r doubled: factor 1, 0.8 N stays. One charge x2, r x3: 2/9, 0.9 -> 0.2 N. In the diagram the curve falls steeply.
- Distance wanted: times r^2, divide by F, root: r = sqrt(k q1 q2/F). 4 and 1 µC, 0.4 N: k q1 q2 = 0.03596 N m^2, r = 0.30 m; 1.6 N (4 times): half, 0.15 m. 3 and 6 µC, 0.5 N: 57 cm. Do not forget the root.
- Medium (oil): eps0*eps_r instead of eps0. eps_r belongs to the substance, vacuum 1, air about 1; it stands in the Nenner, so F is divided by eps_r: 0.6 N in air, eps_r = 3: 0.2 N. eps_r = F_Luft/F_Medium: 2.4/0.6 = 4.
- Actio = Reactio: the formula has the product q1 q2, so both charges feel the same size of force, entgegengesetzt, also when the charges differ. +8 and +2 µC, right one gets 0.4 N to the right: left one 0.4 N to the left.
- Superposition: several charges: work out each force alone with Coulomb, then add as Vektoren (arrows with direction): same direction add, opposite subtract. 0.6+0.3 right = 0.9 N. 0.70 right, 0.25 and 0.15 left: 0.30 N right.
- Row: +1 µC (x=0), +2 µC (0.2 m), -3 µC (0.4 m), force on the middle: left repels 0.45 N right, right attracts 1.35 N right: 1.80 N right. With +3 instead: 0.90 N left. +2, +1, +4 µC at 0, 0.3, 0.6 m: 0.2 right against 0.4 left = 0.2 N left. Charge in the middle between two equal charges: total 0.
- Oblique forces on squared paper (1 Häuschen = 1 mN): move F2 so that its foot sits at the tip of F1 (length and direction stay). Total goes from the first foot to the last tip: add squares, left and down negative. (4|1)+(2|7) = 6 right, 8 up. (3|2)+(-5|-1) = 2 left, 1 up. Length with Pythagoras: sqrt(6^2+8^2) = 10 mN; adding the lengths is wrong. (5|0)+(-2|4): 5 mN. (8|-1)+(4|6) = (12|5): 13 mN.
### From recall
- p = m v: 80 kg, 7 m/s: 560 kg m/s; ball 0.4 kg with p = 6: 15 m/s; 4 kg at 2 right and 3 kg at 5 left: 8-15 = -7 (left). lambda 0.25 per h: T1/2 = ln2/lambda = 2.77 h. 50 bacteria at 3 h, 400 at 12 h: 3 doublings in 9 h: 3 h. 1200 U/min: f = 20 Hz, omega = 125.7 1/s. Bromine -7 to 59 °C: liquid over 66 K.
- Thermoskanne: Doppelwand brakes Leitung and Strömung, hardly Strahlung (goes through empty space), so it is verspiegelt inside. Angriffspunkt = where the force arrow begins.
### For B50 (from vector route, exam 19/19; trainer still open)
- Every charge acts for itself; the forces are added as Vektoren, not as Beträge. Tip of the total: (2|0)+(2|-3) = (4|-3); (4|1)+(0|-4) = (4|-3); (1|2)+(3|1) = (4|3): each 5 mN with Pythagoras.
- Sums: 4 and 2 µC, 30 cm: 0.799 N. 6 and 2 µC, 1.2 N: r = 0.300 m. 2 and 5 µC, 0.9 N: 0.32 m. 2.3 nC and -1.7 nC, 0.8 m: 5.49*10^-8 N. +2, +3, -1 µC at 0, 0.3, 0.6 m, force on the middle: 0.599 right + 0.300 right = 0.899 N right.
- Factors: r x3: 0.36 -> 0.04 N; eps_r = 2: half; force to a quarter: double r; q1 x3, q2 x2, r x3: 6/9, 9 -> 6 N; q1 x3, q2 x2, r x2: 6/4, 2.4 -> 3.6 N.
### For B28 (from "Guess first")
- Gleichmässig rutschen: push = Reibung = mu*m*g: 100 kg, 0.6: 589 N; 120 kg, 0.4: 471 N; 60 kg, 0.3: 177 N.
### From recall
- Two equal cars, 2 m/s right and left: same Beträge, Impulse differ in the sign, sum zero. Thermoskanne brakes the heat flow in both directions (iced tea stays cold), it does not cool actively. Siedeverzug: a shake is enough and the water evaporates suddenly.
- omega: f = 1 Hz gives 6.28 1/s; T = 2 s and 30 U/min both 3.14 1/s. Force arrow = length times Massstab: 4.2 cm at 15 N per cm = 63 N.

## B51 Was ist ein elektrisches Feld?
- Elektrisches Feld = Raum, in dem eine elektrische Ladung eine Kraft erfährt. Invisible; you notice it only by the Kraft on a charge. Every charge builds up a field around itself (stronger near the ball). The Probeladung is only the Messfühler: take it away and the field of the ball is still there.
- Feldstärke E = F/q (Kraft on the Probeladung divided by the Probeladung). Unit N/C. At the same point E does not depend on the Probeladung: double charge = double force, quotient the same. 0.06 N, 2*10^-5 C: 3000 N/C. 0.008 N, 2*10^-6 C: 4000. 0.045 N, 3*10^-6 C: 15 000 N/C. 2 µC feels 0.01 N (E = 5000), 6 µC at the same point 0.03 N.
- Turned round: F = q*E, q = F/E. 8 µC in 2500 N/C: 0.02 N = 20 mN. 5 µC in 4000: 0.02 N. 0.006 N in 2000 N/C: 3 µC. 0.012 N in 4000: 3 µC. 1 mN = 10^-3 N, 1 µC = 10^-6 C, 1 nC = 10^-9 C.
- 1 N/C = 1 V/m (number stays the same). Why: 1 V = 1 J/C and 1 J = 1 N*1 m; divide by metre: N/C. Electric field of the Earth near the ground, fine weather: about 130 V/m on average; on 2*10^-6 C: 2.6*10^-4 N; 1.3*10^-3 N there: q = 10 µC.
- Between two metal plates (at a Netzgerät) the field is the same everywhere: E = U/d (Spannung by Plattenabstand, d in METRES). 500 V, 2 cm: 25 000 V/m; on 4 nC: 10^-4 N = 0.1 mN. 200 V, 5 cm: 4000. 300 V, 1.5 cm: 20 000. 1200 V, 4 cm: 30 000 V/m, on 3 nC 9*10^-5 N = 0.09 mN.
- Direction: E is a Vektor (Betrag and Richtung). Feldrichtung = direction of the force on a POSITIVE Probeladung. q > 0: E and F same direction. q < 0: opposite; Betrag E = F/|q|. Negative charge pulled left: E to the right. Field 5000 N/C down, q = -4 µC: 0.02 N up.
- Field of a charged ball (from Coulomb F = k Q q/r^2, divide by q): E = k*Q/r^2, k = 8.99*10^9 N m^2/C^2 = 1/(4 pi eps0). Does not contain the Probeladung. r from the Mittelpunkt, in m. 2 nC, 30 cm: about 200 V/m. 5 nC, 15 cm: about 2000 V/m. Distance x2: 1/4; x3: 1/9 (900 -> 100 V/m); half: 4 times (800 -> 3200).
- Superposition: each charge makes its own field; add as vectors E = E1 + E2 + ... (Parallelogramm), not the Beträge. Same direction: add; opposite: subtract (700 right, 1200 left: 500 N/C left); equal and opposite: 0 (middle between two equal positive charges).
- Oblique on squared paper: foot of E2 at the tip of E1, add squares, left and down negative: (1|2)+(4|10) = (5|12); (-2|3)+(5|-1) = (3|2). Total = arrow from start to last tip, length with Pythagoras, times Massstab (1 Häuschen = 1000 N/C): 13 squares = 13 000 N/C; (-3|4): 5000; (6|5)+(2|10) = (8|15): 17 000. 3000 right and 4000 up: 5000 N/C.
### From recall and explain (D19 11:35-12:48)
- Block's own short words: Druck = senkrechte Kraft pro Fläche. Hydraulische Presse = zwei verbundene, mit Flüssigkeit gefüllte Zylinder mit Kolben verschiedener Fläche; verstärkt eine Kraft.
- F*t = m(v - v0): 600 N for 0.02 s on 0.4 kg from rest: 30 m/s. Before: v0 = v - F t/m: 12 N, 2 s, 8 kg, v = 9: 6 m/s. Area in the F-t-Diagramm = Impulsänderung: 0 to 30 N in 2 s, then 3 s at 30 N: 30+90 = 120 N s.
- F_r = 4 pi^2 m r/T^2 (30 kg, 5 m, 10 s: 59 N); T x2: a quarter. 1000 kg, 15 m/s, r 45 m: 5000 N. Clockwise, you are right of the middle: v down, a left.
- Resultierende between 6 N and 20 N: F1+F2 = 20, F1-F2 = 6: 13 and 7 N. Boiling point about 1 °C less per 300 m: 4500 m: 85 °C.
- Wet jacket: water has pushed out the enclosed Luft and conducts better. Two thin pullovers: resting air between the layers. Wind blows the warm air at the skin away. Dichtung at doors brakes Strömung; tight rooms still need Luftaustausch (damp, used air).
### For B50 (from trainer, done)
- 12 N, r x2: 3 N. 9 N, q2 x3, r x3: 3 N. +1, +1, -6 µC at 0, 30, 60 cm, on the middle: 0.0999*(1+6) = 0.699 N.
### For B51 (from vector route, exam 18/18, trainer; block complete)
- Superposition on the grid: (4|-2)+(4|-4) = (8|-6): 10 squares = 10 000 N/C; (3|1)+(1|2) = (4|3): 5000; (-3|0)+(0|-4): 5000.
- 5 µC in 5000 N/C: 25 mN. 10 µC in 7000: 70 mN. 9 mN in 1000 N/C: 9 µC. 40 mN in 8000: 5 µC. 19 mN on 10 µC: 1900 N/C. -2 µC, 48 mN to the left: 24 000 N/C to the right. 1*10^-6 C in the Earth's field 130 V/m: 1.3*10^-4 N.
### From recall and explain (D19 13:14-14:03)
- 10 km = 10 000 m; 20 mm = 20 000 µm; 2 cm^3 = 2*10^-6 m^3.
- Schlechter Wärmeleiter = Stoff, der Wärme kaum leitet (Luft, Holz). Guter Wärmeleiter = leitet Wärme gut (Metalle, Wasser, as the block says). Fat conducts badly: a whale's thick fat layer brakes the Wärmeleitung from body to water.
- Cannon: total Impuls stays zero, it gets the same Impuls backwards (Rückstoss). Lamp 3 kg on two vertical cables: 29.43/2 = 14.72 N each.
## B52 Feldlinien zeichnen und lesen (story done, exam open)
- Feldlinien = Modell (idea of Michael Faraday) to show an electric field: Richtung and Stärke. No threads in space: only some are drawn, the field is also in the gaps, a charge between two lines feels a force too.
- Drawing: put a Probeladung at many points, note the direction of the force each time, connect points whose directions fit.
- Tangente = straight line that just touches the Feldlinie in a point; it gives the direction of the force on a POSITIVE charge there (not the Betrag, not the path). On a negative charge (Elektron) the force is exactly against the line. Elektron beside a positive ball: line away from the ball, force towards it.
- Lines begin at positive charges (Quelle) and end at negative ones (Senke). Positive Punktladung: radial nach aussen; negative: radial nach innen.
- Plus and minus side by side: Bögen from plus to minus, only the line exactly in the middle (joining the two centres) is gerade. Positive Probeladung between them (plus left, minus right): both forces to the right, they add up. Two equal positive balls: no line from one to the other, both are Quellen, lines bend away from each other; in the middle the forces cancel.
- Liniendichte = Feldstärke: the closer the lines, the stronger the field. Away from a Punktladung they spread: field gets schwächer. Lines 2 mm apart at A, 6 mm at B: same charge feels the bigger force at A.
- Feldlinien never cross (schneiden sich nie): at the crossing there would be two tangents = two directions, but each point has exactly one total force.
- Elektrostatisches Feld: lines meet the surface of a charged (metal) ball senkrecht, 90 deg. Reason: a slanting field would have a part along the surface and push the charges sideways, they would not come to rest. The Erdfeld too is perpendicular to the ground near it.
- Homogenes Feld = same strength and direction everywhere: parallel, equally spaced lines. Between two big, close, oppositely charged plates approximately homogen; only at the edge the lines bend outwards. Force on a charge there is the same everywhere, also closer to one plate.
- Inhomogenes Feld = strength and direction (density of lines) change from place to place, e.g. around a Punktladung (Radialfeld).
### From recall and derivation (D20 09:05-10:13)
- Derivation Grenzwinkel (B33), order: F_H = m g sin a; F_R = mu m g cos a (biggest Haftreibung); in the Grenzfall both equal: m g sin a = mu m g cos a; divide by m g: sin a = mu cos a; divide by cos a: tan a = mu. Wrong lines: F_H = m g cos a (that is F_N), tan a = mu m g, sin a = mu.
- Box 6 kg with parcel 2 kg on it: F_N of the ground = 8*9.81 = 78.48 N. Ski on a slope: F_N perpendicular away from the slope.
- Press 3 and 90 cm^2, small piston 45 cm down: big one rises 45*3/90 = 1.5 cm. Real press: a bit less force because of Reibung. 350 000 Pa = 3.5 bar. Stamp pressed at a slant: less pressure, only F perpendicular counts.
- Table legs with 1/5 of the area: pressure x5. Water column 0.02 m^2, 3 m: 60 kg. Mars g = 3.7: 180 kg weigh 666 N. g = F_G/m: 60 N / 2.5 kg = 24 m/s^2.

### For B52 (exam 15/15, block complete)
- Exam words: Plattenkondensator = the two big charged plates close together; field between them approximately homogen (big plates, small distance). Inhomogen: direction and density change from place to place.
### From trainer B4, explain B50, recall (D20 10:14-11:40)
- 69 000 000 = 6.9*10^7. (3*10^7)(2*10^-1) = 6*10^6. 5 µm = 5*10^-6 m = 5*10^-9 km.
- eps_r: Materialkonstante; in the medium eps0*eps_r replaces eps0; vacuum 1. eps0 = Naturkonstante 8.854*10^-12 As/(Vm).
- p = F/A: 80 kg on 0.2 m^2: 784.8 N, 3924 Pa (never put in the mass directly). A = F/p: 240/60 000 = 0.004 m^2 = 40 cm^2. 250 cm^2 = 0.025 m^2. h = p/(rho g): 117 720/9810 = 12 m (kPa into Pa first).
- Press: Flächenfaktor also for loads in kg: area x50: 3 kg holds 150 kg.
- Sine is never bigger than 1, Hypotenuse in the Nenner. Triangle 5, 12, 13, alpha opposite 5: cos = 12/13 = 0.923. Rope at 40 deg, horizontal part 100 N: F = 100/cos 40 = 130.5 N.
- Gewichtskraft always points to the ground, also on a slope or while a ball rises. Spring: 250 N/m * 0.06 m = 15 N.

## B53 Gerader Leiter, Spule und Elektromagnet (story done, exam open)
- Hans Christian Ørsted (Däne) 1820: a current deflects a Kompassnadel. Every electric current produces a Magnetfeld. Before that magnetic fields were known only from magnets.
- Gerader Leiter: Feldlinien = konzentrische Kreise around the wire, in planes senkrecht to the wire. A compass needle lies along the circle (not towards the wire, not parallel to it). Further out the lines are further apart.
- Rechte-Faust-Regel: thumb = technische Stromrichtung (plus to minus), bent fingers = Feldrichtung. Electrons flow the other way (minus to plus), do not point the thumb after them. Current up (towards the viewer, dot), seen from above: gegen den Uhrzeigersinn. Current down: im Uhrzeigersinn. Reversing the current reverses the Umlaufsinn.
- Horizontal wire, current to the north: above the wire field to the east, below to the west, on the east side down. Current to the south: above to the west.
- B = magnetische Flussdichte: how strong the magnetic field is, unit Tesla (T); 1 µT = 10^-6 T; at wires usually µT.
- Gerader Leiter: B = mu0 mu_r I/(2 pi r), in air mu_r about 1; mu0 = 4 pi*10^-7 Vs/(Am) (magnetic constant). Short: B = 2*10^-7 * I/r, r in METRES. 5 A, 0.05 m: 20 µT. 10 A, 2 cm: 100 µT. 8 A, 4 cm: 40 µT.
- B ~ I and B ~ 1/r (umgekehrt proportional, curve is a Hyperbel): distance x2 half, x3 a Drittel (not a ninth, that is 1/r^2 as with Coulomb), x4 a quarter. 100 µT at 2 cm: 25 µT at 8 cm. 15 µT at 12 cm: 45 µT at 4 cm.
- Two changes: current times a, distance times b: B times a/b. 30 µT, I x4, r x3: 40 µT. 40 µT, I x3, r x2: 60 µT (factor 1.5).
- Distance wanted: r = 2*10^-7*I/B. 6 A, 24 µT: 5 cm. 9 A, 30 µT: 6 cm.
- Lange Spule: the fields of the Windungen add up, inside homogen (parallel, equally dense lines). B = mu0 mu_r n I/l, n = Windungszahl, l = length of the coil in m; air mu_r = 1. 500 turns, 0.25 m, 2 A: 5.03 mT; 1000 turns: 10.05 mT. 600 turns, 0.3 m, 1.5 A: 3.77 mT.
- B of the coil ~ I, ~ n, ~ 1/l (pulled to double length: half). Querschnittsfläche is not in the formula: a thicker coil has the same field inside.
- Current wanted: I = B l/(mu0 n). 2 mT, 400 turns, 0.2 m: 0.8 A; 800 turns: 0.4 A. 3 mT, 500 turns, 0.25 m: 1.2 A.
- Eisenkern: iron is ferromagnetisch, its Weiss'sche Bezirke line up, the field gets mu_r times stronger. 5 mT, mu_r 100: 0.5 T. 2 mT, mu_r 300: 0.6 T. Ferromagnetisch: Eisen, Cobalt, Nickel, Ferrite (mu_r much bigger than 1, about 4 to 15 000). Kupfer, Aluminium, Glas practically do not strengthen the field (stays 5 mT).
- Sättigung: iron is gesättigt at about 2 T (all Weiss'sche Bezirke lined up), then it does not strengthen further. 0.01 T with mu_r 1000 does NOT give 10 T. So MRT uses supraleitende Spulen without iron core.
- Elektromagnet = Spule + Eisenkern: schaltbar, strength regelbar by the current, two poles like a Stabmagnet; reversing the current swaps N and S. A Dauermagnet cannot be switched off.
- Uses: Relais (coil pulls a piece of iron, this closes or opens a contact: small current switches a big one), Türöffner, Klingel, Lasthebemagnet on cranes, Magnetschienenbremse, Schrottsortierung.
### For B53 (from "Guess first", exam 19/19; trainer still open)
- Erdmagnetfeld: about 50 µT = 0.05 mT. Cable 10 A, 20 cm: 10 µT; 100 A, 2 m: 10 µT: a few metres from a line the Erdfeld is already stronger.
- Coil 700 turns, 25 cm, 1 A: 3.52 mT; 1000 turns, 45 cm, 2 A: 5.585 mT. Eisenkern makes it again hundert- bis tausendmal stronger: 400 turns, 0.2 m, 1 A, mu_r 200: 0.50 T.
- 27 A, 30 µT: r = 18 cm; 20 A, 40 µT: 10 cm. 120 µT, I x2, r x3: 80 µT. Current to the east: above the wire the field points south.
### From recall and "Find the mistake" (D20 12:05-12:56)
- B29: sin a = G/H gives G = H sin a (never H/sin a): a Kathete is never longer than the Hypotenuse. H 60, sin 0.8: 48. Check with the Grenzfall: sin 0° = 0 (flat ramp, no Hangabtrieb), cos 0° = 1.
- Sign (4 kg) in the middle of a rope, both halves 25° below horizontal: 2 F sin a = m g, F = 39.24/(2 sin 25°) = 46.4 N.
- Manometer 0 bar relative (flat open tyre) = same pressure as outside, absolute about 1 bar. F = p A: 400 kPa on 0.005 m2: 2000 N. Flap 0.2 m2, 5 m deep: 49 050 Pa, 9810 N. A longer lake, same depth: same pressure at the dam.
- Spring 15 cm, D = 120 N/m, 6 N: 5 cm longer = 20 cm. In the F-Delta x diagram the slope is D: steeper = harder.
- Book 10 N pressed down with 5 N: F_N = 15 N. Normalkraft = Kontaktkraft, gone at once without contact; the Gewichtskraft acts without touching.
## B54 Reflexionsgesetz: Einfallswinkel = Reflexionswinkel (story done, exam open)
- Einfallslot (Lot) = helper line perpendicular (senkrecht) to the mirror at the point where the ray hits (Auftreffpunkt). Einfallswinkel alpha and Reflexionswinkel alpha' are BOTH measured to the Lot, never to the surface.
- Reflexionsgesetz: alpha = alpha'. The reflected ray leaves on the other side of the Lot. Einfallender Strahl, Lot and reflektierter Strahl lie in one plane (Ebene). Perpendicular hit: both angles 0° (not 90°), the ray runs back in itself along the Lot.
- Most frequent mistake: angle to the surface given. First convert: alpha = 90° - angle to the surface. 50° to surface: 40°; 65°: 25°; 18°: 72°. Reflexionswinkel 55°: 35° to the surface.
- Angle between the two rays = 2*alpha (35°: 70°). Surface 70°: alpha 20°, between 40° (not 2*70). Backwards: halve, then 90° minus: 80° between: alpha 40°, surface 50°; 64°: alpha 32°, surface 58°. Laser turned from 20° to 35°: alpha' = 35°.
- Reflexion = part of the light that hits a surface is thrown back. Smooth surfaces (glass, calm water) show mirror images (Spiegelbilder). Rough ones (paper, cloth, concrete) throw light in all directions: no image. Wind on the lake: surface no longer smooth, image gone, but the law still holds at every point.
- Diffuses Licht / diffuse Beleuchtung = soft light from many directions, hardly dazzles; glass panes are seen better (big light ceiling) than under strong spots, which make disturbing reflexes.
- Curved mirrors: Hohlspiegel, Wölbspiegel, Parabolspiegel (e.g. in a Scheinwerfer): the same law at each point, only the Lot points in another direction everywhere, so parallel rays leave in different directions.
- Squares (Häuschen): the part along the mirror stays, the part perpendicular to it turns round. Horizontal mirror: 3 right, 4 down becomes 3 right, 4 up; 5 right 2 down: 5 right 2 up. Vertical mirror (wall): 4 right 1 up becomes 4 left 1 up. Slope stays: 6 right 3 down, then after 10 right it is 5 up.
- Angle from squares: tan = Gegenkathete/Ankathete. To the Lot (horizontal mirror): tan alpha = waagrecht/senkrecht (opposite the angle lies the horizontal piece). 3 and 4: tan alpha = 0.75, alpha = tan^-1(0.75) = 36.9°. 6 right 2 down: tan = 3. 2 right 5 up: 22°; 5 right 3 down: 59°; 4 and 4: 45°.
- tan^-1 = arctan = Umkehrtaste (SHIFT or 2nd, then tan). Calculator on Grad/DEG: tan^-1(1) = 0.785 means it is not on DEG. Swapped numbers give the angle to the surface: tan^-1(4/3) = 53°, check 37° + 53° = 90°.
- Reflected at 40° to the Lot, rises 5 cm: horizontal 5*tan 40° = 4.2 cm.
- Rückstrahler (bike): smooth outer faces and prisms (Prismen) inside send light back the way it came, also when it comes in at a slant. Two mirror faces at a right angle: after two reflections the light runs back parallel, whatever the angle. A plane mirror sends light back only when hit exactly perpendicularly, otherwise to the other side of the Lot. So a driver sees the bike earlier.
### For B49 (from explain), B53 (trainer done, block complete), From recall (D20 12:56-13:16)
- Verdunstungskälte = cooling because evaporating liquid takes the Verdampfungswärme from its surroundings.
- 17 A, 2 cm: 170 µT. 80 µT, I x3, r x2: 120 µT. Coil 200 turns, 20 cm, 2 A, mu_r 300: 0.754 T (Sättigung ignored).
- 2700 N, at most 6000 Pa: A = F/p = 0.45 m2. 11 000 m deep in the sea: about 108 MPa. Steeper ramp: F_N = m g cos a gets smaller, Hangabtriebskraft bigger; 15 kg, 25°: 133.4 N. Spring 40 N/m, 12 cm, body at rest: 4.8 N, 0.49 kg.
### For B54 (from vector route, exam 18/18; trainer still open), D21 09:00-09:51
- Horizontal mirror, squares: comes from 1 right 5 up: goes to 1 left 5 up, alpha = tan^-1(1/5) = 11°. From 4 right 2 up: 4 left 2 up, 63°. From 2 left 5 up: 2 right 5 up, 22°.
- Rays perpendicular to each other: alpha = 45°. 110° between the rays: alpha 55°, 35° to the surface. 26° between: 13°, 77° to the surface. 25° to the surface: 130° between; 16°: 148°.
### From recall, B34 (area exercise), B53 (explain)
- Stretching a spring further from s1 to s2 (F-s diagram): work = rectangle + triangle on top = 1/2 D s2^2 - 1/2 D s1^2. 400 N/m, 0.3 to 0.4 m: 12 + 2 = 14 J (32 - 18). 500 N/m, 0.2 to 0.4 m: 20 + 10 = 30 J. 200 N/m, 0.2 to 0.4 m: 12 J. The force grows, so every further cm costs more.
- Ramp made steeper: Gewichtskraft keeps size and direction (straight down), only the split into components changes. 24.525 N: m = F_G/g = 2.5 kg; 7 kg: 68.67 N.
- q_S has kJ/kg without K because the temperature stays constant in the Phasenwechsel (no delta T to divide by).
- Sättigung = state in which a Ferromagnet does not strengthen the field further (iron about 2 T). Elektromagnet = coil, mostly with iron core, field made by the current and switched on and off with it.
## B55 Brechungsgesetz von Snellius (story done, exam open)
- Brechungsindex n = c0/c = speed of light in vacuum / speed in the material, no unit. Big n = slow light. Vacuum 1, every material n > 1. Air 1.0003 (calculate with 1.00), water 1.33, glass about 1.5, diamond about 2.4. Diamond: 3/1.24 = 2.42 (powers of ten cancel). n = 1.5 is faster than n = 2.0.
- Light has 1/n of the vacuum speed: glass 1/1.5 = 66.7 %, diamond 1/2.4 = 42 %.
- Optisch dichter = bigger n; dünner = smaller n. Into the denser medium: zum Lot hin (beta < alpha; air to water). Into the thinner one: vom Lot weg (beta > alpha; glass to air, glass to water). Same n (glass 1.5 in oil 1.5): no bend; only the difference counts.
- Brechungsgesetz (Willebrord Snellius, 1621): n1 sin a = n2 sin b; a = Einfallswinkel, b = Brechungswinkel, both to the Einfallslot, NOT to the surface (given 35° to the surface: a = 55°). Also sin a/sin b = n2/n1 = c1/c2 (= v1/v2). Incoming ray, Lot, refracted ray lie in one plane.
- Hits perpendicularly (90° to the surface = 0° to the Lot): sin 0 = 0, goes straight on without bend.
- Method: sin b = n1/n2 * sin a, then b = sin^-1 (= arcsin; SHIFT or 2nd, then sin), calculator on DEG. sin b = 0.5: 30°. Check: zum Lot or weg fits n?
- Air to water: 40° -> 28.9°; 50° -> 35.2°. Air to glass 1.5: 30° -> 19.5°; 55° -> 33.1°. Water to air: 20° -> 27.1°; 30° -> 41.7°; 35° -> 49.7°; 28.9° -> 40° (the path is reversible, same equation both ways). Water to glass 50° -> 42.8°. Glass to water 35° -> 40.3°.
- Unknown material from air: n = sin a/sin b. 50°, 30°: 1.53. 60°, 35°: 1.51 (could be glass).
- Speeds: smaller angle to the Lot = slower light. v2 = v1*sin b/sin a. Plastic block 50°/30°: 3e8*0.5/0.766 = 1.96e8 m/s. 45° -> 25° from air: 1.79e8 m/s. a = 30°, b = 50°: v2 is bigger, 1.53 v1.
- Totalreflexion: calculation gives sin b > 1 (impossible), so no refracted ray, all light is reflected. Water to air 60°: 1.33*0.866 = 1.15. Glass to air 50°: 1.15. Only possible into the SMALLER n (glass to water yes; air to glass, water to glass, air to water no).
- Grenzfall: b = 90°, sin b = 1, ray runs exactly along the surface: sin a = n2/n1. Glass to air 41.8°, water to air 48.8°, glass to water 62.5°. Below it is refracted, above it all is reflected.
- Atmosphere: denser at the bottom, n slightly bigger there, light is refracted bit by bit, path bends towards the earth. So the Sun is still seen when it is slightly under the horizon; a star near the horizon appears a bit too high. Similar: flicker (Flimmern) above hot roads. Moon has no atmosphere: Sun disappears exactly at the horizon.
### From trainers B36, B54 (block complete) and recall (D21 09:52-11:33)
- 514 K = 240.85 °C; 21 °C + 46 K = 340.15 K; 86 °C times 3 (absolute): 804.3 °C. Ray 76° to the mirror surface: 28° between the rays.
- Horizontal pull, constant speed: F = mu m g. 8 kg, 19.62 N: mu 0.25. Sledge 5 kg + child, 29.43 N, mu 0.1: 30 kg together, child 25 kg. Ramp: max friction = mu m g cos a (3 kg, 15°, 0.5: 14.2 N).
- 0.75 kg ice melting: 250.5 kJ. 0.5 kg ice 0 °C to water 40 °C: 167 + 83.6 = 250.6 kJ. 835 kJ melt 2.5 kg. Evaporating 1 kg water takes about 6.8 times the energy of melting 1 kg ice (2257/334). Stronger heating of melting ice: melts faster, stays 0 °C. Same heat and mass, c 4 times smaller: Delta T 4 times bigger. 1500 W for 4 min = 360 kJ.
- Olive oil c about 2, water 4.2 kJ/(kg K): 1 kg oil needs about half the heat for the same warming; c says nothing about boiling or "contained heat". Freikörperbild: never draw the table AND the Normalkraft (counted twice).
### For B55 (from derivation, exam 19/19; trainer still open), B51, B24, B34 (D21 11:46-12:37)
- Order of a refraction calculation: Brechungsgesetz, solve for sin b = n1 sin a/n2, put numbers in, Arkussinus. Air to diamond 2.42, 70°: sin b 0.388, b = 22.8°. Air to glass 50°: 0.511, 30.7°. 65°: 0.604, 37.2°.
- Wrong lines: n1 cos a = n2 cos b (angles are to the Lot, so sine); n2 and n1 swapped (b would get bigger in the denser medium); b = 50°/1.5 = 33.3° (the law holds for the sines, not for the angles). In the denser medium the angle to the Lot is smaller.
- Exam: water to glass 30°: 26.3°. n 1.6 to 1.9, 15°: 12.6°. n 1.3 to air, 25°: 33.3°. Air to 1.5, 35°: 22.5°. Glass to air 30°: 48.6°. Air 45°/28°: n = 1.51; 30°/19.5°: 1.50. Water: 75.2 % of c0. sin a/sin b = c1/c2: b < a means c2 < c1. Frequent mistake: calculator on RAD instead of DEG.
- B51 in the block's words: N/C = Einheit der Feldstärke, Newton pro Coulomb, equal to V/m. Probeladung = kleine Ladung q, with which one measures the force and so the field at a point.
- Work in a tensioned spring: W = 1/2 F s, so F = 2W/s. W = 1/2 m v^2 - 1/2 m v0^2: plus 1/2 m v0^2, times 2, divided by m, root: v = sqrt((2W + m v0^2)/m). Undo from the outside in; opposite of square is the root.
- Elektronisches Thermometer in order: temperature of the Fühler rises, Widerstand of the Heissleiter sinks, at constant Spannung the current rises, display shows it digitally.
## B56 Bausteine des Atoms und Aufbau des Kerns (rm-physik-physik-47-1; story done, exam open)
- Atom = Hülle (electrons, negative) + Kern (protons and neutrons, positive). Atom radius about 10^-10 m, Kernradius about 10^-15 m: Kern : Atom about 1 : 100 000. Kern 1 mm: atom 100 m; 3 mm: 300 m; atom 200 m: Kern 2 mm. An atom is almost only leerer Raum.
- Nukleonen = protons + neutrons. One is about 1800 times as heavy as an electron; over 99.9 % of the mass is in the Kern. Masses: m_P = 1.673*10^-27 kg, m_N = 1.675*10^-27 kg (Neutron a tiny bit heavier). He nucleus (4 nucleons) = about 7200 electrons.
- Rutherford: team shot positive Alphateilchen at a thin Goldfolie. Almost all flew straight through (atom almost empty), few strongly deflected, some thrown back (came very near a heavy, positive Kern; electrons are far too light). So mass and positive charge sit in a tiny Kern. End of the older "Rosinenkuchen" picture (electrons in a positive dough). Neutron: James Chadwick, only 1932, hidden so long because it has no charge.
- Symbol: top left Massenzahl A = all nucleons; bottom left Kernladungszahl Z = protons (chemistry: Ordnungszahl), Z fixes the element. A = Z + N, N = A - Z. Fe 56/26: 30 n; C 12/6: 6; U 235/92: 143; 53 p + 78 n: A 131; 8 p + 10 n: 18. Exception: normal hydrogen H-1 is a single proton, no neutron.
- Isotope: same Z, different N = same element. Chemically almost the same, because the Hüllen have equally many electrons. Same A or same N alone is not enough. (17p 18n and 17p 20n are Isotope.)
- Charge: proton +e, neutron 0, electron -e, e = 1.602*10^-19 C. Kern: Q = Z e; Z = Q/e. Neutral atom: electrons = Z. O (Z 8): 12.82*10^-19 C; 17.622*10^-19 C: Z = 11 (Natrium); He nucleus 2e; Fe 26 electrons.
- Kernmasse about Z m_P + N m_N (do not swap the two masses). He-4: 6.696; tritium (1 p, 2 n): 5.023; Li-7 (3 p, 4 n): 11.72, all *10^-27 kg.
- Kernradius: R = r0 * A^(1/3), r0 about 1.21 fm, 1 fm = 10^-15 m. A 27: 3.63 fm; 125: 6.05 fm; 100: 5.6 fm; 200: 7.1 fm (double A is not double radius). A 27 times: R 3 times; 64 times: 4 times. Volume grows like the number of nucleons, so the density is about the same in all Kerne. Calculator: cube root key or ^(1/3) with brackets.
- Model/scale: Massstab = new size / real size, then times the other real size. Kern A 100 to 1 cm: 0.01/(5.6*10^-15) = 1.8*10^12; atom 10^-10 m gets about 180 m. Kern 1 mm: 18 m.
### For B55 (trainer 3/3, block complete)
- c/c0 = 1/n: n 1.6: 62.5 %. n = sin a/sin b: 35°, 18.6°: 1.80. Border case b = 90° from the substance into air: sin a = 1/n; n 1.4: 45.6°.
### For B56 (from "Guess first", exam 19/19; trainer still open), B5 (from "Guess first")
- Scale with nucleus: Pb-208 to 1 cm, atom radius 0.15 nm: 209 m. O-16 to 2 cm: 984 m. U-238 to 2 cm: 400 m. (Kernradius first with r0 A^(1/3), then new/real * atom radius.) "Eine Murmel mitten in einer riesigen leeren Kugel."
- There with 80 km/h, back with 40 km/h, same way: average 53.3 km/h = whole way / whole time. The slow part takes more time and counts more; always below the mean value of the speeds.
- Boat across the river: speeds at right angles add with Pythagoras, then times time: 4 and 3 m/s: 5 m/s, 2 min: 600 m; 8 and 1 m/s: 967 m. Less than the sum of the amounts.
- C-12 nucleus mass 2.0088*10^-26 kg; Z 26, N 32: 97.098*10^-27 kg. A 64: 4.84 fm. A 8 times: radius 2 : 1.
### For B56 (trainer 3/3, block complete)
- Model Kern 16 mm across, 1 : 100 000: atom 1600 m. Z 29, N 33: 103.79*10^-27 kg. Radius ratio R2/R1 = (A2/A1)^(1/3): 64 and 216: 6/4 = 1.5.
### From recall (D22 09:07)
- Probeladung = small charge q with which you measure the force and so the field at a point. E 4000 N/C, F 0.012 N: q = F/E = 3 µC. Ramp at constant speed: 900 J work, 620 J Hubarbeit: 280 J Reibungsarbeit (no Beschleunigungsarbeit). Work only if the object moves in the direction of the force (holding, pushing a wall, propping a shelf: none). Child 30 kg, 2.5 m: 735.75 J.
## B57 Warum es die Kernkraft braucht (rm-physik-physik-47-2; story done, exam open)
- Puzzle: protons in the Kern are all positive and repel each other electrically (Coulomb-Kraft), only that force would drive them apart. Yet stable Kerne with many protons exist (Fe, Pb). So there must be another attracting force, stronger than the repulsion: the Kernkraft. Strongest argument for it: Kerne with several protons are stable. (Not gravitation; neutrons are not negative.) Without it only the simple Wasserstoffkern (a single proton) could exist.
- Acts between ALL Nukleonen: p-p, p-n, n-n. ladungsunabhängig, so the Neutron joins in. Electric repulsion only between proton and proton.
- Origin: every proton and neutron consists of 3 Quarks, held by the starke Wechselwirkung. Almost all of it acts inside; a small rest acts outwards = Kernkraft (Restwirkung), it glues neighbouring Nukleonen. He nucleus (4 Nukleonen): 12 Quarks. Electrons have no Quarks, do not feel the Kernkraft; the electric attraction of the positive Kern holds them.
- Range: only about one Nukleonendurchmesser, about 1 fm: attraction only from direct neighbours. Coulomb-Kraft: about 100 times weaker, but reaches far: repulsion from all protons in the Kern. Kernkraft = stark, kurzreichweitig, ladungsunabhängig. Neighbouring protons: 20 000 N Kernkraft, about 200 N Coulomb. At 10 fm only the Coulomb repulsion is left. Proton at the edge of a big Kern: pulled by neighbours only, pushed by all protons.
- Limit: more protons = more total repulsion, attraction does not grow in the same measure (only neighbours). Above Z = 82 (Blei) all Kerne are instabil: the first is Z = 83. Neutronen help: they attract through the Kernkraft but repel nobody. Heavy Kerne need more neutrons than protons (Pb-208: 126 n, 82 p, 44 more). Without neutrons no Kern with several protons holds.
- Bindungsenergie = energy needed to take a Kern completely apart into Nukleonen; the same energy is set free when the Kern forms from its Nukleonen. Mostly about 8 MeV per Nukleon; most strongly bound: Ni-62 with 8.795 MeV. Total = number of Nukleonen * value per Nukleon: 50*8 = 400 MeV; Ni-62: 545.3 MeV; U-238: 1802/238 = 7.57 MeV per Nukleon (more weakly bound than Ni). 1 MeV = one million Elektronvolt, 1 keV = a thousand.
### For B57 (exam 15/15 on D22, block complete)
- 56 Nukleonen, 8.8 MeV each: 56*8.8 = 492.8 MeV in total. Above Z = 82 too big Coulomb repulsion of all protons (Z = 90: none stable).
### From recall (D22 10:04-11:36)
- A repels B and B repels C: all same sign, so A and C repel. Only opposite charges attract each other.
- epsilon_r = force in air / force in the liquid at the same distance (2.4/0.6 = 4), it stands in the denominator. One charge doubled, distance tripled: factor 2/3^2.
- Field stays when the Probeladung is removed (it only measures). Same point, triple charge: E the same, force triple. F = q E: 8 microC, 2500 N/C: 20 mN. Plates 4 cm, 1200 V, 3 nC: 0.09 mN. Negative charge: field opposite to the force.
- mu from heat: F_R = W/s, mu = F_R/F_N (360 J, 6 m, 200 N: 0.3). Slope: F_R at most mu*F_G*cos a (0.3*50*0.6 = 9 N). Angle over 90 deg: work negative.
- F_H on the grid lies along the ramp, the rest is perpendicular, together F_G: (3|-1) + (-3|-9) = (0|-10).
## B58 Gesetze als Formeln: Proportionalität und Parameter (rm-physik-physik-51-1; story done, exam open)
- Hooke: F = D*Delta l, Delta l = F/D, D = F/Delta l. D = Federsteifigkeit in N/m = force per metre of Verlängerung, the Proportionalitätsfaktor. F-Delta l graph: straight line through the origin = proportional. ALWAYS cm into m first (typical mistake: 200*2 = 400 N instead of 200*0.02 = 4 N). 6 N, 400 N/m: 1.5 cm; 150 N/m, 6 cm: 9 N.
- With a mass: first F = m*g, then F/D. 2 kg, 300 N/m: 19.62/300 = 0.0654 m = 6.54 cm. On the Moon g is smaller: less stretch.
- Only the Verlängerung is proportional, not the whole length: 12 cm without load, 14 cm at 5 N, so 16 cm at 10 N. 4 N 3 cm, so 10 N 7.5 cm (factor 2.5).
- Energy in a spring: W = (D/2)*x^2, x in m. Quadratic: x doubled, energy 4 times (force only 2 times); 25 times energy: 5 times x; 3 -> 12 cm: 16 times (2 J -> 32 J). 500 N/m, 4 cm: 0.4 J.
- Ohm: R = U/I, U = R*I, I = U/R (Merkhilfe URI). R constant: I proportional to U. 6 V, 0.3 A: 20 Ohm; 12 V, 0.4 A: 30 Ohm; 47 Ohm, 0.2 A: 9.4 V; 5 V 0.25 A, so 0.6 A needs 12 V.
- Boyle-Mariotte (temperature and Stoffmenge constant): p*V = const, p1 V1 = p2 V2, p2 = p1 V1/V2. Umgekehrt proportional: p ~ 1/V, factor 3 at V gives 1/3 at p. p-V graph: Hyperbel, falls, never reaches the axes; rectangles p*V are equally big. 2 bar 30 mL -> 12 mL: 5 bar; 1.2 bar 50 -> 20 mL: 3 bar; 3 bar 4 L -> 0.8 bar: 15 L. Test a table: product always the same (2 L 6 bar, 4 L 3 bar).
- Faktor-Denken: proportional = same factor; umgekehrt proportional = Kehrwert of the factor.
- Table without formula, y = a*x^r: see what doubling x does to y: factor = 2^r. 2: r = 1 proportional; 4: r = 2 quadratic; 8: r = 3; 16: r = 4; 1/2: r = -1 umgekehrt proportional; 1.41: r = 1/2 root. Tripling x: 3^r. Vorfaktor a = y at x = 1 (1^r = 1). x 1,2,4 / y 3,12,48: y = 3x^2; y 2,16,128: y = 2x^3; halves and y(1) = 6: y = 6/x; 1.41 and y(1) = 5: y = 5*sqrt(x), not sqrt(5x).
- Allgemeines Gasgesetz: p*V = n*R_m*T (n Stoffmenge, T in kelvin, R_m a fixed number). Hold two quantities fixed: the other two on different sides = proportional, on the same side = umgekehrt proportional. T, n fixed: Boyle-Mariotte. p, n fixed: V ~ T Gay-Lussac. V, n fixed: p ~ T Amontons (closed steel bottle in the sun: pressure rises; 300 K 2 bar -> 450 K 3 bar). p, T fixed: V ~ n. V, T fixed: p ~ n.
- Mechanische Spannung sigma = F/A (force per Querschnitt). Double A: half sigma. 60 N on 1.5 mm2: 40 N/mm2.
- Dehnung epsilon = Delta l/l0 (Verlängerung / Ausgangslänge). sigma = E*epsilon. E = Elastizitätsmodul, depends only on the material (thick and thin wire of the same steel: same E, but not same D or same Dehnung at the same force). sigma-epsilon curve starts as a straight line, E = its slope.
- Put in: F = (E*A/l0)*Delta l, that is Hooke again with D = E*A/l0. The pulling force is not in D. Factor of D = factor of A / factor of l0: 2 times A, 4 times l0: 0.5; half length, 3 times A: 6. Shorter and thicker = stiffer.
- 1 mm2 = 10^-6 m2 (0.5 mm2 = 5*10^-7 m2), not 10^-3. Steel E = 2*10^11 N/m2: 1 mm2, 2 m: D = 10^5 N/m, 50 N gives 0.5 mm; 0.5 mm2, 4 m, 100 N: D = 25 000 N/m, 4 mm.
- Resistance of a wire: R = rho*l/A, rho = spezifischer Widerstand of the material. Rearranging from outside to inside: times A, then divide: l = R*A/rho, A = rho*l/R. Undo times with divided, plus with minus, square with root. 2 Ohm, 0.5 mm2, rho 0.02 Ohm mm2/m: 50 m.
### For B58 (from "Guess first", exam 19/19, trainer 3/3 on D22; block complete)
- Diver's air bubble (same T): 4 L at 2 bar gives 8 L at 1 bar; always breathe out when coming up, the air in the lungs expands too. Mass on a spring: Delta l = m*g/D: 5 kg, 400 N/m: 12.3 cm; 1 kg: 2.5 cm (g = 9.81).
- W = D/2 x^2: 3 times the stretch = 9 times the energy. Half A and half l0: D stays the same.
### From "Find the mistake" (B5 vectors, D22)
- AB = end minus start, negative coordinates in brackets: y = 2-(-2) = 4. Length: root of the squares, (-4)^2 = +16: (2|-4|4) has length 6.

## B59 Gültigkeitsbedingungen: Wann gilt ein Gesetz? (rm-physik-physik-51-2; story done, exam open)
- Hooke only in the elastischer Bereich. Elastisch: after letting go the spring has its old length again (however far it was stretched: 10 -> 25 -> 10 cm is elastic). Stays longer = plastisch verformt (even if nothing tore): F = D*Delta l with the old D no longer allowed. F-Delta l graph: straight line up to the Elastizitätsgrenze, then the spring stretches much more; unloading does not lead back to zero. Fails also at Bruch.
- Hooke is meant for small deformations: roughly under 3-8 %; steel: Elastizitätsgrenze under about 1 % Dehnung. Also at strong Stauchen the line fails: by the formula a rod would become 0 long, in reality that needs infinite Spannung.
- Dehnung epsilon = Delta l/l0, both in the same unit, times 100 = %. 1 mm on 2 m: 5*10^-4 = 0.05 %; 2 mm on 4 m: 0.05 %; 5 mm on 2.5 m: 0.2 %. Backwards Delta l = epsilon*l0: 0.5 % of 3 m = 15 mm, of 6 m = 30 mm; 0.4 % of 5 m = 20 mm.
- Ohm: R = U/I is first only a definition (can always be calculated). The content of the law: this value stays CONSTANT. Holds only in narrow limits, e.g. metals at constant temperature. Test: compare U/I at two points: 2 V/0.1 A and 6 V/0.3 A both 20 Ohm = ohmsch.
- Glühlampe is not ohmsch (nichtlineares Bauteil): U/I grows with U (4 V/0.1 A 40 Ohm, 10 V/0.2 A 50 Ohm; 3 V/0.15 A 20, 12 V/0.3 A 40), I-U curve gets flatter. Reason: hot metal conducts worse, R rises, so less current than Ohm says.
- Cool metal wire: R constant. 4 V 0.2 A: R 20 Ohm, 7 V gives 0.35 A; 5 V 0.25 A, 8 V gives 0.4 A.
- Diode: under about 0.6 V almost no current, above it rises steeply; not ohmsch. Kennlinie = line of current against voltage; ohmsch: straight line through the origin; diode: curved. Differentieller Widerstand = Delta U/Delta I (the CHANGES, not U/I): 0.70 V 0.02 A, 0.75 V 0.07 A: 1 Ohm.
- Boyle-Mariotte p1V1 = p2V2: only at constant temperature (isotherm = same temperature, Greek; the isothermal special case of the gas law), constant Stoffmenge (no leak, else fewer particles) and ideal gas. Fast compression warms the air: not exact; half volume then gives MORE than double pressure.
- Ideales Gasgesetz: V = n*R_m*T/p, R_m = 8.314 J/(mol K), T in kelvin (°C + 273.15), p in pascal, result in m3 (times 1000 = L). 2 mol, 300 K, 100 000 Pa: 0.0499 m3 = 49.9 L; 3 mol 74.8 L; 4 mol about 100 L. Helium at room temperature and normal pressure is thin enough. T = 27 put in = mistake, must be about 300.
- All change, same amount of gas: p1V1/T1 = p2V2/T2, p2 = p1V1T2/(T1V2), T in kelvin. 1 bar 6 L 300 K -> 4 L 320 K: 1.6 bar; 2 bar 5 L 300 K -> 4 L 360 K: 3 bar. Fixed container 27 -> 54 °C: not double, about 9 % more (300 -> 327 K).
- The ideal gas neglects the Anziehung of the particles and their Eigenvolumen. Counts at high pressure and low temperature. van-der-Waals-Gleichung (1873) includes both: more exact, more complicated; for gas in a high pressure bottle. The ideal model fits best at small density and high temperature (particles far apart and fast): hot helium at very small pressure.
### For B59 (from rearranging, exam 19/19 on D22; trainer still open)
- Solve p1V1/T1 = p2V2/T2 for T2: times T2, times T1, divide by (p1V1): T2 = p2V2T1/(p1V1). For V2: times T2, divide by p2: V2 = p1V1T2/(T1p2). Take off from outside to inside what stands at the letter: plus by minus, times by divide.
- 1 mm on 5 m: 0.02 %. 10 mm on 0.5 m: 2 %, too much for steel with Hooke. 0.2 % of 7 m: 14 mm. 4 mol at 273.15 K and 101 325 Pa: 89.7 L. 165 V/3 A: 55 Ohm (45 V/1 A: 45, so not constant).
- Rückstrahler = part that throws light back in the direction it came from. Spiegelung = Reflexion on smooth surfaces where an image appears.
### For B59 (trainer 3/3 on D23, block complete)
- 15 mm on 3 m: 0.5 %. 0.4 % of 7 m: 28 mm. R = U/I at the point itself: 135 V/9 A = 15 Ohm.
## B60 Newtonsches Grundgesetz: Kraft macht Beschleunigung (rm-physik-physik-13-1; story done, exam open)
- Grundgesetz der Mechanik = 2. newtonsches Gesetz: a resultant force accelerates the body in the direction of the force. F = m*a (F always the RESULTANT, never one single force, also not the motor's), a = F/m, m = F/a. 10 N, 2 kg: 5 m/s2; 14 N, 7 m/s2: 2 kg; 45 N, 1.5 m/s2: 30 kg; 85 kg, 0.6: 51 N.
- Same force, double mass: half a. Same mass, double force: double a. Both change: divide the factors (force times 5, mass times 2: 2.5 times; force times 4, mass times 8: half). That is why an empty car starts faster than a full one with the same motor.
- With resistance: F_res = F_Antrieb - F_Widerstand (4000 - 1000 = 3000 N, 1500 kg: 2 m/s2). Several people: add all forward forces, subtract all against (3*200 - 270 = 330 N, 1100 kg: 0.3).
- Needed drive: step 1 F_res = m*a, step 2 F_Antrieb = F_res + F_Widerstand (100 kg, 0.5, 30 N: 80 N; boat 400 kg, 0.8, 130 N: 450 N). Mass wanted: m = (Antrieb - Widerstand)/a ((500-140)/1.2 = 300 kg).
- Forces at an angle: add components, (4,1)+(2,7) = (6,8); Betrag by Pythagoras 10 N; a = 10/4 kg = 2.5. a points along the sum, not along one rope. 5 N right and 12 N up, 2.6 kg: 13 N, a = 5.
- Braking: only force along the path points backwards, so a points against the motion, body gets slower; sign minus if forward is positive (20 000 kg, 10 000 N: -0.5 m/s2). Driving west with a to the east = getting slower.
- Constant tempo straight on: a = 0, so F_res = 0. Forces act but cancel: push = resistance (40 N and 40 N); parachutist at constant tempo: Luftwiderstand = Gewichtskraft. No resultant force forward is needed.
- Tempo to force: km/h : 3.6 -> m/s, a = Delta v/Delta t, F = m*a (1200 kg, 0-90 km/h in 10 s: 3000 N, in 5 s: 6000 N; half the time, double force. 1000 kg, 0-108 km/h in 6 s: 5000 N).
- Short form F = m*Delta v/Delta t (mean force), also at the Aufprall: 60 kg, 54 km/h = 15 m/s, 0.1 s: 9000 N; 80 kg, 10 m/s, 0.2 s: 4000 N. Twice as long braking: half the force (so foam at the front, belt).
- Start tempo: from F = m(v-v0)/t: times t, divide by m: F t/m = v - v0, so v0 = v - F t/m (20 m/s, 600 N, 4 s, 200 kg: 8 m/s; 150 kg, 5 s, 90 N, end 10 m/s: 7 m/s).
- Unit: 1 N = 1 kg*m/s2. More general: Impuls p = m*v (vector), F = Delta p/Delta t (4 kg*m/s in 0.05 s: 80 N). Fits also a rocket that loses mass; then the impulse of the gas thrown out counts too.
### From recall (D23 09:36-10:09)
- Between two drawn field lines the field is there too, lines are a model. Compass beside a vertical wire: needle lies along a circle round the wire. Rippled lake: surface not smooth, law holds at every spot, no mirror image.
### For B60 (Find the mistake 3/3, exam 18/18, trainer 3/3 on D23, block complete)
- Friction points against the motion: subtract, F_res = F - F_R (120 N, 30 N, 4 kg: 22.5 m/s2). Force x3, mass x2: a x1.5. Constant speed straight on: F_res = 0.
## B61 Gleichförmige Kreisbewegung: die Radialkraft (rm-physik-physik-13-2; story done, exam open)
- Same subject as B26. Constant Betrag of v, direction changes all the time: beschleunigt, a points to the Zentrum. Two v arrows are equally long, but Delta v is not zero. After half a round: opposite direction, same Betrag.
- Umlaufzeit T (s) = one round. Drehzahl n = rounds per second = 1/T, unit s^-1 (T 5 s: n 0.2). 15 rounds in 6 s: n 2.5, omega 15.7. 1800 per minute: /60 = 30 s^-1.
- Bahngeschwindigkeit v = 2pi r/T = 2pi r n = omega*r (r 6 m, T 8 s: 4.71 m/s; r 2, T 4: exactly pi). Winkelgeschwindigkeit omega = 2pi n = 2pi/T = v/r, unit s^-1 (omega 0.5, r 8: 4 m/s).
- Two horses on one carousel, inside and outside: same omega (same T); the outer has the greater v.
- Radialbeschleunigung a_r = v^2/r = omega^2 r, to the centre (6 m/s, 4 m: 9; 8 m/s, 16 m: 4). v = sqrt(a_r*r) (12 m/s2, 3 m: 6 m/s).
- Radialkraft F_r = m*a_r = m v^2/r = m omega^2 r = m*4pi^2 r/T^2 = m*4pi^2 r n^2. (0.4 kg, 5 m/s, 1.25 m: 8 N; 2 kg, omega 3, 1.5 m: 27 N; 300 kg, 20 m, 60 s: 65.8 N; 0.2 kg, 0.8 m, 0.5 s: 25.3 N; 1 kg, 0.5 m, n 1: 19.7 N.) T form: put v = 2pi r/T into m v^2/r, square, one r cancels.
- Rearranged: v = sqrt(F_r*r/m) (rope 50 N, 0.5 kg, 1 m: at most 10 m/s); r = m v^2/F_r (1200 kg, 54 km/h = 15 m/s, 6000 N: 45 m). First km/h : 3.6.
- How it changes: with v fixed, F ~ v^2 and ~ m and ~ 1/r: v x2: F x4; half radius: F x2 (tight bends are tricky); v x3 and r x3: F x3; half the force (wet road): needs double radius. With omega fixed (Drehscheibe) r stands on top: 3 times further out, 3 times the force, so the outer coin slips first. T halved: F x4. n halved: a_r a quarter.
- Radialkraft = Zentripetalkraft, always to the centre. Not a new kind of force: a real force must do the job. Kettenkarussell: Aufhängung; bucket or ball: rope (can only pull); Achterbahn/Looping: Schiene; Mond, Satellit: Gravitationskraft of the Earth (no motor needed); car and child on a disc: Reibung (1000 kg, 20 m/s, 50 m: 8000 N); laundry in the drum: the wall pushes inwards. Glatteis: too little friction, much wider bend or slides straight on.
- Letting go (Hammerwerfer): the body flies tangential, not outwards, 90 deg to the radius. Find it: radius from centre to body, turn 90 deg in turning direction. Gegenuhrzeigersinn: right of centre up, at the top to the left. Uhrzeigersinn: right of centre down.
- Seen from outside (ruhend): only the force to the centre; the body wants to go straight, the seat pushes it inwards. In the mitrotierendes Bezugssystem, only there: Zentrifugalkraft (Fliehkraft), outwards, same size as the Radialkraft. It is a Trägheitskraft (only in accelerated Bezugssysteme, no other body exerts it, so no Gegenkraft). Actio-reactio partner of the seat's push is your push on the seat.
- Wäscheschleuder: 1200/min, diameter 50 cm: n = 20, r = 0.25 m (halve!), omega = 125.7, a_r = 3948 m/s2, : 9.81 = about 402 times g. 60 cm, n = 10: 1184 m/s2.
### From recall (D23 10:59-12:22)
- Current to the south in a horizontal wire: field directly above points west (current north: east). Field of a wire: B = 2*10^-7*I/r (8 A, 4 cm: 40 microtesla); I x3, r x2: B x1.5. Coil: I = B*l/(mu0*n), n = number of turns (500 turns, 25 cm, 3 mT: 1.2 A).
- Old Celsius scale was upside down (boiling 0, freezing 100): today's 30 °C was 70. Force * path without friction = kinetic energy (12 N, 3 m: 36 J). Throwing twice as fast: 4 times as high. mgh not for satellites: g is much smaller there.
### For B61 (from "Your next line", exam 19/19, trainer 3/3 on D23, block complete)
- F = m v^2/r solved for v line by line: times r (F r = m v^2), divide by m (F r/m = v^2), root, only the positive result counts: v = sqrt(F r/m). 4 kg, 2 m, 72 N: 6 m/s; 8 kg, 3 m, 96 N: 6 m/s.
- omega fixed: r x2 gives F x2. v fixed: r x2 gives F halved. 0.5 kg, n = 2, 1 m: 8 pi^2 = 79 N. 1200 kg, 30 m/s, 150 m: 7200 N. T = 2 s: omega = pi.
### From "Find the mistake" (B39 Festkörper, D23)
- Delta T with a negative start temperature: 35-(-15) = 50 K, the difference gets bigger. 80 m steel rail, alpha = 0.012 mm/(m K): 48 mm. With alpha in mm/(m K) and l0 in m the result is in mm at once.
## B62 Energieerhaltungssatz der Mechanik: darstellen und anwenden (rm-physik-physik-17-1; in work; scenes 1-6 were played by a cut-off shift, these first lines come from the Intro recap)
- E_pot + E_kin + E_spann = konstant, valid in the abgeschlossenes System without friction. Method: Zustand 1 = Zustand 2. E_pot = m g h (above the Bezugsniveau), E_kin = 1/2 m v^2, E_spann = 1/2 D s^2 (D = F/s in N/m; triangle area).
- Fall from rest: v = root(2 g h), mass cancels (5 m: 9.9 m/s = 36 km/h). Steighöhe h = v^2/(2g) (10 m/s: 5.1 m). Flower pot 3 kg, 7.5 m: 220.7 J, 12.13 m/s = 44 km/h.
- Trampolin: Lage -> Bewegung -> Spannung in the cloth -> back; a little becomes heat, so almost the old height. Fadenpendel: E_pot biggest at the Umkehrpunkt, v and E_kin biggest at the lowest point (Ruhelage).
- Braking car: E_kin falls, brakes get hot; E_kin + Wärme constant, the mechanical law alone does not hold.
### B62 continued (scenes 7-13, story done D24 10:13, exam open)
- Full Ansatz: 1/2 m v1^2 + m g h1 + 1/2 D s1^2 = 1/2 m v2^2 + m g h2 + 1/2 D s2^2 (Zustand 1 = Zustand 2; in between you need nothing). Sum stays: 500 J pot + 40 J kin, later 210 J pot: 330 J kin. Fallen only part of the way: E_kin = m g * (height fallen) (2 kg from 6 m, at 2 m: 78.48 J).
- Abgeschlossen = nobody pushes or pulls from outside: Earth + falling ball without air yes; sledge pulled by a rope, pushed pendulum, pedalled bike no.
- Start with speed: v2^2 = v1^2 + 2 g h, mass cancels. NOT add the speeds, add the energies (squares). 3 m/s, 5 m: 10.35; 6 m/s, 8 m: 13.89; falls to 10 m/s, thrown with 5: root(125) = 11.2 m/s. Thrown up or down with the same tempo from the same height: same impact speed.
- Only the height counts, not the path: sledge, 12 m hill: 15.34 m/s. Height ~ v^2: height x4 = v x2; v x4 = height x16 (1.5 -> 24 m). Fountain 8 m: 12.53 m/s. Car 54 km/h = 15 m/s = fall from 11.5 m.
- Pendulum: Umkehrpunkt v = 0, all Lageenergie; Ruhelage fastest. h = v^2/(2g) (3 m/s: 0.46 m); v = root(2 g h) (0.8 m: 3.96 m/s).
- Federkanone: E = 1/2 D s^2 (100 N/m, 10 cm: 0.5 J; 20 cm: 2 J). Straight up: h = E_spann/(m g) (0.5 J, 50 g: 1.02 m; 400 N/m, 6 cm, 30 g: 0.72 J, 2.45 m). Double mass: half height, here the mass does NOT cancel. cm to m, g to kg!
- Which spring: 1/2 D s^2 = 1/2 m v^2, so D = m v^2/s^2 (0.05 kg, 4 m/s, 0.1 m: 80 N/m; double v: 4 times D = 320; 0.2 kg, 3 m/s, 5 cm: 720 N/m).
- v = root(2E/m) (18 J, 4 kg: 3 m/s; 90 J, 5 kg: 6 m/s). From g h = 1/2 v^2: first times 2, then the root of everything.
- Braking: all E_kin becomes Wärme (kart 150 kg, 8 m/s: 4800 J); mechanical law not allowed with friction, but total energy stays, never destroyed. Law good for a metal ball falling off a table; not for braking bike, sliding box, parachute. Rubber ball bounces lower: energy became Wärme. Trampolin lowest point: Spannenergie.
- E_kin depends on the Bezugssystem (child in the kart: zero from the kart, not from the road).
### From recall (D24 09:26-10:00)
- F parallel = the part of a force parallel to a chosen direction, e.g. along the schiefe Ebene. Atom = almost only empty Raum, nucleus radius about 100 000 times smaller. Coffee does not "contain" Wärme: it is hot and gives energy as Wärme to the cooler surroundings; temperature is never transferred.
- Rod: Delta l ~ l0 and ~ Delta T (3 mm, 3 times as long, 2 times the warming: 18 mm). Copper 16.5e-6, 6 m, 50 K: 4.95 mm. Flüssigkeitsthermometer: the liquid sich ausdehnt.
### For B62 (derivation 3/3, exam 19/19, trainer 3/3 on D24, block complete)
- Derivation of v = root(2gh): 1) E_oben = mgh (only Lageenergie), 2) E_unten = 1/2 m v^2, 3) set equal, 4) divide by m and times 2: 2gh = v^2, 5) root. v depends only on the height, not on the mass.
- Wagen with v0 into a Mulde of depth h: 1/2 m v0^2 + mgh = 1/2 m v^2, so v = root(v0^2 + 2gh) (9 m/s, 15 m: 19.4; 4 m/s, 12 m: 15.9). Wrong: v0 + root(2gh) (never take the root of each summand alone; add energies, not speeds).
- The choice of the Bezugsniveau is free and does not change the calculated speed. 55 kg on a 10 m tower: 5.4 kJ. Fall from 20 m: 19.81 m/s. Pendulum 2 m/s at the bottom: Umkehrpunkt 0.20 m up.
- 200 N/m, 5 cm, ball 20 g: 1.27 m; 450 N/m, 2 cm, 20 g: 0.09 J, 0.459 m. 360 N/m, 8 cm: 1.152 J.
### From recall (D24 10:53-10:58)
- Diamant: n = c0/c = 3/1.24 = 2.42 (powers of ten cancel). n of air exactly 1.0003, calculate with 1. Air to water: zum Lot hin.
- Atom blown up to 200 m radius: nucleus radius 2 mm.
- Same extra volume in a thinner Kapillare: longer column, finer display. No Wärme flows once both have the same Temperatur.
## B63 Das Archimedische Gesetz: Auftrieb bei ganz eingetauchten Körpern (rm-physik-physik-21-1; story done D24 12:28, exam open)
- Auftriebskraft F_A = the force with which a liquid pushes an immersed (eingetaucht) body upwards. It acts against the Gewichtskraft, so a stone on the Kraftmesser shows less under water. Mass AND Gewichtskraft stay the same (3 kg stone: earth pulls just as strongly); only the force needed to hold it is smaller.
- Cause: pressure grows with depth, so it is bigger at the bottom (p2) than at the top (p1): F_A = F2 - F1 = (p2 - p1)*A. Side forces cancel each other (same depth left and right). Not caused by the air pressure. 4000 and 6500 Pa, 0.02 m2: 50 N; 7000/10 000 Pa, 0.04 m2: 120 N; 5/8 kPa, 1 dm2: 30 N. 1 kPa = 1000 Pa, 1 dm2 = 0.01 m2.
- Derivation: F1 = rho_Fl g h1 A down, F2 = rho_Fl g h2 A up; F_A = rho_Fl g (h2 - h1) A; height difference * base = V, so F_A = rho_Fl*g*V. Box twice as high (same base): double F_A.
- Archimedisches Gesetz (Archimedes von Syrakus, 3rd century BC): F_A = Gewichtskraft of the displaced (verdrängte) liquid = rho_Fl*V*g. rho_Fl = density of the LIQUID, not of the body; V = displaced volume; fully immersed = the body's own volume. Water 1000 kg/m3: 2 dm3: 19.62 N; 0.05 m3: 490.5 N; 5 dm3: 49.05 N. Backwards V = F_A/(rho_Fl g): 29.43 N: 3 dm3.
- F_A does NOT depend on depth (p1 and p2 rise equally, difference stays; only the pressure on the top side grows), nor on substance or mass of the body (lead ball = glass ball = hollow iron ball of the same outer size).
- Bigger F_A only with more displaced volume or denser liquid. Salt water denser than fresh: 50 N in fresh, 1030 kg/m3: 50*1.03 = 51.5 N. Holds for gases too (balloon hovers in air); air is about 800 times less dense than water, so its Auftrieb is mostly neglected.
- Scheinbares Gewicht (what crane/rope/Kraftmesser holds under water) = F_G - F_A. 5 kg, 0.002 m3: 49.05 - 19.62 = 29.43 N; 120 kg, 0.05 m3: 686.7 N; 40 kg, 0.005 m3: 343.35 N.
- Directly with densities: F = (rho_K - rho_Fl)*V*g. In litres, water 1 kg/l: 5 l, 2.5 kg/l: 7.5 kg*9.81 = 73.6 N; 3.5 kg/l: 122.6 N (forgetting the water: 171.7).
- Mass from the reading F under water: m = (F + rho_Fl V g)/g, first add F_A, then divide by g. 100 N, 0.01 m3: 20.2 kg (not 10.2); 58.86 N, 0.004 m3: 10 kg.
- Which substance: F_A = reading in air - reading in water; F_G/F_A = rho_K/rho_Fl (V cancels). 15 and 9 N: 15/6 = 2.5: 2500 kg/m3; 20 and 15 N: 4000; 1.7 and 1.5 N: 8500. Backwards 3000 kg/m3, 24 N in air: F_A = 24/3 = 8, shows 16 N.
- Messzylinder: rise of the water level = displaced volume (200 to 260 ml: 60 cm3). 1 ml = 1 cm3 = 10^-6 m3, 1 dm3 = 10^-3 m3. 200 cm3: 1.962 N; 120 to 145 ml: 25 cm3, 0.245 N; two equal balls 80 to 128 ml: 24 cm3 each.
- Fully immersed and let go: rho_K > rho_Fl sinkt (F_G > F_A); equal: schwebt (stays at its depth); smaller: steigt. 1100 kg/m3: sinks in fresh water, rises in salt solution of 1200. The mittlere Dichte of the whole body counts: steel ship floats because of its hollow spaces full of air; buoy with air chambers.
### From recall (D24 11:05-11:59)
- Snellius: angles always to the Lot; 35° to the surface = 55° of incidence (into glass 1.5: 33.1°). 90° to the surface: straight on. Air to water 50°: 35.2°; glass to water 35°: 40.3° (vom Lot weg). n = sin a/sin b (60°/35°: 1.51); v2 = v1*sin b/sin a (45°/25°: 1.79*10^8 m/s).
- Bimetall gets straight again when it is back at the starting temperature. Temperature = mean value: single particles of the colder gas can still be faster than some of the hotter. 1 kg at 40 °C on 500 kg at 15 °C: Wärme flows from the small to the big stone.
### For B63 (Guess first 3/3, exam 20/20, trainer 3/3 on D24, block complete)
- Lifting a stone under water: F = V*(rho_K - rho_Fl)*g. 3 l, 2.7 kg/l: 50.0 N; 6 l, 2.5: 88.3 N; 7 l, 2.6: 109.9 N.
- Auftrieb from pressure: F_A = (p_bottom - p_top)*A: 0.01 m2, 2000/3000 Pa: 10 N; 9 dm2 = 0.09 m2, 1/2 kPa: 90 N. 7 dm3 in water: 68.67 N; 16 dm3: 156.96 N; 0.002 m3 in oil (800): 15.696 N; 60 cm3: 0.5886 N.
- Scheinbares Gewicht: 14 kg, 10 dm3: 39.24 N; 19 kg, 5 dm3: 137.34 N. Density from readings: 12/8 N: 3000; 18/15 N: 6000; 18/16 N: 9000 kg/m3. U-Boot at constant depth: F_A = F_G. Law found by Archimedes von Syrakus.
### From derivation in order (B23, D24 12:30)
- Age from rest: 0.4 = (1/2)^(t/T) -> ln 0.4 = (t/T)*ln(1/2) -> t = T*ln(0.4)/ln(1/2); tritium T = 12.3 years, 40 % left: 16.26 years. Not swapped (ln(1/2)/ln 0.4), not minus. Check: less than half left = older than one half-life.
- Doubling at +3 % per year: 2A = A*1.03^T, 2 = 1.03^T, T = ln 2/ln 1.03 = 23.4 years, whatever the start value (2A = A(1+1.03T) would be linear).
- N0/2 = N0*e^(-lambda T) -> 1/2 = e^(-lambda T) -> ln(1/2) = -ln 2 = -lambda T -> T = ln 2/lambda (not 1/(2 lambda)).
### From recall (D24 12:46-13:19)
- Limit of total reflection: Brechungswinkel 90° (sin = 1). Sum of the Bewegungsenergien of all particles = thermische Energie (I wrote "innere": wrong). A = Z + N (53 + 78 = 131); 40Ca/42Ca differ only in the number of neutrons. Gasthermometer: drop further in = colder. Glühfarben dunkelrot, hellrot, gelb.
## B64 Teilweise eingetaucht: Schwimmen und Eintauchtiefe (rm-physik-physik-21-2; story done D25 09:18, exam open)
- Schwimmen: F_A = F_G, a part sticks out. In F_A = rho_Fl*V*g only the eingetauchte Volumen V_ein counts. So Auftrieb = weight in any liquid: beam 200 N -> 200 N; boat 90 kg -> 882.9 N. Pushed fully under by hand: more volume, bigger Auftrieb, it shoots up when let go.
- V_ein/V = rho_K/rho_Fl. Derivation: rho_Fl*V_ein*g = rho_K*V*g, divide by g, then by V and rho_Fl. g drops out: same depth on the Moon. Wood 600: 60 % under, 40 % out; 450: 45 %; ice 920 in sea water 1030: 89.3 % under.
- Block 8 dm3, 750 kg/m3: V_ein = 6 dm3; m = 750*0.008 = 6 kg, F_A = 58.86 N. 10 dm3, 400: 39.24 N (98.1 N only if fully under). 12 dm3, 700: 3.6 dm3 stick out.
- Density from the fraction: rho_K = rho_Fl*V_ein/V. 35 % in water: 350 kg/m3; candle 95 % in alcohol (800): 760. Other liquid: first rho_K, then new fraction: 350/700 = 50 %; 70 % in water -> 50 % in 1400. Fraction = 1: schwebt fully immersed; would be over 1: sinks (90 % in water = 900, in oil 850 it sinks).
- Displaced liquid mass = mass of the body: rho_Fl*V_ein = m, V_ein = m/rho_Fl. 3 kg: 3 dm3 water; 50 kg at 1250: 40 dm3; raft 150 kg: 150 dm3; 0.25 m3 salt water (1040): 260 kg.
- Depth with vertical walls = V_ein/base area: pontoon 600 kg, 3 m2: 0.6/3 = 0.2 m = 20 cm.
- Load: more load = deeper = more Auftrieb, until fully under (maximum). Max total mass = rho_Fl*V, load = that - own mass. V 0.4 m3, 150 kg: 250 kg; surfboard 0.15 m3, 12 kg: 138 kg. Needed V = total mass/rho_Fl: 200 kg + 4*75 kg: 0.5 m3. Overloaded: cannot displace enough, sinks.
- Lake to sea (denser): F_A stays gleich (= weight), V_ein smaller, less deep. Sea to river: deeper. Totes Meer: very high in the water. Boat 2.06 m3 in fresh water (2060 kg) -> 2060/1030 = 2 m3 in the sea.
- Steel (almost 8 times as dense as water): solid block sinks. Ship full of air: mittlere Dichte = total mass/total volume below water; it decides, not the form alone nor the motion. Steel boat 1500 kg, 5 m3: 300 kg/m3. Plasticine bowl floats (same mass, bigger volume with air). Leak: water replaces air, mean density rises, sinks.
### From recall (D24 13:25)
- Glass of water and bathtub both at 40 °C: same mean Teilchenenergie, the tub (more mass) has more thermische Energie.
### For B64 (derivation in order 2/3, exam 19/19 on D25; trainer still open)
- Derivation order: F_A = F_G; put in both forces rho_F*V_ein*g = rho_K*V*g; divide by g; solve for the ratio of volumes V_ein/V = rho_K/rho_F; put in numbers. Wrong lines: whole V in the Auftrieb (only the immersed part gives Auftrieb); 1 - rho_K/rho_F is the part ABOVE the water; rho_F/rho_K is over 1, impossible. Ice 920 in water 1000: 92 %; wood 750: 75 %; wood 600: 60 %.
- Exam examples: 10 dm3 at 500: V_ein 5 dm3, F_A 49.05 N; 5 dm3 at 600: 3 dm3, 29.43 N. 25 % under in water: 250 kg/m3. 80 % in water = 800, in a liquid of 800 it schwebt fully immersed. Boat 300 + 200 kg: 0.5 m3. 80 kg at 1200: 0.0667 m3. Raft 0.9 m3, 150 kg: 750 kg load. Weight 50 N: F_A exactly 50 N.
### From recall and "Explain" (D25 09:20-09:34)
- Concrete slab 40 m, 0.012 mm/(m K), gap 12 mm: 0.48 mm per K, so at most 25 K warmer. 4 times the height gives sqrt 4 = 2 times the speed (7.7 -> 15.4 m/s).
- Short definitions: Schweredruck = pressure in a liquid that increases with depth. Auftriebskraft = upward force of the liquid or the gas on an immersed body.
### For B64 (trainer 3/3 on D25, block complete)
- Trainer: 700 in water: 70 %. Block 20 dm3 at 400: V_ein 8 dm3, F_A 78.48 N. Raft 0.8 m3, 140 kg: 660 kg load.
### From recall and rearranging (D25 10:13-11:35)
- P t = c m (T2-T1): divide by c m, then plus T1: T2 = P t/(c m) + T1. c = Q/(m Delta T): times Delta T, divide by c: Delta T = Q/(m c); m = Q/(c Delta T). Take away from the outside inwards what stands with the wanted letter.
- Probeladung = small charge q with which one measures the force and so the field at a point. Spiegelung = reflection at smooth surfaces where an image appears. Mechanische Energie = ability of a body to do mechanical work because of its position or motion, in J.
- Spring 150 N/m, 6 cm: 9 N. 2 kg on 300 N/m: 6.54 cm. Length 12 cm, with 5 N 14 cm, with 10 N 16 cm. Wire 2.5 m, +5 mm: 0.2 %; rope 5 m, max 0.4 %: 20 mm. Steel beam 10 m, +6 mm: 50 K. Benzin 60 l, 25 K, gamma 1.0*10^-3: 1.5 l. gamma = (V1-V0)/(V0*Delta T): 4 -> 4.03 l at 15 K: 0.5*10^-3 1/K.
- Kernkraft is ladungsunabhängig: works between protons and neutrons in every combination; electric repulsion only proton-proton.
## B65 Satelliten und Himmelskörper auf Kreisbahnen (rm-physik-physik-22-1; story done D25, exam open)
- Why a satellite does not come down: nothing holds it up, no engine; it is all the time in freier Fall, but so fast sideways that it always misses the Earth. Without gravitation it would fly straight on.
- Gravitationsgesetz: F = G*m1*m2/r^2, G = 6.674*10^-11 m3/(kg s2), r = distance of the centres. Goes with 1/r^2: double distance 1/4, triple 1/9 (9000 N at the surface -> 1000 N at 3 times the distance from the centre). Both masses and the distance doubled: F the same. 80 kg and 50 kg at 1 m: 2.67*10^-7 N (a mosquito weighs about 75 times more). Two ships of 10^7 kg at 100 m: 0.67 N.
- Basic equation: Gravitationskraft = Zentripetalkraft: m v^2/r = G M m/r^2 (or m omega^2 r = G M m/r^2). M = Zentralkörper. The satellite mass m cancels: it changes neither v nor T.
- Speed: v = sqrt(GM/r). Earth GM = 3.986*10^14 m3/s2 (product also called mu). r in METRES, result m/s.
- Erste kosmische Geschwindigkeit: circle just above the ground, r = 6371 km: 7.91 km/s. Fluchtgeschwindigkeit sqrt(2GM/r) = sqrt 2 times as much, about 11.2 km/s: only then one leaves the Earth for good. Mars GM 4.28*10^13, 3390 km: 3.55 km/s.
- Height is not radius: r = R + h (R Earth 6371 km), r starts at the centre of the Earth. h 180 km: r 6551 km, 7.80 km/s (with r = 180 km one gets a wrong 47 km/s). Raumstation 400 km: 7.67 km/s. One round = 2 pi r, also with r: h 500 km: 43 170 km; h 629 km: 43 982 km.
- Umlaufzeit: v = 2 pi r/T, T = 2 pi r/v, in s, /60 = min. 7000 km, 7546 m/s: 5829 s = 97 min; 8000 km, 7059 m/s: 119 min; 11 070 km, 6000 m/s: 193 min. Directly: T = 2 pi sqrt(r^3/(GM)), same result. Powers of ten with EXP or EE.
- From speed to height: r = GM/v^2, then h = r - R (do not forget to subtract!). 7.0 km/s: r 8135, h 1764 km. 5000 m/s: r 15 944, h 9573 km.
- Comparisons: further out = slower but longer round. v ~ 1/sqrt(r), T ~ r^(3/2), v ~ sqrt(M). Radius x4: v 1/2, T x8; x9: v 1/3, T x27; x16: v 1/4; x25: T x125. 9 times the central mass, same radius: 3 times as fast. Faster satellite = nearer to the Earth.
- Satellite that always stands above the same point (TV): T = 1 Sterntag = 23 h 56 min; r = 42 164 km; minus Äquatorradius 6378 km: h = 35 786 km.
- r from T: r^3 = GM/omega^2 = GM T^2/(4 pi^2), r = third root of it. T in SECONDS (12 h = 43 200 s: 26 610 km; 6 h = 21 600 s: 16 763 km). T = 12 put in: r much too small. Third root: own key or ^(1/3) with brackets.
- 3. Keplersches Gesetz: put omega = 2 pi/T in, cancel m, times T^2 and r^2: 4 pi^2 r^3 = GM T^2, so T^2/r^3 = 4 pi^2/(GM). On the right only the central mass: same value for all bodies round the SAME centre (Moon and Earth satellite), not Earth (goes round the Sun) and Moon, nor Moon and a Jupiter moon.
- Weighing a central body: GM = r^3 omega^2, M = 4 pi^2 r^3/(G T^2). Only r and T of a companion needed, not its mass. Earth from the Moon: r 3.84*10^8 m, T 655 h, omega 2.66*10^-6 1/s: 6.0*10^24 kg. Jupiter from Io: 4.22*10^8 m, 1.769 days (x 86 400 = 152 800 s): 1.90*10^27 kg. r 2.0*10^8, T 4.0*10^5 s: 3.0*10^25 kg. Same orbit, half T: 4 times the mass.
### From recall and rearranging (D25 11:56-12:15)
- V1/T1 = V2/T2 for T2: times T2, times T1, divided by V1: T2 = V2 T1/V1. V = V0 + V0 gamma Delta T: first minus V0, then divided by (V0 Delta T).
- General way: take away from outside to inside what stands next to the unknown: plus with minus, times with divide, square with root.
- Spring D 500, 4 cm: 0.4 J. Heat conduction in a rod: only the Bewegung is passed on.
### For B65 (rearranging 3/3, exam 19/19 on D25; trainer still open)
- m v^2/r = G m M/r^2 for v: times r, divided by m, root. F = G m M/r^2 for M: times r^2, divided by (G m); for m: divided by (G M).
- M = 4 pi^2 r^3/(G T^2), T days x 86 400: r 9*10^8 m, 18 days: 178.29*10^24 kg; 4*10^8 m, 10 days: 5.1*10^25 kg.
- T 10 h = 36 000 s: r 23 565 km. h 1100 km: 7.30 km/s. h 950 km: 103.9 min. 180 km: 88 min. Geostationary satellite: 3.07 km/s. Planet of the Earth's size with 4 times the mass: 2 x 7.91 km/s.
### For B65 (trainer 3/3 on D25, block complete)
- Radius x25: v ratio 0.2. T = 4 h = 14 400 s: r = third root(GM T^2/(4 pi^2)) = 12 793 km. v 5.5 km/s: r = GM/v^2 = 13 177 km, h = 6806 km.
### From recall and "Explain" (D25 12:46-13:43)
- 1 J = 1 Nm = 1 kg*m^2/s^2. E_pot = m g h is the same as the Hubarbeit for lifting the body to height h.
- Wire 5 V, 0.25 A: 20 Ohm; 0.6 A needs 12 V; 8 V gives 0.4 A (if it stays cool). Gas, same pressure: V2 = V1 T2/T1 in kelvin: 9 L from 87 to 7 °C: 7 L; 100 to 200 °C: factor 1.27, not 2. Wax drops on a rod: the nearest to the flame melts first. 80 000 nm = 0.08 mm (1 nm = 10^-6 mm). Three Quarks make one Nukleon; Kernkraft = rest of the starke Wechselwirkung.
## B66 Die drei Keplerschen Gesetze (rm-physik-physik-23-1; story scenes 1-6 of 10 done D25, scenes 7-10 and exam open)
- Goal: say the three laws in own words. Tycho Brahe measured planet positions for decades, error at most about 2 Bogenminuten. Kepler's best circle model for Mars was up to about 8 off: far more than the Messfehler, so the circle is wrong, the orbit has another shape.
- Rule: deviation much bigger than the Messfehler: throw the model away. Deviation smaller (2 off, measured to 5): data do not contradict it, but it is not proved either.
- Ellipse = stretched circle with two Brennpunkte F1, F2; the two distances from a point of the orbit to F1 and F2 are together the same for every point. Grosse Halbachse a = half of the longest diameter. Circle = special case: Brennpunkte fall together in the centre, a = radius. Further apart = more stretched. Brennpunkte practically together: orbit nearly a circle, Sun nearly in the middle.
- 1. Gesetz: the orbit is an ellipse, the Sun stands in ONE Brennpunkt (not in the centre, not on the ellipse).
- 2. Gesetz (Flächensatz): the Fahrstrahl (line Sun-planet) sweeps equal areas in equal times. Perihel = nearest point to the Sun, planet fastest (area short and wide); Aphel = furthest point, slowest (area long and narrow). Area ~ time, anywhere on the orbit: 12 units in 20 days, 50 days: 30 units. Also true for long comet orbits.
- Why: the attraction always points exactly to the Sun = Zentralkraft. It cannot change the Drehimpuls (the "Schwung" of going round), but it does make the planet faster or slower. Flächensatz = early form of the Drehimpulserhaltung. Ice skater: arms in = faster (Aphel to Perihel); arms out = slower (Perihel to Aphel).
- 3. Gesetz: T^2/a^3 is the same for all planets; squares of the Umlaufzeiten behave like the third powers of the grosse Halbachsen, T^2 ~ a^3.
- Dates: laws 1 and 2 in 1609 in "Astronomia nova"; law 3 in 1619 in "Harmonice mundi".
- With a in AE and T in years (Earth: 1 AE, 1 year), round the Sun: T^2 = a^3. T = root(a^3): first to the power 3, then the root. a = 4: 8 years; 9: 27; 0.25: 0.125; Jupiter 5.2: 140.6, 11.9 years; 2.9: 24.4, 4.9 years. 4 times a = 8 times T.
- Backwards a = third root(T^2): first square, then third root. T 125: 25 AE; T 343: 49 AE.
### B66 continued (scenes 7-10, story done D26 09:34, exam open)
- Comparing with a factor: T_B/T_A = root(factor^3), then times the known time. 16 times a: T 64 times (T_A 2 years: 128); 25 times: 125; 9 times and T_A 3: 27*3 = 81. T grows faster than a: 3 times a gives root(27) = about 5.2, so T/a is not constant. The outer planet is slower on average (3 times the way in 5.2 times the time).
- Newton, about 80 years later: the laws follow from the gravitation ~ 1/r^2 (only such a force gives T^2 ~ a^3). T^2/a^3 = C = 4 pi^2/(GM): depends only on the mass M of the Zentralkörper, not on planet or ellipse form. Same C for all bodies round the same centre; Erdsatelliten have another C than planets, so C is no Naturkonstante like G. If m is not much smaller than M, exactly: T^2 = 4 pi^2/(G(M+m)) * a^3.
- Star with 4 times the Sun's mass, a = 1 AE: C is a quarter, T = 0.5 years.
- Derivation (circle): Gravitation = Radialkraft: m w^2 r = GMm/r^2 (w = Winkelgeschwindigkeit, angle per time, w = 2 pi/T); divide by m (the PLANET's mass drops out): 4 pi^2 r/T^2 = GM/r^2; times T^2 and r^2: 4 pi^2 r^3 = G M T^2; so T^2/r^3 = 4 pi^2/(GM).
- Mass of the star from T and r: M = 4 pi^2 r^3/(G T^2).
- 3. Gesetz as a ratio: T1^2/T2^2 = a1^3/a2^3.
### From recall, "Explain" and "Find the mistake" (D26 09:11-09:55)
- Gravitationsparameter mu = GM = r^3 omega^2 (from an orbit); Earth 3.986*10^14 m3/s2. Sterntag (about 23 h 56 min) = Umlaufzeit a geostationary satellite must have.
- Wärmeleitung = passing on the motion of particles by bumps, within a body or between bodies in contact. Heated fluids mostly expand, density drops, they rise.
- v from a height: v = root(2 g h), 8 m: 12.53 m/s; 4 times the height = 2 times the speed. Abgeschlossen = nobody pushes or pulls from outside (Earth and falling ball without air). Trampolin lowest point: Spannenergie. Ball bounces lower: Wärme.
- B66 typical mistakes: (T2/T1)^2 = 9^2 is wrong, it is 9^3 (times squared, radii to the third): 729, root 27, times T1 = 5: 135 years, T1 = 3: 81 years. Undo a square with the root, not by halving: (T2/T1)^2 = 64 gives 8, not 32.
### For B66 (exam 14/14 on D26; trainer not seen yet)
- Nothing new; the exam asked: laws, Perihel/Aphel, why the Flächensatz holds, C, T^2 with (M+m), 1609/1619 works, Mars 8 Bogenminuten, a from T (8 years: 4 AE).
### From recall (D26 10:16-10:50)
- F = m a: 45 N at 1.5 m/s2: m = 30 kg; 85 kg at 0.6 m/s2: 51 N. Impuls p = m v: 80 kg, 7 m/s: 560 kg m/s. Fan in a laptop: first Leitung to the air, then Konvektion (Strömung). Frictionless track: 500 J + 40 J = 540 J stays, at 210 J Lage: 330 J Bewegung.
## B67 Das 3. Gesetz auf Kreisbahnen anwenden (rm-physik-physik-23-2; story scenes 1-4 of 9 done D26, scenes 5-9 and exam open)
- Goal: derive T^2 = 4 pi^2/(GM) * r^3 from F_G = F_Z. TV satellites seem to stand still in the sky; their height follows from the 3. Gesetz.
- Kraftbilanz: only Gravitation acts, it must supply the Zentripetalkraft: GMm/r^2 = m omega^2 r. r = distance from the Earth's CENTRE to the satellite (not the height h, not the diameter). omega = Winkelgeschwindigkeit, angle per time, 2 pi/T.
- Satellite mass m stands on both sides, cancels: the orbit does not depend on it. 800 kg is attracted 4 times as strongly as 200 kg, but also needs 4 times the force: same orbit, same speed.
- Derivation: omega = 2 pi/T in: GM/r^2 = 4 pi^2 r/T^2; times r^2 and T^2: GM T^2 = 4 pi^2 r^3; divide by GM and r^3: T^2/r^3 = 4 pi^2/(GM) = Kepler 3. On a circle a = r. Unit of 4 pi^2/(GM): s^2/m^3.
- Only unknown on the right is the Zentralmasse M: T and r of a moon give the mass of its planet, M = 4 pi^2 r^3/(G T^2); not the moon's own mass. Same r: M ~ 1/T^2 (2 days against 6 days: planet A has 9 times the mass).
- Vergleichstrick, same centre: T1^2/T2^2 = r1^3/r2^3, T2 = T1*root(r2^3/r1^3). r 4 times: T 8 times (2 h: 16 h); 9 times: 27 (2 h: 54 h); 16 times: 64 (1.5 h: 96 h); 2 times: about 2.83. The outer satellite has the longer way AND flies slower. Undo a square with the root, not by halving (64 gives 8, not 32).
- Backwards: r^3 ~ T^2, so r ~ T^(2/3): r2/r1 = third root of (T2/T1)^2. T 125 times: 15 625, r 25 times; T 64: 4096, 16; T 1000: 100. r grows more slowly than T.
- Inwards: r 1/9: T = root((1/9)^3) = 1/27, and the other way round; r 1/16: T 1/64 (32 h: 0.5 h). Bigger r = longer T.
### B67 continued (scenes 5-9, story done D26 11:41, exam open)
- Planets round the Sun: a (grosse Halbachse) instead of r. With T in years and a in AE (Earth 1 and 1) the constant is 1: T^2 = a^3. Not true in metres and seconds. a = 16: T = root(4096) = 64 years; a = 36: 6^3 = 216 years. Backwards a = third root of T^2, easier: third root first, then square: T = 125: 5^2 = 25 AE; T = 512: 8^2 = 64 AE.
- T = 2 pi * root(r^3/(GM)); r = third root of (GM T^2/(4 pi^2)). Everything in metres and seconds first (hours times 3600, minutes = s/60), because GM_E = 3.986*10^14 m^3/s^2.
- r = Erdradius + height, height = r - 6378 km. Commonest mistake: putting in the height. 600 km high: r = 6978 km; r = 8000: height 1622 km. Length of orbit 2 pi r: at 800 km height r = 7178 km, about 45 100 km.
- Values: r = 7000 km: T = 5829 s = 97.1 min; r = 10 000 km: 9952 s = 165.9 min; T = 6 h (21 600 s): r = 16 763 km, height 10 385 km; T = 12 h (43 200 s, Navigation): r = 26 600 km.
- Geostationär (TV): turns with the Earth, stays over the same point of the equator; T = one full Erddrehung = Sterntag = 86 164 s = 23 h 56 min 4 s (measured by the stars, not exactly 24 h). r = 42 164 km from the centre, height 35 786 km.
- Calculator: third root as key or "hoch (1/3)" with brackets; powers of ten with EXP or EE.
- Speed v = 2 pi r/T: r = 7000 km: 7.55 km/s; TV satellite 3.07 km/s. Further out = slower.
### From recall (D26 11:07-11:32)
- a = F/m with factors: F 4 times, m 8 times: a half; m 3 times, same F: 6 becomes 2 m/s2. v = 2 pi r/T: r 6 m, T 8 s: 4.71 m/s. omega = 2 pi n: 15 turns in 6 s: n = 2.5 per s, omega 15.7 per s. Impuls with sign: 4*2 + 3*(-5) = -7 kg m/s (to the left).
- Sauna benches of wood: schlechter Wärmeleiter, gives heat slowly to the skin. Dust in laptop slits: less air flows, chip gets hotter. Thermoskanne: double wall slows Leitung and Strömung, hardly Strahlung (goes through empty space), so it is verspiegelt inside. Gas is easy to compress: particles far auseinander.
### For B67 (rearranging 3/3, exam 18/18, trainer 3/3 on D26, block complete)
- Rearranging GMm/r^2 = m omega^2 r: for omega: divide by (m r): GM/r^3 = omega^2, then root: omega = root(GM/r^3) = (1/r)*root(GM/r). For M: times r^2, divide by (G m): M = omega^2 r^3/G.
- T = Sterntag/8: r is 1/4 of the geostationary radius. r/4: T is 1/8 (4 h: 0.5 h). T 27 times: r 9 times. T = 27 years: 9 AE; 64 years: 16 AE. r = 14 500 km: 289.6 min; r = 12 500 km: 231.8 min. T = 20 h (72 000 s): r = 37 407 km, height 31 029 km.
### From recall, "Find the mistake" and "Explain" (D26 11:44-12:30)
- Acceleration = after minus before: a = (v1 - v0)/t; braking gives a negative a (24 to 12 m/s in 2 s: -6 m/s2; in 4 s: -3).
- Eintauchtiefe = how deep a floating body sinks into the liquid. Zuladung = mass a ship or raft can carry in addition until the Auftrieb is no longer enough.
- Motorbike 250 kg, 900 N drive, 150 N resistance: F_res 750 N, a = 3 m/s2. Two equal cars with opposite velocities: Impulse differ in sign, sum zero. Thermoskanne slows heat both ways (cold tea stays cold long). Closed stiff can heated: pressure rises, particles hit the wall more often and harder.
## B68 Spannung und Kraft im homogenen Feld (rm-physik-physik-35-1; story scenes 1-8 of 10, D26, 9-10 and exam open)
- Homogen: strength and direction the same everywhere. Almost exactly true in the middle of a Plattenkondensator; at the edge the lines bend, not homogen. U = voltage between the plates, E everywhere in between, d = distance.
- U = E*d (homogenes Feld only), d always measured in Feldrichtung. Same E, double d: double U (U proportional to d). 50 kV/m, 0.1 mm: 5 V. 12 kV/m, 5 mm: 60 V. 25 kV/m, 4 mm: 100 V. 2 mm apart 40 V, so 20 V per mm: 7 mm 140 V. Change kV/m to V/m, mm/cm to m first.
- E = U/d: 200 V, 4 cm: 5000 V/m; 600 V, 3 cm: 20 000; 90 V, 4.5 mm: 20 kV/m. d = U/E: 600 V, 12 kV/m: 5 cm.
- F = q*E; E = F/q = Kraft pro Ladung (V/m = N/C); q = F/E. 2 µC in 3000 V/m: 0.006 N; 3 µC in 4 kV/m: 12 mN; 6 µC in 2.5 kV/m: 15 mN; 0.03 N in 15 kV/m: 2 µC; 0.01 N on 5 µC: 2000 N/C.
- Voltage and distance given: first E = U/d, then F = q*E. 400 V, 2 cm, 2 µC: 20 000 V/m, 40 mN. 300 V, 6 cm, 5 µC: 25 mN. Same U: half d = double E and double F; d x3: F a third.
- Durchschlag: air conducts from about 3 MV/m = 3*10^6 V/m, a Funke jumps. Grenzspannung U = E*d: 2 mm: 6000 V. 12 kV: limit at d = 4 mm.
- Arbeit of the field: W = q*U. Reason: in the homogenes Feld F is the same on the whole way, so W = F*s = q*E*s, and E*s = U. 2 µC, 150 V: 3*10^-4 J; 4 µC, 250 V: 1 mJ. U = W/q: 6*10^-4 J on 3 µC: 200 V.
- E and way given: U = E*s, then W = q*U. 3 µC, 3 cm, 2000 V/m: 60 V, 1.8*10^-4 J. 5 µC, 2.5 cm, 4000 V/m: 0.5 mJ. Work depends only on Start and Ziel, not on the way (zigzag of 6 cm to the same place: same work).
- Direction: E is a Vektor. Positive charge (Proton) pushed in Feldrichtung, negative (Elektron) against it. Field goes from plus to minus; free electron moves to the positive plate. Field right, particle from rest goes left: negative. Mass does not change the direction.
- Electron -e, proton +e, e = 1.602*10^-19 C. Force on it e*E: 2000 V/m: 3.2*10^-16 N. Energy W = e*U. 1 Elektronvolt = energy of one Elementarladung through 1 V: 1 eV = 1.602*10^-19 J. 200 V: 200 eV = 3.2*10^-17 J. 50 V: 50 eV. J to eV: divide by 1.602*10^-19 (4.806*10^-17 J = 300 eV, so 300 V). Charge 2e through 400 V: 800 eV.
### From recall (D26 12:40-13:20)
- Train 20 000 kg braked with 10 000 N: a = -0.5 m/s2. Acceleration against the driving direction = slower. Constant sinking of a Fallschirmspringer: Luftwiderstand = Gewichtskraft.
- Drum of a Schleuder: the wall pushing inwards is the Radialkraft. Karussell: Gegenkraft of the seat's push = your push on the seat outwards; the Zentrifugalkraft has no such partner. T halved, same r: F_r 4 times.
- 600 N for 0.02 s on a 0.4 kg ball at rest: 12 Ns, 30 m/s. v0 = v - F t/m: 12 N, 2 s, 8 kg, v = 9: 6 m/s. Area in the F-t-Diagramm = Impulsänderung.
- Door gap: Dichtung stops Strömung. Tight rooms still need Luftaustausch. Wet jacket: water replaced the enclosed Luft. Two thin pullovers: extra ruhende Luft between.
- Frozen washing dries at -10 °C: Eis sublimiert. Quecksilber -39/357 °C: at -50 fest. Brom -7/59 °C: liquid over 66 K.
### B68 continued (scenes 9-10, story done D27 09:21, exam open)
- Electron from rest through U: work e*U becomes Bewegungsenergie: e*U = 1/2 m v^2, so v = root(2eU/m). Plate distance drops out (E*d = U). Electron mass 9.11*10^-31 kg. 100 V: 5.9*10^6 m/s; 200 V: 8.4*10^6 m/s. U x4: v x2.
- Acceleration between plates (constant, without gravity): m*a = q*E = q*U/d, so U = m*a*d/q and a = q*U/(m*d). 2*10^-6 kg, 4 nC, 2 cm, 3 m/s2: 30 V; 3*10^-6 kg, 6 nC, 4 cm, 2 m/s2: 40 V. Double mass: double U.
- Same field: U proportional to distance: 40 V on 2 mm, 140 V on 7 mm. 25 kV/m, 4 mm: 100 V.
- B68 card "Remember": F = q*E; E = F/q in N/C = V/m; homogenes Feld: same strength and direction everywhere, Feldlinien parallel and equally dense; U = E*d with d the distance in Feldrichtung; W = q*E*s = q*U, depends only on Start and Ziel.
- B68 "Guess first" (3/3): 5000 V, 2 cm, 3 nC: 0.75 mN; 4000 V, 1 cm, 10 nC: 4 mN; 3000 V, 2 cm, 3 nC: 0.45 mN. Same U: closer plates = stronger field. nC = 10^-9 C.
### From recall and exercises (D27 09:23-09:56)
- Swimming wood on the Moon sinks in just as deep: g is on both sides and drops out. Swimming boat 90 kg: F_A = F_G = 882.9 N. 12 dm3 with 700 kg/m3 in water: 30 % = 3.6 dm3 out.
- Falling from 4 times the height: 2 times the speed (3 m: 7.7 m/s, 12 m: 15.4 m/s).
- F-t triangle: area = 1/2 * base * height = Δp; add the parts, v = Δp/m from rest: 60 N peak, 4 s, 5 kg: 120 Ns, 24 m/s. 20 N peak, 5 s, 10 kg: 50 Ns, 5 m/s.
- Solve for the exponent: first get the power alone, then ln, then divide. 2e^(5x)-4 = 2: x = ln3/5. N = N0*e^(λt): λ = ln(N/N0)/t. 2*5^x - 1 = 13: 5^x = 7, x*ln5 = ln7, x = ln7/ln5 (ln(5^x) = x*ln5: the exponent moves to the front).
### For B68 (exam 19/19, trainer 3/3 on D27, block complete)
- 1 kV/m, 1 mm: 1 V. Durchschlag at 1 cm: 30 kV. 7 µC in 14 kV/m: 98 mN. Proton through 1000 V: 1.602*10^-16 J. Electron in 5000 V/m: 8.01*10^-16 N against the Feldrichtung. 300 V, 2 mm: 1.5*10^5 V/m. 440 V, 5 cm: 8800 V/m. 0.02 N on 4 µC: 5000 V/m; 8 mN on 1 µC: 8000 V/m.
- Work in µJ: 7 µC, 9000 V/m, 5 cm: 3150 µJ. 2 µC, 600 V, 1 cm: 120 mN.
### From recall (D27 10:26-11:45)
- Spring D 400 N/m, 6 cm, ball 30 g straight up: 1/2 D s^2 = 0.72 J = m g h, h = 2.45 m. v = root(2E/m): 5 kg, 90 J: 6 m/s.
- Force 0 to 30 N in 2 s, then 3 s at 30 N: 30 + 90 = 120 Ns. Cannon rolls back: Rückstoss.
- Auftriebskraft acts against the Gewichtskraft; mass and Gewichtskraft of a stone stay the same under water. Balken pushed quite under: more Auftrieb. Forces on side walls cancel each other. Box twice as high, same base: double Auftrieb (F_A = rho_Fl*g*(h2-h1)*A). Iceberg 920/1030: 89.3 % under water. Surfboard 0.15 m3, 12 kg: carries at most 138 kg.
- Wind blows away the warm Luft on the skin. Fettschicht of a whale brakes the Wärmeleitung.
- Verdunsten at 20 °C: 2450 kJ per kg (0.7 kg: 1715 kJ; 3430 kJ: 1.4 kg); Kondensieren sets the same free (0.6 kg: 1470 kJ). While boiling the temperature stays constant. Siedeverzug: water hotter than 100 °C without boiling.
- Table legs with 1/5 of the area: 5 times the Druck. Water column 0.02 m2, 3 m: 60 kg. 350 000 Pa = 3.5 bar. Schweredruck = pressure of a liquid by its own weight.
## B69 Spannung = Energie pro Ladung (rm-physik-physik-36-1; story complete 9/9 on D27, exam open)
- Spannung = Energie (Arbeit) pro Ladung: U = W/Q, 1 V = 1 J/C. 12 V: 12 J per 1 C; 230 V: 230 J per coulomb. (Ladung per second = Stromstärke, Energie per second = Leistung.) Same charge: 9 V instead of 1.5 V = 6 times the energy.
- W = Q*U; Q = W/U; U = W/Q. 2 C, 12 V: 24 J; 5 C, 12 V: 60 J; 1.5 C, 24 V: 36 J; 36 J at 12 V: 3 C; 45 J at 9 V: 5 C; 18 J with 3 C: 6 V. Double U, same Q: double W.
- Stromkreis: Q = I*t, so W = U*I*t = P*t (constant Leistung), t in SECONDS for joule. 230 V, 1 A, 10 s: 2300 J; 8 A, 120 s: 220 800 J; 4 A, 3 min: 165 600 J. I = W/(U*t): 2300 J, 5 s: 2 A; 13 800 J, 20 s: 3 A.
- Work in the field depends only on Anfangs- und Endpunkt, so only on the Spannung between A and B: W = Q*U_AB. Bent way or detour twice as long: same work (0.3 mJ stays 0.3 mJ). Plate distance not needed: 5*10^-6 C, 40 V: 2*10^-4 J.
- Potential φ: every point has one, like every place has a height. Spannung = difference of two potentials: U_AB = φ_A - φ_B; U_BA = -U_AB. One single point has a Potential but no Spannung, so the Voltmeter always has two cables. A 9 V, B 4 V: U_BA = -5 V. A 3 V, B 11 V: U_AB = -8 V.
- Work changes energy: W = ΔE. Field pushes the charge: faster, more kinetische Energie. You push it against the Feldkraft: its potentielle Energie rises (like a lifted stone).
- Elektronenröhre: electron from Kathode (-) to Anode (+), faster on the whole way. The field loses exactly as much energy as the electron gains, Gesamtenergie erhalten. 1 eV = 1.602*10^-19 J is a unit of ENERGIE, not of Spannung = Elementarladung through 1 V. 500 V: 500 eV = 8.01*10^-17 J. Proton also has one Elementarladung: 1200 eV means 1200 V.
- kWh: W = P*t. 100 W, 12 h: 1.2 kWh; 2000 W, 0.5 h: 1 kWh; 1500 W, 40 min (2/3 h): 1 kWh. 1 Ws = 1 J. 1 kWh = 1000 W*3600 s = 3.6*10^6 J; 0.5 kWh = 1.8 MJ. J to kWh: divide by 3.6*10^6 (7.2*10^6 J = 2 kWh).
- Akku: mAh is a charge (Strom times Zeit), 1000 mAh = 1 Ah. Ah times V = Wh. 4000 mAh, 3.7 V: 14.8 Wh = 0.0148 kWh, at 0.30 Fr. per kWh about 0.44 Rappen. 5000 mAh, 4 V: 20 Wh; 10 000 mAh, 3.7 V: 37 Wh. 15 Wh 500 times: 7.5 kWh = 2.25 Fr.
- Blitz: 10 C, 10^8 V: 10^9 J, about 278 kWh. 20 C, 9*10^7 V: 500 kWh. 5 C, 6*10^8 J: 1.2*10^8 V = 120 million volts.
### For B69 (rearranging 3/3, exam 19/19 on D27; trainer still open)
- Rearranging: U = W/(I t) for I: times I, divide by U: I = W/(U t). (1/2) m v^2 = q U for m: times 2, divide by v^2: m = 2 q U/v^2. Take away from outside to inside what stands at the wanted letter.
- Values: 0.2 C gains 1 J: 5 V. 12 V, 2 A, 100 s: Q = 200 C, W = 2400 J. 6 V, 0.5 A, 60 s: 180 J. 4600 J at 230 V: 20 C. 2590 J at 70 V: 37 C. 414 J with 9 C: 46 V. Proton from rest through 2000 V: 2000 eV.
- Electron accelerated by the field: the Feldenergie falls by the kinetic energy won. Plates 100 V, 2*10^-6 C: 2*10^-4 J (d not needed).
### From recall, "Explain" and "Guess first" (D27 11:57-12:55)
- Geostationärer Satellit: over the equator with the Umlaufzeit of one Sterntag, seems to stand still in the sky (not "24 h"). Winkelgeschwindigkeit omega = 2 pi/T.
- 1 mm rain is exactly 1 litre per m2: 38 mm on 140 m2 = 5320 l. Lichtjahr: about 10^13 km (ten Billionen km); 550 years of light at 300 000 km/s: 5.2*10^15 km.
- Auftrieb of a crate = (p2 - p1)*A: (10 000 - 7000)*0.04 = 120 N. Ball 5 dm3 = 0.005 m3 under water: 49.05 N. Boiling at 4500 m: 1 °C less per 300 m, about 85 °C.
- Druck: only the senkrecht part of the force counts, F_perp/A, so pushing schräg gives less. Never put the mass in directly: 80 kg on 0.2 m2: 784.8 N, 3924 Pa. Schweredruck: 7 m water 68 670 Pa, 40 cm 3924 Pa. Kolben 500 N on 0.02 m2: 25 000 Pa.
### For B69 (trainer 3/3 on D27, block complete)
- 2 C through 24 V: 48 J. Electron through 2200 V: 2200 eV. 600 W for 9 h: 5.4 kWh.
## B70 Wärme, Energieerhaltung und Temperaturänderung (rm-physik-physik-27-1; story scenes 1-6 of 12 done D27)
- Kneading dough warms it without an oven: Arbeit becomes innere Energie. Wärme = energy on the way because of a temperature difference, in Joule (SI; the old Kalorie was replaced in 1948). Flows by itself only from the warmer to the colder body, size does not matter. There is no "Kälte" that flows: ice in syrup: Wärme flows from the syrup into the ice.
- Only innere Energie U is stored. Wärme and Arbeit are Prozessgrössen (describe transfers). "Der Tee enthält Wärme" is unclean.
- Q = c*m*Delta T. c is a Stoffeigenschaft, does not depend on the mass, J/(kg K). Differences have the same number in K and °C. c in kJ/(kg K): water 4.18 (about 4.2), Aluminium 0.9, Kupfer 0.382, Blei 0.129.
- 1 kg water 10 K: 41.8 kJ; 2 kg 20 to 80 °C: 501.6 kJ; 0.5 kg 15 to 95 °C: 167.2 kJ. c = Q/(m Delta T): 54 kJ, 2 kg, 30 K: 0.9 = Aluminium.
- Delta T = Q/(c m): small c in the denominator = big warming (same mass, same Q). 38.2 kJ: 1 kg copper 100 K, 1 kg water about 9 K. 62.7 kJ in 5 kg water: 3 K. 12.9 kJ in 2 kg lead: 50 K.
- Kocher: Q = P*t, t = Q/P, kJ to J first. 501 600 J at 2000 W: 251 s; 180 kJ at 1500 W: 120 s; 1 kg water 20 to 100 °C at 2200 W: 152 s (no losses).
- Start temperature: P t = c m (T2 - T1), so T1 = T2 - P t/(c m). SUBTRACT when it was heated. 83.6 kJ in 2 kg, after 60 °C: before 50 °C. 41.8 kJ in 1 kg, after 45: before 35 (not 55). 125.4 kJ in 3 kg, after 35: before 25.
- Delta T = end minus start; minus a negative number gives plus: -5 to 15 °C: 20 K (not 10). Ice -12 to -4 °C: 8 K.
### From recall (D27 13:11-13:39)
- Auftrieb grows like the density of the liquid: 50 N in fresh water, 51.5 N in salt water 1030. Screw raises the level 120 to 145 ml: 25 cm3, 0.245 N.
- 250 cm2 = 0.025 m2. 117.72 kPa in water: 12 m. 240 N, 60 000 Pa: 0.004 m2 = 40 cm2. Flap 0.2 m2, 5 m deep: 9810 N. Flat open tyre 0 bar relative = same pressure as outside, absolute about 1 bar. Press: area 50 times, 3 kg holds 150 kg.
- Cäsium-133 radiates everywhere with the same frequency, a pendulum depends on length and place. Kilogramm is the only base unit with a Vorsatz in its name.
### B70 continued (scenes 7-12, story done D28 09:43, exam open)
- Erster Hauptsatz: Delta U = Q + W. Two ways into the store U: Wärme and Arbeit, both count the same. What goes in positive, what goes out negative; work that a gas does on its surroundings counts negative. Gas gets 400 J heat and does 150 J work (W = -150 J): Delta U = +250 J. Compressing with 300 J, gives off 120 J heat: +180 J. Kneading: Arbeit becomes innere Energie by friction (no "Wärmestoff" from the hands). Energy is not created and does not disappear.
- Mixing: Q_ab = Q_auf in an abgeschlossenes System (no losses to the outside); the masses may differ. If heat goes into the table, the cold water takes up less than the hot one gives off, but with the table the energy is still conserved.
- Same substance: c cancels. Mischungstemperatur T_m = (m1 T1 + m2 T2)/(m1 + m2), mean weighted with the masses. The simple mean only for equal masses: 1 kg 10 °C + 1 kg 50 °C: 30 °C. 3 kg 20 °C + 1 kg 80 °C: 35 °C. 2 kg 15 °C + 3 kg 65 °C: 45 °C.
- Where it comes from: Bilanz m1 (T1 - Tm) = m2 (Tm - T2); left = heat the warm water gives off (times c), right = heat the cold water takes up. 200 g 70 °C + 300 g 20 °C: 200(70 - Tm) = 300(Tm - 20); multiply out 14 000 - 200 Tm = 300 Tm - 6000; 20 000 = 500 Tm; Tm = 40 °C.
- Wanted mass: 4 kg of 10 °C, how much of 70 °C for 30 °C: 4*(30 - 10) = m*(70 - 30), m = 2 kg.
- Cooling: Delta T = start minus end, Q = heat given off. Alu pot 0.5 kg 100 to 20 °C: 36 kJ. Copper pan 1.5 kg 220 to 20 °C: 114.6 kJ. Alu 0.8 kg, 80 °C, gives off 43.2 kJ: 60 K less, 20 °C.
- Different substances (Richmannsche Mischungsregel): m1 c1 (T1 - Tm) = m2 c2 (Tm - T2); Tm = (m1 c1 T1 + m2 c2 T2)/(m1 c1 + m2 c2). °C or K both allowed (only differences). Only without Phasenwechsel: when ice melts or water evaporates, the energy for the change is missing in it. Water with its big c decides: Tm stays near the water temperature.
- 1 kg Alu 80 °C in 2 kg water 15 °C: 197.4/9.26 = 21.3 °C. 1 kg copper 100 °C in 1 kg water 20 °C: 26.7 °C. 2 kg lead 200 °C in 1 kg water 20 °C: 30.5 °C.
### From recall (D28 09:12-09:17)
- Ship: in Süsswasser (less dense) it sinks in deeper than in salt water. 1/64 left: 6 half-lives. log2(1/8) = -3. 3. Kepler: T^2 ~ a^3 (squares of the times like the third powers of the semi-axes).
### For B70 (rearranging 3/3, exam 18/18 on D28; trainer still open)
- Rearranging: c = Q/(m Delta T) for Delta T: times Delta T, divide by c: Delta T = Q/(m c). P t = c m (T2 - T1) for T2: divide by (c m), then plus T1: T2 = P t/(c m) + T1.
- Values: 3 kg 24 °C + 3 kg 78 °C: 51 °C. 4 kg Alu 80 to 40 °C: 144 kJ. 125.4 kJ in 1 kg water: 30 K. 2 kg water 20 K: 167.2 kJ. 83.6 kJ in 2 kg water: 10 K. 0.5 kg Alu 100 °C in 1 kg water 20 °C: 128.6/4.63 = 27.8 °C. Gas gets 500 J heat, does 200 J work: Delta U = +300 J.
- The Mischungsregel follows from Energieerhaltung in the abgeschlossenes System; not valid when ice melts.
### From rearranging, "Explain" and recall (D28 09:45-10:14)
- p = p0 + F/A: minus p0, times A: F = (p - p0) A; then divide by the whole bracket: A = F/(p - p0). p = m g/A: A = m g/p.
- Potentialdifferenz = Spannung as the difference of the potentials of two points. Elektrische Arbeit W = measure of how much electrical energy is turned into other forms of energy, unit Joule or Wattsekunde.
- min(3, 5) = 3, read "Minimum von": the smallest value in the bracket; a result gets as many digits as the least exact value. Rundestelle = last digit that is still given after rounding.
- Steel boat 1500 kg, 5 m3 with the air inside: mean density 300 kg/m3, floats. Body denser than the liquid, let go: sinks. Satellite on a circle: always in free fall. Sum of the Bewegungsenergien = thermische Energie.
### For B70 (trainer 3/3 on D28, block complete)
- Trainer: 2 kg water by 50 K: 418 kJ. 4 kg 20 °C + 2 kg 56 °C: 32 °C. 1 kg Alu 120 °C in 1 kg water 15 °C: 170.7/5.08 = 33.6 °C.
- Recall: floats with 25 % under water: density 250 kg/m3. Three times the distance from the centre: force 1/9 (9000 N -> 1000 N). Model deviation smaller than the measuring error: measurements do not disprove it, but it is not proved. F = p A = 400 kPa * 0.005 m2 = 2000 N. Longer lake, same depth: same pressure at the dam.

## B71 Schmelzen, Verdampfen und Energiebilanz (rm-physik-physik-27-2; story done D28 12:24, exam open)
- Phasenwechsel (melting, boiling): temperature stays constant (ice water 0 °C, boiling water 100 °C), although heat flows in. The energy overcomes the attraction between the particles, loosens them from the Gitter (fixed order); it does not make them faster, their Bewegungsenergie does not rise. Hidden energy = latente Wärme. Hotter stove: evaporates faster, still 100 °C.
- Melting: Q = m*L_s, L_s = Schmelzwärme, ice about 334 kJ/kg (0 °C). Evaporating: Q = m*L_v, L_v = Verdampfungswärme, water about 2257 kJ/kg (100 °C). (L_s, L_v = same as q_S, q_V in B49.) m = Q/L. c m Delta T is no use there, Delta T = 0. L_v much bigger, because the particles separate completely; in steam they are far apart, volume grows a lot.
- Backwards the same energy is set free: Gefrieren/Erstarren 334 kJ/kg, Kondensieren (steam becomes liquid) 2257 kJ/kg, without the temperature falling. So steam of 100 °C burns more than water of 100 °C: first the condensing heat, then it cools like boiling water.
- Values: melt 2 kg 668 kJ; 0.4 kg 133.6 kJ; 1002 kJ free: 3 kg frozen. Evaporate 0.5 kg 1128.5 kJ; 3 kg 6771 kJ. 2257 kJ would melt 6.8 kg ice. 0.2 kg steam condenses: 451.4 kJ. 0.1 kg steam to water of 40 °C: 225.7 + 25.08 = 250.8 kJ.
- Several steps: warming c m Delta T, changing m L, add all: Q = c_Eis m Delta T1 + m L_s + c_W m Delta T2. c_Eis = 2.06 (half of water), c_W = 4.18 kJ/(kg K). 1 kg ice -10 °C to water 20 °C: 20.6 + 334 + 83.6 = 438.2 kJ. 1 kg -15 to 0 °C water: 30.9 + 334 = 364.9. 2 kg -20 °C to 10 °C: 82.4 + 668 + 83.6 = 834 kJ.
- Water to steam: 1 kg from 40 °C: 250.8 + 2257 = 2507.8 kJ; from 80 °C only a little less, 2341 kJ. 0.5 kg from 20 °C: 167.2 + 1128.5 = 1295.7 kJ.
- Heizkurve (T against heat, even heating): rises to 0 °C, flat (melts), rises to 100 °C, flat (evaporates). Flat piece = the substance changes its Aggregatzustand. The one at 100 °C is longer, almost 7 times.
- Backwards: Q = c m Delta T + m L: first minus m L, then divide by c m: Delta T = (Q - m L)/(c m). 1 kg ice 0 °C gets 417.6 kJ: 83.6 left, 20 K. With only 200 kJ (less than 334): ice and water together at 0 °C.
- How much ice melts: m_E = Q_ab/L_s, Q_ab = c m Delta T of the water cooling to 0 °C. 2 kg 50 °C: 418 kJ, 1.25 kg. 3 kg 20 °C: 250.8 kJ, 0.75 kg. For 1 kg ice you need 334/125.4 = 2.66 kg water of 30 °C.
- Ice (0 °C) in a drink: water gives off = melting + warming the Schmelzwasser from 0 °C to Tm: m_W c (T_W - Tm) = m_E L_s + m_E c (Tm - 0). Tm to one side: Tm = (m_W c T_W - m_E L_s)/((m_E + m_W) c).
- 0.2 kg ice in 1 kg 50 °C: (209 - 66.8)/5.016 = 28.3 °C; melting takes 66.8 kJ, the Schmelzwasser only 23.7: melting cools much more. Without m_E L_s the Mischungsregel gives 41.7 °C: wrong, too HIGH (only valid without Phasenwechsel). 0.1 kg in 0.5 kg 30 °C: 29.3/2.508 = 11.7 °C. 0.1 kg in 0.4 kg 50 °C: 50.2/2.09 = 24.0 °C.
### From recall and "Guess first" (D28 10:53-12:09)
- Two ships 10^7 kg, 100 m apart: 0.67 N. Both masses and the distance doubled: force stays. r = 8000 km, v = 7059 m/s: T = 2 pi r/v = 119 min. T = 343 years: a = cube root(343^2) = 49 AE. Both Brennpunkte almost together: nearly a circle, Sun nearly in the middle. Perihel to Aphel: slower (like a skater stretching the arms out).
- A = F/p = 2700/6000 = 0.45 m2. 11 000 m deep: about 108 MPa. Schweredruck water 145 m: 14.22 bar; 25 m: 2.45 bar; 136 m: 13.34 bar: every 10 m about 1 bar more. 1.2 kg water 25 to 75 °C: 250.8 kJ.
### From "Explain" B68, rearranging B71, "Guess first" B12 and recall (D28 12:25-12:52)
- 1 eV = the energy one Elementarladung gains passing through 1 V.
- Rearranging, take off from outside to inside what stands with the letter: Q = c m (T2 - T1), T1 wanted: divide by c m, plus T1, minus Q/(c m): T1 = T2 - Q/(c m). Q = c m Delta T + m L, c wanted: minus m L, divide by m Delta T: c = (Q - m L)/(m Delta T).
- Fermi: Zürich 440 000 people, 2 per Haushalt, every 10th has a Klavier, 1 Stimmung a year, 800 per tuner: 22 000/800 = 27.5 tuners. The Grössenordnung counts; assumptions too high and too low often cancel. 120 min phone a day for 50 years: 2/24 of life = 4.2 years. Heart 60 per minute, 75 years: 2365 million beats; a year has about half a million minutes.
- Three times the mass, half the Delta T: 1.5 times the heat (product). Melt 0.75 kg ice: 250.5 kJ. Speed = abgeleitete Grösse (from Länge and Zeit, m/s). 4.5*10^-7 m = 450 nm.
### For B71 (exam 18/18 on D28; trainer still open)
- 1 kg water 0 °C to steam 100 °C: 418 + 2257 = 2675 kJ. 2 kg water 50 °C to steam: 418 + 4514 = 4932 kJ. 2 kg ice -5 °C to water 30 °C: 20.6 + 668 + 250.8 = 939.4 kJ (3 Teilschritte). Evaporate 1.5 kg: 3385.5 kJ. Condense 0.5 kg: 1128.5 kJ. 0.1 kg ice in 1 kg water 40 °C: 133.8/4.598 = 29.1 °C.
- Q = c m Delta T does NOT describe melting.
### For B71 (trainer 3/3 on D28, block complete)
- 4 kg ice -15 °C to water 20 °C: 123.6 + 1336 + 334.4 = 1794 kJ. 0.3 kg ice in 1 kg water 50 °C: 108.8/5.434 = 20.0 °C. 835 kJ melt 2.5 kg ice.
- Hotplate 1500 W, 4 min: Q = P t = 1500*240 = 360 kJ. Faster satellite = smaller radius, mass plays no role. I = 3 A: I is the quantity, A the unit (C = unit of charge). 0.0005 kg = 500 mg (1 kg = 10^6 mg).
## B72 Mischen ohne Aggregatzustandsänderung (rm-physik-physik-32-1; story done D29 10:13, exam open)
- Mischungstemperatur ϑ_M = common end temperature of both parts; always between the two start temperatures. ϑ = temperature (B70 wrote T).
- Grundgesetz des Wärmeaustausches: Q_ab = Q_zu (no losses). The warmer part cools and gives off heat, the colder one takes up exactly this heat. Each part: Q = c m Δϑ. With c in J/(g K) and m in g: g and K cancel, joule stays. c in J/(g K): water 4.18, Alkohol 2.4, Eisen 0.45, Kupfer 0.38.
- Bilanz, body 1 is the warmer: c1 m1 (ϑ1 - ϑ_M) = c2 m2 (ϑ_M - ϑ2), both sides positive. Same substance: c cancels, not needed: ϑ_M = (m1 ϑ1 + m2 ϑ2)/(m1 + m2). Equal masses too: simple mean (20 and 60 °C: 40 °C). The bigger mass pulls ϑ_M to itself. In the diagram (m across, ϑ up) area = mass times temperature change; both areas equal.
- 500 g 16 °C + 400 g 60 °C: 32 000/900 = 35.6 °C. 300 g 15 °C + 200 g 65 °C: 35 °C. 300 g 10 °C + 100 g 70 °C: 25 °C (nearer to 10).
- Step by step: 100(50 - ϑ_M) = 300(ϑ_M - 10); multiply out 5000 - 100ϑ_M = 300ϑ_M - 3000; sort 8000 = 400ϑ_M; ϑ_M = 20 °C. Three times as much cold water changes only a third as much. 200 g 80 °C + 600 g 20 °C: 35 °C.
- Heat given off known: ϑ_M = ϑ1 - Q/(c1 m1). 200 g 80 °C gives off 16 720 J: 60 °C; only 100 g: 40 °C (half mass, double cooling). 150 g 90 °C, 12 540 J: 20 K, 70 °C.
- Different substances: Richmannsche Mischungsregel (physicist Georg Wilhelm Richmann): ϑ_M = (c1 m1 ϑ1 + c2 m2 ϑ2)/(c1 m1 + c2 m2) = mean weighted with c*m. Equal masses: ϑ_M nearer to the substance with the bigger spezifische Wärmekapazität. 100 g water 18 °C + 200 g Alkohol 60 °C: 36 324/898 = 40.4 °C. 300 g Alkohol 50 °C + 200 g water 10 °C: 44 360/1556 = 28.5 °C.
- Start temperature of a hot metal: Q_zu of the water, Δϑ = Q/(c m) of the metal, then ADD the end temperature (common mistake: giving Δϑ as the answer). 200 g copper in 250 g water 20 to 70 °C: 52 250 J/76 = 687.5 K, + 70 = 757.5 °C. 100 g iron, 200 g water 15 to 25 °C: 185.8 + 25 = 210.8 °C.
- c of a metal: c = Q/(m Δϑ). 150 g of 100 °C in 200 g water 20 °C, end 25 °C: 4180/(150*75) = 0.37 J/(g K).
- Wanted mass (1 l water = about 1 kg): m2 = m1 (ϑ1 - ϑ_M)/(ϑ_M - ϑ2). 220 l 65 °C to 45 °C with 14 °C: 220*20/31 = 141.9 l. 120 l 60 °C to 40 °C with 10 °C: 80 l. 90 l 15 °C to 35 °C with 65 °C: 60 l.
- Conditions of the rule: no Aggregatzustandsänderung, no Wärmeverluste. Not for ice cubes in tea or evaporating. Different masses and different substances are allowed. In practice mostly losses: vessel and surroundings take up heat, thermometer shows a bit less than calculated.
### From recall (D29 09:09-10:00)
- Radius for 1000 times the Umlaufzeit: cube root(1000^2) = 100 times. 9 times the distance: T times sqrt(9^3) = 27 (3 years become 81). Four times the satellite mass: four times the force, same speed on the same orbit. ω = Winkelgeschwindigkeit = 2 pi/T.
- 25 kV/m, 4 mm: U = E d = 100 V. Homogeneous field: U ~ d, 40 V at 2 mm, 140 V at 7 mm. c four times smaller: ΔT four times bigger. 27 000 J in 2 kg Alu: 15 K. 0.5 kg ice 0 °C to water 40 °C: 167 + 83.6 = 250.6 kJ.
- Particles in ice still schwingen around their fixed places. 0.06352 on 2 digits: 0.064.
### For B72 (derivation 3/3, exam 19/19, trainer 3/3 on D29, block complete)
- Order of the derivation: 1. Q_ab = Q_zu: c m1 (ϑ1 - ϑ_M) = c m2 (ϑ_M - ϑ2). 2. divide by c, put in numbers. 3. Ausmultiplizieren. 4. bring everything with ϑ_M to one side, the masses are ADDED. 5. divide by the sum of the masses. Wrong: (ϑ_M - ϑ1) for the warm water (it cools: the difference is ϑ1 - ϑ_M); 39000 = 200ϑ_M instead of 600ϑ_M; simple mean when the masses are not equal.
- 100 g 84 °C + 100 g 14 °C: 9800 = 200ϑ_M, 49 °C. 400 g 85 °C + 200 g 25 °C: 65 °C. 200 g 62 °C + 300 g 12 °C: 16 000 = 500ϑ_M, 32 °C.
### From recall (D29 10:52-10:58)
- Umlaufzeit and Bahnradius of a moon give the mass of its Planet (Zentralkörper): M = 4 pi^2 r^3/(G T^2); the mass of the moon does not show in the orbit.
- F = q E: 6 µC in 2.5 kV/m: 15 mN. m = Q/(c ΔT): 8360/(4180*4) = 0.5 kg.
- q_S has kJ/kg without K, because the temperature stays constant during the Phasenwechsel (no ΔT to divide by).
- A stösst B ab and B stösst C ab: all three gleichnamig, so A stösst C ab.
## B73 Mischen mit Aggregatzustandsänderung (rm-physik-physik-32-2; story done D29 12:36, exam open)
- Ice at 0 °C in the sun stays 0 °C until everything is melted (also when only a small piece is left, well stirred); the heat is latente Wärme. Schmelzwärme Q_S = m q_S, spezifische Schmelzwärme ice q_S = 334 J/g. From a measurement: q_S = Q/m (40 g, 4200 J: 105 J/g). Ice cools a drink much more than the same mass of water of 0 °C, because melting swallows energy.
- Constants in J/g and J/(g K): q_S = 334, c_W = 4.18, c_E (ice) = 2.06 (about half of water), Verdampfungswärme r = 2257 J/g (same as L_v, q_V). With g and J/g the result is in J.
- Ice 0 °C to water: per gram 334 + 4.18*Δϑ. To 20 °C 417.6 J/g; to 50 °C 543 J/g. Mass = Q/(per gram): 2520 kJ: 6034 g; 167 040 J: 400 g.
- ALWAYS check first: is the heat the warm water can give off down to 0 °C (m_W c_W ϑ_W) enough to melt all the ice (m_E q_S)? Colder ice: enough also for the warming, m_E c_E Δϑ.
- Enough: Bilanz m_E q_S + m_E c ϑ_M = m_W c (ϑ_W - ϑ_M). Multiply out, all ϑ_M to one side, divide: ϑ_M = (m_W c ϑ_W - m_E q_S)/((m_E + m_W) c). With liquid water of 0 °C instead of ice only the part m_E q_S on top falls away, the mass m_E below stays. The Schmelzwasser is warmed too, so BOTH masses stand below (80 g ice + 500 g water: 580 g).
  100 g ice in 500 g 60 °C: 92000/2508 = 36.7 °C. 50 g in 300 g 40 °C: 33460/1463 = 22.9 °C.
- Ice below 0 °C, stages: 1. warm the ice m_E c_E Δϑ, 2. melt m_E q_S, 3. warm the water with c_W. Warming the ice takes little, melting very much. 200 g -20 °C to water 0 °C: 8240 + 66800 = 75 040 J. 100 g -10 °C to water 0 °C: 35 460 J. 50 g -20 °C to water 30 °C: 2060 + 16700 + 6270 = 25 030 J.
- In warm water: ϑ_M = (m_W c_W ϑ_W - m_E c_E Δϑ - m_E q_S)/((m_W + m_E) c_W). 50 g -20 °C in 400 g 50 °C: 64840/1881 = 34.5 °C. 100 g -10 °C in 600 g 40 °C: 64860/2926 = 22.2 °C.
- Not enough (too much ice): ϑ_M = 0 °C, a part of the ice stays solid, never below 0. Calculating as if all melts gives a negative ϑ_M: the assumption was wrong. Melted mass = available heat/334. 500 g ice in 200 g 20 °C: 16 720 J against 167 000 J, about 50 g melt. 200 g ice in 100 g 50 °C: 20 900 < 66 800, 0 °C. Much ice in 300 g 20 °C: 25 080/334 = 75.1 g melt.
- Steam 100 °C into water: condenses, gives off m_D r, then the Kondenswasser cools from 100 °C to ϑ_M: m_D r + m_D c (100 - ϑ_M) = m_W c (ϑ_M - ϑ_W); ϑ_M = (m_D r + m_D c*100 + m_W c ϑ_W)/((m_D + m_W) c). 10 g in 300 g 20 °C: 51830/1295.8 = 40.0 °C. 5 g in 200 g 10 °C: 21735/856.9 = 25.4 °C. 20 g only condensing: 45 140 J.
- Cold ice to steam: 4 stages (warm ice, melt, warm water, evaporate). 1 g from -20 °C: 41.2 + 334 + 418 + 2257 = 3050.2 J, evaporating the most. 10 g water 0 °C to steam: 4180 + 22570 = 26 750 J. Evaporating needs 5.40 times the heat of 0 to 100 °C: 4 min to boil, then 21.6 min more.
- Kalorimeter = well insulated vessel for measuring heat, e.g. to find q_S (ice into warm water, measure ϑ_M). The vessel counts too: Wärmekapazität W in J/K, heat W Δϑ (100 J/K, 20 K: 2000 J). As warm as the water, cooling with it: given off (m_W c_W + W)(ϑ_A - ϑ_M), ϑ_A = Anfangstemperatur. Forget W: heat is missing on the giving side, q_S comes out too SMALL. 200 g water, W = 62 J/K, 30 to 20 °C: (836 + 62)*10 = 8980 J.
### From recall (D29 11:19-12:03)
- Two planets, moons with the same radius: M ~ 1/T^2; a third of the time: 9 times the mass. T2^2/T1^2 = 64: take the root, T2 = 8 T1 (not half). Satellite 12 h round the Earth: r = cube root(GM T^2/(4 pi^2)) = 26.6 thousand km.
- q = F/E: 0.03 N in 15 kV/m: 2 µC. Spark limit air 3 MV/m, 12 kV: d = U/E = 4 mm. E = F/q: 0.045 N on 3 µC: 15 000 N/C. Accelerated against the field direction: negative charge. 5 nC and -20 nC, 5 cm: 0.36 mN, minus = attraction.
- The field of a charged ball stays when the Probeladung is taken away; the ball makes it. Kilogramm since 2019 by h. The metre needs the second.
### For B73 (exam 20/20 on D29; trainer still open)
- Rearranging c: Q = c m T (T here = change of temperature): divide by m, then by T: c = Q/(m T).
- Quick check: melting swallows as much heat as the same mass of water gives off when it cools by 80 °C; that is why ice cools so well. (One exercise takes 335 J/g instead of 334: always use the value given in the task.)
- Values: 60 g ice in 450 g 25 °C: 12.6 °C; 60 g in 350 g 20 °C: 5.3 °C; 20 g in 200 g 25 °C: 15.4 °C (all with 335). 30 g in 550 g 45 °C: 38.5 °C. 200 g -20 °C in 1000 g 50 °C: 26.7 °C. 180 g -5 °C in 900 g 65 °C: 40.4 °C. 800 g ice in 350 g 10 °C: 0 °C, only 14 630/334 = 43.8 g melt. 200 kJ, water to 35 °C: 200 000/480.3 = 416 g. 15 kg -20 °C to water 0 °C: 5628 kJ. 1 kg -10 °C to steam 100 °C: 3029.6 kJ.
### From recall and "Explain" (D29 12:52-13:05)
- Satellite speed v = 2 pi r/T: r = 7000 km, 5829 s: 7.55 km/s; TV satellite r = 42 164 km, 86 164 s: 3.07 km/s. Further out it flies slower.
- One charge doubled, distance tripled: force times 2/9 (0.9 N: 0.2 N). E at a point stays the same, three times the Probeladung gives three times the force. k_B belongs to the Kelvin, e to the Ampere, h to the Kilogramm. 40 screws of 750 mg = 30 g = 0.03 kg.
- Prozessgrösse = Grösse that describes only a process (Vorgang), not a state (Zustand): Wärme and Arbeit. Erster Hauptsatz in words: change of the innere Energie = supplied Wärme + work done on the system.
### For B73 (trainer 3/3 on D30, block complete)
- Values: 300 kJ, ice 0 °C to water 15 °C: 300 000/396.7 = 756.2 g. 160 g ice in 800 g 65 °C: 40.85 °C. 500 g ice in 400 g 25 °C: 41 800/334 = 125.1 g melt.
## B74 Ohmsches Gesetz und Schaltzeichen (rm-physik-physik-38-1; story done D30 10:27, exam open)
- Ohm's law: U = R*I; R = U/I; I = U/R (voltage divided by resistance, not the other way). 1 Ω = 1 V/1 A (Volt per Ampere). Georg Simon Ohm, book 1827 "Die galvanische Kette, mathematisch bearbeitet". Convert prefixes first: 1 kΩ = 1000 Ω, 1 mA = 0.001 A.
  6 V/30 Ω = 0.2 A; 4.5 V/1.5 kΩ = 3 mA; 9 V/0.3 A = 30 Ω; 12 V/40 mA = 300 Ω; 470 Ω*20 mA = 9.4 V; 2.2 kΩ*5 mA = 11 V; 150 Ω, at most 60 mA: at most 9 V.
- Core: R stays constant (ohmscher Widerstand), I ~ U: double U, double I. Predict: first R, then the new I (6 V 0.15 A: 40 Ω; 20 V: 0.5 A), or by ratio (8 V 0.4 A: 2 V 0.1 A).
- Two resistors one after the other act like their sum: U = (R1 + R2)*I; R2 = U/I - R1 (24 V, 0.3 A, R1 = 50: 80 - 50 = 30 Ω). Replace R2 by a wire: only R1 brakes, more current (12/20 = 0.6 A).
- R = U/I may be calculated for every part; "ohmsch" only if U/I is the same (konstant) at every voltage. Test with two measurements: 3 V 0.1 A = 30 Ω, 6 V 0.15 A = 40 Ω: not ohmsch. That I rises with U is not enough.
- Glühlampe: nichtlinear; the wire gets hot, hot metal brakes the current more, R rises with U, so I grows less than U (2 V 0.2 A: 10 Ω; 12 V 0.6 A: 20 Ω). Diode: nichtlinear, lets current through almost only in one direction. The law is an Idealisierung, well fulfilled by metals at constant temperature.
- Diagram U to the right, I upwards: ohmsch = straight line through zero. Read any clear point: R = U/I (8 V, 0.02 A: 400 Ω). Bigger R = flatter line; double R half as steep; three times as steep = a third of R.
- Schaltzeichen: Widerstand = Rechteck; Rechteck with slanted arrow = veränderbarer Widerstand (sets the current, e.g. through a motor); Glühlampe = Kreis mit Kreuz; Batterie (galvanisches Element) = two parallel strokes, one long and thin, one short and thick; two equally long strokes = Kondensator; Diode = Dreieck mit Querstrich; circle M = Motor, A = Amperemeter, V = Voltmeter; Verzweigung = thick dot.
- Strompfeil: the way positive charges would move, outside the battery from Plus to Minus; electrons run the other way. Battery turned round: turn the arrow.
- Amperemeter: in Reihe (open the circuit), very small Innenwiderstand, the whole current goes through. Directly on both poles: huge current, Kurzschluss, meter broken. Voltmeter: parallel to the part, very big Innenwiderstand, hardly any current through it. Voltmeter in Reihe by mistake: almost no current, lamp stays dark.
### From recall (D30 09:09-10:11)
- Fermi: 45 weeks*5*8 h = 1800 h, 1.5 h per service: 1200. Write down and justify every Annahme. Number of hairdressers: the price of a cut does not help.
- T = 1/8 of the geostationary one: r = (1/8)^(2/3) = 1/4 of the radius. ε_r = force in air/force in the liquid (2.4/0.6 = 4).
- U = m a d/q: 3e-6 kg, 2 m/s2, 4 cm, 6 nC: 40 V. 230 V = 230 J per coulomb. Same charge, 6 times the voltage: 6 times the energy. 8 µC in 2500 N/C: 20 mN.
- 0.5 kg water 15 to 95 °C: 167.2 kJ. 2 kg metal, 54 kJ, 30 K: c = 0.9 kJ/(kg K), Aluminium. Only Wärme flows (syrup to ice), never "Kälte".
### For B74 (curve exercise 2/3, exam 19/19, trainer 3/3 on D30, block complete)
- 2 V 0.05 A: at 6 V 0.15 A. 2 V 0.10 A (20 Ω) and 4 V 0.16 A (25 Ω): not ohmsch, R rises. 47.5 V/0.5 A = 95 Ω. 2 kΩ at 10 V: 5 mA. 350 Ω*20 mA = 7 V. R = U/I defines R in general; ohmsch means R constant.
- Recall: ΔT from -12 to -4 °C: -4 - (-12) = 8 K. 24 V*1.5 C = 36 J. q = F/E = 0.012 N/4000 N/C = 3 µC.
## B75 Reihen- und Parallelschaltung berechnen (rm-physik-physik-38-2; story done D30 12:32, exam open)
- Reihe (hintereinander, one way, no Knoten): I is the same everywhere; U0 = U1 + U2; Rres = R1 + R2 + ...; I = U/Rres. Rres always bigger than the biggest single one. One more in the row: Rres rises, I sinks. 20 + 30 Ω at 10 V: 0.2 A; 15, 45, 60 Ω at 24 V: 120 Ω, 0.2 A.
- Backwards: Rres = U/I, take off the known one: 10 V, 0.1 A = 100 Ω, R1 = 40: R2 = 60. 12 V, 0.25 A = 48 Ω, minus 18 = 30 Ω.
- Teilspannung: first I, then U1 = R1*I. The bigger resistance has the bigger voltage. 20 and 30 Ω, 0.2 A: 4 V and 6 V. 10 and 40 Ω at 25 V: 0.5 A, 20 V at the 40 Ω. Missing one by subtraction: 24 - 6 - 10.5 = 7.5 V.
- Maschenregel: once round the circle (Masche) the sum of all voltages is zero = the part voltages add up to the voltage of the source.
- Leistung: P = U*I (watt, heat per second); with U = R*I: P = I^2*R. Double current in the same resistor: 4 times P. In Reihe the bigger resistor takes more power (same I, P ~ R). 5 and 10 Ω at 30 V: 2 A, 20 W and 40 W, check U*I = 60 W. 7 Ω, 2 A: 28 W. 6 and 14 Ω at 40 V: 2 A, 56 W at the 14 Ω. 5 Ω takes 10 W: 20 Ω in the same row takes 40 W.
- Parallel (nebeneinander): the same U at every Zweig (U0 = U1 = U2); I = I1 + I2; 1/Rres = 1/R1 + 1/R2 + ... Rres smaller than the smallest single one. Every further Zweig = another way: Rres sinks, Gesamtstrom rises. Unscrew one of two parallel lamps: the other shines on just the same; in Reihe it would go out.
- Two parallel: Rres = R1*R2/(R1 + R2). 4||4 = 2; 6||3 = 2; 20||30 = 12 Ω; x||3x = 3/4 x. n equal ones: R/n (three of 30: 10 Ω; four of 100: 25 Ω).
- Derivation: Knoten I = I1 + I2, put in U/R each: U/R = U/R1 + U/R2, divide by U: 1/R = 1/R1 + 1/R2. Common denominator: (R1 + R2)/(R1*R2), turn both sides over. With fractions: ALWAYS turn over at the end (1/12 + 1/6 = 3/12 = 1/4: 4 Ω; 1/15 + 1/10 = 1/6: 6 Ω; 1/24 + 1/8 = 1/6: 6 Ω).
- Knoten = place where wires branch, thick dot. Knotenregel: sum of all currents at a Knoten is zero, in positive, out negative: 7 - 3 - I2 = 0: 4 A; 9 - 2.5 - 4 = 2.5 A. Gesamtstrom: 6 and 3 Ω at 12 V: 2 + 4 = 6 A (check 12/2); 8 and 12 Ω at 24 V: 3 + 2 = 5 A.
- Mixed: from the inside to the outside: group first, then add the series one, then total I; voltage of the series one R*I; the rest is at the group; each Zweig = that rest/R. 2 Ω + (3||6) at 12 V: 4 Ω, 3 A, 6 V left, 2 A and 1 A. 5 + (20||20) at 30 V: 15 Ω, 2 A. 3 + (4||12) at 18 V: 6 Ω, 3 A, 9 V left, 0.75 A through 12 Ω.
- Unknown parallel Zweig: U from the known one, U = R1*I1, valid for the other: 10 Ω 0.6 A = 6 V, 0.2 A: 30 Ω. 15 Ω 0.8 A = 12 V, 0.3 A: 40 Ω. 40 Ω 0.5 A = 20 V, 100 Ω: 0.2 A.
- Amperemeter (Kreis mit A) for the Gesamtstrom: in Reihe in the Zuleitung, before the Knoten; for one lamp: in Reihe in its Zweig. Zuleitung 1.4 A, lamp one 0.5 A: lamp two 0.9 A. Voltmeter parallel to the part you want.
### From recall (D30 11:09-12:18)
- Q = W/U = 45 J/9 V = 5 C. Plates 4 cm, 1200 V, 3 nC: E = 30 000 V/m, F = 0.09 mN. q = -2 µC, 0.008 N to the left: E = 4000 N/C to the RIGHT (opposite for q < 0).
- Field exists also between the drawn lines (lines are a model). Fields as Häuschen: add right/left and up/down separately, left and down negative.
- Horizontal wire, current to the south: field directly above points west (current north: east).
- Beam 18° to the mirror surface: Reflexionswinkel 72°; Reflexionswinkel 55°: 35° to the surface. The normal is called Einfallslot (Lot is accepted).
### For B75 (curve exercise 3/3, exam 19/19, trainer 3/3 on D30, block complete)
- Unknown series resistor: R = U/I for the whole row, minus R1: 8 V, 0.2 A: 40 Ω, minus 30 = 10 Ω; 6 V, 0.1 A: 60 - 20 = 40 Ω; 5 V, 0.1 A: 50 - 30 = 20 Ω; 9 V, 0.3 A: 30 - 10 = 20 Ω. In the U-I picture the line of the whole row is flatter than that of R1 alone.
- Teilspannung = I times its own R: 50 and 10 Ω at 6 V: 0.1 A, U1 = 5 V; 40 and 80 Ω at 18 V: 0.15 A, 6 V. 35 + 40 Ω at 21 V: 0.28 A; 15 + 45 Ω at 12 V: 0.2 A.
- Parallel: 20 and 10 Ω at 24 V: 1.2 + 2.4 = 3.6 A; three of 60 Ω at 12 V: 0.6 A; 24 Ω with 0.5 A = 12 V, 1.5 A in the other: 8 Ω.
- Mixed: 4 + (6||12) at 24 V: 8 Ω, 3 A, 12 V left at the group, 1 A through 12 Ω. 6 + (12||6) at 30 V: 10 Ω, 3 A.
### From recall and "find the mistake" (D30 12:34-13:16)
- Hydraulische Presse: F2 = F1*A2/A1 (same pressure everywhere, bigger area = bigger force): 140 N, 5 -> 20 cm2: 560 N; 40 N: 160 N; 140 N, 4 -> 80 cm2: 2800 N. Mistake shown: A1 and A2 swapped (result smaller than F1).
- Proton through 2000 V: 2000 eV (one Elementarladung). Straight wire 8 A, 4 cm: B = 2*10^-7*I/r = 4*10^-5 T = 40 µT. Ray runs back on its own way: Einfallswinkel 0°. 27 km/h = 7.5 m/s.
## B76 Widerstand aus Material und Geometrie berechnen (rm-physik-physik-39-1; story done D31 10:18, exam open)
- R = ρ*l/A. ρ (rho) = spezifischer Widerstand, belongs only to the Material, not to length or thickness. l = length in m, A = Querschnittsfläche in mm2, ρ in Ω*mm2/m: then R comes out directly in Ω. (In the rearranging exercise ρ is written k.)
- Table at 20 °C (Ω*mm2/m): Silber 0.01587, Kupfer 0.01721, Gold 0.02214, Aluminium 0.0265, Wolfram 0.0528, Eisen 0.10 to 0.15, Konstantan 0.5. Glas at least 10^16. Eisen has about 6 to 9 times the R of Kupfer at the same shape (so cables are of Kupfer).
- Small ρ = good conductor. Kehrwert of ρ = elektrische Leitfähigkeit. Isolatoren (Glas): giant ρ, hardly conduct. Halbleiter (Germanium) lie between.
- R ~ l: double length, double R. R ~ 1/A: double A, half R. Both doubled: R the same. Length times 3, A times 2: 8 Ω -> 12 Ω. Half length, A times 4: 40 -> 5 Ω.
- Round wire: r = d/2 first, A = π r^2. Radius is squared: d times 2 = A times 4, R a quarter; d times 3: R a ninth; half d: R times 4 (2 -> 8 Ω).
- Cable: current goes there and back, so wire length = 2 times the cable length (20 m cable = 40 m wire). Forgetting it gives half the true R.
- Examples: Kupfer 100 m, 1.5 mm2: 1.15 Ω; 50 m, 2.5 mm2: 0.34; d 2 mm, 60 m: 0.33; d 3 mm, 100 m: A 7.07, 0.24; cable 20 m, d 1.5 mm: A 1.77, 0.39. Konstantan 12 m, 0.25 mm2: 24 Ω. Aluminium 200 m, 4 mm2: 1.325; 150 m, 2.5 mm2: 1.59; lamp 80 m away, 5 mm2: l = 160 m, 0.85 Ω.
- Rearranging: both sides times A: R*A = ρ*l. Then l = R*A/ρ (divide by ρ), A = ρ*l/R (divide by R), ρ = R*A/l (divide by l). Allowed R halved: A doubled.
  Konstantan 0.1 mm2, 30 Ω: 6 m; 0.5 mm2, 20 Ω: 20 m. 100 m, at most 0.5 Ω: Aluminium 5.3 mm2, Kupfer 3.4 mm2 (conducts better, thinner is enough). Kupfer 50 m, at most 0.2 Ω: 4.3 mm2.
- Unknown metal: calculate ρ, compare with the table: 100 m, 1 mm2, 1.587 Ω: 0.01587 Silber; 50 m, 0.5 mm2, 2.65 Ω: 0.0265 Aluminium; 20 m, 2 mm2, 0.1721 Ω: Kupfer.
- SI: 1 Ω*mm2/m = 10^-6 Ω*m, because 1 mm2 = 10^-6 m2. Kupfer 1.721*10^-8 Ω*m. Backwards divide by 10^-6: 2.65*10^-8 Ω*m = 0.0265. All in SI (A in m2): just put in: 1.5*10^-7*20/(4*10^-6) = 0.75 Ω.
- Temperature: ρ(T) = ρ(T0)*(1 + α(T - T0)), T0 = 20 °C; same shape: R changes in the same ratio: R = R20*(1 + α*ΔT). α = Temperaturkoeffizient, Kupfer 3.9*10^-3 1/K. Only the difference to 20 °C counts.
  10 Ω at 70 °C: 11.95; 20 Ω at 120 °C: 27.8. Backwards: 59.75/50 = 1.195, α*ΔT = 0.195, ΔT = 50 K, so 70 °C.
- Why: in a warm metal the atoms vibrate more strongly and hinder the electrons, ρ rises. Kaltleiter: α positive, R rises when heated (metals), conducts better cold. Heissleiter: α negative, R falls (1000 Ω at 20 °C, 300 Ω at 60 °C); heated at fixed voltage the current rises. Konstantan: α almost zero (0.05*10^-3 1/K), R stays nearly the same: exact Messwiderstände.
### From recall (D31 09:10-10:02)
- Geostationärer Satellit: over the equator, Umlaufzeit = one Sterntag, seems to stand still. 60 000 services/1200 = 50 people. Fermi question = data missing, must be estimated (pizzas in Zürich).
- "Tee enthält Wärme" is wrong: Wärme = Prozessgrösse; stored is innere Energie. ΔU = Q + W. 0.5 kg Al, 100 to 20 °C: 36 kJ. Stove higher while boiling: more steam, still 100 °C.
- 40 µT, current times 3, distance times 2: 60 µT. Air coil 500 turns, 25 cm, 3 mT: I = B*l/(µ0*n) = 1.2 A. n = c0/c = Brechungsindex. Rippled lake: surface not smooth, light goes in many directions, no mirror image (law still holds at every spot).
### For B76 (rearranging 3/3, exam 19/19, trainer 3/3 on D31, block complete)
- Konstantan 0.2 mm2, 10 Ω: 4 m; 0.3 mm2, 34 Ω: 20.4 m; 1 mm2, 7 Ω: 14 m; 10 m, 1 mm2: 5 Ω. Aluminium 400 m, at most 2 Ω: 5.3 mm2; 1000 m, 2.5 mm2: 10.6 Ω. Kupfer d 1 mm, 50 m: 1.10 Ω; l 0.05 m, r 2 mm: 6.85*10^-5 Ω; 1 m, 1 mm2: 0.01721 Ω. 10 m, 1 mm2, 0.528 Ω: Wolfram.
- 9 m, 2 mm2, 3.6 Ω: ρ = 0.8; 6 m, 2 mm2, 2.4 Ω: 0.8. Kupfer at 70 °C: ρ = 0.0206. Kupferspule 1 Ω at 20 °C: 1.078 Ω at 40 °C.
### From recall (D31 10:59-11:04)
- 0.4 kg Eis schmelzen: Q = m*L_s = 133.6 kJ. Diamant: n = c0/c = 3/1.24 = 2.42 (powers of ten cancel). Reflexionsgesetz, most common mistake: angle measured to the surface instead of to the Lot.
### From recall (D31 11:10-11:15)
- Freezing: 1002 kJ set free, L_s 334: m = Q/L_s = 3 kg. Luft -> Wasser: zum Lot hin (n: Luft 1.0003, Glas about 1.5; into the bigger n to the Lot, into the smaller n away from it). Atom 200 m: Kern 2 mm. 200 N on 4 cm2 (= 0.0004 m2): 500 000 Pa. 6 km / 400 m = 15 rounds.
## B77 Die Kraft auf den Leiter: Betrag und Richtung (rm-physik-physik-42-1; story done, exam open)
- Leiterschaukel in a Hufeisenmagnet: current on, it swings out. On each moving electron acts a Lorentzkraft; the force on the wire = sum of the Lorentzkräfte on the moving Ladungsträger. No current: no force, even with a stronger magnet (the magnet does not attract Kupfer).
- Perpendicular to the field (maximum): F = I*l*B. B = magnetische Flussdichte (strength of the field, tesla T); l = ONLY the piece of the wire in the field. Broader magnet, same field strength: only l grows. 2 A, 5 cm, 0.4 T: 0.04 N; 5 A, 10 cm, 0.3 T: 0.15 N; 3 A, 8 cm, 0.5 T: 0.12 N; cable 1 m, only 6 cm in the field, 5 A, 0.2 T: 60 mN.
- F proportional to I, l and B; several changes: multiply the factors (I times 3, l times 2: 6 times; I times 4, l half: 2 times).
- Single charge, perpendicular to the field: Lorentzkraft F = Q*v*B; double v: double F. 0.004 C, 50 m/s, 0.3 T: 60 mN.
- Derivation: t = l/v; I = Q/t = Q*v/l, so Q*v = I*l; put into F = Q*v*B: F = I*l*B. 0.1 m, 2 A: Q*v = 0.2 C*m/s; 20 cm, Qv = 0.6: I = 3 A.
- Oblique: F = I*l*B*sin(α), α = angle between Leiter and Feldlinien; only the part across the field counts (l*sin α). 90°: maximum (sin = 1); 30°: half; 45°: about 71 %; 0° (parallel to the field lines): F = 0 although a current flows. 4 A, 0.5 m, 0.2 T, 30°: 0.2 N; 6 A, 25 cm, 0.4 T, 30°: 0.3 N; 2 A, 50 cm, 0.6 T, 45°: 0.42 N; 5 A, 0.2 m, 0.5 T, 30°: 0.25 N.
- Backwards: B = F/(I*l) (this is also the definition of B, measure F with a Kraftmesser); I = F/(l*B); l = F/(I*B). First convert cm, mT, mN into m, T, N. 0.012 N, 3 A, 0.08 m: 0.05 T; 0.06 N, 2 A, 0.1 m: 0.3 T; 0.09 N, 3 A, 15 cm: 0.2 T; 0.02 N, 0.1 m, 0.05 T: 4 A; 30 mN, 20 cm, 50 mT: 3 A.
- Unit: 1 T = 1 N/(A*m) = 1 V*s/m2 (because 1 V*s = 1 N*m/A). T*A*m = N.
- A straight wire has a field itself: B = µ0*I/(2*pi*r), so r = µ0*I/(2*pi*B), µ0 = 4*pi*10^-7 (µ0/(2 pi) = 2*10^-7). 3 A, 30 µT: r = 0.02 m; 6 A, same B: 0.04 m (r proportional to I).
- Leiterrahmen: wire wound n times round a rectangle, lower side of width b perpendicular in the field: F = n*I*b*B (forces add up); B = F/(I*n*b); n = F/(I*b*B). 20 turns, 0.5 A, 4 cm, 0.1 T: 0.04 N (60 turns: 0.12 N); 100 turns, 0.3 A, 5 cm, 0.2 T: 0.3 N; 0.24 N, 0.5 A, 6 cm, 0.2 T: 40 turns.
- Direction, Drei-Finger-Regel (UVW): thumb = Ursache (movement), Zeigefinger = Vermittlung (field, N to S), Mittelfinger = Wirkung (force). LEFT hand: electrons (minus to plus). RIGHT hand: positive charges and technische Stromrichtung (plus to minus). Both give the same force direction.
- Reverse current OR field: force reverses. Reverse both: force as before.
- Drawing: circle with Kreuz = feathers of an arrow, field into the sheet (away from me); circle with Punkt = arrow tip, field out of the sheet (towards me).
- Field INTO the sheet: force = current direction turned 90° gegen den Uhrzeigersinn (current right: up; up: left; left: down). Field OUT: 90° im Uhrzeigersinn (current right: down).
- On Häuschenpapier, field into the sheet: swap both numbers, the new right-number gets a minus. Current 3 right 1 up: force 1 left 3 up; 2 right 3 up: 3 left 2 up.
### From recall (D31 11:24-12:46)
- Heizkurve: the flat piece at 100 °C is longer (2257 against 334 kJ/kg, nearly 7 times). 0.5 kg water 20 °C, evaporate all: 167.2 + 1128.5 = 1295.7 kJ. 1 kg ice gets 200 kJ (< 334): ice and water at 0 °C. Water of 30 °C to melt 1 kg ice: 334/125.4 = 2.66 kg. ΔT = (Q - m*L)/(c*m).
- Snellius n1 sin α = n2 sin β (1621), angles to the Lot: air to water 50°: 35.2°; 35° to the glass surface = 55° to the Lot: 33.1°; glass 1.5 to water 35°: 40.3° (away from the Lot); perpendicular: no bend.
- Kork 0.2 g/cm3 = 200 kg/m3, 0.05 m3: 10 kg. Mg instead of mg: factor 10^9. 60 sheets of 1.5 mm: 0.09 m. 1.5 dm3 = 1500 cm3.
### For B77 (Vector route 3/3 on D32; exam and trainer still open)
- The force is always perpendicular to the wire AND to the field; field exactly along I: force zero. Drawn: into the sheet, I 2 right 1 up: F 1 left 2 up. Out of the sheet: swap both numbers, the new up-number gets a minus: I 2 right 3 up: F 3 right 2 down; I 2 right 1 down: F 1 left 2 down.
- Turned wire: half of the biggest force at 30° to the field lines (sin = 0.5).
### From recall and returns (D32 09:06-09:45)
- Forgetting the Schmelzwärme of the ice in a drink: calculated Mischungstemperatur too hoch (melting takes much heat from the water). Balance: m_W c (T_W - T_m) = m_E L_s + m_E c (T_m - 0); the second part because the Schmelzwasser warms up too.
- 0.5 kg Aluminium 100 to 20 °C: 36 kJ. Ice 0 °C to warm water: ADD both: 2 kg to 30 °C: 668 + 252 = 920 kJ; 6 kg to 40 °C: 3012 kJ; 4 kg to 30 °C: 1840 kJ (c = 4.2).
- Coulomb: 3 and 5 µC, 10 cm: 13.5 N; 4 and 2 µC, 40 cm: 0.449 N; 2 and 1 µC, 5 cm: 7.19 N.
- Strom mal Zeit = Ladung (derived). Mm to mm: 10^9. 10^-7 m = 100 nm. 480*10^-6 = 4.8*10^-4. ln(e^5) - ln(e^2) = 3. 200 l = 0.2 m3. 9 V/30 mA = 300 Ω. 7^x = 200: x = ln 200/ln 7 = 2.72. Naturkonstante: everywhere the same, does not wear out.
- Well insulated rooms: air several times a day. Plattenkondensator = two charged plates, between them approximately a homogenes Feld. Feldliniendichte = how close the lines lie.
### From recall, "Explain" B76, curves and rearranging (D32 09:46-10:41)
- n in Mol = Stoffmenge. Candela = unit of the Lichtstärke (the source), Lux = Beleuchtungsstärke (on the table). Units named after persons have a capital letter (K, A). Exactly fixed: e = 1.602176634*10^-19 C; 3.00*10^8 m/s is only rounded, g depends on the place.
- Areas: factor squared: 30 cm2 = 0.003 m2. Rain: area times height in m: 20 m2, 5 mm: 100 l; 8000 m2, 5 mm: 40 000 l. 0.05 µF = 50 nF; 0.4 µF = 4*10^-7 F.
- 3000 Zerfälle per minute = 50 Bq (Bq only for Zerfälle, Schwingungen in Hz). Same Gray from different Strahlung: Sievert can differ.
- E = U/d: 120 V, 4 mm: 30 000 V/m. 400 mA for 2 s: 0.8 C = 5*10^18 electrons (N = Q/e).
- (10^-3)^2 = 10^-6. 0.05*10^7 = 5*10^5 (Vorzahl bigger, exponent smaller). 9*10^-2/(3*10^-7) = 3*10^5. 5 km = 50*10^5 mm.
- 4^x = 60: x = ln 60/ln 4 = 2.95 (ln 60 - ln 4 is wrong, that is ln(60/4)). 5e^(2x) - 3 = 42: e^(2x) = 9, x = ln 9/2 = 1.10. 2e^(3x+1) = 40: x = (ln 20 - 1)/3 = 0.67. Growth B = A*e^(k*t): Verdopplungszeit t = ln 2/k, double k: half the time. 6 % per year: 1.06^x = 2, x = ln 2/ln 1.06 = 11.9 years.
- Curves: v0 or s0 = value at t = 0, slope = a (v-t) or v (s-t). s-t line falls = moves backwards. From rest: double time, 4 times the way. s-t parabola starting at 20 m, after 2 s 8 m more: 1/2*a*4 = 8, a = 4 m/s2. Train v0 = 20 m/s, 88 m in 4 s: mean speed 22, so end speed 24, a = 1 m/s2 (way = area under the line).
- B = µ0*n*I/l for n: times l, then divide by (µ0*I): n = B*l/(µ0*I).
- α (Temperaturkoeffizient) = by what part ρ changes per kelvin.
### From recall, "Guess first" and "Explain" B75 (D32 10:42-11:43; B77 exam still open)
- Constant instead of Urkilogramm: does not change, valid everywhere (a cylinder can change or get lost). 77.15 K = -196 °C. 15 cm per year = 1.5*10^8 nm/3.15*10^7 s = 4.8 nm/s. 0.06 nF = 6*10^-5 µF (6*10^-11 F = 6*10^(x-6) F). log_a x = ln x/ln a: a^y = x, ln on both sides, Potenzregel ln(a^y) = y*ln a, then divide.
- E = k*Q/r^2: 1 nC, 10 cm: 899 V/m; 8 nC, 50 cm: 288 V/m. Plates 4 cm, 8000 V, 10 nC: E = 200 000 V/m, F = q*E = 2 mN. Plates closer at the same voltage: stronger field.
- Snellius air to: Plexiglas (1.49) 80°: 41.4°; Fensterglas (1.5) 45°: 28.1°; Diamant (2.42) 40°: 15.4°. Denser: towards the Lot; that is why a lake looks shallower than it is.
- Vectors: missing second command = goal minus first: (6,4) - (2,7) = (4,-3). |3a| = 3*|a| (√5: 3√5 = √45). |(-8,15)| = 17. Position = start + t*v, per component: y = 1 + 3*4 = 13. From (2,3) to (12,-1) with (2.5,-1): 4 s (both components must give the same time).
- s = 3t^2 - 5t + 4: v = 6t - 5. s = t^2/2 - 3t + 8: v = t - 3 (constant = only start place). s = t^2 + 5t: a = 2 always. s parabola: v straight line, its slope is a. Secant slopes 7.5; 7.05; 7.005 go to 7.
- a = second derivative of the place. Faster and faster: a and v same sign (rolling backwards faster: a negative). Real start: a first above the mean, later below; only at constant a are mean and momentary value equal. Slope in v-t = a.
- 60 km at 30 and 60 km at 60 km/h: 120/3 = 40 km/h, not 45 (total way/total time).
- Same dimension: made of the same Basisgrössen, but not the same kind (Drehmoment, Energie: M L^2 T^-2), so not sure one may add them. v^2 = 2*a*s fits by dimension. Different dimensions: formula surely false. In exp, log, sin only dimensionslose Grössen.
- Masche = closed way round in a circuit; Maschenregel: sum of all voltages in a Masche is zero.
- Rope round the equator lifted by h everywhere: longer by 2*pi*h, the Earth's radius cancels (3 m: 18.8 m; a football the same). Wheel turns per minute = way per minute/(pi*d): 70 cm, 30 km/h: 500 m/2.2 m = 227; 20 km/h: 152.
### From recall, derivation B12-ish (05-4), "find the mistake" 47-1/37-1 and "Explain" 47-2 (D32 11:52-12:47; B77 exam still open)
- Momentary speed from s = c*t^2, step by step: (1) write [s(t0+Δt) - s(t0)]/Δt, (2) put in the law: [c(t0+Δt)^2 - c*t0^2]/Δt, (3) multiply out with the mixed term: c*t0^2 + 2c*t0*Δt + c(Δt)^2 - c*t0^2, (4) take together, cancel Δt: 2c*t0 + c*Δt, (5) Δt towards 0: v = 2c*t0. t^2 at 2: 4 m/s; 2t^2 at 6: 24+2Δt, 24 m/s; 4t^2 at 6: 48 m/s. Mistakes: forgetting the mixed term; s(t0+Δt) - s(t0) is NOT s(Δt).
- Best second point for a secant: the smallest Δt (4.001 s for t = 4 s); Δt = 0 itself is not possible. v = t^2+t at 2: 5.1; 5.01; 5.001 go to 5 m/s2.
- Vectors: 5 m/s east + 5 m/s west = zero vector, stays in place (Pythagoras only for perpendicular arrows). Angle with the Waagrechte: leave out the minus: (-4,3): tan^-1(3/4) = 36.9°. v = 10, vx = 8: first vy = √(100-64) = 6, then tan^-1(6/8) = 36.9°. Stages 6 and 11 km: least distance 11 - 6 = 5 km. Boat (3,5) + current (1,-2) = (4,3): 5 m/s. Child 2 m/s = 7.2 km/h against a 90 km/h train: 82.8 km/h.
- Average speed = mean of the two speeds only if both parts take equally long (not equally far).
- v = t^2-6t+15: a = 2t-6, a(1) = -4 m/s2. v = t^2-6t+10 at 3 s: a = 0 but v = 1 m/s: a = 0 does not mean standing still.
- exp(t/T) allowed (pure number), exp(t) and log(x*t) not. Part of a part: multiply: 0.6*0.25 = 15 %. 400 g with 5 m/s2: 0.4*5 = 2 N. 5 m in 2 s from rest: 45 m in 6 s (3^2 = 9 times). v from 6 to 14 m/s in 5 s: 30 + 20 = 50 m.
- Only measured values limit the accuracy; counts and fixed constants are exact.
- Neutrons N = A - Z (A counts protons and neutrons together): C-14: 8; Na-23: 12.
- Time in seconds for P = W/t and I = Q/t: 6000 J in 2 min: 50 W; 15000 J in 10 min: 25 W; 3750 C in 5 min = 300 s: 12.5 A (min to s: number gets bigger, times 60).
- Reichweite = distance over which a force noticeably works (Kernkraft about 1 fm). Coulomb-Kraft: electric force; between protons repelling, large Reichweite.
### From recall and returns: Explain 32-1, trainers 37-2 and 45-1, "find the mistake" 09-2, quiz 44-1, "Guess first" 09-1 (D32 12:48-13:43; B77 exam still open)
- Particle charge in e = protons minus electrons (19 p, 18 e: +1). Number of extra electrons n = |Q|/e: 6.248*10^-18 C: 39.
- Mirror: angle to the surface 85° = 5° to the Lot, so 10° between the two rays. Backwards: 126° between the rays: half = 63° to the Lot, 27° to the surface.
- g/cm3 to kg/m3: TIMES 1000 (mistake: dividing). 8.9 g/cm3, 0.7 m3: 8900*0.7 = 6230 kg; 7.9 g/cm3, 0.2 m3: 1580 kg. V = m/ρ (mistake: ρ/m): 500 kg, 2500 kg/m3: 0.2 m3.
- Längswelle: Schall (air, water), P-Welle, push through a chain of people. Querwelle: string (Saite), rope shaken sideways, La-Ola, light. The Störung/energy travels on, the particles only swing about their Ruhelage.
- Weight elsewhere: mass stays, F = m*g changes. Moon 1.62: 50 kg 81 N, 75 kg 122 N; Mars 3.71: 60 kg 223 N.
- Bracket: 8.215(4) mm = ± 0.004 mm. 9.8 + 0.45 = 10.3 (sum: Nachkommastellen, not significant digits). 6 rods of 2.35 m: 14.1 m (the 6 is exact). Circle d = 24 cm: 75 cm.
- Upper bound of a fraction: top big, bottom small (many pianos, few pianos per tuner). Estimate is not enough for the dose of a strong medicine.
- s-t curve falling and getting steeper: v negative, car gets faster (backwards). Parallel v-t lines: same acceleration. Same a: difference of v stays the same.
- Way = areas in v-t: to 12 m/s in 6 s, 20 s constant, 4 s braking: 36 + 240 + 24 = 300 m. From rest: s = 1/2*a*t^2, only the time is squared: a = 4, 5 s: 50 m.
### For B77 (exam 19/19 on D33; trainer still open)
- 5 A, 20 cm, 50 mT, 30°: 25 mN. 6 A, 10 cm, 310 mT: 186 mN. 180 mN on 5 A, 30 cm: B = 120 mT. Frame 50 turns, 0.4 A, 3 cm, 0.2 T: 0.12 N; 40 turns, 2 A, 2 cm, 120 mT: 192 mN. I and B doubled, l halved: F doubles.
### From recall and trainer 51-2 (D33 09:32-09:55)
- Kernkraft between neighbouring protons about 20 000 N, Coulomb-Kraft about 100 times weaker: 200 N.
- Differenzenquotient of s = 2t^2 at 5: (50 + 20Δt + 2Δt^2 - 50)/Δt = 20 + 2Δt. Dividing by Δt is allowed because without the 50 every term on top contains Δt, and as long as Δt is not zero.
- In Reihe 10 and 40 Ω at 25 V: 0.5 A, 20 V at the 40 Ω (bigger resistor, bigger voltage).
- Horizontal line: in s-t standing still, in v-t constant speed: look at the axis first. Pull strong first, then weaker: v-t steep first, then flatter.
- Ring that stands off by h all round a tank: longer by 2*pi*h, the tank radius drops out (20 cm: 1.26 m).
- 0 to 54 km/h in 5 s: 15/5 = 3 m/s2. Start 8 m/s, 55 m in 5 s: mean 11, end 11 + 3 = 14 m/s.
- Dehnung: 6 mm on 2 m: 0.3 %; at most 0.3 % of 1 m: 3 mm. Resistance from each pair of values: 440 V, 8 A: 55 Ω (at 200 V, 4 A: 50 Ω).
### For B77 (trainer 3/3 on D33, block complete)
- 8 A, 50 cm, 130 mT: 520 mN. 4 A, 30 cm, 450 mT, 15°: 540*sin 15° = 139.76 mN. Frame 40 turns, 4 A, 8 cm, 180 mT: 2304 mN. (I in A times l in m times B in mT gives mN directly.)
### From recall, "Explain" B73 and Vector route B28-ish (13-1) (D33 09:56-10:45)
- Mischungsmethode = find a Grösse such as q_S from the Energiebilanz of a mixing experiment.
- Measured to the mm: the Umfang pi*d is not more exact than the measurement. 4167.3 taxis from an estimate: say "rund 4000". 25.1 cm + 3.27 cm = 28.4 cm.
- Way driven = sum of all areas in v-t without sign: 5 s at 4 m/s, 3 s at -3 m/s: 29 m driven, 11 m from the start.
- Balance with unequal arms: 5 kg at 10 cm, at 25 cm 2 kg. m_s = m_t: twice as heavy = twice as träge; scale 4 kg, 10 N: 2.5 m/s2.
- m-V diagram: slope = density (100 g/40 cm3 = 2.5). Swims in water if density under 1 g/cm3 (900 g, 1000 cm3). Gas pressed to a quarter of the volume: density 4 times (1.2 to 4.8 kg/m3). Room 4 m x 3 m, 38.7 kg air at 1.29: 30 m3, 2.5 m high.
- Without voltage the free electrons move ungeordnet, in no common direction: no Strom. 13 protons, 10 electrons: +3e.
- I = change of Q per time: 3 to 11 C in 4 s: 2 A; -2 to 10 C in 4 s: 3 A. t = (Q - Q0)/I: 10 to 4 C at -2 A: 3 s. 6 C, -1.5 A, 3 s: 1.5 C left. 150 mA, 5 min: 45 C. Area under I-t = Ladung, also when I changes.
- v = lambda/T: same lambda, double T: half as fast. Same air, three times f: a third of lambda (1.2 to 0.4 m). 12 m, 5 s: 2.4 m/s = 8.6 km/h.
- F = m*a with vectors: F is the SUM of all forces; a points in its direction. Add the parts across and up, length by Pythagoras, divide by m: (4|-2) + (4|-4) = (8|-6), 10 N, 2 kg: 5 m/s2.
## B78 Anwendungen: Motor, Lautsprecher und parallele Leiter (rm-physik-physik-42-2; story done D33, exam and trainer still open)
- Same force everywhere: a magnetic field presses on a wire with current. On each moving charge acts the Lorentzkraft; all together = force on the Leiter. So the Lorentzkraft also explains the Gleichstrommotor.
- Elektromotor: current through Leiter in the Magnetfeld, forces turn the Läufer (the turning part). Loop in cross-section: current goes in on one side, out on the other, so the forces are opposite and turn the loop. Motor: elektrische Energie -> mechanische Arbeit.
- Generator = Umkehrung of the motor: also a Läufer in a Magnetfeld, but turned from outside (water, wind; Windrad): mechanische Arbeit -> elektrische Energie.
- Elektrodynamische Wandler: Lautsprecher, dynamisches Mikrofon, Drehspulmesswerk (old pointer instrument: the force moves the Zeiger).
- Lautsprecher: Drahtspule in the field of a magnet, fixed to a thin Membran. Force pushes Spule and Membran back and forth, the Membran moves the air = sound. Current changes direction -> force changes direction -> back and forth; the magnet stays the same (not switched, not heat).
- NOT this force: Tauchsieder, Glühbirne (Wärmewirkung of the current); Akku, Kondensator, Solarzelle (store or deliver energy); Wienfilter (Geschwindigkeitsfilter: deflects single Ionen that fly freely through an electric and a magnetic field), no elektrodynamischer Wandler.
- Homopolarmotor: current through a conducting Scheibe, Magnetfeld senkrecht to the current: the Scheibe turns. Needs both current AND field. Force stands senkrecht on current and field. Reverse only the field: turns the other way.
- Experiments: Stromwaage (measure the force), Leiterschaukel (show it).
- Goal: list at least 5 uses: Motor, Lautsprecher, dynamisches Mikrofon, Drehspulmesswerk, Homopolarmotor (also: parallel cables).
- Parallele Leiter: same current direction -> Anziehung; opposite -> Abstossung (with charges it is the other way round). Both forces are always equally big.
- Force per metre: F/l = (mu_0/(2*pi)) * I1*I2/r, with mu_0/(2*pi) = 2*10^-7 N/A2; r = distance in m, currents in A, result N/m. Whole force: times the length l.
- Examples: 10 A, 10 A, 0.05 m: 4*10^-4 N/m. 5 A, 5 A, 0.1 m: 50 uN/m. 20 A, 15 A, 3 cm: 2 mN/m. 20 A, 5 A, 2 cm, 3 m long: 3 mN. 30 A, 10 A, 4 cm, 5 m long: 7.5 mN.
- Factors: F/l proportional to I1 and to I2, inverse to r. One current x2: x2; both x2: x4; double r: half; half r: double. Several changes: multiply the factors. Both currents x3 and r x3: 3*3/3 = 3. 80 uN/m, one current x3, r x2: 120 uN/m.
- Find a current: I2 = (F/l)*r/(2*10^-7*I1). 60 uN/m, 0.1 m, 6 A: 5 A; with I1 = 12 A: 2.5 A.
- Find the distance: r = 2*10^-7*I1*I2/(F/l). 10 A, 8 A, 4*10^-4 N/m: 0.04 m; half the force: 0.08 m. 5 A, 12 A, 2*10^-4 N/m: 6 cm.
- Old Ampere (1948 to 2019): two infinitely long Leiter, 1 m apart, 1 A each, attract with 2*10^-7 N per metre (10 m: 2 uN). Since 2019 defined by the Elementarladung.
### From recall (D33 10:46-12:11)
- N per second = I/e: 48 mA: 3*10^17; 10 mA: 6.2*10^16; 1 mA: 6.2*10^15. Backwards I = N*e: 2*10^18 per s: 320 mA.
- Medium changes: f stays. 1484 m/s, 3.71 m: 400 Hz, also in air. Violet 400 nm: 7.5*10^14 Hz. Visible light: violet about 380 nm to red about 780 nm; blue has shorter lambda than orange, so higher f; all colours equally fast in vacuum.
- Current rises 0 to 4 A in 5 s, then 3 s at 4 A: triangle 10 + rectangle 12 = 22 C. Charge 12 to 3 C in 6 s: -1.5 A.
- Density: cut-off piece has the same density (Eigenschaft des Stoffes). 1 g/cm3 = 1000 kg/m3 because 1 m3 = 1 000 000 cm3 and a million g = 1000 kg.
- Power functions f = a*x^r: r = 1 line, 2 Parabel, -1 Hyperbel, 1/n the n-th root, 0 horizontal line.
- t = T*ln(N/N0)/ln b. 60*4^(t/6 h) at 9 h: 4^1.5 = 8, so 480. Candle 17 cm at 2 h, 11 cm at 6 h: -1.5 cm/h, start 20 cm.
- v^2 = v0^2 + 2as: get t = (v-v0)/a from the first formula, put it into s = v0*t + a*t^2/2, times 2a. From rest: v = sqrt(2as).
- Meeting: s_A = 2t, s_B = 60 - 4t (minus: runs towards zero): 10 s. Thunder 3 s: about 1 km.
- Wheel 70 cm Durchmesser, 5.5 m/s: v/(pi*d) = 2.5 Hz = 150 U/min.
### From recall, "Guess first" 50-1 and 42-2, "Explain" B71, rearranging 51-1 (D33 12:23-13:18)
- Latentwärmespeicher = store that uses a Phasenwechsel to keep much energy with only a small rise of temperature.
- Pizza 26 -> 44 cm: 186 % more; 22 -> 28 cm: 62 % more. Chocolate cube 6 cm 60 g -> 15 cm: 2.5^3 = 15.6 times, 938 g. Double Kante = 8 times the volume.
- Bewegungsenergie grows with v^2: 5 times as fast = 25 times. 8 J at 3 m/s: 200 J (25 times) at 15 m/s.
- Parallel cables per metre: 30 A, 30 A, 1 cm: 18 mN. 80 A, 40 A, 2 cm: 32 mN. 50 A, 60 A, 5 cm: 12 mN. Not noticed at home; at Kurzschluss with thousands of A rails bend.
- F = E A Delta l/l0: l0 = E A Delta l/F; A = F l0/(E Delta l). First times l0, then divide by all that stands with the letter in one step.
- Halbwertszeit: 1/2 = e^(-lambda T), ln(1/2) = -ln 2, the minus signs cancel: T = ln 2/lambda. Factor per year with T = 5 years: 2^(-1/5) = 0.871. 40 mg at 3 h, 10 mg at 9 h: T = 3 h, start 80 mg. 12 000 with +3 % a year to 20 000: ln(1.667)/ln(1.03) = 17.3 years.
- Uniform: 30 m at 4 s, 50 m at 9 s: 4 m/s, s0 = 14 m. 6 s at 5 m/s then 4 s at -2 m/s: 22 m from the start, driven 38 m. s0 = 60, 7 m/s, to 200 m: 20 s. Number before t = Steigung = speed.
- v = sqrt(v0^2 + 2as), add the squares first, root last: 5 m/s, 3 m/s2, 24 m: 13 m/s; v0 = 6, 2as = 64: 10 m/s (not 6 + 8). Brake 25 to 10 m/s in 5 s: -3 m/s2. Anhalteweg 72 km/h, 1 s, 8 m/s2: 20 + 25 = 45 m.
- Inverse: product stays (6 pumps 10 h, 4 pumps 15 h). Points on a Hyperbel: x*y equal, (2|12), (3|8), (6|4).
- Turning disc: all points same T and same Winkelgeschwindigkeit, outside faster. Zentripetalkraft points to the centre; without it straight on, tangential. Place in Mitteleuropa: circle radius 4300 km in 24 h: 1126 km/h; at the Äquator the circle is bigger, so faster. Sekundenzeiger 1.5 cm: 1.57 mm/s.
### For B78 (exam 18/18 on D33; trainer still open)
- More exam values: 5 cm, 4 A, 2 A: 32 uN/m. 4 cm, 30 uN/m, 2 A: other current 3 A. 2 m, 10 A, 8 A: 8 uN/m. 2 cm, 1 A, 9 A, 4 m long: 360 uN. r half and both currents double: 8 times. Current there and back side by side (Hin- und Rückleiter): Abstossung.
### For B78 (trainer 3/3 on D34, block complete)
- Parallel Leiter: 5 m, 7 A, 5 A: 1.4 uN/m. 2 cm, 15 A, 14 A: 2100 uN/m. 6 cm, 400 uN/m, 12 A: other current 10 A.
## B79 Das Prinzip: Wellen addieren sich (rm-physik-physik-46-1; story done D34, exam and trainer still open)
- Interferenz = waves overlap (überlagern sich) and the Amplitude changes. Superpositionsprinzip: at every point the Auslenkungen are added MIT VORZEICHEN (crest +, trough -), not the Beträge, not the Intensitäten, not the Wellenlängen. +4 mm and -7 mm: -3 mm.
- Konstruktive Interferenz: Berg trifft Berg, also Tal trifft Tal (Gleichtakt, gleichphasig): Amplituden add. 3+3 = 6 mm; 2.5+2.5 = 5 mm. Equal amplitudes: doubled. Together 9 mm: each 4.5 mm.
- Destruktive Interferenz: Berg trifft Tal. Equal amplitudes: vollständige Auslöschung (the water hardly moves). Unequal waves never cancel completely: |a1 - a2| is left (3 and 4: 1 mm; 2 and 5: 3 mm; 5 mm and unknown stronger, rest 2: 7 mm).
- Gangunterschied Δs = difference of the two ways from the sources to the point (Umweg). Sources swing im Takt. 14 cm and 26 cm: Δs = 12 cm. Method: subtract the ways, divide by λ, look: whole number or half.
- Maximum (Verstärkung): Δs = k*λ, k = 0, 1, 2 ...; k = Ordnung of the maximum = number of whole wavelengths in Δs. Δs 6 cm, λ 2 cm: 3, crest on crest. λ 5 cm, k 2: 10 cm. Δs 12, λ 6: k = 2.
- Minimum (Auslöschung): Δs = (k+0.5)*λ, odd multiple of λ/2 (0.5λ, 1.5λ, 2.5λ). Δs 10, λ 4: 2.5, destruktiv. λ 500 nm, k 2: 1250 nm. k 3, λ 1.2 cm: 4.2 cm (3.5 wavelengths, not 2.5). Smallest Δs for Auslöschung = λ/2 (k = 0): 640 nm: 320 nm. Δs = 0 or 2λ: konstruktiv.
- Phasenunterschied Δφ = how far two waves are shifted against each other: Δφ = 360°*Δs/λ. Whole λ = 360° (crest on crest again, like 0°), λ/2 = 180° (crest on trough), quarter = 90°. λ 8, Δs 2: 90°; λ 12, Δs 5: 150°. The further from 0 to λ/2, the smaller the sum.
- Two equal amplitudes a: A = 2a*|cos(Δφ/2)|. First halve the angle, then cos, calculator on DEG. 3 mm, 60°: 5.2 mm; 2 cm, 90°: 2.8 cm; 4 mm, 90°: 5.66 mm. At 120° the sum is exactly a (cos 60° = 0.5).
- Unequal amplitudes: between |a1 - a2| (180°) and a1 + a2 (0°); 4 and 7 mm: 3 to 11 mm. Any angle: A = √(a1² + a2² + 2*a1*a2*cos Δφ). At 90° cos = 0, only √(a1² + a2²): 3 and 4: 5 mm; 5 and 12: 13 mm.
- Kohärente Wellen = feste Phasenbeziehung (and the same Frequenz). Only then a stable pattern. If the phase jumps or f differs (5 Hz and 6 Hz), Maxima and Minima wander all the time, the pattern blurs. Two Taschenlampen: phases jump independently, not kohärent, no stripes.
- Interferenzmuster: Maxima and Minima in turn = places of big and small Intensität.
- Light: two waves polarised senkrecht to each other do not interfere (swings lie across each other, cannot cancel): Intensität shows no pattern. Two Spalte with one senkrecht and one waagrecht filter: bright, but no light and dark stripes.
### From recall (D34 09:08-10:31)
- Ring 38.6 g, 2 cm3: 19.3 g/cm3. 10 g water 0 °C to steam 100 °C: 4180 + 22 570 = 26 750 J. Schwere Masse: hang it quietly on a Kraftmesser, m = F_G/g; all tests with change of motion measure Trägheit.
- f = a*x^4, x times 3: 81 times. 48 g, T 30 years, 120 years: 3 g. Meeting 12 and 18 m/s, 600 m: 20 s. Anhalteweg 8 + 8 m at 30 km/h: 16 + 32 = 48 m at 60. a = 9.81 at r 2 m: T = √(4pi² r/a) = 2.84 s.
- F = m*a + Reibung: 40 kg, 1.5 m/s2, 70 N: 130 N. 250 kg, 900 - 150 N: 3 m/s2. Rope 90 N holds 10 kg (98.1 N): a points down. Inner force (push on the dashboard) does not move the whole system. Actio/reactio: Ast on Apfel, Apfel on Ast.
- v 5, v_x 4 downwards: v_y = -3 m/s. v 10, v_x 6: 53.1° to the Waagrechte. pi/4 = 45°. Tangens = Gegenkathete/Ankathete. Rope for 500 N: about 51 kg. 25 N and 7 N perpendicular parts: Pythagoras.
- Spring: only the change of length counts (10 to 16 cm: 0.06 m). 4 N 5 cm: 10 N 12.5 cm. 80 N/m, 2 N: 2.5 cm.
- Slope: F_G = √(F_H² + F_N²) (30, 40: 50 N). 12 kg, 18°: F_H 36.4 N. Suitcase 80 N, pull 18 N forward and 20 N up, same tempo: μ = 18/60 = 0.3. Pulling obliquely up: F_N smaller, less friction; pushing down: more. Second box on top: F_N and F_R double, μ stays.
- Correction: "25 N and 7 N" above was only read on the screen (first question of the round 10:46), not yet answered or confirmed.
### For B79 (curve exercise "Hit the curve" 3/3 on D34, exam and trainer still open)
- Sum of a fixed blue and a movable red wave (red: amplitude A2, shifted by Δs). λ 4, amplitudes 4 and 2 cm, sum 2 cm: Δs = λ/2 = 2 cm (|4 - 2|). λ 6, 3 and 2 cm, Δs 0.5: sum starts at -1. λ 6, 4 and 4 cm, Δs 2 cm (120°): sum has amplitude 4 again, crest halfway between the two crests. Trick: at x = 0 blue is 0, so the sum there shows red alone.
### From recall and exercises (D34 10:46-11:38)
- 25 N from two perpendicular forces, one 7 N: other = √(625 - 49) = 24 N (confirmed). Two equal forces: resultant biggest at 0°; at 180° they cancel. Equal opposite forces on two different Wirkungslinien turn the body.
- Spring 40 N/m, 0.5 kg, 0.1 m out: F 4 N, a = 8 m/s2. Spring 50 N/m, 3 N, 22 cm long: unloaded 16 cm. 1, 2, 3 N: 2, 4, 6 cm but 4 N: 11 cm: Hooke no longer valid at 4 N. Bow 0.5 m, end force 120 N: E = 1/2 F s = 30 J.
- Ramp without friction: a = g*sin α (30°: 4.91 m/s2, mass cancels). Steeper (20° to 40°): F_H bigger, F_N smaller, but sin is not doubled. At rest: friction = F_H (25 N), not the maximum (40 N). μ doubled: only the maximal friction doubles. μ 0.4: slides from 21.8°.
- Ladder 5 m, 70° to the ground: height 5*sin 70° = 4.70 m. Work 4000 J with 500 N over 10 m: cos α = 0.8, 36.9°.
- F_res = 0 for a moving body: keeps its velocity. 2nd axiom in general F = dp/dt, p = m*v Impuls. Principia 1687; F = m*a written later by Hermann, Euler, d'Alembert.
- Haftreibung holds the cupboard, Gleitreibung is smaller. Chains and ropes only pull.
- Kreisbewegung: F = 4pi² m r/T² solved for T: times T², divide by F, root: T = 2pi √(m r/F). F = m ω² r: ω = √(F/(m r)).
- Mistakes to avoid: from rest s = 1/2 a t² (4 m/s2, 4 s: 32 m, not 64); a = (v1 - v0)/t, braking negative (36 to 8 m/s in 4 s: -7); in 1/2 a t² only t is squared (v0 5, a 4, 10 s: 50 + 200 = 250 m).
### For B79 (exam 19/19 on D34; trainer still open)
- Interferenz is not only for light (statement "nur bei Licht" is false). Intensitäten are not simply added. Different frequencies: the Phasenbeziehung changes all the time, so no vollständige Auslöschung.
- Δs 7.5 cm, λ 3 cm: 2.5, destruktiv. Δs 36, λ 8: 4.5, destruktiv. Minimum k = 1: 1.5λ (600 nm: 900 nm; 450 nm: 675 nm). 6 and 8 mm: at 90° 10 mm, at 180° 2 mm. Two of 4 mm at 120°: 4 mm.
### From recall and "find the mistake" 08-1 (D34 11:39-12:34)
- Kreisbewegung, mistakes to avoid: a_r = v²/r, square the number too (4 m/s, 10 m: 1.6 m/s2; 12 m/s, 5 m: 28.8); double speed, four times a_r. v = 2pi r/T, divided by T, not times (40 m, 4 s: 20pi m/s).
- Speed after work: v = √(2W/m + v0²) (2 kg, 4 m/s, 48 J: 8 m/s). Reibungsarbeit = μ m g s on flat ground (25 kg, 0.4, 4 m: 392.4 J). Ski lift, constant speed with friction: Hubarbeit + Reibungsarbeit, no Beschleunigungsarbeit.
- Falling: lost Lageenergie = Bewegungsenergie (80 to 30 J: 50 J). Throw up: h = v²/(2g) (12 m/s: 7.34 m). Spring: s = √(2E/D) (800 N/m, 4 J: 10 cm); extension times 4, energy times 16.
- Absolute temperature times 3: go to K, multiply, go back (20 °C: 606.3 °C). 126.85 °C and -73.15 °C: 400 K and 200 K, ratio 2.
- Block at rest stays if F_H <= maximal friction (10 and 12 N yes, 8 and 7 N no); real friction = F_H. 2 kg, 35°, μ 0.3: F_H 11.25 N, F_R 4.82 N, slides. Steeper: F_H grows, possible friction sinks, μ and weight stay.
- Third force for rest = minus the sum of the others: (5, 1) and (1, 7): (-6, -8), length 10 boxes.
### For B79 (trainer 3/3 on D35, block complete)
- Δs 27 cm, λ 6 cm: 4.5, destruktiv. λ 600 nm, k = 0: Minimum at 300 nm. 1 and 5 mm at 180°: 4 mm.
## B80 Interferenz in Beispielen (rm-physik-physik-46-2; story done D35, exam and trainer still open)
- Two Kreiswellen (two drops im Takt in the pool): rule Δs/λ whole number = Maximum (strong motion), ends in ,5 = Minimum (water almost quiet). 10 and 14 cm, λ 2: 2, Maximum (5th and 7th Berg meet). 12 and 15 cm, λ 2: 1.5, Minimum. 21 and 28 cm, λ 2: 3.5, Minimum. 10 and 20 cm, λ 4: 2.5, quiet.
- Seen from above: a fan of quiet and moving lines. The lines of equal interference are Hyperbeln (hyperbolische Interferenz), the two sources are their Brennpunkte. On a Hyperbel the DIFFERENCE of the distances to both Brennpunkte is the same everywhere, so also Δs. On the Mittellinie between the sources both ways are equal, Δs = 0: strong motion everywhere.
- Doppelspalt (Young 1802: shows that light is a wave): behind each Spalt a Kreiswelle, both kohärent. Needs kohärentes light with ONE wavelength (monochromatisch): Laser gives both; Glühlampe mixes many wavelengths and is not kohärent. On the Schirm bright and dark stripes in turn, middle bright (Δs = 0, null). Dark stripes prove the wave: light comes from both Spalte, yet they cancel (Berg on Tal).
- Letters: d = Spaltabstand (middle to middle), NOT to be mixed up with b = Spaltbreite (width of one Spalt); L = distance to the Schirm; x = distance from the middle on the Schirm; α = angle to the middle.
- Δs = d*sin α, so sin α = Δs/d; tan α = x/L. Small angles: sin and tan almost equal, so Δs ≈ d*x/L.
- Maximum: x = k*λ*L/d. Minimum: x = (k+0.5)*λ*L/d; k = 0, 1, 2 ... Everything in metres: 1 nm = 10^-9 m, 1 mm = 10^-3 m.
  600 nm, d 0.3 mm, L 2 m: 1st max 4 mm, 2nd 8 mm, 1st dark 2 mm, min k = 1 6 mm. 500 nm, 0.2 mm, 2 m, min k = 2: 2.5*5 = 12.5 mm. 1st max at 7 mm: first dark 3.5 mm (half way). d 0.25 mm, L 2 m, x 6 mm: Δs = 750 nm.
- Bright neighbours always equally far apart: Δx = λ*L/d. 500 nm, 0.25 mm, 3 m: 6 mm; 650 nm, 0.26 mm, 2 m: 5 mm. From the 1st to the 4th Maximum are THREE gaps (3*6 = 18 mm).
- What moves the stripes: d in the Nenner: double d, half the gap. L and λ in the Zähler: double L, double gap. Blue light has a smaller λ than red, its stripes are closer together.
- Unknown wavelength: from the 1st Maximum λ = x*d/L (5 mm, 0.2 mm, 2 m: 500 nm; 7 mm: 700 nm). From a dark stripe λ = x*d/((k+0.5)*L): k 1, 9 mm, 0.2 mm, 2 m: 600 nm; k 0, 3 mm: 600 nm; k 1, 6 mm, d 0.25 mm: 500 nm (1.5 in the Nenner, not 1).
- Interferometer: splits a light beam in two, sends them two ways, joins them again. One light way λ/2 longer: bright turns to dark; λ longer: bright again; 800 nm and 1200 nm longer: 1.5, dark. So it measures lengths very exactly, finer than any ruler.
- Electrons through a Doppelspalt also make stripes: they have Welleneigenschaften. Waves that belong to particles = Materiewellen.
- Dünne Schichten (Seifenblase, Ölfilm on water): light is reflektiert at the outer and inner (upper and lower) side, the two Teilwellen interfere, some colours cancel. White light = mixture of all colours; one missing: you see the mixture of the rest = Komplementärfarbe. Called Interferenzfarben, no Farbstoff needed (a red T-shirt has Farbstoff, no interference).
- Newtonsche Ringe: lens on a flat glass plate, coloured rings in white light; the thin layer is the Luft between lens and plate.
- Antischall (Noise-Cancelling-Kopfhörer): Gegenschall, Berg on Tal = destruktive Interferenz, shifted by 180° (λ/2). Amplitudes 8 and 6: 2 is left; quite silent only with equal amplitudes.
### From recall and exercises (D34 12:35-13:06, D35 09:04-10:54)
- No exchange of particles, work or heat = ISOLIERT (I wrote "abgeschlossen": wrong). Q and W null, inner energy stays.
- Force sinking evenly from 40 N to 0 over 6 m: triangle, 120 J. Two pushes: add F*s of each (40*3 + 10*2 = 140 J). Spring: v = s*√(D/m) (800 N/m, 0.1 m, 2 kg: 2 m/s); four times the mass, half the speed. D x3, s half: 3/4 of the energy.
- Gas at constant pressure: V2 = V1*T2/T1 in K: 5 L, -23 to 77 °C: 7 L; 12 L, 87 to 27 °C: 10 L; 20 to 40 °C: only 7 % more. 
- Wechselwirkungspaar of the Normalkraft on the book: force of the book on the table (not the weight). Block at rest on a ramp: Gewichtskraft, Normalkraft, Reibung, nothing more. Starts to slide at tan α = μ (0.3: 16.7°).
- Third force for rest: (2, -3) and (-6, 1): (4, 2). Impuls also: F = Δp/Δt.
- Exponential: 140 mg, T 6 h, after 7 h 62.4 mg; doubling every 30 min, 5 h: 1024; 6 % a year, four times: ln 4/ln 1.06 = 23.8 years.
- α*l0 decides the growth: four times as long, half α: double. Beton 0.012 mm per m and K, 25 m, 50 K: 15 mm. Al and Fe rods 2 m, 50 K: 2.31 and 1.18 mm. Bimetall heated: bigger α outside (Al on top: bends down); cooled: bigger α inside. Bridge on rolls: can expand without Spannungen.
- γ of an ideal gas = 1/T (127 °C: 2.5*10^-3 1/K). 20 L Methanol, 10 K: 298 mL. Product γ*V0 counts: 10 L Ethanol grows more than 50 L water. Glass growing like the liquid: the column would stay.
- 1 kWh = 3600 kJ (2.5: 9000). 62 700 J, 5 K: 3 kg water. 60 kg air, 10 K: 603 kJ. Same heat, three times the mass: a third of ΔT. Satellite: only Wärmestrahlung (Infrarot). 4 °C water lies at the bottom of the lake.
- Total pressure 250 000 Pa: subtract air 100 000, h = 15.3 m. Air on 0.6 m2: 60 000 N. Wagon 20 t, 3 m/s couples to 10 t: 2 m/s.
### From recall and exercises (D35 11:06-11:56)
- v-t diagram: way = area of the rectangle s = v*t. Area under the axis counts negative: +8 m and -20 m gives Δs = -12 m from the start, but 28 m were driven.
- Curve: amplitude = highest point, T (or λ) = length of one full wave on the axis; f = 1/T (6 s: 0.167 Hz). λ = v/f (10 m/s, 2 Hz: 5 m); same v, double f: λ is halved. Amplitude has nothing to do with λ.
- Homopolarmotor (words of the block): Motor, a conducting Scheibe turns when current flows through it and a senkrechtes Magnetfeld acts. Drehspulmesswerk: Messinstrument, a Spule with current in the Magnetfeld deflects the Zeiger.
- Mountain, open pot: boiling water is less hot, potatoes take longer. Level part of a heating curve = Zustandswechsel (wax at 55 °C melts). 350 W for 3.5 h all by sweat (2450 kJ/kg): 1.8 kg.
- Sticking together: common u = total momentum / total mass (5 kg +3, 2 kg -4: 1 m/s); part of the Bewegungsenergie goes into heat and Verformung, Impuls stays. Puck 0.5 kg, 8 m/s, back with -4 m/s, disc 2 kg: 3 m/s.
- Pressure: same force, double area, half pressure. 20 N on 5 cm x 8 cm: 5000 Pa. Round foot r 2 cm, 200 N: 159 kPa. 980 hPa = 98 000 Pa. 5 kN on 25 cm2: 20 bar. 120 bar on 30 cm2: 36 kN.
- Schweredruck acts equally in all directions. ρ = p/(g*h) (6376.5 Pa, 0.5 m: 1300 kg/m3). 0.5 m Quecksilber (13.6 times as dense) = 6.8 m water. 30 MPa: 3058 m deep. Press: m = F2/g (19 620 N: 2000 kg). Pascalsches Prinzip: the pressure is passed on, not the force.
### For B80 ("Guess first" 3/3 on D35; exam and trainer still open)
- Δx = λ*L/d: 650 nm, 0.25 mm, 3 m: 7.8 mm; 450 nm, 0.2 mm, 4 m: 9 mm; 450 nm, 0.1 mm, 4 m: 18 mm. Smaller d: stripes further apart.
### From rearranging 21-1 and recall (D35 11:57-12:08)
- Fully immersed body: m g = ρ V g + F, so V = (m g - F)/(ρ g). F = m g - ρ V g, so ρ = (m g - F)/(V g). Take away from outside to inside what stands with the letter: plus with minus, times with divide. A minus before the letter: first add the whole term on both sides (or divide by -Vg).
- Phase diagram: the line liquid/gas ends at the kritischer Punkt; above it gas and liquid cannot be told apart. Klett-Stoss: total Impuls stays, energy goes to heat. Press 20 times the force: way 20 times smaller, same Arbeit.
### For B80 (exam 19/19 on D35; trainer still open)
- 550 nm, d 100 µm, L 2 m: 11 mm; 700 nm same set-up, minimum k = 0: 7 mm. λ = x*d/L: 4 mm, 150 µm, 1 m: 600 nm. (µm = 10^-6 m.) 
### From recall (D35 12:34-12:51)
- Only outer forces change the Gesamtimpuls (third skater pushing the pair); friction between their hands or a rope between them are inner forces. No outer forces: system is "abgeschlossen".
- Manometer shows relative pressure = absolute minus surroundings (8 - 1 = 7 bar). 1 atm = 1013.25 hPa. Total pressure 4 m deep with p0 95 000 Pa: 134 240 Pa. Bucket: lower hole squirts more (Schweredruck also sideways, grows with depth).
- Press: 8 % lost: times 0.92 (5000: 4600 N). 5 to 400 cm2: 80 times (30 N: 2400 N). 80 to 4000 N: 50 times the area (6: 300 cm2). Water boils at 94 °C: about 1800 m (300 m per degree).
- ΔT = end minus start: 5 to -15 °C: -20 K (minus = colder). Water 40 °C to steam: warm up (c m ΔT), then vaporise (q_V m); ice at -5 °C to steam: four steps, add up.
- Coulomb: both charges feel the same force in opposite directions, even 8 and 2 µC. Negative charge: force against the field, F = |q|*E (4 µC, 5000 N/C down: 0.02 N up).
### For B80 (trainer 3/3 on D36, block complete)
- λ 6 cm, 10 and 25 cm: 2.5, Minimum. 500 nm, d 100 µm, L 1 m: 3rd max 15 mm. 600 nm, 200 µm, 1 m, min k = 2: 2.5*3 = 7.5 mm.
### From recall and "Guess first" 17-1 (D35 12:52-13:08)
- m g h = 1/2 m v^2: mass drops out. h = v^2/(2g): 30 km/h: 3.5 m. v = √(2 g h): 60 m deeper 123.5 km/h, 20 m: 71.3 km/h; only the height difference counts, not mass or steepness (no friction).
- m = ΔQ/(c ΔT). Water 0.5 kg 60 °C to steam: 83.6 + 1128.5 = 1212.1 kJ. Coulomb 3 and 4 µC, 30 cm: 1.2 N (distance in m). Field of a ball 5 nC at 15 cm: E = k Q/r^2 = 2000 V/m. Coil pulled to double length, same N and I: B half; thicker coil: same B.
## B81 Alpha, Beta, Gamma: Was fliegt raus, was bleibt übrig? (rm-physik-physik-48-1; story done D36, exam and trainer still open)
- Mutterkern = the decaying Kern, Tochterkern = what is left. A = protons + neutrons (Massenzahl), Z = protons (Ordnungszahl), N = A - Z (use the NEW numbers). Z alone fixes the element and its place in the Periodensystem. In every decay equation the sums of A (top) and of Z (bottom) are equal on both sides.
- Alpha: Alphateilchen = Helium-4-Kern (2 p, 2 n, charge +2e). A - 4, Z - 2, N - 2: two places LEFT. Big and doubly charged, so it does not get far: a sheet of paper stops it. Sm-146 (Z 62) -> Nd-142 (60), N 84 -> 82. U-238 (92) -> Th-234 (90, N 144). Ra-226 (88) -> Rn-222 (86), N 136. 144 n, twice Alpha: 140 n.
- Backwards to the Mutterkern of an Alpha decay: Z + 2, A + 4. Radon Z 86: from 88. Pb-206 (82): from Polonium-210 (84).
- Beta-minus: in the Kern a Neutron becomes a Proton; an Elektron and an Elektron-Antineutrino fly away (the detector does not show the Antineutrino, but it belongs in the equation). A stays, Z + 1, N - 1: one place RIGHT. C-14 (6) -> N-14 (7). I-131 (53) -> Z 54, N 77.
- Beta-plus: a Proton becomes a Neutron; a Positron (takes the positive charge along) and an Elektron-Neutrino fly away. A stays, Z - 1, N + 1: one place LEFT. N-13 (7) -> C-13 (6). F-18 (9) -> O-18 (8), N 10.
- Pairs: Elektron with Antineutrino, Positron with Neutrino.
- Elektroneneinfang: the Kern catches an electron of its own Hülle, mostly from the innermost Schale (K-Schale). Proton -> Neutron, only an Elektron-Neutrino flies away. A stays, Z - 1, like Beta-plus. An outer electron moves into the gap: charakteristische Röntgenstrahlung. Be-7 (4) -> Li-7; Ar-37 (18) -> Cl-37 (17); K-40 (19) -> Ar-40 (18) (Ca-40 would be Beta-minus).
- Gamma: an excited (angeregt, marked *) Kern gives off energy as Gammaquant = very energetic Photon. A, Z, N stay, only the energy sinks. Mostly follows directly after Alpha or Beta, because the Tochterkern is often still excited. Co-60 (27) -Beta-minus-> Ni-60* (28) -> two Gammaquanten, in steps -> Ni-60 in the Grundzustand. Cs-137 (55) -Beta-minus-> Ba-137 (56), Gamma changes nothing more.
- Isomere = long-lived excited states, marked "m" (Ba-137m -> Ba-137): same protons and neutrons, more energy. (Isotope differ in the number of neutrons.)
- Two branches: Bi-212 (83): Alpha -> Tl-208 (81), Beta-minus -> Po-212 (84). Alpha then Beta or Beta then Alpha: both end at Pb-208 (82), order does not matter. Ac-227 (89): Alpha 87 (Francium), Beta-minus 90 (Thorium). Neighbours: 81 Thallium, 82 Blei, 83 Bismut, 84 Polonium.
- Zerfallsreihe: the Tochterkern is itself radioactive, goes on until a stable Kern. Method: only Alpha changes A, so number of Alpha = (A start - A end)/4. Then Z after them = Z start - 2*number; what is missing up to the real Z = number of Beta-minus. U-238 -> Pb-206: 8 Alpha. U-235 (92) -> Pb-207 (82): 7 Alpha (Z 78), 4 Beta. Th-232 (90) -> Pb-208 (82): 6 Alpha (78), 4 Beta. Ra-226 (88) -> Pb-214 (82): 3 Alpha, 0 Beta. 2 Alpha + 1 Beta-minus: A - 8, Z - 3. 3 Alpha + 2 Beta-minus: Z - 4.
### From recall (D36 09:06-10:37)
- f = -x^2: mirrored at the x-axis, opens downwards, Scheitel stays. Floating: only density counts (12 g, 15 cm3: 0.8 floats). Läufer = the turned part of the motor; Membran in the Lautsprecher.
- c = Q/(m ΔT): 4775 J, 0.25 kg, 50 K: 382 (Kupfer). Ice c 2.06, about half of water: same heat, about double ΔT. -10 to 40 °C: ΔT 50 K. End temperature = start + ΔT, start = end - ΔT. Water 1.5 kg 10 °C to ice 0 °C: 62.7 + 501 = 563.7 kJ given off. 6771 kJ/2257 = 3 kg steam.
- Coulomb: distance times 4: a sixteenth. Charge in the middle between two equal ones: force 0, field 0. +2, +1, +4 µC at 0, 0.3, 0.6 m: 0.2 against 0.4 N: 0.2 N left. Arrows: add squares right and up (left, down negative), then Pythagoras. Moving an arrow keeps length and direction.
- Field of a ball: half distance, 4 times (800: 3200). 3000 right and 4000 up: 5000 N/C. N/C = V/m.
- Straight Leiter: B ~ 1/r: 3 times the distance, a third (15 µT at 12 cm: 45 at 4 cm). Iron core: B times µ_r (2 mT*300 = 0.6 T) but saturated at about 2 T (all Weiss'sche Bezirke aligned). Elektromagnet = coil with iron core, can be switched.
### For B81 (exercise "Find the mistake" 3/3 and exam 20/20 on D36; trainer still open)
- Typical mistake at Alpha: Z - 4. The Alphateilchen has 4 Nukleonen, but only 2 are protons: Z - 2, A - 4. U-238: Z 90, A 234, N 144. Th-232 (90): Z 88, A 228, N 140.
- From the exam: Th-234 (90) -> Protactinium-234 (91) is Beta-minus. U-238 -> Pb-206: 8 Alpha, 6 Beta-minus (92 - 16 = 76, 6 missing to 82). Alpha then Beta-minus: A - 4, Z - 1. Ni-59 (28) + Elektroneneinfang -> Kobalt-59 + Neutrino. Tc-99m -Gamma-> Tc-99 in the Grundzustand.
- Bi-212: 64 % Beta-minus (Po-212), 36 % Alpha (Tl-208).
### From recall (D36 10:56-11:45)
- Straight Leiter: r = 2*10^-7*I/B: 9 A, 30 µT: 0.06 m = 6 cm. Diamant n = 2.4: light has 1/n = 42 % of the vacuum speed. Water to air 35°: 49.7°. Glass to air 50°: sin b = 1.15 > 1, no refracted ray. Totalreflexion only into the smaller n.
- Mirror: 64° between the two rays: 32° to the Lot, 58° to the surface. 70° to the surface: 20° to the Lot, 40° between the rays.
- Kern radius R = 1.21 fm*A^(1/3): A 125: 6.05 fm; A 100: 5.6; A 200: 7.1 (double A is not double R). Ni-62: 62*8.795 = 545.3 MeV to take it apart completely. U-238: 1802/238 = 7.57 MeV per Nukleon, weaker bound than Ni-62.
- y = a*x^r from a table: x doubled, y 4 times: 2^r = 4, r = 2; x times 3: y 9 times. pV = n R_m T: quantities on different sides are proportional, on the same side inversely proportional (others fixed). p ~ n at fixed V and T.
### For B81 (trainer 3/3 on D36, block complete)
- Trainer: Z 32, A 69 Beta-plus: 31, 69. Z 83, A 210 Alpha then Beta-minus: 82, 206. Z 88, A 233 -> Z 86, A 229: (233-229)/4 = 1 Alpha, 88 - 2 = 86, so 0 Beta.
## B82 Halbwertszeit anwenden (rm-physik-physik-49-1; story open, scenes 1-8 of 14 done on D36)
- Halbwertszeit T1/2: the time after which half of the Kerne has decayed. Always half of what is still there: curve steep at first, then flatter; not finished after 2. 1 000 000 -> 500 000 -> 250 000.
- Depends only on the kind of Nuklid (like a fingerprint), not on temperature, pressure, amount. From parts of a second to milliards of years: Kr-81m 13 s, Tc-99m 6 h, I-131 about 8 days, Cs-137 about 30 years, Ra-226 1600 years, U-238 about 4.5 milliard years. Tc-99m is injected in medicine.
- After n Halbwertszeiten the part (1/2)^n is left, n = t/T1/2. Decayed = 1 - rest: 1/8 left: 7/8 = 87.5 % decayed. 2 400 000 Kerne, n = 3: 300 000 left, 2 100 000 decayed. T 5 h, 25 h: 1/32 left, 96.9 % decayed. Tc-99m after 24 h: 1/16.
- Two substances: calculate each alone, then compare. A 2 h, B 3 h, after 6 h: 1/8 and 1/4, B has 2 times as many. 1/2 to 1/8 is 4 : 1.
- Aktivität = decays per second, unit Becquerel: 1 Bq = 1 decay per second, 1 MBq = one million. It halves like the number of Kerne: I-131 800 MBq: 400 after 8 days, 100 after 24 days; 960 MBq after 32 days: 60.
- Backwards: rest as a power of 1/2. 1/8 = (1/2)^3: 3 Halbwertszeiten; Cs-137: 90 years. Or start/end = power of two: 640 -> 10 Bq: 64 = 2^6, 6 times. 800 -> 25: 32 = 2^5, 5 times. 480 -> 15 Bq with T 5 h: 25 h.
- From a curve or two values without the start: divide the values, count the halvings, divide the time BETWEEN them by it. 40 mg at 4 h, 10 mg at 12 h: 2 halvings in 8 h, T = 4 h, start (one T back) 80 mg. 60 mg at 3 h, 15 mg at 9 h: T 3 h, start 120 mg. 60 mg at day 3, 7.5 mg at day 15: 2^3 in 12 days, T = 4 days.
- Zerfallsgesetz N(t) = N0*e^(-lambda t), lambda = Zerfallskonstante = ln 2/T1/2 (ln 2 = 0.693), unit 1/time. Tc-99m 0.1155 per h, I-131 0.0866 per day, Ra-226 4.33*10^-4 per year. Long Halbwertszeit = small lambda.
- Same curve: N(t) = N0*(1/2)^(t/T1/2), for every time, also not whole n: Tc-99m after 9 h: 0.5^1.5 = 0.354 (35.4 %); after 3 h: 0.5^0.5 = 70.7 % (not 75 %, the curve falls more steeply at the start). T 8 days, 20 days: 0.5^2.5 = 17.7 %.
### From recall (D36 11:52-13:02)
- Parabolspiegel: at every place angle in = angle out, only the Lot points differently. Light path is reversible: water 28.9° to air 40°. Glass 1.5 to water 1.33: total from sin a = 1.33/1.5, a = 62.5°.
- Nucleus A 100 as 1 cm: atom radius about 180 m; as 1 mm: 18 m. Pb-208: N 126, 44 more than protons. Charge of the Kern = Z*e: Z 8: 12.82*10^-19 C.
- Spannung sigma = F/A: 60 N/1.5 mm2 = 40 N/mm2. epsilon = Dl/l0, sigma = E*epsilon; E only from the material; D and the Dehnung at the same force also depend on the Querschnitt. Hooke only for small Verformungen.
- p2 = p1 V1 T2/(T1 V2): 2 bar, 5 L, 300 K to 4 L, 360 K: 3 bar. 50 mL at 1.2 bar to 20 mL: 3 bar. Gas needs T in kelvin, p in Pascal, V in m3.
- Lamp 3 V/0.15 A = 20 Ω, 12 V/0.3 A = 40 Ω: not ohmsch.
- 1000 kg, 0 to 108 km/h in 6 s: 5 m/s2, 5000 N. Turntable F_r = m omega^2 r: the outer coin slips first; Reibung is the Radialkraft. v = root(a_r r): 12 and 3 m: 6 m/s.
- Under water carry F = (rho_K - rho_Fl)*V*g: 5 l, 3.5 kg/l: 2.5*5*9.81 = 122.6 N. V = F_A/(rho g): 29.43 N: 3 dm3.
### B82, scenes 9-14 (D37; story done 45/45, exercise 3/3; exam and trainer still open)
- Time in the exponent: take ln on both sides, ln(a^x) = x*ln a. Rest 20 % of Tc-99m (6 h): 0.2 = (1/2)^(t/6 h), ln 0.2 = t/6 h * ln(1/2), t = T1/2 * ln(rest)/ln(0.5) = 6*(-1.609)/(-0.693) = 13.9 h. The rest is on top (not swapped); divide the ln, don't subtract them.
- Same formula: t = T1/2 * ln(N0/N)/ln 2. Tc-99m 30 %: 6*ln 3.33/ln 2 = 6*1.74 = 10.4 h. Cs-137 (30 y) 15 %: 82.1 y; 70 %: 15.44 y. I-131 (8 d) 60 %: 5.9 days.
- With e: ln(e^x) = x. First N/N0 = e^(-lambda t), then ln: t = -ln(N/N0)/lambda. lambda 0.25 per h, 30 % left: 4.82 h. One third left: t = ln 3/lambda.
- log2 x = "2 to the power of what?" = ln x/ln 2. log2 5 = 2.32; log2 10 between 3 and 4 (3.32); log2 20 = 4.32.
- Derivation T1/2 = ln 2/lambda: N0/2 = N0 e^(-lambda T); divide by N0 (cancels, so T does not depend on the amount): 1/2 = e^(-lambda T); ln: ln(1/2) = -lambda T; ln(1/2) = -ln 2; divide by -lambda. Not 1/(2 lambda), not lambda*ln 2. lambda 0.35 per h: 1.98 h.
- Estimate first: more than 50 % left = less than one Halbwertszeit; 40 % = between 1 and 2; 10 % = between 3 (12.5 %) and 4 (6.25 %).
- Lagerung, Faustregel: activity stays significant (bedeutsam) for about 10 Halbwertszeiten. Then 1/1024 (2^10) is left, about a thousandth, not zero. Tc-99m 60 h, Cs-137 300 y, Ra-226 16 000 y. 512 MBq after 10: 0.5 MBq = 500 kBq.
### From recall (D37 09:13-09:36)
- Parallel wires 20 A, 15 A, 3 cm: F/l = 2*10^-7*I1*I2/r = 2 mN/m (r in m). Windrad = Generator: mechanische Arbeit becomes elektrische Energie (reverse of the Motor).
- Spring 10 to 25 cm and back to exactly 10 cm: stayed elastic; how far it was stretched says nothing alone. D 150 N/m, 6 cm: 9 N.
- Stopping F = m*Dv/Dt: 80 kg, 10 m/s, 0.2 s: 4000 N; double time = half the force. 4 times the speed at the bottom: 16 times the height (1.5 to 24 m).
- Key 1.7 N in air, 1.5 N in water: rho = 1000*1.7/0.2 = 8500 kg/m3. Boat 2.06 m3 in Süsswasser, sea 1030 kg/m3: 2 m3 (same mass 2060 kg).
### From recall (D37 10:05-11:05)
- Speed before: v0 = v - F*t/m: 150 kg, 90 N, 5 s, then 10 m/s: 7 m/s. F_r = m*4pi^2*r/T^2: 300 kg, 20 m, 60 s: 65.8 N. Ball clockwise, string breaks at the right: flies straight down (tangent).
- Kräfte only in an accelerated Bezugssystem = Trägheitskräfte (no other body exerts them, no Gegenkraft). Zentralkraft = always to the same centre, cannot change the Drehimpuls (Flächensatz).
- Spring: 1/2 D s^2, s double = energy times 4. Cart 0.2 kg to 3 m/s with s 5 cm: D = m v^2/s^2 = 720 N/m. Crash at 54 km/h = fall from h = v^2/(2g) = 11.5 m. Brick 2 kg fell 4 m: 78.48 J.
- Stone 3000 kg/m3, 24 N in air: three times as dense as water, F_A = 24/3 = 8 N, shows 16 N. Anchor 40 kg, 0.005 m3: 343.35 N. Hollow and solid ball of the same outer size: same Auftrieb.
- Swimming: m = rho_Fl*V_ein (0.25 m3 at 1040: 260 kg); rho_K = rho_Fl*V_ein/V (95 % in alcohol 800: 760 kg/m3). Ponton 600 kg, 3 m2: 0.6 m3, 20 cm deep. River to sea: Auftriebskraft stays, volume under water gets smaller. Leak: water replaces air, mittlere Dichte rises, ship sinks.
- T ~ r^(3/2): 4 times r = 8 times T; 25 times = 125. In Kepler 3 r counts from the Earth's centre: 6378 + 600 = 6978 km.
### For B82 (exam 19/19 on D37; trainer still open)
- Exam: 8*10^6 Kerne, T 2 min, 8 min: 5*10^5. A 1 h, B 2 h, after 4 h: 1/16 to 1/4 = 1 : 4. T 20 h: lambda = 0.0347 per h. Big lambda = short Halbwertszeit. 640 to 40 MBq I-131: 32 days. Ra-226 1 g: 3.7*10^10 Bq, after 3200 y: 9.25*10^9. I-131 Faustregel: 80 days. 1/32 left with T 25 y: 125 y.
### For B82 (trainer 3/3 on D37, block complete)
- Trainer: T 4 h, 16 h: 1/16. T 22 h: lambda = ln 2/22 = 0.0315 per h. T 23 h, 5 % left: t = 23*ln 20/ln 2 = 99.4 h. From the story recall: lambda 0.25 per h, 30 % left: t = -ln 0.3/lambda = 4.82 h.
### From recall (D37 11:11-12:25)
- Floss 200 kg + 4 persons of 75 kg: 0.5 m3 in water. Block 90 % under in water has 900 kg/m3: sinks in oil 850 (Bruch would be over 1).
- Satellite T 6 h: r 16 763 km. r 10 000 km: T 165.9 min. Height 629 km: r 7000 km, one round 2 pi r = 43 982 km. 16 times r = 64 times T (1.5 h to 96 h); 1/16 r: 1/64 T (32 h to 0.5 h). a 0.25 AE: 0.125 years; T 512 years: 64 AE. a three times: T 5.2 times, so the planet is slower on average (way only 3 times).
- M = 4 pi^2 r^3/(G T^2): half T on the same orbit = 4 times the mass. Star with 4 times the Sun's mass, a 1 AE: T 0.5 years. T^2 = a^3 only round the Sun with years and AE.
- E = U/d: 90 V, 4.5 mm: 20 kV/m. d = U/E: 600 V, 12 kV/m: 5 cm. 300 V, 6 cm, 5 µC: F = q*U/d = 25 mN. Charge +2e through 400 V: 800 eV. Proton with 1200 eV: went through 1200 V. 4.806*10^-17 J = 300 eV (divide by 1.602*10^-19). Electron from rest, 200 V: v = sqrt(2eU/m) = 8.4*10^6 m/s. eV is a unit of energy.
- 1500 W, 40 min: 1 kWh; 0.5 kWh = 1.8 MJ. Mixing 2 kg 15 °C + 3 kg 65 °C: 45 °C (weighted by mass). Heat lost into the table: Q_ab = Q_auf of the water no longer holds, total energy with the table does.
## B83 Abschirmung von Alpha-, Beta- und Gammastrahlung (rm-physik-physik-49-2; story done D37, 32/32 and last questions 5/5; exam, trainer open)
- Reichweite = distance after which all geladene Teilchen are stopped in a material. Fixed for charged particles; depends on Teilchen, Energie, Material. Layer thicker than the Reichweite: nothing comes through. Gamma has NO feste Reichweite.
- Alpha = doppelt positive Heliumkerne. Luft: only a few cm; solids: mostly under 0.1 mm. A sheet of Papier is enough. Pure Alphastrahler 30 cm away in air: detector shows no Alpha (the air shields).
- Geiger's Faustformel, Alpha in Luft: R = 3.1*E0^(3/2), R in mm, E0 in MeV. E^(3/2): "hoch 1.5", or square root first, then hoch 3. 4 MeV: 24.8 mm; 5 MeV: 34.7 mm; 9 MeV: 83.7 mm. 4 times the energy: 4^(3/2) = 8 times as far (R grows more strongly than E).
- Alpha and the body: from outside harmless (oberste Hautschicht stops it). Eingeatmet/verschluckt very dangerous: in Gewebe only about 0.05 mm, all the energy given off there on the shortest way, hits few cells. So Atemmaske against Alphastaub, no Bleischürze.
- Gamma goes mostly through the body: used for examinations, measured from outside (a doctor gives a substance, it must send out Gammastrahlung).
- Beta = schnelle Elektronen (or Positronen), much lighter than Alpha; Luft up to a few metres; Aluminiumblech or Kunststoff stops it.
- Bremsstrahlung: made when fast electrons are braked in a material, like in the Röntgenröhre; durchdringend. Grows with the Kernladungszahl Z of the absorber. So for Beta light material (small Z): Aluminium, Kunststoff (C Z 6, H Z 1), not Blei (82), Gold (79), Kupfer (29).
- Gamma = elektromagnetische Welle, goes through paper and thin aluminium almost freely, thick Blei only weakens it. Exponentially weaker, never quite zero. Mostly shielded with Blei.
- Halbwertsdicke = thickness that halves the Gammastrahlung (Intensität). 2 MeV in Blei: about 1.3 cm. Share = (1/2)^(d/Halbwertsdicke): 2.6 cm 1/4; 3.9 cm 1/8; 1 cm 58.7 %. Halbwertsdicke 4 cm, 20 cm: 1/32 = 3.13 %.
- Thickness for a power of two: count n, d = n*Halbwertsdicke. 1/16: 4*1.3 = 5.2 cm. 1/128 at 1.1 cm: 7.7 cm. Back: 800 to 100 per s behind 3.6 cm = 3 Halbwertsdicken, so 1.2 cm.
- Other shares: d = Halbwertsdicke*ln(share)/ln 0.5 (from ln(a^x) = x*ln a). 5 % at 1.3 cm: 5.6 cm (4.3 Halbwertsdicken; check: after 4 6.25 %, after 5 3.1 %). 10 %: 3.3 Halbwertsdicken. 2 % at 1.3: 7.34 cm. 30 % at 5 cm Beton: 8.7 cm (between one and two).
- Neutronen: schnelle are braked by wasserstoffreiche Stoffe (Wasser, Paraffin, Polyethylen). Langsame (thermische) are caught by Bor or Cadmium; 1 mm Cadmium lowers the flux of thermal ones to about 10^-5. Good against fast ones: Wasser or Polyethylen mit Bor. Cadmium alone does not work: it catches mainly slow ones, so brake first.
- Abklingbecken in the Kernkraftwerk: used Brennstäbe go on radiating and get warm. The water shields and carries the heat away; it does not speed up the Zerfall.
- Overview: Papier for Alpha, Aluminium for Beta, Blei for Gamma, Wasser and Bor for Neutronen.
### From recall and "Find the mistake" 22-1 (D37 12:43-13:10)
- Orbit: r = R + h always from the centre of the Earth, u = 2 pi r. h = 1800 km, R = 6400 km: u = 2 pi*8200 km. Not r = h.
- Aphel = furthest (slowest), Perihel = nearest. Geostationär: the Sterntag counts, it is one full turn of the Earth relative to the stars.
- W = q*U = q*E*s: 5 µC, 4000 V/m, 2.5 cm: 100 V, 0.5 mJ. U = W/q: 6*10^-4 J at 3 µC: 200 V. Toaster 230 V, 4 A, 3 min: W = U I t = 165 600 J (t in s). Blitz 20 C at 9*10^7 V: 1.8*10^9 J = 500 kWh; 5 C, 6*10^8 J: 120 Millionen Volt.
- 4 kg 10 °C + m kg 70 °C gives 30 °C: 4*20 = m*40, m = 2 kg. 3 kg water steam from 100 °C: 6771 kJ. The energy to evaporate 1 kg (2257 kJ) melts 6.8 kg ice. Copper 1.5 kg, 200 K: 114.6 kJ.
- Mixing two amounts of water: c is not needed, it cancels. Ice into water: ϑ_M = (m_W c ϑ_W - m_E q_S)/((m_E + m_W) c); with liquid water of 0 °C only the part m_E q_S on top falls away.
### For B83 ("Guess first" 3/3 and exam 20/20 on D38; trainer still open)
- Rule of thumb: 7 Halbwertsdicken let about 1 % through, 10 about one thousandth; never quite zero. 0.1 %: 1.2 cm Blei: 12.0 cm; 1.3 cm: 13.0 cm. 10 % at 7 cm Beton: 23.3 cm. Sum: d = Halbwertsdicke*ln(share)/ln 0.5.
- Exam: 1/16 at 5 cm: 20 cm. 10 cm at 2.5 cm: 0.0625; 10 cm at 5 cm: 0.25; 6.5 cm at 1.3 cm: 1/32; 1/8 needs 3d. Behind 3 mm Aluminium of a mixed source: mostly Gamma.
### From recall (D38 09:07-09:14)
- Auftrieb from pressures: F_A = (p2 - p1)*A: 3000 Pa*0.04 m2 = 120 N. Q = W/U: 45 J/9 V = 5 C.
- Kepler 3: 9 times as far: sqrt(9^3) = 27 times as long (3 years: 81). ISS: r = 6371 + 400 = 6771 km, v = sqrt(GM/r) = 7.67 km/s. r = 8000 km, 7059 m/s: T = 119 min.
### For B83 (trainer 3/3 on D38, block complete)
- Trainer: 1 cm at 0.5 cm Halbwertsdicke: 0.25; Alpha 5 MeV: 34.7 mm; 1/32 at 4 cm: 5*4 = 20 cm.
### From recall (D38 09:39-09:59)
- Aluminium 0.8 kg, c 0.9 kJ/(kg K), 80 °C gives off 43.2 kJ: 60 K, 20 °C. 3 kg water 20 to 0 °C melts 250.8/334 = 0.75 kg ice. 120 l of 60 °C to 40 °C with 10 °C water: 80 l. 90 l of 15 °C to 35 °C with 65 °C: 60 l. q_S = Q/m = 4200/40 = 105 J/g.
- 200 g ice in 100 g water 50 °C: 20 900 J < 66 800 J, so ice remains, 0 °C. 300 g of 20 °C melts 75.1 g.
- 6 V, 0.15 A: 40 Ohm, at 20 V 0.5 A. P = I^2 R: double current, 4 times the power. Three parallel: 1/R = 1/R1 + 1/R2 + 1/R3. Kabel 20 m = 40 m wire (there and back); only 20 m gives half the right R.
## B84 Wärmekraftmaschine, Volumenarbeit und Wirkungsgrad (rm-physik-physik-28-3; story done 49/49 on D38; exercise, exam, trainer open)
- Volumenarbeit: a gas expands against a pressure and pushes something away. At constant pressure W = p*ΔV, ΔV = V2 - V1. Volume the same (firm bottle): W = 0. First convert: 1 kPa = 1000 Pa, 1 bar = 100 000 Pa, 1 L = 0.001 m3, 1 cm3 = 10^-6 m3. Shortcut: 1 kPa * 1 L = 1 J.
- Unit: Pa*m3 = N/m2*m3 = N*m = J. Pressure times AREA gives a force (N); times the way of the piston gives J.
- Piston: ΔV = A*s. 20 cm2, 10 cm = 200 cm3 = 0.0002 m3, at 250 kPa 50 J. Half the area, double way: same work. 40 cm2, 15 cm, 2 bar: 120 J.
- Examples: 200 kPa, 2 L: 400 J; 150 kPa, 4 L: 600 J; 250 kPa, 6 L: 1500 J; 2 bar, 3 to 7 L: 800 J. Backwards ΔV = W/p: 900 J at 300 kPa: 3 L.
- p-V-Diagramm: p up, V to the right. Work = area under the curve; constant p: rectangle p high, ΔV wide. Vertical line: ΔV = 0, no work. Line twice as high, same width: double work.
- Falling pressure: W = p*ΔV only where p is constant. Cut the area into rectangle + triangle (width*height/2). 400 kPa 1-3 L, then evenly to 200 kPa at 5 L: 800 + 400 + 200 = 1400 J. 300 kPa to 0 over 4 L: 600 J. 500 to 100 kPa over 3 L: 300 + 600 = 900 J. 200 kPa 1-4 L, then to 0 at 6 L: 800 J.
- Compressing (Schwungrad pushes the piston back): ΔV negative (5 to 2 L: -3 L), work is done ON the gas, the gas gets energy. Kreisprozess = at the end the gas is in the Anfangszustand again; only so a machine runs all the time.
- Wärmekraftmaschine: heat flows from hot to cold; takes Q_zu from the heisses Reservoir, gives the rest Q_ab to the kaltes Reservoir, branches off work W_N (Nutzarbeit) in between. Car engine too: burning gives the heat, hot gas pushes the piston. W_N = Q_zu - Q_ab; Q_zu = W_N + Q_ab. 5000 - 4000 = 1000 J; 3000 - 2400 = 600 J; 450 + 2050 = 2500 J.
- Wirkungsgrad η = W_N/Q_zu (Nutzen / Aufwand), always below 1. 1000/5000 = 20 %; 760/2000 = 0.38. 4000 in, 2800 out: 1200/4000 = 0.3 (not 2800/4000, that is the share of the Abwärme). Best values: Kolbendampfmaschine seldom over 20 %, Ottomotor about 38 %, Dieselmotor about 45 %; in daily use clearly lower.
- Using η: W_N = η*Q_zu; Q_zu = W_N/η. 40 % of 2500: 1000 J, 1500 J waste. 600 J at 0.3: 2000 J. 300 J at 20 %: 1500 J. 35 % of 4000: waste 2600 J. 25 %, 900 J: Q_zu 3600, waste 2700 J. More work is not a better η: 900 of 6000 = 15 %, 400 of 2000 = 20 %.
- Whole Umlauf in the diagram: W_N = work out - work back = the area enclosed by the closed line. 500 kPa 1 to 4 L (1500 J), pressure falls at fixed volume to 100 kPa, back 300 J: 1200 J; with 6000 J heat η = 20 %. 400 kPa / 150 kPa, 3 L: 750 J. Rectangle 200-600 kPa, 1-3 L: 800 J, of 4000 J: 0.2. 900 out, 300 back, 3000 heat: 20 %.
- Abwärme cannot be left out: the gas must return to its Anfangszustand, so in every Umlauf heat must go to the cold side; oil or stronger heating does not help. Kessel and surroundings both 300 °C: no heat flow, no work.
- Upper limit Carnot-Wirkungsgrad: η_C = 1 - T_k/T_h, both in KELVIN (°C + 273). 127 °C / 27 °C: 400 K, 300 K: 25 % (with Celsius wrong 79 %). 500/300 K: 40 %. 367/47 °C: 640/320 K: 0.5. 600/450 K, 2000 J: at most 500 J.
- Power: 1 kJ per second = 1 kW. 800 kJ/s, 75 % lost: 200 kW. 1200 kJ/s in, 300 kW out: 25 % use, 75 % lost.
- Announced: in the erster Hauptsatz the work given off by the gas will count negative.
### From recall (D38 10:04-12:27)
- The cold cup takes up heat too, so a mixture is a bit colder than calculated. Ice in warm water: check first if the heat is enough to melt all the ice; with ice left always 0 °C. Richmannsche Regel (simple form) not with melting ice; different masses and substances are allowed.
- 1 g ice 0 °C to water 50 °C: 334 + 209 = 543 J. 167 040 J: 400 g ice to 20 °C (417.6 J/g). Iron 100 g (c 0.45) heats 200 g water 15 to 25 °C: 8360 J/45 = 185.8 K, was 210.8 °C. 100 g ice in 500 g 60 °C: 36.7 °C. c of ice 2.06 < water 4.18 J/(g K).
- Parallel 24 and 8 Ohm: 6. x and 3x: 3/4*x. 3 Ohm in series with (4 parallel 12) at 18 V: 6 Ohm, 3 A, 9 V at the group, 0.75 A through 12. 6 and 14 Ohm in series at 40 V: 2 A, 56 W. Series 5 and 20 Ohm: 4 times R, 4 times P (10 W, 40 W). Series voltages add up to the source: 24 - 6 - 10.5 = 7.5 V.
- U to the right, I up: 3 times as steep = a third of R. Lamp: hotter wire, bigger R, so current grows less than the voltage. Strompfeil: outside the battery from plus to minus; battery turned round, arrow turned round. Ohm = Volt per Ampere. Amperemeter directly on the battery: Kurzschluss.
- Wire: ρ = R*A/l, l = R*A/ρ, A = ρ*l/R. Half R needs double A. Half diameter: 4 times R. 3 times l, 2 times A: 1.5 R. 2.65*10^-8 Ohm m = 0.0265 Ohm mm2/m (Aluminium). Lamp 80 m away: l = 160 m, 5 mm2 Al: 0.85 Ohm. Konstantan 0.5: 20 Ohm at 0.5 mm2: 20 m. Gold 0.02214, Silber 0.01587, Kupfer 0.01721.
- F = I*l*B: 3 A, 8 cm, 0.5 T: 0.12 N; wider magnet: only l grows. No current: no force. Homopolarmotor: field turned round, turns the other way. Snellius: 60° to 35°: n = 1.51; v2 = v1 sinβ/sinα: 45° to 25°: 1.79*10^8 m/s. λ 4 cm, 10 and 20 cm away: 2.5 λ, minimum. The sources are the Brennpunkte of the Hyperbeln.
### From recall and "Guess first" 21-2 (D38 12:37-13:05)
- Force on the wire: multiply the factors (current *4, length /2: *2). 5 A, 6 cm in the field, 0.2 T: 60 mN. 2 A, 0.5 m, 0.6 T, 45°: 0.42 N. Half the maximum force at 30°.
- Trough on trough = konstruktiv. Two light waves polarised perpendicular to each other: brightness without stripes. Middle line between two sources in step: maximum everywhere. Interferometer 800 nm, one way 1200 nm longer: 1.5 λ, dark. Doppelspalt: Δs = d*x/L (0.25 mm, 6 mm, 2 m: 750 nm); λ = x*d/L (0.2 mm, 7 mm, 2 m: 700 nm).
- Total reflection limit: β = 90°, sin β = 1. Without the Kernkraft only the simple hydrogen nucleus (one proton) would exist. Spring: 2 kg at D = 300 N/m: 6.54 cm.
- Floating: part above the water = 1 - rho_K/rho_Fl: ice in the sea 10.7 %, fir 470: 53 %.
### For B84 (exercise "Area fields" 3/3 on D39; exam and trainer still open)
- 500 kPa from 2 to 4 L, then evenly to 200 kPa at 7 L: 1000 + 600 + 450 = 2050 J. Rectangle 300/200 kPa, 2 to 4 L: encloses 200 J, field below (400 J) goes back into the gas; 1000 J heat: 20 %. 600/200 kPa, 2 to 3 L: 400 J, 40 %.
### From "Explain" 49-1 and recall (D39 09:07-09:18)
- Curie (Ci) = old unit: 1 Ci = 3.7*10^10 Zerfälle per second.
- 1002 kJ free at freezing: 3 kg water. 0.5 kg water 20 °C all to steam: 167.2 + 1128.5 = 1295.7 kJ. Stronger stove: boils faster, stays at 100 °C.
### From the derivation 23-1 and recall (D39 09:19-09:39)
- Kepler 3, order: 1. Gravitation is the Radialkraft m*omega^2*r = GMm/r^2; 2. omega = 2 pi/T; 3. put omega in, divide by m: 4 pi^2 r/T^2 = GM/r^2; 4. times T^2 and r^2: 4 pi^2 r^3 = GM T^2; 5. T^2/r^3 = 4 pi^2/(GM). Mistakes: 2 pi not squared; omega = T/(2 pi); T^3/r^2.
- 1 T = 1 N/(A m) = 1 V s/m^2; 1 V s = 1 N m/A. I = F/(l B): 30 mN, 20 cm, 50 mT: 3 A. Phase 0°: amplitude 2a (1.5 mm: 3 mm). Colour of a T-shirt = Farbstoffe, not interference. Ra-226 (Z 88) alpha: A 222, Z 86, 136 neutrons.
### From the returns and recall (D39 09:51-10:45: 23-2, 10-1, 36-1, 11-1, 49-2)
- Kepler 3 with a ratio: (T2/T1)^2 = (r2/r1)^3, then ROOT (not halve), then times T1. 9 times as far, 9 years: sqrt(729) = 27, 243 years; 16 times, 5 years: 64, 320 years. Orbit length u = 2 pi (R + h).
- |v| = sqrt(x^2 + y^2), the squares, not x + y: (6;8) 10, (8;15) 17.
- W = q U in kWh: divide J by 3.6*10^6. Blitz 5 C, 100 Mio. V: 139 kWh; 20 C, 200 Mio. V: 1111 kWh. Household 10 to 15 kWh per day. Handyakku 4250 mAh, 3.8 V: 16.15 Wh, at 0.30 Fr./kWh 0.48 Rp.; a year under 3 Franken.
- F = D(x - x0): x = F/D + x0; x0 = x - F/D. E = 1/2 D s^2: s = sqrt(2E/D). Undo from outside to inside.
- Spring energy grows with the square: 4 times x = 16 times W. Only the Verlängerung is proportional to F, not the whole length (12 cm; 5 N: 14; 10 N: 16 cm). D 500 N/m, 4 cm: 0.4 J. Dehnung epsilon = Delta l/l0: 5 mm of 2.5 m = 0.2 %; 0.4 % of 5 m = 20 mm.
- Half-lives need not be whole: 20 days at 8 days: 0.5^2.5 = 17.7 %.
- Protons 10 fm apart: only Coulomb-Kraft (Kernkraft about 1 fm). 1 Bq = one Zerfall per second.
- Abschirmung = Materie between Strahlenquelle and Person that weakens or stops the radiation. Gammastrahlung = energiereiche elektromagnetische Strahlung; durchdringt alle Stoffe.
### From the returns and recall (D39 10:46-11:40: 35-1, 10-2, 12-1, 11-2)
- Homogenes Feld: m a = q U/d. Solve: times d first. U = m a d/q; d = q U/(m a); from F = q U/d: q = F d/U.
- Reibung: F = mu(m1 + m2) g: m2 = F/(mu g) - m1. m a = F - mu m g: mu = (F - m a)/(m g) (minus F, then divide by -m g). 16 kg, mu 0.1: F_N 156.96 N, F_R 15.696 N.
- Mean force at the Aufprall: 45 kg, 54 km/h, 0.2 s: 3375 N; 55 kg, 72 km/h, 0.1 s: 11 000 N. Car 1200 kg, 0 to 80 km/h in 7 s: 3810 N.
- Isomere: the "m" (Ba-137m) = long-lived excited state, same protons and neutrons, more energy. U-235 to Pb-207: 28/4 = 7 Alpha-Zerfälle.
- Force x4 and mass x8: a halves. Braking has a minus: -10 000 N/20 000 kg = -0.5 m/s2; acceleration against the driving direction = slower.
- 15 turns in 6 s: 2.5 per s, omega 15.7 per s. Side walls of a box: forces cancel, no part in the Auftrieb. Iceberg in the sea (920/1030): 89.3 % under water. Balken pushed fully under: Auftrieb grows (more volume).
### From the returns and recall (D39 11:41-12:34: 27-1, 48-1, 12-2, 10-3)
- Delta U: work the gas gives away counts negative: takes in 90 J, does 10 J work: Delta U = 90 - 10 = 80 J. Negative start temperature: the difference gets BIGGER: -10 to 25 °C: 25 + 10 = 35 K; 4 kg Kupfer (0.4 kJ/(kg K)): 56 kJ; 2 kg Aluminium (0.9), -15 to 20 °C: 63 kJ.
- Zerfallspfeil (->) read "wird zu": left the Kern before the Zerfall, right what is there after it. C-14 (6) -> N-14 (7) + e- + Antineutrino.
- Hangabtriebskraft m g sin a: 80 kg, 25°: 332 N; 70 kg, 5°: 60 N; 20 kg, 10°: 34 N. At 30° exactly half the weight, after that the part grows more slowly.
- Components are the Katheten, the Betrag is the Hypotenuse: v = 5, v_x = -3: v_y = 4, angle with the Waagrechte 53°; v_x = -4: v_y = -3 (downwards), 37°. On a grid, ramp 1 down per 3 across, F_G 100 N: F_H 31.62 N.
- Constant Tempo at the Fallschirm: Luftwiderstand = Gewichtskraft. Schleuder: the wall of the Trommel pushes inwards. Karussell: reactio to the seat's push = my push on the seat outwards; the Zentrifugalkraft has no such partner. Half T, same r: Radialkraft x4.
- v = sqrt(2 g h): 8 m: 12.53 m/s; 4 times the height = twice the Tempo. Spring shoots up: 1/2 D s^2 = m g h: 400 N/m, 6 cm, 30 g: 0.72 J, 2.45 m. v = sqrt(2E/m): 90 J, 5 kg: 6 m/s.
- Auftrieb: twice as high box (same Grundfläche), twice the Auftrieb; 5 dm3: 49.05 N; water rises by 25 ml: 0.245 N; Salzwasser factor 1.03. Swimming: 700 kg/m3: 30 % stick out (12 dm3: 3.6). Surfbrett 0.15 m3, 12 kg: carries 138 kg at most. Boat: mittlere Dichte = mass/whole volume with the air (1500/5 = 300). Ship: deeper in Süsswasser than in Salzwasser.
- Satellite: always in freien Fall. Three times the distance from the Erdmittelpunkt: F/9. Two ships 10^7 kg, 100 m: 0.67 N.
### From the returns and recall (D39 12:35-13:20: 16-1, 24-1, 24-2, 46-1)
- From a curve point: m = 2E/v^2 (80 J at 4 m/s: 10 kg); D = 2E/s^2, s in METRES (0.18 J at 6 cm: 100 N/m; 0.72 J: 400 N/m). Twice the Tempo: 4 times the Bewegungsenergie.
- Gas at the same pressure: V2 = V1*T2/T1 in KELVIN: 8 L, -23 to 27 °C: 8*300/250 = 9.6 L. 8 kg Aluminium, -20 to 30 °C: 50 K, 360 kJ; 4 kg Kupfer, -15 to 25 °C: 64 kJ. 0.5 kg water 15 to 95 °C: 167.2 kJ.
- Thermometer: Gasthermometer = historically the first; Flüssigkeitsthermometer: liquid expands and rises in a Kapillare; Widerstandsthermometer: Metallwiderstand depends on temperature; Galilei-Thermometer: Glaskugeln in a liquid whose density changes. Gefühlte Temperatur: subjective (Feuchte, Wind, Sonne, Kleidung, Aktivität).
- "The block says": Gangunterschied = the way one wave travels more than the other; Kohärenz = feste Phasenbeziehung, needed for a stable Interferenzmuster.
- Satellite: r = GM/v^2, h = r - R: 5000 m/s: 15 944 km - 6371 = 9573 km. Faster = nearer. 200 kg and 800 kg on the same orbit: 4 times the force, same Tempo. Both masses and the distance doubled: same force.
- M = 4 pi^2 r^3/(G T^2) = mass of the Zentralkörper; same r: M ~ 1/T^2 (a third of T: 9 times M). Foci together = nearly a circle, Sun nearly in the middle. Perihel to Aphel: slower (like the Eisläufer with arms out). Deviation smaller than the Messfehler: model not refuted, but not proved.
- U = E*d: 25 kV/m, 4 mm: 100 V; 40 V on 2 mm: 140 V on 7 mm. F = q*E: 6 µC, 2.5 kV/m: 15 mN. 230 V = 230 J per Coulomb.
- Kälte does not flow; Wärme flows from the Sirup into the ice. Cube with 25 % under water: 250 kg/m3.
### For B84 (exam 19/19 on D40; trainer still open)
- 50 cm2, 4 cm, 300 kPa: 60 J; 60 cm2, 20 cm, 1000 kPa: 1200 J; 1 bar, 2 to 5 L: 300 J. η 25 %, 500 J work: 2000 J heat; η 45 %, 4000 J: waste 2200 J; η 20 %, 50 kJ: waste 40 kJ. η = 100 % impossible: no heat would go to the cold reservoir.
### From the returns and recall (D40 09:27-10:17: 15-1, 38-1, 26-1, 39-1)
- Spannarbeit W = D*x^2/2 (force grows, area of the triangle, so the half): 200 N/m, 0.4 m: 16 J. E_kin = 1/2*m*v^2: 12 kg, 12 m/s: 864 J; 6 m/s: 216 J (half the Tempo, a quarter).
- Socket 230 V through the body, I = U/R: 5 kOhm: 46 mA; 2 kOhm: 115 mA; 10 kOhm: 23 mA. From about 50 mA lebensgefährlich. Wet skin has a much smaller Widerstand, so Strom in the bathroom is so dangerous.
- Längenausdehnung per metre and degree: Kupfer 0.017 mm, Aluminium 0.024 mm. 800 m Kupfer, 50 K: 68 cm (40 K: 54.4 cm); 40 m Aluminium, 50 K: 4.8 cm. Over hundreds of metres Dehnfugen are needed.
- R = rho*l/A: l = R*A/rho (times A, divided by rho). R = rho*l/(pi*r^2): r = sqrt(rho*l/(pi*R)) (times r^2, divided by R, Wurzel). Take off from outside to inside.
- Curie (Ci) = alte Einheit: 1 Ci = 3.7*10^10 Zerfälle pro Sekunde (Bq: 1 per second). Zerfallskonstante lambda = ln2/T_1/2; (1/2)^(t/T) = e^(-lambda*t), also between whole Halbwertszeiten.
- Kepler: T 343 Jahre: a = cube root of 343^2 = 49 AE. 1000 times the T: 100 times r. T2^2/T1^2 = 64: T2 = 8*T1 (Wurzel, not half). Navigationssatellit 12 h: r = cube root(GM*T^2/(4 pi^2)) = 26.6 Tausend km.
- q = F/E: 0.03 N at 15 kV/m: 2 µC. Funke in air at about 3 MV/m: d = U/E, 12 kV: 4 mm. Negative Ladung is pushed against the Feldrichtung.
- c = Q/(m*dT): 54 kJ, 2 kg, 30 K: 0.9 kJ/(kg*K), Aluminium. Same Ladung, 9 V instead of 1.5 V: 6 times the energy. F and m both doubled: a stays the same. Rampe steeper: Gewichtskraft unchanged, only the components change.

### For B84 (trainer 3/3 on D40, block complete)
- 300 kPa * 7 L = 2100 J (kPa times litre = joule). η 40 %, 3000 J in: W 1200 J, waste 1800 J. Kolben 30 cm2, 1000 kPa, 5 cm: 150 J.

## B85 Erster Hauptsatz: Energie geht nie verloren (rm-physik-physik-28-1; story done D40, 32/32; exam open)
- Energieerhaltungssatz: energy is never created or destroyed, only umgewandelt. For Wärmevorgänge it is called erster Hauptsatz: Delta U = Q + W, valid for a geschlossenes, resting system. U = innere Energie = energy stored in the gas.
- Closed system: only two ways over the border, Wärme Q and Arbeit W. Into the gas positive (heat supplied, work done ON the gas), out negative (heat given off, work done BY the gas). Gives off 80 J heat, 50 J work done on it: Q = -80, W = +50.
- Feste Flasche: Volumen does not change, gas pushes nothing away, W = 0, so Delta U = Q (450 J in: +450; 250 J given off: -250 J).
- Kolben: 500 J heat in, gas does 200 J: Delta U = 300 J. 700 and 250: 450. 900 and 350: 550. 400 J heat, U stays the same: W = -400 J (passes all heat on as work).
- Compress: W = +300, Q = -100: Delta U = +200 J. Perfectly isolated: Q = 0, Delta U = W; compressing raises U, expanding lowers U by exactly the work done (the energy comes from its innere Energie).
- Work missing: W = Delta U - Q. Q 500, Delta U 380: W = -120 J, minus = the gas does work. Q 800, Delta U 900: W = +100, work done on the gas. Q -200, Delta U +350: W = 550 J. Q 100, Delta U 70: 30 J went into lifting the Kolben (not destroyed, not stored as heat).
- Perpetuum mobile ("das ewig Bewegliche") erster Art = machine that delivers work for ever without energy supply: impossible, it would make energy from nothing. Good lubrication or cooling does not help; friction destroys no energy, it makes innere Energie. More out than in never works (800 J in, 850 J work: violates it; 800 in, 10 work + 790 heat: allowed). Zweiter Art = turns heat COMPLETELY into work: the balance is right, the first Hauptsatz does not forbid it, but the second does (comes later).
- Kreisprozess (Dampfmaschine): the Arbeitsmedium (steam) is back in the starting state after each Umlauf, Delta U = 0. Nutzarbeit = Q_zu - |Q_ab|: 1000 - 600 = 400 J; 1500 - 900 = 600 J.
- Thermischer Wirkungsgrad η = (Q_zu - |Q_ab|)/Q_zu = share of the heat that becomes work: 400/1000 = 40 %; 2500 in, 1750 out: 0.3. Abwärme |Q_ab| = Q_zu - η*Q_zu: η 0.3, 2000 J: 1400 J. Higher η, same Q_zu: less Abwärme (0.4: 60 %; 0.3: 70 %).
- Leistung = energy per second, 1 kJ/s = 1 kW. 500 kJ per s in, 70 % lost: 150 kW. 900 kJ per s, 60 % lost: 360 kW. η 30 %, 90 kW out: 90/0.3 = 300 kJ heat per second in.
- U = Zustandsgrösse (depends only on the state now, not on the way there). Q and W = Prozessgrössen (depend on the way). So one cannot say how much Wärme is in a gas. Small change: dU for the state, δQ and δW for amounts that depend on the way. From A to B on two ways: Delta U the same, Q and W not (in the p-V picture the areas under the ways differ). Way 1 Q 500, W -200: Delta U 300; way 2 Q 350: W = -50 J.
- Wärme can change temperature (metal block), volume (gas under a Kolben) or Aggregatzustand (ice at 0 °C melts, thermometer stays, U still rises). Moving system: its kinetische and potentielle Energie also belong in the balance.
- Hauptsätze are not mathematically proved; the name is historical. They rest on Erfahrung: no observation or measurement has ever contradicted them.
### From the returns and recall (D40 10:18-12:15: 46-2, 38-2)
- Interferenzfarben ("the block says"): colours of thin layers by Interferenz of the light reflected at Ober- and Unterseite. Spaltabstand d = distance of the two Spaltmitten (or sources).
- Parallel, derivation: I = I1+I2 (Knoten); U/R = U/R1 + U/R2 (same U); divide by U: 1/R = 1/R1 + 1/R2; common Nenner: (R1+R2)/(R1*R2); Kehrwert: R = R1*R2/(R1+R2), smaller than each one. Wrong: 1/R = 1/(R1+R2). In Reihe 10 and 6 Ohm at 16 V: R 16, I 1 A, P = I^2*R: 10 W and 6 W, check U*I = 16 W; the bigger R takes more Leistung. 10 and 40 Ohm at 25 V: 20 V at the 40.
- Alpha range in air R = 3.1*E^(3/2): 4 times the energy, 8 times as far. Gamma: Halbwertsdicke 4 cm, 20 cm: 3.13 %; to 1/128: 7 Halbwertsdicken; 800 to 100 through 3.6 cm: 1.2 cm. For a picture from outside the body: Gamma.
- TV-Satellit v = 2 pi r/T = 3.07 km/s (farther out slower). T an eighth: r a quarter (r ~ T^(2/3)). U = m*a*d/q: 3*10^-6 kg, 2 m/s2, 4 cm, 6 nC: 40 V. I = W/(U*t): 13800 J, 230 V, 20 s: 3 A. Powerbank 10 Ah * 3.7 V = 37 Wh. Proton through 2000 V: 2000 eV.
- Heating curve: the piece at 100 °C is longer (2257 against 334 kJ/kg, nearly 7 times). 1 kg Eis with only 200 kJ: Eis and Wasser at 0 °C. Delta T = (Q - m*L)/(c*m). Ice in water: m_W*c*(T_W - T_m) = m_E*L_s + m_E*c*T_m; L_s forgotten: T_m comes out too high. 1 kg ice needs 334/(4.18*30) = 2.66 kg water of 30 °C.
- Small signs for multiples: da (Deka), h, k. 1 m2 = 10^6 mm2. 5*3^x = 35: x = ln7/ln3. log of a negative number has no value; ln 1 = 0. Component = end minus start; (4,-4,7): Betrag 9. [m] = Einheit, {m} = Zahlenwert. Sekante = line through two points of a graph = mittlere Änderungsrate.
### From the returns and recall (D40 12:32-13:09: 32-1, 13-2, B85 "Find the mistake" 3/3)
- First Hauptsatz, find the mistake: gas takes 60 J Wärme and does 40 J Arbeit: Delta U = 60 - 40 = 20 J (work the gas gives off counts negative, that energy leaves the gas); wrong: 60 + 40. 80/10: 70 J; 120/10: 110 J.
- Mixing water: T = (m1*T1 + m2*T2)/(m1+m2): 60 kg 65 °C + 40 kg 14 °C: 44.6; + 50 kg: 41.8; 20 kg 80 °C + 50 kg 18 °C: 35.7 °C. Nearer to the bigger amount.
- Inertialsystem, "the block says" (13-2): ruhendes Bezugssystem; here the circular motion is described with the Radialkraft. Bahngeschwindigkeit v = 2 pi r/T.
- Angle measured to the vertical: Gegenkathete is |v_x|, Ankathete |v_y| (to the horizontal: tan beta = |v_y|/|v_x|). |a+b| = |a|+|b| only if both arrows point in the same direction.
- 200 times with doubling every 40 min: n = ln200/ln2 = 7.64, 306 min. Iod-131 (8 d) down to 10 %: ln0.1/ln0.5 = 3.32 half-lives, 26.6 days. Sekante of t^2 from 2 to 2.1 s: 0.41/0.1 = 4.1 m/s.
### For B85 (exam 18/18 on D41; trainer 3 in a row still open)
- 150 J work done on the gas, 300 J heat given off: Delta U = -150 J. Heat 600, Delta U +450: the gas does 150 J work. W = 400, 150 heat off: +250 J. Heat 700, Delta U +100: W = -600 J. Q = 0 and gas does 120 J: U falls by 120 J. Q_zu 2000, |Q_ab| 1500: η 25 %.
- After a full Kreisprozess only Wärme and Arbeit are left over (Delta U = 0).
### From the returns and recall (D41 09:24-10:16: 25-1, 32-2, 26-2)
- Volumenarbeit W = p*Delta V, Delta V = V2 - V1: 200 kPa, 1 to 4 L, then pressure falls evenly to 0 until 6 L: rectangle 600 + triangle 200 = 800 J. 250 kPa, 6 L: 1500 J. 900 J at 300 kPa: 3 L. 2 bar, 3 to 7 L: 800 J. Piston 40 cm2, 15 cm, 2 bar: 600 cm3, 120 J. Compressed 5 to 2 L: Delta V = -3 L, work is done ON the gas. Pressure times area gives only a force (N); for J one metre more (way of the piston).
- Work: only if the thing moves in the direction of the force; holding or pushing a wall is none. Angle over 90°: cos negative, work negative.
- 10 g water 0 °C to steam 100 °C: 4180 + 22570 = 26750 J. Ice 0 °C to water: melting PLUS heating (never minus): 3 kg to 50 °C: 1002 + 630 = 1632 kJ; 1 kg to 30 °C: 334 + 126 = 460 kJ.
- Q = c*m*Delta T: 49 kg Luft (c 1005), 14 K: 689430 J; 3.5 kg Wasser 29 to 73 °C: 643720 J. Same heat, 3 times the mass: a third of Delta T.
- Gas at the same pressure V2 = V1*T2/T1, first into Kelvin (+273): 8 L 27 to 177 °C: 12 L; 4 L -23 to 27 °C: 4.8 L; 6 L 7 to 147 °C: 9 L.
- 8 mm rain on 75 m2: 600 L. (5 s)^-1 = 0.2 s^-1. Light in 8 min: 144 million km. 5 m/s east then 5 m/s west: Delta v = -10 m/s. s = a*t^2: v = 2*a*t. Integral of |v| = Strecke, of v = Verschiebung. |3a| = 3|a|. Significant: 0.00708 has 3, 0.03050 has 4.
### For B85 (trainer 3/3 on D41, block complete)
- Fixed volume: W = 0, Delta U = Q (850 J). 1600 J in, 800 J out: W 800 J, η 0.5. Q 650, Delta U +300: W = 300 - 650 = -350 J.
## B86 Zweiter Hauptsatz: Wärme fliesst nur bergab (rm-physik-physik-28-2; story done D41, 40/40, last questions 5/5; exam open)
- Clausius: von selbst Wärme flows only from the warmer to the colder Körper. A plan "cold to warm by itself, without work" violates the second Hauptsatz, not the first (the energy would be right). The fridge is no contradiction: heat does not flow von selbst there, it needs Arbeit (Strom) all the time.
- Kelvin-Planck: a periodically working machine must always give a part of the heat to something Kälteres (Abwärme). Turning ALL heat into work = Perpetuum mobile zweiter Art: balance right (first Hauptsatz fulfilled), forbidden only by the second, even with no friction at all (friction is not the only cause of Abwärme).
- Carnot-Wirkungsgrad: η_C = 1 - T_k/T_h, always Kelvin. 600/300 K: 0.5; 800/300: 0.625; 750/300: 0.6. 227/27 °C = 500.15/300.15 K: about 0.40 (with °C nonsense 88 %); 127/7 °C = 400/280 K: 0.3 (with °C false 0.94).
- Backwards: T_k/T_h = 1 - η_C, so T_h = T_k/(1 - η_C): 300 K, η 0.7: 300/0.3 = 1000 K.
- Better: T_h higher or T_k lower (smaller fraction). From 500/300 K: cold side 100 K colder gives 0.6, hot side 100 K hotter only 0.5: colder brings more.
- Reversibel = process that could be reversed without traces; only reversible processes reach η_C. Real machines are irreversibel: η < η_C, none is above. Offer 500/400 K with 25 %: impossible, max 20 %.
- Wasserkraftwerke are not limited by it: motion directly into electricity, no way over heat, clearly higher Wirkungsgrad.
- Max. work: W_max = η_C*Q_zu; Abwärme at least Q_zu - W_max. 0.4 and 2000 J: 800 J. 0.3 and 1000 J: 300 J, 700 J Abwärme. 0.5 and 3000: 1500 J. 0.35 and 4000 J: 1400 J, Abwärme 2600 J.
- Temperature from the work (ideal machine): W = (1 - T_k/T_h)*Q, divide by Q, bring the fraction over, times T_h: T_k = T_h*(1 - W/Q). 600 J out of 1500 J, 500 K: 500*0.6 = 300 K. 500 J out of 2000 J, 400 K: 300 K. Typical mistake: taking W/Q (part of the work) instead of the rest 1 - W/Q.
- Gas box: chance that all N particles are on the left = (1/2)^N. 2: 1/4 (one of four equal cases); 5: 1/32 = 0.031; 10: 1/1024 = 0.000977; 1/256: 8 particles. One more particle halves the chance. 1 m3 air has about 3*10^25 particles: practically zero; not forbidden, but so unlikely that nobody ever sees it.
- Entropie S, unit J/K: heat flowing reversibly into a body at constant temperature: Delta S = Q/T. 800 J, 200 K: 4 J/K; 1200 J, 300 K: 4 J/K. In the summary written dS = delta Q/T.
- Heat from hot to cold: hot loses Q/T_h, cold gains Q/T_k (more, because T is smaller), total rises: irreversible. 600 J from 400 to 300 K: -1.5 + 2 = +0.5 J/K. 1000 J from 500 to 250 K: -2 + 4 = +2 J/K. Flowing back would lower the total, so it does not happen von selbst.
- Geschlossen (no Stoff in or out) and adiabat (no Wärme in or out): entropy never falls, dS >= 0; equal only for reversible processes, rises for irreversible ones. If it is smaller after an hour, heat did go out (the box was not adiabat).
- All that runs von selbst is irreversible (heat hot to cold, mixing of gases, milk and coffee). Reibung, Drosseln einer Strömung and Stösse produce entropy: Dissipation (energy is scattered). It gives time a direction: forwards is where entropy grows; a film with entmischen runs backwards (entropy would fall, energy is not the sign).
- Fluktuationen: with very few particles (4) all are left now and then and entropy falls for a short time. Microscopically the law holds only in a limited way, im Grossen always (too many particles, too unlikely).
### From recall (D41 10:18-12:25)
- Pressure falls evenly 500 to 100 kPa, 3 L: 300 + 600 = 900 J. Cycle 400 kPa out, 150 kPa back, 3 L: 1200 - 450 = 750 J.
- s = t^2 - 6t + 10: v = 2t - 6, zero at 3 s (turning point). 8 kg measured to the gram: 8.000 kg (8000 g is unclear). 45 km to 100 m: 45.0 km. 18.75 - 6.2 = 12.6. Exact numbers (5 pieces, factor 1/2) do not limit the Stellen.
- s-t line through (2 s, 11 m), (5 s, 20 m): v 3 m/s, start 5 m. Evenly backwards: v below the axis horizontal, a on the axis. v 12 to 4 in 4 s: mean 8, 32 m.
- Wheel 70 cm, 5.5 m/s: circumference 2.20 m, 2.5 turns per s. 3 A = 18.7*10^18 Elementarladungen per s. 20 mA, 36 C: 1800 s = 30 min. Honey 6 L 8.4 kg: 2.5 L 3.5 kg. Homogen = same density everywhere, only then m = rho*V.
### For B86 (exercise "Guess first" 28-2 3/3 on D42; exam and trainer still open)
- Dampfturbine, Carnot maximum, °C to K first (+273.15): 540/30 °C: 1 - 303.15/813.15 = 62.7 %; 800/20 °C: 72.7 %; 600/40 °C: 64.1 %. "Even a perfect machine can never turn heat completely into work."
### From the returns and recall (D41 12:37-13:06, D42 09:06-09:21)
- Melting + warming: ADD both. Ice 0 °C to water: 2 kg, 20 °C: 668 + 168 = 836 kJ; 6 kg, 40 °C: 2004 + 1008 = 3012 kJ; 5 kg, 20 °C: 1670 + 420 = 2090 kJ (L_s 334 kJ/kg, c 4.2 kJ/(kg K)).
- "The block says" (B84): Q_zu = Wärme the machine takes per Umlauf from the heisses Reservoir. Q_ab = Wärme it gives per Umlauf to the kaltes Reservoir, here as positive Betrag; with the sign of the first Hauptsatz often written |Q_ab|.
- B72 terms: Wärmeübertragung = transport of heat from warmer to colder body; Konvektion = transport by the motion of a Fluid; Dichte: warmed Fluide expand, density falls, they rise; Vakuum = space without particles, only Wärmestrahlung possible; Temperatur = measure of how fast the particles move.
- Wave: 14 cm from trough to crest: amplitude 7 cm. 250 Hz, 343 m/s: 1.37 m. 0.50 m in air (686 Hz) is 2.16 m in water (1484 m/s), f stays. v constant: lambda ~ 1/f.
- Proportional: y/x always the same (7/2 = 10.5/3 = 17.5/5 = 3.5). Lengths times 2.5: area times 6.25. Parabola open upwards, left of the Scheitel: slope negative.
- Friction heat 360 J over 6 m, F_N 200 N: F_R 60 N, mu 0.3. Speeds 3, 5, 7, 9: gleichmässig beschleunigt; 5, 5, 5, 5: gleichförmig, a = 0, forces cancel.
- (Correction: the "B72 terms" just above are B41 terms, Drei Wege der Wärme, 29-1.)
### For B86 (exam 19/19 on D42; trainer 3 in a row still open)
- 500/25 °C: 1 - 298.15/773.15 = 0.614. 400/300 K, 4500 J: at most 1125 J. 500/300 K: 40 %. 327/27 °C: 50 %. 550/375 K: 0.318. 600/300 K with 60 % claimed: impossible (max 50 %).
- Least Abwärme = Q_zu*T_k/T_h (= Q_zu - W_max): 700/200 K, 1500 J: 428.6 J. η_C 0.4, 2000 J: 1200 J. 900 J at 300 K: Delta S = 3 J/K.
### From the returns and recall (D42 09:22-10:13: derivations 42-1, 14-1)
- Force on a Leiter, order: F = Q*v*B; t = l/v; I = Q/t = Q*v/l; Q*v = I*l; F = I*l*B (only if perpendicular to the field). Wrong lines: I = Q*t, t = v/l, Q*v = I/l.
- Unelastischer Stoss, lost motion energy, order: momentum before = (m1+m2)*u; u; E1 = sum of 1/2 m v^2 before; E2 = 1/2 (m1+m2) u^2; E1 - E2 goes into Wärme and Verformung. 4 kg 7 m/s on 3 kg at rest: u 4, 98 - 56 = 42 J. 8 kg 6 m/s on 2 kg 1 m/s: u 5, 145 - 125 = 20 J. 2 kg 12 m/s on 6 kg at rest: u 3, 144 - 36 = 108 J. Mean of the speeds is right only for equal masses; energy is not conserved, only momentum.
- 20 kHz in air: 343/20000 = 17 mm. Earthquake 210 km, P 6 km/s, S 3.5 km/s: 35 s and 60 s, 25 s apart. Umlaufdauer T (= Umlaufzeit) = 1/f. Constant resulting force: constant acceleration, not zero. 3.5 % interest: factor 1.035 (1.35 would be 35 %).
### For B86 (trainer 3/3 on D42, block complete)
- 600/325 K: η_C 0.458. 400/200 K, 4000 J: at most 2000 J. 1400 J from 500 K to 200 K: -2.8 + 7 = +4.2 J/K.
- Recall: a = v/t to t: first t up (a*t = v), then t = v/a. 250 Fr. at 4 % for 10 years: 250*1.04^10 = 370.06. 18 turns in 45 s: T = 2.5 s, f = 0.4 Hz.
## B87 Leistung: Wie schnell wird Arbeit verrichtet? (rm-physik-physik-18-1; story done D42, 35/35, last questions 5/5; exam open)
- Arbeit says how much is done, Leistung how fast. Leistung = Arbeit pro Zeit: P = W/t; general P = ΔE/Δt (converted energy per time). Same work in shorter time = bigger Leistung. In a W-t diagram the Steigung is the Leistung.
- Only the fraction counts: twice the work in twice the time = same P. Three times the work in six times the time: 3/6 = half the P. More work is not automatically more Leistung.
- Unit Watt (James Watt): 1 W = 1 J/s = 1 N m/s. 1 kW = 1000 W, 1 MW = 10^6 W. 1200 J in 4 s: 300 W; 2400 J, 6 s: 400 W; 5400 J, 12 s: 450 W.
- Rearranged: t = W/P (1500 J at 300 W: 5 s), W = P*t (1.2 kW, 25 s: 30 000 J; first kW to W).
- Lifting: P = m*g*h/t. Stairs: h = number of steps times step height in m (30 * 0.18 = 5.4 m; 60 kg, 20 s: 159 W). 55 kg, 20 steps of 17 cm, 6 s: 3.4 m, 306 W. 10 kg by 1 m in 2 s: 98.1 J, 49.05 W. 400 kg by 15 m at 3924 W: 58 860 J, 15 s.
- W/t gives only the mittlere Leistung: WHOLE work by WHOLE time, breaks count too (2000 J in 3 s, 2 s still, 6000 J in 5 s: 8000/10 = 800 W; 3000 J in 2 s + 1000 J in 2 s: 1000 W). Momentanleistung = Leistung in one moment = derivative of the work by time, P = dW/dt; may be above or below the mean; equal only if the work runs evenly.
- Constant force and constant speed: P = F*v (from W = F*s and v = s/t), v in m/s. Same force, three times the speed: three times P. 1500 N, 20 m/s: 30 kW; 30 N, 7 m/s: 210 W. v = P/F (20 kW, 1000 N: 20 m/s); F = P/v (45 kW, 18 km/h = 5 m/s: 9000 N); s = P*t/F (600 W, 10 s, 300 N: 20 m).
- PS = old unit: 1 PS = about 735.5 W, less than a kW; 1 kW = about 1.36 PS. PS to W: times 735.5 (80 PS: 58 840 W = 59 kW; 60 PS: 44.1 kW). kW to PS: times 1.36 (100 kW: 136 PS; 90 kW: 122 PS, more than 110 PS). Compare only in the same unit.
- kWh = ENERGY, kW = Leistung. 1 kWh in 1 h: 1 kW; in 30 min: 2 kW; 0.5 kWh in 15 min (0.25 h): 2 kW.
- E = P*t: kW times hours gives kWh, minutes first : 60. 2 kW, 4 h: 8 kWh; 1 kW, 12 min: 0.2 kWh; 3 kW, 20 min: 1 kWh; 150 W, 4 h a day, 30 days: 0.15*120 = 18 kWh. 1 kWh = 1000 W*3600 s = 3.6*10^6 J; 0.5 kWh = 1 800 000 J.
- P-t diagram: area under the line = energy. 400 W for 3 s + 100 W for 5 s: 1200 + 500 = 1700 J. 250 W for 4 s + 500 W for 6 s: 4000 J.
- "Per time" for current: I = Q/t in ampere (Q in C, t in s; minutes times 60). 900 C in 3 min: 5 A; 240 C in 2 min: 2 A; 600 C in 5 min: 2 A.
### From recall (D42 10:26-12:14)
- 126 km/h, 2 s: 70 m. 12 km at 6 km/h and back at 4 km/h: 24 km/5 h = 4.8 km/h, not 5. 20 m/s = 72 km/h. s = 1/2 a t^2: t = root(2s/a); 16 m, 2 m/s2: 4 s. s = 3t^2+2t+5: v = 6t+2. v0 2 m/s, a 4, 3 s: 6 + 18 = 24 m. Highest point of a throw: v = 0, a stays -10 m/s2.
- Every 20 min double, 2 h: 2^6 (500: 32 000). 64 times, every 3 days: 18 days. Doubling time or half-life = ln2/lambda: 0.035 per year: 19.8 years; 0.25 per h: 2.77 h. Rule of thumb T2 = 0.7/p: 14 years: 5 %. 50 at 3 h, 400 at 12 h: 3 doublings in 9 h: 3 h.
- 1200 U/min: 20 Hz, omega 125.7 1/s. 12 m/s, r 24 m: omega 0.5, T 12.6 s. Clockwise, on the right of the centre: v down, a left. F_r = m v^2/r (1000 kg, 15 m/s, 45 m: 5000 N) = 4 pi^2 m r/T^2: T doubled: a quarter; T halved: a four times. omega: f = 1 Hz gives 6.28, T = 2 s or 30 U/min 3.14.
- g = F_G/m (60 N, 2.5 kg: 24). Horizontal part 100 N, 40 deg: F = 100/cos 40 = 130.5 N. Spring 250 N/m, 6 cm: 15 N. Lamp 3 kg on two cables: 14.72 N each. Ski on a slope: F_N at right angles away from the slope.
- Horse and cart: actio and reactio act on different bodies. Table AND Normalkraft in the Freikörperbild: effect of the table counted twice.
### For B87 (exercise "Find the mistake" 18-1 3/3 on D43; exam and trainer still open)
- I = Q/t: minutes to seconds is TIMES 60 (a minute has 60 s, the number gets bigger), never : 60. 24 000 C in 20 min (1200 s): 20 A; 3600 C in 2 min: 30 A; 3000 C in 10 min: 5 A.
### From the returns and recall (D42 12:26-13:07, D43 09:06-09:13: 30-1)
- Limit case shows the right function: sin 0° = 0 (Hangabtriebskraft), cos 0° = 1 (Normalkraft). F_N = 40 N, F_G = 80 N: cos a = 0.5, a = 60°. 8 kg, 25°: F_N 71.13 N. Max. Reibung on a ramp = mu m g cos a (3 kg, 15°, mu 0.5: 14.2 N).
- Sign in the middle of a rope, both halves angle a below the horizontal: 2 F sin a = m g; 4 kg, 25°: 46.4 N.
- Parallel-Komponente = the part of a force parallel to a chosen direction, e.g. along the ramp. 
- Spring: new length = empty length + F/D (15 cm, 120 N/m, 6 N: 20 cm). F over dx: slope = D, steeper = harder. 150 N/m, 8 cm: 12 N.
- Even speed on level ground: pull = Reibung. mu = F/(m g): 19.62 N, 8 kg: 0.25. 29.43 N, mu 0.1: 30 kg together, minus sledge 5 kg: child 25 kg. mu = 24/60 = 0.4, no unit.
- Moon g = 1.62: 5 kg: 8.1 N. Holding a barbell still: no Arbeit, Weg is zero. F = W/s (720 J, 4 m: 180 N). E_pot from the chosen Nullniveau (2 kg, 1 m above it: 19.62 J). Double mass, three times the height: six times E_pot.
- First Celsius scale upside down (boils at 0, freezes at 100): today 30 °C was 70. In air of 20 °C single particles are faster or slower, T is only the mean.
- Boiling point: 1 °C lower per 300 m: T = 100 - h/300. Jungfraujoch 88.5 °C, Mount Everest (8849 m) 70.5 °C; pasta takes longer. Sweat: 700 W for 1 h = 2520 kJ, : 2450 kJ/kg = 1.03 kg.
- Latente Wärme = heat taken in or given off in a Phasenübergang without a change of temperature (today mostly Umwandlungsenthalpie).
- Impuls with sign: 4 kg*2 m/s + 3 kg*(-5 m/s) = -7 kg m/s (to the left). Kick 600 N for 0.02 s on 0.4 kg: 12 N s, 30 m/s.
### From the returns and recall (D43 09:14-10:06: 28-1, 42-2, 19-1, 19-2)
- Short words of the block: Perpetuum mobile erster Art = gedachte Maschine that delivers work without energy supply, impossible after the 1. Hauptsatz. Kreisprozess = after it the Arbeitsmedium is back in the Anfangszustand; only Wärme and Arbeit are left over.
- Parallel wires F = mu_0 l I1 I2/(2 pi r) rearranged: r = mu_0 l I1 I2/(2 pi F) (times r, then : F); l = 2 pi F r/(mu_0 I1 I2) (times 2 pi r, then : (mu_0 I1 I2)). Peel off from the outside; a whole bracket in one step.
- Pressure: cm2 to m2 is : 10 000 (100*100), never : 100. 140 N on 80 cm2: 17 500 Pa; 40 N on 100 cm2: 4000 Pa; 40 N on 40 cm2: 10 000 Pa. Depth h = p/(ρ g).
- Ramp on squared paper: F_H lies on the ramp, the rest stands senkrecht to it, together F_G. F_G (0,-5), ramp 2 right 1 down: F_H (2,-1), rest (-2,-4). F_G (0,-10), 3 right 1 down: F_H (3,-1), rest (-3,-9). 50 N, cos a 0.6, mu 0.3: F_N 30 N, max. Reibung 9 N.
- Hubarbeit 30 kg, 2.5 m: 735.75 J. Even speed up a ramp: whole work - Hubarbeit = Reibungsarbeit (900 - 620 = 280 J). Force times way without friction = E_kin (12 N, 3 m: 36 J, mass not needed). Throw twice as fast: 4 times as high (h = v^2/(2g)). mgh only near the ground, because g must be constant (not for a satellite at 20 000 km). Spring 10 N, 4 cm: 250 N/m.
- 37 °C = 310.15 K, -40 °C = 233.15 K. Say it right: "Der Kaffee ist heiss und gibt Energie als Wärme ab", not "enthält viel Wärme"; temperature itself is never transferred. Bimetall: two metals expand differently, the strip bends.
### From the returns and recall (D43 10:06-11:05: 31-1, 01-1, 28-2, 20-1)
- Heizen with power P: P t = c m (T2 - T1). T2 = P t/(c m) + T1; T1 = T2 - P t/(c m) (from Q = c m (T2 - T1): T1 = T2 - Q/(c m)). Steps: : (c m), then + T1, then - Q/(c m).
- Dissipation (the block says) = Umwandlung von Arbeit in innere Energie durch Reibung, Drosselung oder Stoss; erzeugt Entropie. (I had said only "energy is scattered".) Clausius: Wärme kann nicht von selbst von einem kälteren auf einen wärmeren Körper übergehen.
- Umwandlungswärme = Wärme a substance needs for the change of Aggregatzustand (latente Wärme accepted), comes on top of c m Delta T; at melting Schmelzwärme. Ice and water together: 0 °C.
- Hydraulische Presse, order of the lines: p1 = p2; F1/A1 = F2/A2; F2 = F1*A2/A1; numbers; result. 150 N, 4 and 160 cm2: 6000 N; 2 and 78: 5850 N; 4 and 72: 2700 N. Force n times as big, way n times as small. Wrong: F1*A1 = F2*A2, A1/A2, F2 = F1 (the Druck is equal, not the Kraft).
- Mechanische Energie = Fähigkeit of a body to do mechanische Arbeit because of its Lage or Bewegung (J). Gas perfectly isolated that does Arbeit: energy comes from its innere Energie (Q = 0, Delta U = W).
- γ of liquids mostly about 1e-3 per K, metals far below, gases above. 60 l Benzin, 25 K: 1.5 l. γ = (V1 - V0)/(V0 Delta T): 4 l to 4.03 l, 15 K: 0.5e-3. Gas at equal pressure 9 l, 87 to 7 °C: 7 l. Copper pipe 6 m, 50 K, α 16.5e-6: 4.95 mm. Invar (Eisen + Nickel) about 1e-6, Al 23e-6: 1/23. Holz: across the Faser about ten times more than along it.
- Laptop: Wärmeleitung to the Luft, then the Lüfter carries it off by Wärmeströmung (Konvektion). Dust in the slits: less Luft flows, chip hotter. E_kin 16 J, 0.5 kg: 8 m/s. Impuls 80 kg, 7 m/s: 560 kg m/s; 0.4 kg needs 15 m/s for 6 kg m/s.
- Ampere is defined by e, Kelvin by k_B, mol by N_A. Candela = Lichtstärke, Lux = Beleuchtungsstärke. Spannung is no Basisgrösse.
### From the returns and recall (D43 11:05-11:59: 01-2, 04-1 Find the mistake, 04-2 Guess first)
- Units: 1 g/cm3 = 1000 kg/m3 (7.9 g/cm3 = 7900 kg/m3; 0.4 m3: m = rho V = 3160 kg). km/h to m/s: divide by 3.6 (108 km/h = 30 m/s, 60 s: 1800 m). 1 m2 = 100*100 = 10 000 cm2 (80 N on 50 cm2 = 0.005 m2: 16 000 Pa). mm to m and mA to A: divide by 1000, not by 100 (plates 8 mm, 400 V: E = U/d = 50 000 V/m; 4 mm, 500 V: 125 000 V/m; 4 V, 50 mA: 80 Ohm). 1 bar = 100 000 Pa: 350 000 Pa = 3.5 bar.
- Electrons per second = I/e: LED 20 mA / 1.60e-19 C = 1.25e17. Light 300 000 km/s: 1 Lichtjahr about 1e13 km; Sirius 8.6 years: 8.14e13 km. Paper 0.1 mm folded 15 times: 0.1 mm*2^15 = 3.28 m; doubling 10 times is about times 1000.
- Joint: Delta T = Delta l/(alpha l0), Delta l first in m. Concrete 40 m, 0.012 mm per m and K, joint 12 mm: 0.48 mm per K, 25 K. Steel 10 m, 6 mm: 50 K. gamma = 3 alpha: iron 11.8e-6 gives 35.4e-6 per K. Copper block 2000 cm3, 20 K: 1.98 cm3.
- Gas at equal pressure 100 to 200 °C: factor 473/373 = 1.27, not 2. Closed rigid can heated: pressure rises (particles faster, hit the wall more often and harder). Quecksilber melts at -39 °C, boils at 357 °C: at -50 °C fest.
- v0 = v - F t/m (12 N, 2 s, 8 kg, v = 9: 6 m/s). Impulsänderung = Fläche under the F-t line: 0 to 30 N in 2 s, then 3 s at 30 N: 30 + 90 = 120 N s. Two equal carts, opposite directions: Impulse differ in sign, sum zero.
- Heat goes from the warm hand into the cold rock, the size of the bodies does not matter. Under a hot lamp: Strahlung (warm air rises away). Thermoskanne brakes both directions: cold tea stays cold. Table legs with 1/5 of the area: 5 times the Druck.
### For B87 (exam 19/19 on D43; trainer 3 in a row still open)
- 500 kg by 12 m in 20 s: 2943 W. 15 kg by 2 m in 9 s: 32.7 W. 900 W, 27 000 J: 30 s. 250 W, 5000 J: 20 s. 1500 J in 5 s: 300 W. 2 kW for 3 min: 0.1 kWh. 1.5 kW, 2 h: 3 kWh. 2100 N at 33 m/s: 69.3 kW. 50 kW, 2000 N: 25 m/s. 150 PS: about 110 kW. 20 kg by 2 m in 4 s (98.1 W) is more than 40 kg by 2 m in 10 s (78.5 W).
### From the returns and recall (D43 12:00-12:57: 29-2 matching, recall of Druck, Schweredruck, Presse, Stoffwechsel, Wärme)
- Druck counts only the force at right angles: p = F(senkrecht)/A; the same force pushed schräg gives less Druck. 450 N on 0.15 m2: 3000 Pa; 500 N on 0.02 m2: 25 000 Pa. Water column 0.02 m2, 3 m: 60 kg. 7 m deep: 68 670 Pa; 40 cm: 3924 Pa.
- Press 3 and 90 cm2, small piston 45 cm down: the big one rises 45*3/90 = 1.5 cm. F1 = F2*A1/A2. The Flächenfaktor holds for loads in kg too.
- Oil c about 2, water 4.2 kJ/(kg K): 1 kg oil needs about half the heat for the same Delta T; c says nothing about boiling point or "enthaltene Wärme". 3 times the mass, half the Delta T: 1.5 times the heat. Melting heat loosens the particles from their places, they do not get faster.
- Kühlrippen: bigger surface, more heat given off. Doppelfenster: Luftschicht lowers Leitung. Helle, glatte Flächen reflect Wärmestrahlung.
### For B87 (trainer 3/3 on D44, block complete)
- 700 N at 10 m/s: 7 kW. 3 kW for 72 min (1.2 h): 3.6 kWh. 40 kW with 2500 N: v = P/F = 16 m/s.
### From the returns and recall (D43 12:58-13:09: 33-1 Your next line, recall of Druck, Schweredruck, Presse, Wärme)
- Smallest area: A = F/p, 2700 N at 6000 Pa: 0.45 m2. Lake twice as long, same depth: Druck at the dam stays the same. Real press gives a bit less force: Reibung of both Kolben on the Zylinderwände. 1500 W for 4 min: 360 kJ.
- Ice at 0 °C heated twice as strongly: still 0 °C, but melts faster. Temperature rises only when all ice is gone.
- Coulomb solved for r: times r^2, divide by F, root: r = √(k q Q/F).
## B88 Wirkungsgrad: Wie viel kommt nutzbar heraus? (rm-physik-physik-18-2; story done D44, exam and rest still open)
- Wirkungsgrad η (Eta) = abgegebene durch zugeführte Energie or Leistung: η = E_ab/E_zu = P_ab/P_zu. No unit (Watt cancels). 0 <= η <= 1, that is 0 to 100 %. Motor 800 W in, 720 W out: 0.9 = 90 %. 500/400 W: 80 %. Mixer 600/420 W: 70 %. Only the ratio counts, not the size: 200 to 150 W (75 %) is better than 1000 to 700 W (70 %).
- Verlustleistung = P_zu - P_ab, mostly Reibung as Wärme. Nutzen + Verlust = 100 %: η = 0.65 loses 35 %. 1500 W, η = 0.8: 300 W lost. Every real machine has Reibung, never quite 100 %.
- Backwards: P_zu = P_ab/η (divide!), E_zu = E_ab/η, P_ab = η*P_zu. Check: P_zu must be bigger than P_ab. η 0.75, 300 W out: 400 W in. η 0.6, 450 W: 750 W. η 0.25, 5000 J: 20 000 J. η 0.4 from 2000 J: 800 J.
- Lifting, three steps: W = m g h; P_ab = W/t; P_zu = P_ab/η. Kran η 0.5, 100 kg, 4 m, 10 s: 3924 J, 392.4 W, 784.8 W. Lift η 0.75, 300 kg, 6 m, 12 s: 17 658 J, 1471.5 W, 1962 W. Winde 1000 W, 50 kg, 8 m, 5 s: 784.8 W, 78.5 %.
- On household devices (Staubsauger) the maximale Leistungsaufnahme (P_zu) is given; it does not say how much is useful.
- Lamps: 60 W Glühlampe with 5 %: 3 W light; 40 W: 2 W light, 38 W Wärme. LED with 40 % needs 3/0.4 = 7.5 W for the same light.
- Ranking: Elektromotor 94 to 99 % (Bestpunkt); Generator, Wasserkraftwerk about 90 %; Diesel about 45 %; Otto (Benzin) about 35 %; Glühlampe 3 to 5 %. Diesel taking 200 kW: 90 useful, 110 lost.
- Carnot-Wirkungsgrad η_C = 1 - T_n/T_h (T_h hot, T_n cold, Kelvin; here T_n, earlier blocks T_k): Obergrenze for all Wärmekraftmaschinen, even without Reibung, always under 100 %, no unit, not for Elektromotoren. 600/300 K: 50 %. 800/320 K: 60 %. Raised by hotter steam (or colder cold side), not by better oil or more steam.
- Hot temperature: T_n/T_h = 1 - η_C, so T_h = T_n/(1 - η_C). 300 K, 0.4: 500 K. 300 K, 0.25: 400 K (dividing by 0.25 is the mistake).
- Kette: MULTIPLY the Wirkungsgrade, never add; each stage gives on only a fraction of what the one before left. The product is less than every single stage. Kraftwerk 40 %, Trafo 99 %, Trafo 95 %, Motor 90 %: about 34 %. 60 and 50 %: 30 %. Solarzelle 20, Laderegler 90, Akku 80 %: 14.4 %. Together 45 %, first 90 %: second 0.45/0.9 = 50 %.
- Over 100 %: the Energiebilanz is incomplete (a Zufluss forgotten), otherwise Energieerhaltung is violated = Perpetuum mobile erster Art. 500 W in, 550 W out: impossible unless more energy flows in.
- Wärmepumpe: Leistungszahl (COP) = abgegebene Wärme / aufgenommener Strom, typically 3 to 8, not a Wirkungsgrad. 3 kW heat with 1 kW Strom: 3; the other 2 kW come from Luft, Boden or Wasser (Umgebung), so Energieerhaltung holds. 4.5 and 2 kW: 9 kW. 10 kW with 2.5 kW: 7.5 kW from the Umgebung.
### From the returns and recall (D44 09:04-11:19: 34-2 true/false, recall)
- ε_r = F(Luft)/F(Flüssigkeit): 2.4/0.6 = 4. One charge doubled, distance times 3: force times 2/9. 5 nC and -20 nC, 5 cm: 0.36 mN. A repels B, B repels C: A repels C.
- Parallel wires: F/l = 2e-7*I1*I2/r: 20 A, 15 A, 3 cm: 2 mN/m. B of a wire = 2e-7*I/r: 8 A, 4 cm: 40 µT. Current south: field above the wire points west (north: east).
- E = F/q: 0.045 N on 3 µC: 15 000 N/C. 1200 V over 4 cm: 30 000 V/m, on 3 nC 0.09 mN. 3e13 extra Elektronen: -4.8 µC.
- Gas gets 600 J heat, ΔU 450 J: W = -150 J, the gas does work. 1000 J from 500 K to 250 K: -2 + 4 = +2 J/K. Few particles: Fluktuationen, Entropie may sink for a moment.
- Ice 0.75 kg: 250.5 kJ to melt; 835 kJ melts 2.5 kg; 0.5 kg ice to 40 °C water: 167 + 83.6 = 250.6 kJ. Evaporating needs about 6.8 times the melting heat. 11 000 m deep sea: 108 MPa.
- Plattenkondensator: field between big near plates about homogen. Feldlinien never cross, hit surfaces at 90° in the electrostatic case.
### From the returns (D44 11:19-12:11: 51-2 and 26-1 Explain, 31-2 Guess first, 41-1, 34-1 and 47-1 trainers, 45-2 rearranging, 47-2 missing word)
- Ideales Gas (words of the block): Modellgas ohne Teilchenanziehung und ohne Eigenvolumen der Teilchen. Plastische Verformung: bleibende Verformung, Hooke gilt dann nicht mehr.
- Raumausdehnungskoeffizient γ (words of the block): relative Volumenänderung pro Kelvin bei konstantem Druck, Einheit K^-1. Wärmeausdehnung: Änderung der Abmessungen eines Körpers durch Temperaturänderung.
- Water 1 kg from 10 to 100 °C and all to steam: 4.18*90 + 2257 = 2633 kJ; 1.4 kg: 3686 kJ. Evaporating takes about six times the heat of this warming. Sweat: 500 W for 3 h = 5400 kJ, with 2450 kJ/kg: 2.2 kg; Verdunsten cools strongly, so drink much in sport.
- Coil 600 turns, 10 cm, 2 A: 15.08 mT. Wire 80 µT, I x4, r x2: 160 µT. Coil 200 turns, 40 cm, 2 A, mu_r 200: 0.2513 T (without Sättigung).
- F = qE: 9 µC in 4000 N/C: 36 mN. q = F/E: 10 mN in 2000 N/C: 5 µC. E = F/|q|: 42 mN on -3 µC: 14 000 N/C.
- sin α/sin β = v1/v2 gives sin β = v2 sin α/v1. sin α/sin β = n2/n1 gives sin β = n1 sin α/n2. n2 = c/v2 gives v2 = c/n2. Take off from outside to inside what stands at the letter.
- Kern 15 mm at 1 : 100 000: atom 1500 m. Radius A 27 to A 64: factor (64/27)^(1/3) = 4/3.
- Starke Wechselwirkung: Grundkraft that binds the Quarks to Nukleonen; the Kernkraft is its Restwirkung. Quark: punktförmiger Baustein, three make a Proton or Neutron. Above Z = 82 (Blei) all Kerne instabil.
### From the returns (D44 12:12-12:45: 45-1 vector route, 05-1 and 05-3 trainers, 51-1 Hit the curve, 26-2 Explain, 49-1 Guess first)
- Isobar = bei konstantem Druck. Thermische Kontraktion = Volumenabnahme beim Abkühlen.
- Mirror, squares: comes from 5 left 1 up: goes to 5 right 1 up, alpha = tan^-1(5/1) = 79° to the Lot.
- Same times: 1 h at 110 and 1 h at 70 km/h: mean 90 km/h. From (4,5) to (10,13) m in 2 s: v = (3,4) m/s, Betrag 5 m/s.
- Find the law y = a*x^r: double x, y times 4: r = 2; times 8: r = 3; half: r = -1. a = y at x = 1. (3, 12, 27: y = 3x^2.)
- Cs-137 (30 y) after 15 y: (1/2)^0.5 = 70.7 %. C-14 85 % left: t = 5730*ln(1/0.85)/ln 2 = 1343 y. After 7 Halbwertszeiten just under 1 % is left.
### For B88 (exercise "Guess first" 3/3 and exam 19/19 on D45; trainer 3 in a row still open)
- Der Gesamtwirkungsgrad ist immer kleiner als der schlechteste einzelne. 50, 95, 80 %: 38 %. 55, 95, 40 %: 20.9 %. 40, 92, 40 %: 14.7 %.
- Motor η 0.8 lifts 200 kg 6 m in 15 s: 784.8 W useful, 981 W in. η 0.85, 680 W out: 800 W in, 120 W lost. 5000 J with η 0.35: 1750 J. Heat pump 4 kW with 1 kW Strom: Leistungszahl 4. Loss 1900 - 1140 = 760 W.
### From recall (D45 09:06-09:12)
- Carnot 500 and 300 K: 1 - 300/500 = 40 %. Atom radius 200 m: Kern 2 mm (100 000 times smaller).
### For B88 (trainer 3/3 on D45, block complete)
- Trainer: 2300 W in, 2185 W out: 115 W lost. η 0.5, 700 W out: 1400 W in. η 0.95 lifts 450 kg 8 m in 10 s: 35 316 J, 3531.6 W, P_zu = 3717.5 W.
### From the returns and recall (D45 09:36-10:30: 49-2 trainer, seven rounds)
- Leistung: 3 times the work in 6 times the time: half the power. 5400 J in 12 s: 450 W. W = P*t: 1.2 kW for 25 s = 30 000 J. P = F*v: 30 N at 7 m/s = 210 W. 1 PS = 735.5 W: 60 PS = 44.1 kW. I = Q/t: 600 C in 5 min (300 s) = 2 A.
- Mischen, same substance: masses times temperatures, divided by the whole mass. 300 g 15 °C + 200 g 65 °C: 35 °C. 300 g 10 °C + 100 g 70 °C: 25 °C (the bigger mass pulls the temperature towards itself). 200 g 80 °C + 600 g 20 °C: 35 °C. 150 g water 90 °C gives off 12 540 J: 20 K colder, 70 °C.
- 40 g need 4200 J to melt: q_S = 105 J/g. 10 g steam 100 °C in 300 g water 20 °C: (22 570 + 4180 + 25 080)/(310*4.18) = 40.0 °C (condensing heat, heat of the steam water, heat of the cold water).
- I = U/R: 1.5 kΩ at 4.5 V: 3 mA; 80 Ω at 24 V: 0.3 A. R = 12 V/0.04 A = 300 Ω (mA into A first). In Reihe 15, 45, 60 Ω at 24 V: 0.2 A. 18 Ω and unknown at 12 V, 0.25 A: 48 - 18 = 30 Ω.
- Halbwertsdicke 5 cm, 25 cm: 1/32 = 0.03125. 3.5 cm, to 1/32: 17.5 cm. Alpha 4 MeV: 24.8 mm.
### From the returns and recall (D45 10:31-11:25: 18-1 Explain, 48-1 trainer, seven rounds)
- Arbeitsgeschwindigkeit = another name for what Leistung measures: how fast work is done. PS: old unit, legally no longer valid, 1 PS ≈ 735.5 W.
- Same masses of water (20 °C, c 4.18) and alcohol (60 °C, c 2.4): mixture below 40 °C; the bigger c pulls the temperature towards itself.
- Parallel: 1/R = 1/R1 + 1/R2 + 1/R3 (each branch brings one Kehrwert). x and 3x parallel: 3x/4. 3 Ω in Reihe with (4 || 12) at 18 V: group 3 Ω, whole 6 Ω, 3 A, 9 V at the group, 0.75 A through 12 Ω. 2.2 kΩ, 5 mA: 11 V.
- R = ρ*l/A; ρ belongs only to the Material (table), not to length or thickness. Copper 0.01721, 50 m, 2.5 mm2: 0.34 Ω. Aluminium 0.0265: 150 m, 2.5 mm2: 1.59 Ω; lamp 80 m away, 5 mm2: there and back = 160 m, 0.85 Ω. l = R*A/ρ: Konstantan 0.5, 0.5 mm2, 20 Ω: 20 m. Length x3, area x2: 8 -> 12 Ω; half length, area x4: 40 -> 5 Ω.
- F = I*l*B: only the piece in the field counts (5 A, 6 cm, 0.2 T: 60 mN). I x4, l halved: F x2. No current: copper wire stays quiet also at a stronger magnet. Glühbirne uses the Wärmewirkung, not the force on a Leiter. Next to a wire B ~ I/r: I x3, r x2: 40 -> 60 µT.
- Waves: add with sign (+4 and -7 mm: -3 mm). Tal on Tal = konstruktiv. Equal waves in Gleichtakt together 9 mm: 4.5 mm each. Cancel light 640 nm: smallest Gangunterschied 320 nm. λ 2 cm, 21 and 28 cm: 3.5 λ, Minimum. Two slits with filters perpendicular to each other: bright, but no stripes.
- Slanted field line on metal is impossible: the field would have a part along the surface and move the charges.
- Beta-minus: Z 88, A 206 -> 89, 206. Daughter of Alpha 60/168: mother 62/172. 88/230 -> 86/226: 1 Alpha, 0 Beta.
### From the returns and recall (D45 11:25-12:22: 46-1, 13-1 Guess first; 50-2, 46-2 rearranging; five recall rounds, one of 2 questions)
- Two equal waves of 8 cm: 150° apart: 16*cos 75° = 4.1 cm; 100°: 10.3 cm; 7 cm each at 120°: 7 cm. 0° strengthens fully, 180° cancels (headphones against noise).
- Rearranging with an exponent: N = N0*b^(t/T): divide by N0, ln, times T, divide by ln(N/N0): T = t*ln b/ln(N/N0). N = N0*e^(λt): divide by N0, ln, divide by λ: t = ln(N/N0)/λ.
- Double slit, x = (k + 1/2)*λ*l/d: λ = x*d/((k + 1/2)*l); k = x*d/(λ*l) - 1/2 (times d, divide by λl, then minus 1/2).
- F = m*Δv/Δt, km/h into m/s first: belt, 55 kg, 36 km/h, 0.2 s: 2750 N (braking twice as long = half the force: belt, airbag, Knautschzone). 1400 kg, 0 to 50 km/h in 5 s: 3890 N. 1500 kg, 0 to 80 km/h in 6 s: 5560 N.
- Long coil: I = B*l/(µ0*n): 3 mT, 500 turns, 25 cm: 1.2 A. Diamond: n = 3/1.24 = 2.42. Air to water 50°: 35.2°. Laser 35° to the glass surface = 55° to the Lot: 33.1°. 90° to the surface: straight on, no Knick.
## B89 Leistung an einem Widerstand: P = U·I und seine Geschwister (rm-physik-physik-40-1; story done D46 10:17, exam open)
- Elektrische Leistung = umgesetzte Energie pro Zeit: P = W/t. Unit Watt: 1 W = 1 V*A = 1 J/s, so 1 Ws = 1 J. Minutes into seconds: 600 J in 5 min = 2 W. Same socket 230 V: Wasserkocher 2000 J each second, LED 10 J.
- P = U*I holds ALWAYS (Gleichstrom), also for a motor. P = I^2*R and P = U^2/R come from putting in U = R*I (or I = U/R): only at the ohmscher Widerstand; there all three give the same power. An Elektromotor is not ohmsch: use P = U*I.
- Which one: U and I known: U*I; I and R: I^2*R (only the current is squared); U and R: U^2/R. Picture: P is the area of the rectangle with sides I and U.
- Examples: 12 V 2 A = 24 W; 24 V 3 A = 72 W; 230 V 6 A = 1380 W; 48 V 250 mA (0.25 A) = 12 W. 0.4 A, 50 Ω: 8 W; 3 A, 5 Ω: 45 W; 1.5 A, 40 Ω: 90 W. 529 Ω at 230 V: 100 W; 8 Ω at 12 V: 18 W; 50 Ω at 20 V: 8 W; 200 Ω at 230 V: 264.5 W.
- Fixed R: P ~ U^2 and P ~ I^2. n times the voltage (or current) = n^2 times the power. Double: 4 times (10 Ω: 6 V 3.6 W, 12 V 14.4 W); half: a quarter (60 -> 15 W); 9 times the power: only 3 times the voltage.
- Comparing two resistors: same current: P ~ R (4 Ω 6 W, 10 Ω 15 W; three times R = three times P). Same voltage: P ~ 1/R (20 Ω 30 W, 60 Ω 10 W; five times R = P/5).
- Backwards: I = P/U, U = P/I, then R = U/I. 230 V 1150 W: 5 A, 46 Ω (check 230^2/46 = 1150). 60 W, 2.5 A: 24 V. 230 V 920 W: 4 A, 57.5 Ω. Directly: R = U^2/P.
- With the root: I^2 = P/R, I = root(P/R): 90 W, 10 Ω: 3 A; 40 W, 10 Ω: 2 A (4 is only I^2, typical mistake: root forgotten). U = root(P*R): 20 W, 5 Ω: 10 V.
- Typenschild: the power written there = Nennleistung. The power really taken up can differ clearly. Lamp: means the electrical power taken up. Motor: means the mechanical power given off, so a 500 W motor takes MORE than 500 W (losses on top). Lamp 6 V 12 W: R = 36/12 = 3 Ω in operation, I = 2 A.
- Other voltage: R stays, P does not. First R = U^2/P from the plate, then the new P. 230 V 1000 W: 52.9 Ω; at 115 V 250 W; at 460 V 4000 W (if it does not burn out). 230 V 1150 W: 46 Ω; at 115 V 287.5 W, a quarter, not half.
- Cost: W = P*t; 1 kWh = 1000 W during one hour; kWh times price. 150 W, 4 h a day: 0.6 kWh, year 219 kWh, at 0.30 Fr. 65.70 Fr. 2000 W, 3 h: 6 kWh, 1.80 Fr. 60 W, 30 days of 5 h: 9 kWh, 2.70 Fr. 40 W TV: 1 kWh after 25 h (t = W/P = 1000 Wh/40 W).
### From recall (D46 09:09-09:44)
- Ra-226 (88) Alpha: 222, Z 86 Radon, N 136 (two fewer). Daughter of U-238 is another element because it has fewer Protonen. Pb-206 (82) after Alpha: mother Polonium-210 (84). U-235 -> Pb-207: 28/4 = 7 Alpha.
- I = F/(l*B): 30 mN, 20 cm, 50 mT: 3 A. Frame with n turns: n = F/(I*b*B): 0.24 N, 0.5 A, 6 cm, 0.2 T: 40. 1 T = 1 V*s/m2; 1 T*A*m = 1 N.
- The Halbwertszeit depends only on the Nuklid (its fingerprint). T 8 days, 20 days: 0.5^2.5 = 17.7 % left. T 2 h and 3 h after 6 h: 1/8 and 1/4, twice as many.
- Red of a T-shirt = Farbstoff, no Interferenz; soap skin, oil film and air gap: two reflected Teilwellen.
### From the returns (D46 10:19-11:08: 43-1 Guess first, 18-2 and 47-1 Explain, 21-1 and 04-3 Find the mistake, 17-1 Your next line, 05-2 vector route, 02-1 trainer)
- lambda = c/f: microwave 2.45 GHz: 12.2 cm. High frequency = short wave; obstacles disturb mainly waves that are shorter than the obstacle. In one Periode the wave runs exactly one Wellenlänge: 6 m, 2 s: 10.8 km/h; 12 m, 2.8 s: 15.4 km/h.
- Leistungszahl (COP) = Kennzahl of a Wärmepumpe, typically 3 to 8, it also uses Umgebungswärme. Zugeführte Leistung P_zu = power a device takes up, e.g. the electrical power of a motor.
- Auftrieb: density of the LIQUID, not of the body (typical wrong line): body 2000 kg/m3, 0.07 m3 in water, g 10: 700 N (not 1400); 0.03 m3: 300 N; body 600 kg/m3, 0.06 m3: 600 N.
- m g h = 1/2 m v^2: divide by m, times 2, root (only the positive one): v = sqrt(2 g h).
- Mean a = Δv/Δt by components; Δv = v2 - v1, tip minus tip. v1 (0,4), v2 (2,-1), 2 s: Δv (2,-5), a (1,-2.5) m/s2. v1 (3,0), v2 (-4,3): Δv (-7,3), a (-3.5,1.5). v1 (2,3), v2 (-2,2): Δv (-4,-1), a (-2,-0.5). a points in the direction of the change, not of travel.
- 5 e^(6x) = 40: e^(6x) = 8, 6x = ln 8, x = ln(8)/6: divide the whole ln, not the number inside. ln 20 - ln 4 = ln 5 (not ln 16); ln 5 + ln 8 = ln 40 (not ln 13).
- 144 km/h = 40 m/s; 3 km2 = 3 000 000 m2; 385 m in 55 s: 7 m/s = 25.2 km/h.
- Nukleon = Sammelname for Proton and Neutron. Proton = Kernbaustein with charge +e and mass 1.673*10^-27 kg.
### From the returns (D46 11:09-12:00: 02-2 and 45-2 Explain, 03-1 and 21-2 trainer, 22-1 derivation, 28-3 and 23-1 Guess first)
- Führende Nullen = zeros before the first non-zero digit, never signifikant. Rundestelle = last digit still given after rounding.
- Fermi: 44 weeks*4 days*9 h, 1 h each = 1584 tunings a year. Bounds: 3.2 million households, every 40th to every 20th, 400 a year per tuner: 200 to 400 tuners. 8 million people, 2 per household, every 10th, 1000 a year: 400 tuners.
- Satellite speed, order: m v^2/r = G M m/r^2; divide by m (satellite): v^2/r = GM/r^2; times r: v^2 = GM/r; root. Wrong lines: satellite mass left under the root; GM/r without root; v^2 = GM/r^3 (times r takes one r away below). Nearer = faster.
- Petrol engine 450 kJ/s in, 80 % lost: 90 kW. Carnot: 100/20 °C: 1 - 293/373 = 21.4 %; 600/40 °C: 1 - 313/873 = 64.1 %. Even a perfect machine cannot turn all heat into work.
- Floating: boat 550 kg in 1100 kg/m3: 500 dm3 displaced. Block 50 dm3 at 200 kg/m3: 10 dm3 under, F_A 98.1 N. Raft 0.8 m3, 60 kg: 740 kg load.
- Totalreflexion = complete reflection at the boundary when no refracted ray is possible any more. Brechungswinkel = angle between refracted ray and Einfallslot.
- Kepler 3 with the Earth: T in years = (distance in Earth distances)^1.5: Saturn 9.54: 29.5 years; Neptun 30.1: 165 years. Further out: longer way and slower.
### For B89 (exercise "Guess first" 40-1 3/3 and exam 19/19 on D47; trainer 3 in a row still open)
- Heizgerät at another voltage, same R: P2 = U2^2/(U1^2/P1): 230 V 2000 W at 120 V: 544.4 W; 230 V 500 W at 120 V: 136.1 W. Half the voltage means also half the current, together a quarter of the power.
- Cost of a year: 8 W, 5 h a day: 8*5*365 = 14.6 kWh, at 0.25 Fr. 3.65 Fr. Time counts just as much as power: small devices running all the time cost a lot.
- Exam: 230 V 2300 W: I 10 A, R 23 Ω. 9 Ω at 6 V: 4 W. 7 V 4 A: 28 W. Lamp 12 V 24 W: 6 Ω. 6 V 3 W: 12 Ω. 0.2 A, 150 Ω: 6 W. 80 W, 20 Ω: 2 A. 4 Ω, 12 V: 36 W. Three times the voltage: 9 times the power.
### From the returns and recall (D46 12:00-12:09: 23-2 derivation; D47 09:07-09:18)
- Kepler 3, order again: m w^2 r = GMm/r^2; w = 2 pi/T; put in and divide by m; times T^2 and r^2; T^2/r^3 = 4 pi^2/(GM). One turn is the angle 2 pi in the time T; 2 pi gets squared too.
- Compare motors by the ratio, not by watts: 150/200 = 75 % beats 700/1000 = 70 %. Loss = 100 % - η (65 %: 35 %). Wärmepumpe 10 kW heat, 2.5 kW electricity: 7.5 kW from the surroundings.
### From the returns and recall (D47 09:43-10:39: 3 recall rounds, 28-1 Guess first, 34-2 Explain, 36-1 trainer, 35-1 Find the mistake, 28-2 rearranging, 27-1 derivation)
- Petrol engine: 500 kJ/s in, 60 % lost: 200 kW; 800, 75 % lost: 200 kW; 450, 65 % lost: 157.5, rounded 158 kW. Most of the fuel's heat only warms the surroundings.
- Words of the block: Feldlinie = Modelllinie, deren Tangente die Kraftrichtung auf eine positive Ladung zeigt. Plattenkondensator = zwei geladene Platten, dazwischen näherungsweise ein homogenes Feld.
- W = QU: 15 C, 8 V: 120 J. 18 V, 1 A, 40 s: Q 40 C, W 720 J. 200 W, 10 h: 2 kWh.
- mm to m: divide by 1000 (not 100). 8 mm, 500 V: 62 500 V/m; 4 mm, 400 V and 8 mm, 800 V: 100 000 V/m.
- Rearranging η = 1 - T1/T2: minus 1, times (-T2): T1 = T2(1 - η); then divide by (1 - η): T2 = T1/(1 - η). W = (1 - T1/T2)Q: divide by Q first, then the same: T1 = T2(1 - W/Q).
- Mixing water, order: c m1(ϑ1 - ϑM) = c m2(ϑM - ϑ2); divide by c, put in numbers; multiply out; all ϑM on one side (the masses are ADDED); divide. 100 g 56 °C + 300 g 16 °C: 26 °C. 400 g 79 °C + 100 g 9 °C: 65 °C. 200 g 71 °C + 300 g 21 °C: 41 °C. Nearer to the bigger amount. Wrong lines: simple mean (only equal masses); ϑM - ϑ1 for the warm water (it cools: ϑ1 - ϑM); subtracting the masses.
### From the returns (D47 10:40-11:32: 06-1, 06-2, 37-2 Draw the derivative, 14-1 and 24-1 Explain, 03-2 trainer, 05-4 Guess first, 37-1 area fields, 09-2 curve)
- Slope chain: slope of s-t = v, slope of v-t = a, slope of Q-t = I. s-t parabola getting flatter: v-t falling straight line, a constant (braking to a stop). v constant: a = 0, not Stillstand. Q stays the same: no current; Q falls: I negative (2 C to 0 in 2 s: -1 A).
- Backwards with areas: area under a-t = change of v, Dv = a*Dt. From rest, 2 s each with a = 3, -3, -1: v = 6, 0, -2 m/s. Area under I-t = Ladung, 1 A*s = 1 C: 6 A for 5 s, then to 0 in 2 s: 30 + 6 = 36 C; 10 A for 4 s, then to 0 in 1 s: 40 + 5 = 45 C.
- Words: v1, v2 before the Stoss, u1, u2 after; u without index = common speed after a vollständig unelastischer Stoss. Abgeschlossenes System = no outer forces that change the Gesamtimpuls. T ~ mean Ekin: read "proportional zu", double the mean Bewegungsenergie = double T. Temperaturdifferenz: same number in K and °C, mostly given in K.
- s = a*t^2 from rest: v = 2 a t: 2.5 t^2 at 5 s: 25 m/s; 3 t^2 at 6 s: 36; 4 t^2 at 4 s: 32. At the end twice as fast as the average.
- Rounding of products: 2.7 cm x 15.9 cm = 43 cm2; U with r = 98.4 cm: 618 cm.
- Density = slope of the m-V line: 28 g/4 cm3 = 7 g/cm3. Only a density smaller than water (1 g/cm3) floats.
### For B89 (trainer 3/3 on D48, block complete)
- 30 Ω, 1 A: I^2*R = 30 W. 18 Ω at 12 V: 144/18 = 8 W. Lamp 24 V, 48 W: R = U^2/P = 12 Ω in operation, I = P/U = 2 A.
## B90 Leistung in Reihen- und Parallelschaltung (rm-physik-physik-40-2; story D48)
- Reihe: only one way, so the Stromstärke I is the same everywhere; the voltages add up, the bigger resistor gets the bigger voltage. Steps: R_ges = R1 + R2, then I = U/R_ges, then for each P = I^2*R or P_n = U_n*I_n (voltage over exactly this part times current through exactly this part; never the total voltage).
- 100 Ω + 200 Ω at 12 V: 0.04 A, 4 V and 8 V, 0.16 W and 0.32 W. 10 + 30 Ω at 20 V: 0.5 A, the 30 Ω 7.5 W. 12 V, 0.5 A, 3 V over one: 1.5 W (not 6).
- Gesamtleistung = sum of the single powers, ALWAYS (series or parallel). Check: U_ges*I or U_ges^2/R_ges. 24 V, 0.5 A = 12 W, two take 3 and 4 W: the third 5 W.
- Current from the total power (series): I = root(P_ges/(R1 + R2)). 40 W, 10 Ω: 2 A; 80 W, 5 + 15 Ω: 2 A. Do not forget the root.
- Who takes most: Reihe: same I, P = I^2*R, P ~ R: the BIGGEST resistor (10 Ω 4 W -> 25 Ω 10 W). Parallel: same U, P = U^2/R, P ~ 1/R: the SMALLEST resistor (5 Ω 40 W: U^2 = P*R = 200, 8 Ω 25 W). 20 and 80 Ω: in series the 80, parallel the 20.
- Parallel: each branch has the full voltage. I = U/R in each branch, the smaller resistor carries more current, total current = sum. 6 and 12 Ω at 12 V: 24 W + 12 W = 36 W. 15 and 45 Ω at 30 V: the 45 Ω 20 W. 10 and 20 Ω at 20 V: 2 + 1 = 3 A.
- R_ges parallel = R1*R2/(R1 + R2) (product over sum), always smaller than the smallest single one. Or 1/R_ges = 1/R1 + 1/R2, common denominator, and turn it over at the end (20 and 5 Ω: 5/20 = 1/4, so 4 Ω). 6 and 12: 4 Ω, 144/4 = 36 W. 12 and 4: 3 Ω. 30 and 60 at 40 V: 20 Ω, 80 W.
- Two equal R at the same U: parallel 2U^2/R, series U^2/(2R): parallel is 4 times series. 2 x 10 Ω at 20 V: 20 W and 80 W. Parallel 40 W -> series 10 W; series 15 W -> parallel 60 W. 2 x 20 Ω in series at 40 V: 40 W (parallel 160 W).
- Lichterkette: equal lamps in series share the voltage equally. 20 lamps at 230 V: 11.5 V each, at 0.2 A 2.3 W each, together 46 W. 25 lamps, 0.25 A: 9.2 V, 2.3 W. One burns out: the only way is broken, no current, all go out.
- At home all devices are parallel: each has the full Netzspannung, each can be switched off alone; the toaster does not change the lamp.
### From the returns and recall (D47 11:33-11:51, D48 09:05-09:41)
- Welle = swinging particles make their neighbours swing too, the Störung spreads. Schwingungsrichtung = direction in which the single particles move; Ausbreitungsrichtung = direction of the whole wave. P-Welle longitudinal, always first; S-Welle transversal (Scherwelle).
- Glider 0.75 N, 1.5 m/s2: at 3 N 6 m/s2. 15 kg on the Moon (g 1.62): 24.3 N.
- A = pi*r^2 needs the radius = half the Durchmesser: 0.4 mm: 0.04 pi mm2; 1.2 mm: 0.36 pi; 1 mm: 0.25 pi.
- Motor η 0.8 lifts 200 kg by 6 m in 15 s: 784.8 W out, 981 W in. 1500 W at 0.8: 300 W lost. 600 in, 420 out: 70 %.
- Volumenarbeit W = p*ΔV, ΔV = V2 - V1; Pa*m3 = J, Pa*m2 = N (a force). 250 kPa, 6 L: 1500 J. 2 bar, 3 to 7 L: 800 J. 40 cm2 piston, 2 bar, 15 cm: 0.0006 m3, 120 J. 300 kPa, 900 J: 3 L. Work = area under the p-V line: falling 500 to 100 kPa over 3 L: 300 + 600 = 900 J; 200 kPa 1 to 4 L, then to 0 at 6 L: 800 J. Compressing 5 to 2 L: ΔV = -3 L, work is done ON the gas. Umlauf: out 400 kPa, back 150 kPa, 3 L: 1200 - 450 = 750 J Nutzarbeit.
- B90, card "Remember": Reihe: R_ges = R1 + R2 + ..., U_ges = U1 + U2 + ...; Parallel: 1/R_ges = 1/R1 + 1/R2 + ..., I_ges = I1 + I2 + ...; both: P_ges = P1 + P2 + ... = U_ges*I_ges.
### From the returns (D48 10:18-11:09: 38-2, 24-2, 32-1, 13-2, 50-1, 32-2, 07-2)
- Parallel, Ersatzwiderstand: 12 and 24 Ω: 8 Ω; 60 and 30 Ω: 20 Ω; 90 and 45 Ω: 30 Ω. Always smaller than the smallest single one.
- Heissleiter (NTC) = Halbleiterwiderstand whose Widerstand sinks when the temperature rises. Gefühlte Temperatur = subjektives Wärmeempfinden (Feuchte, Wind, Sonne, Kleidung, Aktivität).
- Mixing, rearranged: c1 m1 (T1 - T) = Q: T1 = Q/(c1 m1) + T. m1(T1 - T) = m2(T - T2): T1 = m2(T - T2)/m1 + T; T2 = m1(T - T1)/m2 + T (divide by m2, minus T, times -1). Work from the outside to the inside: plus is undone with minus, times with divided by.
- Ice of 0 °C melts completely in warm water, derivation: Q_ab = m_W c (θ_W - θ_M); Q_zu = m_E q_S + m_E c θ_M (melt AND warm the Schmelzwasser from 0 °C); set equal and multiply out; all θ_M on one side: (m_E + m_W) c θ_M = m_W c θ_W - m_E q_S; so θ_M = (m_W c θ_W - m_E q_S)/((m_E + m_W) c). Mistakes: forgetting m_E q_S (mixture too warm), forgetting to warm the Schmelzwasser, + instead of - in front of m_E q_S.
- Circle: v = 2pi r/T (20 m, 2 s: 20pi m/s). a_r = v^2/r, square v: 7 m/s, 2 m: 24.5 m/s2; 11 m/s, 4 m: 30.25 m/s2.
- Line through (0|5) and (3|2): Steigung -1. Fixed distance (inverse): 20 km/h 6 h, 40 km/h 3 h. y = a x^-2, x times 4: y times 1/16.
- Way = area under the v-t graph: rectangle v0*t plus triangle 1/2 a t^2. 2 m/s, 3 m/s2, 6 s: 12 + 54 = 66 m. 8 m/s, 1 m/s2, 2 s: 16 + 2 = 18 m. Bike up to 8 m/s in 4 s, 3 s steady, stops in 3 s: 16 + 24 + 12 = 52 m.
### From the returns (D48 11:10-11:27: 08-1 Explain, 27-2 derivation)
- Bahngeschwindigkeit v = Geschwindigkeit entlang der Kreisbahn, v = 2pi r/T = omega*r, points tangential (always say the direction too). Umlaufdauer T = time for one full turn, unit s.
- Mischtemperatur ice (0 °C) in warm water, letters T and L_s: T_m = (m_W c T_W - m_E L_s)/((m_E + m_W) c). When m_E L_s is brought to the other side its sign changes. Das Schmelzen costs much heat without the temperature rising.
### For B90 (exercise "Guess first" 40-2 3/3 and exam 19/19 on D49; trainer 3 in a row still open)
- Reihe, power of the first: 20 + 20 Ω at 12 V: 0.3 A, 1.8 W. 40 + 80 Ω at 12 V: 0.1 A, the 40 Ω 0.4 W. 40 + 20 Ω at 230 V: 3.83 A, the 40 Ω 587.78 W. 2 + 20 Ω at 66 V: 3 A, 18 W and 180 W.
- 4 and 8 Ω at 24 V: parallel 144 + 72 = 216 W, series 2 A, 48 W, the 8 Ω 32 W. 3 and 4 Ω parallel at 18 V: 108 + 81 = 189 W.
- R1 = 2 R2: in Reihe P1:P2 = 2:1, parallel 1:2. 16 lamps in series at 230 V, 0.1 A: 14.375 V, 1.4375 W each.
### From recall (D49 09:08-09:19)
- Heizgerät 230 V/1150 W: R = 46 Ω stays; at 115 V a quarter, 287.5 W (not half). U = P/I: 60 W, 2.5 A: 24 V. 600 J in 5 min: 2 W (minutes into seconds). 230 V, 6 A: 1380 W. 48 V, 250 mA = 0.25 A: 12 W. 40 W at 10 Ω: P/R = 4 is I^2, I = 2 A.
- Ein Watt = ein Joule pro Sekunde, so 1 Wattsekunde = 1 J. System without exchange of particles, work, heat: isoliert, Q and W null.
### For B90 (trainer 3/3 on D49, block complete)
- Reihe, I given: P1 = I^2*R1 (1 A, 13 Ω: 13 W; the 9 Ω does not matter). Parallel 2 and 6 Ω at 6 V: 18 + 6 = 24 W. Two 3 Ω at 24 V: Reihe 576/6 = 96 W, parallel 2*192 = 384 W (4 times as much).
### From the returns (D49 09:46-10:18: 18-1 Area fields, 42-1 Guess first, 40-1 Explain, 07-1 Hit the curve, 42-2 trainer)
- P-t diagram: area = energy, W = P*t. 400 W for 1 s + 300 W for 3 s: 1300 J. 100 W 4 s + 500 W 3 s: 1900 J. 600 W 4 s + 200 W 3 s: 3000 J.
- F = I*l*B, perpendicular: 30 A, 35 cm, 0.8 T: 8.4 N; 10 A, 50 cm, 0.2 T: 1 N; 6 A, 15 cm, 0.8 T: 0.72 N. A single loop is weak, so a motor has hundreds of Windungen.
- Nennleistung = power written on the device; can differ clearly from the real power. P = I^2 R: power at a resistor when current and resistance are known.
- s(t) = s0 + v*t from two points: 13 m at 2 s, 16 m at 4 s: v = 3/2 = 1.5 m/s, back to t = 0: s0 = 10 m. Falling line = v negative = moving back (25 m to 15 m in 10 s: -1 m/s).
- Parallele Leiter: 3 A, 2 A, 4 m: 0.3 µN/m. 18 A, 3 A, 6 cm, 2 m long: 360 µN. 560 µN/m, 1 cm, 14 A: I2 = 2 A.
