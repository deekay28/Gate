/* Shortcut tricks for recurring Engineering Mathematics patterns (GATE CS). */
window.GM = window.GM || {};
GM.tricks = GM.tricks || {};
Object.assign(GM.tricks, (() => { const R = String.raw; return {

'em-prop': {
  spot: 'Which formula is a tautology / contradiction / equivalent to another; valid argument; CNF.',
  trick: [
    'To test a **tautology**, try to make it false. An implication $P \\to Q$ is false only when $P = T, Q = F$. Force that and see if you reach a contradiction. One row of work instead of a full truth table.',
    'Rewrite implications: $P \\to Q \\equiv \\neg P \\lor Q \\equiv \\neg Q \\to \\neg P$ (contrapositive). The converse $Q \\to P$ is **not** equivalent.',
    'Key laws: $(P \\to Q) \\land (P \\to R) \\equiv P \\to (Q \\land R)$; $(P \\to R) \\land (Q \\to R) \\equiv (P \\lor Q) \\to R$; $P \\to (Q \\to R) \\equiv (P \\land Q) \\to R$.',
    'For "equivalent to" MCQs, plug in 2–3 truth assignments and eliminate options that disagree.',
    'Count functions: there are $2^{2^n}$ Boolean functions of $n$ variables.'
  ],
  ex: { q: R`Is $((p \to q) \land \neg q) \to \neg p$ a tautology?`, a: R`To be false: $\neg p = F$ (so $p = T$) and $(p \to q) \land \neg q = T$ (so $q = F$ and $p \to q = T$). But $p = T, q = F$ makes $p \to q = F$. Contradiction → **tautology** (modus tollens).` },
  trap: 'Treating $P \\to Q$ as equivalent to its converse $Q \\to P$.'
},
'em-fol': {
  spot: 'Translate an English sentence into predicate logic, or pick the valid/invalid quantified formula.',
  trick: [
    '"All A are B": $\\forall x (A(x) \\to B(x))$ — with $\\to$. "Some A are B": $\\exists x (A(x) \\land B(x))$ — with $\\land$. Mixing these is the No. 1 GATE trap.',
    'Negation: $\\neg \\forall x\\, P \\equiv \\exists x\\, \\neg P$ and $\\neg \\exists x\\, P \\equiv \\forall x\\, \\neg P$. Push the $\\neg$ inside, flipping each quantifier.',
    '$\\exists x \\forall y\\, P \\to \\forall y \\exists x\\, P$ is valid, the reverse is not. "$\\forall$ distributes over $\\land$", "$\\exists$ distributes over $\\lor$" — not the other way.',
    '"Only A are B" = "All B are A". "No A is B" = $\\forall x (A(x) \\to \\neg B(x))$.',
    'Check each option on a tiny domain of 2 elements to find counterexamples.'
  ],
  ex: { q: R`"Not every graph is connected" equals?`, a: R`$\neg \forall x (G(x) \to C(x)) \equiv \exists x\, \neg(\neg G(x) \lor C(x)) \equiv \mathbf{\exists x (G(x) \land \neg C(x))}$.` },
  trap: 'Writing $\\forall x (A(x) \\land B(x))$ for "All A are B" — that says everything is both A and B.'
},
'em-sets': {
  spot: 'Count relations/functions of a type, check reflexive/symmetric/transitive, power sets, countability.',
  trick: [
    'On a set of size $n$ ($n^2$ ordered pairs): relations $2^{n^2}$; reflexive $2^{n^2 - n}$; symmetric $2^{n(n+1)/2}$; reflexive and symmetric $2^{n(n-1)/2}$; antisymmetric $2^n \\cdot 3^{n(n-1)/2}$.',
    'Functions $A \\to B$ with $|A| = m$, $|B| = n$: all $n^m$; one-to-one $\\frac{n!}{(n-m)!}$; onto $\\sum_{k=0}^{n} (-1)^k \\binom{n}{k}(n-k)^m$.',
    'Equivalence relations on $n$ elements = number of partitions = Bell number: $B_1..B_5 = 1, 2, 5, 15, 52$.',
    'Countable: $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}$, finite strings over a finite alphabet, all programs. Uncountable: $\\mathbb{R}$, power set of $\\mathbb{N}$, all functions $\\mathbb{N} \\to \\{0,1\\}$, all languages.',
    'To test a property, look for the smallest counterexample: an empty relation is symmetric and transitive but not reflexive.'
  ],
  ex: { q: R`How many onto functions from a 4-element set to a 2-element set?`, a: R`All functions $2^4 = 16$, minus the 2 constant ones → **14**.` },
  trap: 'Forgetting that the empty relation is vacuously symmetric, antisymmetric and transitive.'
},
'em-poset': {
  spot: 'Hasse diagrams, is it a lattice, LUB/GLB, complemented or distributive lattices, divisibility posets.',
  trick: [
    'Lattice = every **pair** has a unique LUB (join) and GLB (meet). Look for two elements with two incomparable minimal upper bounds — that kills it.',
    'Divisibility poset on divisors of $n$: join = LCM, meet = GCD. It is always a distributive lattice. It is **complemented** iff $n$ is square-free.',
    'Non-distributive iff it contains the diamond $M_3$ or the pentagon $N_5$ as a sublattice.',
    'Hasse diagram: draw only immediate covers, no transitive edges, no loops.'
  ],
  ex: { q: R`Is the divisor lattice of 30 complemented? Of 12?`, a: R`$30 = 2 \cdot 3 \cdot 5$ is square-free → **yes**. $12 = 2^2 \cdot 3$: a complement $x$ of 2 needs $\gcd(2, x) = 1$ and $\text{lcm}(2, x) = 12$, so $x$ must be odd and divisible by 4 — impossible → **no**.` },
  trap: 'Calling a poset a lattice after checking only a few pairs.'
},
'em-group': {
  spot: 'Is (S, *) a group/monoid? Order of an element, generators of $\\mathbb{Z}_n$, subgroups, modular arithmetic.',
  trick: [
    'Check in order: **closure, associativity, identity, inverses**. Usually one fails on a small example.',
    'Lagrange: the order of a subgroup (and of any element) divides the order of the group. A group of prime order is cyclic.',
    '$(\\mathbb{Z}_n, +)$: element $k$ has order $\\frac{n}{\\gcd(k,n)}$; the generators are the $\\varphi(n)$ numbers coprime to $n$.',
    '$(\\mathbb{Z}_n^{*}, \\times)$ (units mod $n$) has $\\varphi(n)$ elements. Fermat: $a^{p-1} \\equiv 1 \\pmod p$.',
    'Every group of order ≤ 5 is abelian. Number of abelian groups of order $p^k$ = number of partitions of $k$.'
  ],
  ex: { q: R`Order of 4 in $(\mathbb{Z}_{10}, +)$?`, a: R`$\frac{10}{\gcd(4,10)} = \frac{10}{2} = \mathbf{5}$ (4, 8, 2, 6, 0).` },
  trap: 'Assuming the identity is 0 or 1 — find it from the operation (e.g. for $a * b = a + b - 2$ the identity is 2).'
},
'em-graph': {
  spot: 'Degrees and edges, planar graphs (faces), chromatic number, matching, Euler/Hamilton paths, counting trees.',
  trick: [
    'Handshake: $\\sum \\deg = 2E$, so the number of odd-degree vertices is even.',
    'Planar connected: $V - E + F = 2$; $E \\le 3V - 6$; without triangles $E \\le 2V - 4$. So $K_5$ ($E = 10 > 9$) and $K_{3,3}$ are non-planar.',
    'Euler circuit iff connected and **all degrees even**; Euler path iff exactly 0 or 2 odd vertices.',
    'Chromatic number: $\\chi = 2$ iff bipartite (no odd cycle); odd cycle → 3; $K_n$ → $n$; planar → ≤ 4; a tree → 2.',
    'Labelled spanning trees of $K_n$: $n^{n-2}$ (Cayley). A tree with $n$ vertices has $n - 1$ edges.',
    'Max edges in a simple graph: $\\binom{n}{2}$; disconnected maximum: $\\binom{n-1}{2}$.'
  ],
  ex: { q: R`A connected planar graph has 10 vertices, each of degree 3. Faces?`, a: R`$E = \frac{10 \times 3}{2} = 15$, so $F = 2 - V + E = 2 - 10 + 15 = \mathbf{7}$.` },
  trap: 'Using $E \\le 3V - 6$ to prove a graph **is** planar. It is only a necessary condition.'
},
'em-comb': {
  spot: 'Counting strings/arrangements, recurrences (binary strings without "00"), generating functions, lattice paths, derangements.',
  trick: [
    'Strings of length $n$ with no two consecutive 0s: $a_n = a_{n-1} + a_{n-2}$ (Fibonacci, $a_1 = 2, a_2 = 3$).',
    'Solve $a_n = c_1 a_{n-1} + c_2 a_{n-2}$ via the characteristic equation $r^2 = c_1 r + c_2$. Repeated root $r$: $(A + Bn)r^n$.',
    'Non-negative integer solutions of $x_1 + \\dots + x_k = n$: $\\binom{n + k - 1}{k - 1}$ (stars and bars).',
    'Lattice paths from $(0,0)$ to $(m, n)$: $\\binom{m+n}{m}$. Avoiding a point/edge: total − paths through it.',
    'Derangements $D_n = n!\\left(1 - \\frac1{1!} + \\frac1{2!} - \\cdots\\right)$: $D_3 = 2, D_4 = 9, D_5 = 44$.',
    'Generating function $\\frac{1}{(1-x)^k}$ has coefficient of $x^n$ equal to $\\binom{n+k-1}{n}$. Read off coefficients instead of expanding.'
  ],
  ex: { q: R`Number of non-negative solutions of $x + y + z = 10$?`, a: R`$\binom{10 + 2}{2} = \binom{12}{2} = \mathbf{66}$.` },
  trap: 'Off-by-one in the initial values of a recurrence: compute $a_1, a_2$ by hand and check.'
},
'em-eigen': {
  spot: 'Eigenvalues of a given matrix, sum/product of eigenvalues, eigenvalues of $A^2$, $A^{-1}$, $A + kI$, triangular or rank-1 matrices.',
  trick: [
    '**Sum of eigenvalues = trace; product = determinant.** For a 2×2: $\\lambda^2 - (\\text{tr})\\lambda + \\det = 0$.',
    'Triangular (or diagonal) matrix: eigenvalues are the **diagonal entries**.',
    'If $A$ has eigenvalue $\\lambda$: $A^k \\to \\lambda^k$, $A^{-1} \\to \\frac1\\lambda$, $A + kI \\to \\lambda + k$, $kA \\to k\\lambda$. Same eigenvectors.',
    'Rank-1 matrix $uv^T$ ($n \\times n$): eigenvalues are $v^Tu$ (= trace) and $0$ repeated $n - 1$ times.',
    'Matrix with all entries 1 ($n \\times n$): eigenvalues $n, 0, \\dots, 0$. Real symmetric → real eigenvalues, orthogonal eigenvectors.',
    'Check an option vector $x$: compute $Ax$ and see if it is a multiple of $x$.'
  ],
  ex: { q: R`Eigenvalues of $\begin{pmatrix}4&1\\2&3\end{pmatrix}$?`, a: R`trace 7, det 10 → $\lambda^2 - 7\lambda + 10 = 0$ → $\lambda = \mathbf{5, 2}$.` },
  trap: 'Assuming eigenvalues of $A + B$ are sums of eigenvalues of $A$ and $B$ — true only in special cases (e.g. $B = kI$).'
},
'em-matrix': {
  spot: 'Rank, determinant, number of solutions of $Ax = b$, null space dimension, LU decomposition.',
  trick: [
    'Rank–nullity: rank + nullity = number of **columns**.',
    '$Ax = b$: rank$(A)$ = rank$([A|b])$ = $n$ → unique; equal but $< n$ → infinitely many; unequal → none.',
    'Homogeneous $Ax = 0$ has a non-trivial solution iff $\\det A = 0$ (square $A$).',
    'Determinant tricks: swapping rows flips the sign; adding a multiple of a row changes nothing; a row of zeros or two equal/proportional rows → 0; $\\det(AB) = \\det A \\det B$; $\\det(kA) = k^n \\det A$.',
    'Rank of an outer product $uv^T$ is 1. Rank of $AB \\le \\min(\\text{rank } A, \\text{rank } B)$.',
    'LU (Doolittle): $L$ has 1s on the diagonal; $U$ is the row-echelon form you get by Gaussian elimination; $L$ stores the multipliers.'
  ],
  ex: { q: R`For which $k$ does $x + y = 2$, $2x + ky = 4$ have infinitely many solutions?`, a: R`Row 2 must be twice row 1: $k = 2$ (and $4 = 2 \times 2$ ✓) → $\mathbf{k = 2}$.` },
  trap: 'Using the number of rows instead of columns in rank–nullity.'
},
'em-limit': {
  spot: 'Evaluate a limit, check continuity or differentiability at a point (often $|x|$ or a piecewise function).',
  trick: [
    '$\\frac00$ or $\\frac\\infty\\infty$ → L\'Hôpital, or standard limits: $\\frac{\\sin x}{x} \\to 1$, $\\frac{e^x - 1}{x} \\to 1$, $\\frac{\\ln(1+x)}{x} \\to 1$, $(1 + \\frac1n)^n \\to e$.',
    '$1^\\infty$ form: $\\lim f^g = e^{\\lim g(f - 1)}$.',
    'Rational function as $x \\to \\infty$: compare the highest powers of the numerator and denominator.',
    'Continuity at $a$: left limit = right limit = $f(a)$. Differentiability: left derivative = right derivative. Differentiable ⇒ continuous, not the converse ($|x|$ at 0).',
    'Use the Taylor start: $\\sin x \\approx x - \\frac{x^3}{6}$, $\\cos x \\approx 1 - \\frac{x^2}{2}$, $e^x \\approx 1 + x + \\frac{x^2}{2}$.'
  ],
  ex: { q: R`$\lim_{x \to 0} \frac{1 - \cos x}{x^2}$`, a: R`$1 - \cos x \approx \frac{x^2}{2}$ → $\mathbf{\frac12}$.` },
  trap: 'Applying L\'Hôpital when the form is not $\\frac00$ or $\\frac\\infty\\infty$.'
},
'em-maxmin': {
  spot: 'Find the maximum/minimum value of a function on an interval, number of extrema, mean value theorem.',
  trick: [
    'On a closed interval: evaluate $f$ at the **endpoints and the critical points** ($f\' = 0$), then compare. Many students forget the endpoints.',
    'Second-derivative test: $f\'\' < 0$ → local max, $f\'\' > 0$ → local min.',
    'Mean value theorem: some $c \\in (a, b)$ has $f\'(c) = \\frac{f(b) - f(a)}{b - a}$. Rolle: if $f(a) = f(b)$ then $f\'(c) = 0$.',
    'A cubic has either 2 or 0 turning points; count the real roots of $f\'$.'
  ],
  ex: { q: R`Maximum of $f(x) = x^3 - 3x$ on $[-2, 3]$?`, a: R`$f' = 3x^2 - 3 = 0$ → $x = \pm1$: $f(-1) = 2$, $f(1) = -2$. Endpoints: $f(-2) = -2$, $f(3) = 18$ → max **18** (at an endpoint).` },
  trap: 'Reporting the local maximum (2) when the endpoint value (18) is larger.'
},
'em-integral': {
  spot: 'Definite integrals, area between curves, integrals with symmetry or $|x|$.',
  trick: [
    'Odd function over $[-a, a]$ → 0. Even function → $2\\int_0^a$.',
    'King\'s rule: $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$. Add the two forms to cancel awkward terms.',
    'Split at the points where $|\\cdot|$ or a piecewise definition changes.',
    'Standard: $\\int_0^{\\pi/2} \\sin^n x\\,dx$ (Wallis); $\\int_0^\\infty e^{-ax}dx = \\frac1a$; $\\int_0^\\infty x^n e^{-x} dx = n!$.',
    'By parts for $x e^x$, $x \\sin x$, $\\ln x$: choose $u$ in LIATE order (log, inverse trig, algebraic, trig, exponential).'
  ],
  ex: { q: R`$\int_{-1}^{1} (x^3 + |x|)\,dx$`, a: R`$x^3$ is odd → 0. $\int_{-1}^1 |x|\,dx = 2 \cdot \frac12 = 1$ → **1**.` },
  trap: 'Integrating $|x|$ as $\\frac{x^2}{2}$ across 0 without splitting.'
},
'em-numerical': {
  spot: 'Newton–Raphson iterations, bisection, trapezoidal/Simpson\'s rule (pre-2017 syllabus; not in the 2027 syllabus).',
  trick: [
    'Newton–Raphson: $x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$. At convergence $x_{n+1} = x_n$: solve that equation directly.',
    'Trapezoidal error ∝ $h^2$; Simpson\'s ∝ $h^4$. Simpson\'s is exact for cubics.'
  ],
  ex: { q: R`Newton–Raphson for $\sqrt{a}$ uses $f(x) = x^2 - a$. The iteration?`, a: R`$x_{n+1} = x_n - \frac{x_n^2 - a}{2x_n} = \frac12\left(x_n + \frac{a}{x_n}\right)$.` },
  trap: 'Low priority now: numerical methods were dropped from the CS syllabus.'
},
'em-prob': {
  spot: 'Conditional probability, Bayes, independent events, dice/cards/balls, "probability that the first … comes before …".',
  trick: [
    'Bayes: make a table of **counts out of 1000** (or 100). $P(A|B) = \\frac{\\#(A \\text{ and } B)}{\\#B}$. Much less error-prone than the formula.',
    'Independent: $P(A \\cap B) = P(A)P(B)$. Mutually exclusive events (with non-zero probabilities) are **never** independent.',
    '**Symmetry**: "probability that 2 appears before all other even numbers in a random permutation" = $\\frac{1}{\\text{number of evens}}$. Any one of $k$ items is equally likely to come first.',
    'Complement: "at least one" = $1 - P(\\text{none})$.',
    'Geometric probability: favourable area/length ÷ total area/length.'
  ],
  ex: { q: R`1% have a disease. A test detects it 90% of the time and gives 5% false positives. P(disease | positive)?`, a: R`Of 1000: 10 sick → 9 positive; 990 healthy → 49.5 positive. $P = \frac{9}{9 + 49.5} \approx \mathbf{0.154}$.` },
  trap: 'Confusing $P(A|B)$ with $P(B|A)$ — the test accuracy is not the chance of having the disease.'
},
'em-rv': {
  spot: 'Expectation, variance, standard distributions (binomial, Poisson, uniform, exponential, normal), mean/median/mode.',
  trick: [
    'Linearity: $E[X + Y] = E[X] + E[Y]$ always — even for dependent variables. Use **indicator variables** to count expected matches, fixed points, runs.',
    '$\\text{Var}(X) = E[X^2] - (E[X])^2$; $\\text{Var}(aX + b) = a^2 \\text{Var}(X)$.',
    'Memorise: Binomial $np$, $np(1-p)$. Poisson $\\lambda$, $\\lambda$. Uniform$(a,b)$ $\\frac{a+b}{2}$, $\\frac{(b-a)^2}{12}$. Exponential$(\\lambda)$ $\\frac1\\lambda$, $\\frac1{\\lambda^2}$. Geometric (trials to first success) $\\frac1p$.',
    'Normal: about 68% within $1\\sigma$, 95% within $2\\sigma$, 99.7% within $3\\sigma$. Standardise with $z = \\frac{x - \\mu}{\\sigma}$.',
    'For a density, first find the constant from $\\int f = 1$.'
  ],
  ex: { q: R`$n$ letters are put into $n$ envelopes at random. Expected number in the right envelope?`, a: R`Indicator $X_i$ for letter $i$: $E[X_i] = \frac1n$. Sum over $n$ letters → $\mathbf{1}$ for every $n$.` },
  trap: 'Writing $\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y)$ for dependent variables (it needs $+2\\text{Cov}$).'
}

}; })());
