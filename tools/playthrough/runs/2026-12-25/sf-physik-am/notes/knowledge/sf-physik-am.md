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
