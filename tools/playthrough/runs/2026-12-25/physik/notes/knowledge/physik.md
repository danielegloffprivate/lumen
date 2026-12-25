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
