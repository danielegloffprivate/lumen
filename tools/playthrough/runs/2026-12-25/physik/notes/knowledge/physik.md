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
