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
