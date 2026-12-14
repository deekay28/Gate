/* Shortcut tricks for recurring GATE DA (Data Science & AI) patterns. */
window.GM = window.GM || {};
GM.tricks = GM.tricks || {};
Object.assign(GM.tricks, (() => { const R = String.raw; return {

/* ---------- Probability & Statistics ---------- */
'ps-prob': {
  spot: 'Counting-based probability, conditional probability, Bayes, independence, inclusion–exclusion.',
  trick: [
    'Bayes with a **table out of 1000** people beats the formula for speed and accuracy.',
    'Independent ≠ mutually exclusive. $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$; for independent events $P(A \\cap B) = P(A)P(B)$.',
    'Stars and bars: non-negative solutions of $x_1 + \\dots + x_k = n$ → $\\binom{n+k-1}{k-1}$.',
    'Symmetry shortcuts: in a random permutation each of $k$ items is equally likely to come first; in a random subset each element is in it with probability $\\frac12$.',
    'Involutions (permutations with $\\sigma^2 = id$) on $n$: 1, 2, 4, 10, 26 for $n = 1..5$.'
  ],
  ex: { q: R`Two cards are drawn without replacement from a deck. P(second is an ace | first is an ace)?`, a: R`$\frac{3}{51} = \mathbf{\frac{1}{17}}$.` },
  trap: 'Using the formula for independent events on draws without replacement.'
},
'ps-rv': {
  spot: 'E[X], Var(X), covariance/correlation, conditional expectation, mean/median/mode of data.',
  trick: [
    'Linearity of expectation works even for dependent variables — use indicators.',
    '$\\text{Var}(aX + bY) = a^2\\text{Var}X + b^2\\text{Var}Y + 2ab\\,\\text{Cov}(X,Y)$. Independent ⇒ Cov = 0 (not the converse).',
    'Law of total expectation: $E[X] = E[E[X|Y]]$. Total variance: $\\text{Var}X = E[\\text{Var}(X|Y)] + \\text{Var}(E[X|Y])$.',
    '$\\rho = \\frac{\\text{Cov}(X,Y)}{\\sigma_X\\sigma_Y} \\in [-1, 1]$; unchanged by positive scaling/shifts, sign flips with a negative scale.',
    'For a product of independent variables: $E[XY] = E[X]E[Y]$, $\\text{Var}(XY) = E[X^2]E[Y^2] - (E[X]E[Y])^2$.'
  ],
  ex: { q: R`X, Y independent, Var X = 4, Var Y = 9. Var(2X − Y)?`, a: R`$4 \times 4 + 9 = \mathbf{25}$.` },
  trap: 'Subtracting variances for $X - Y$ (variances always add for independent variables).'
},
'ps-dist': {
  spot: 'Binomial, Poisson, geometric, uniform, exponential (memoryless), normal, t, chi-square; CDF ↔ PDF.',
  trick: [
    'Memorise mean/variance: Bernoulli $p$, $p(1-p)$; Binomial $np$, $np(1-p)$; Poisson $\\lambda$, $\\lambda$; Geometric $\\frac1p$, $\\frac{1-p}{p^2}$; Uniform $\\frac{a+b}{2}$, $\\frac{(b-a)^2}{12}$; Exponential $\\frac1\\lambda$, $\\frac{1}{\\lambda^2}$.',
    'Exponential is **memoryless**: $P(X > s + t \\mid X > s) = P(X > t) = e^{-\\lambda t}$. Minimum of independent exponentials is exponential with rate $\\sum \\lambda_i$.',
    'Sum of independent Poissons is Poisson($\\lambda_1 + \\lambda_2$). $\\lfloor X \\rfloor$ of an exponential is geometric.',
    'PDF = derivative of the CDF. $P(a < X \\le b) = F(b) - F(a)$.',
    'Chi-square with $k$ df: mean $k$, variance $2k$. t-distribution has heavier tails than the normal; $t \\to N(0,1)$ as df → ∞.'
  ],
  ex: { q: R`Bulb lifetime ~ Exp(mean 100 h). It has run 50 h. P(it lasts another 100 h)?`, a: R`Memoryless → $e^{-100/100} = e^{-1} \approx \mathbf{0.368}$.` },
  trap: 'Using the rate where the mean is given (rate $= 1/\\text{mean}$).'
},
'ps-infer': {
  spot: 'CLT approximation, confidence interval, z/t/chi-square test statistic.',
  trick: [
    'CLT: $\\bar X \\approx N(\\mu, \\frac{\\sigma^2}{n})$; the sum $\\approx N(n\\mu, n\\sigma^2)$.',
    'CI for the mean: $\\bar x \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt n}$ (σ known) or $\\pm t_{\\alpha/2, n-1}\\frac{s}{\\sqrt n}$. 95% → $z = 1.96$.',
    'Test statistic $z = \\frac{\\bar x - \\mu_0}{\\sigma/\\sqrt n}$. Reject $H_0$ if $|z| > z_{\\alpha/2}$ (two-sided).',
    'Chi-square goodness-of-fit: $\\sum \\frac{(O - E)^2}{E}$ with (categories − 1 − estimated parameters) df.',
    'Quadrupling $n$ halves the width of a confidence interval.'
  ],
  ex: { q: R`$\sigma = 10$, $n = 100$, $\bar x = 52$. Test $H_0: \mu = 50$ at 5% (two-sided).`, a: R`$z = \frac{2}{10/10} = 2 > 1.96$ → **reject** $H_0$.` },
  trap: 'Using $\\sigma$ instead of $\\sigma/\\sqrt n$ in the denominator.'
},

/* ---------- Linear Algebra ---------- */
'la-eigen': {
  spot: 'Eigenvalues of special matrices, SVD/singular values, quadratic forms and definiteness, Rayleigh quotient.',
  trick: [
    'trace = Σλ, det = Πλ. Triangular → diagonal entries. Rank-1 $uv^T$ → $v^Tu$ and zeros.',
    'Singular values of $A$ = $\\sqrt{\\text{eigenvalues of } A^TA}$. For rank-1 $uv^T$: one singular value $\\|u\\|\\|v\\|$.',
    'Quadratic form $x^TAx$ (A symmetric): positive definite ⇔ all eigenvalues > 0 ⇔ all leading principal minors > 0.',
    'Rayleigh quotient $\\frac{x^TAx}{x^Tx}$ ranges over $[\\lambda_{\\min}, \\lambda_{\\max}]$ — max/min problems on the unit sphere are eigenvalue problems.',
    '2×2 rotation block $\\begin{pmatrix}a & -b\\ b & a\\end{pmatrix}$ has eigenvalues $a \\pm ib$.'
  ],
  ex: { q: R`Maximum of $x^TAx$ over unit vectors, $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$?`, a: R`Eigenvalues 3 and 1 → max **3**.` },
  trap: 'Taking eigenvalues of $A$ as singular values when $A$ is not symmetric positive semi-definite.'
},
'la-proj': {
  spot: 'Projection matrices, orthogonal matrices, idempotent matrices, centering matrix, Gram matrices.',
  trick: [
    'Projection onto the column space of $A$: $P = A(A^TA)^{-1}A^T$; onto a unit vector $u$: $uu^T$. $P^2 = P$, $P^T = P$.',
    'Idempotent ⇒ eigenvalues are 0 or 1 and **rank = trace**.',
    'Orthogonal $Q$: $Q^TQ = I$, preserves lengths and angles, $\\det Q = \\pm1$, eigenvalues have $|\\lambda| = 1$.',
    'Centering matrix $H = I - \\frac1n\\mathbf{1}\\mathbf{1}^T$ is idempotent with rank $n - 1$.',
    'Gram matrix $A^TA$ is symmetric positive semi-definite; rank$(A^TA)$ = rank$(A)$.'
  ],
  ex: { q: R`Rank of the projection $P = I - \frac{1}{5}\mathbf{1}\mathbf{1}^T$ (5×5)?`, a: R`Idempotent → rank = trace $= 5 - 1 = \mathbf{4}$.` },
  trap: 'Assuming every symmetric matrix is a projection (it must also satisfy $P^2 = P$).'
},
'la-space': {
  spot: 'Rank, nullity, solutions of $Ax = b$, subspace checks, basis/dimension, determinant properties, LU.',
  trick: [
    'Rank–nullity: rank + nullity = **number of columns**.',
    'A subset is a subspace iff it contains 0 and is closed under addition and scaling. Anything like $x_1 + x_2 = 1$ fails (no zero vector).',
    '$\\dim(U + W) = \\dim U + \\dim W - \\dim(U \\cap W)$.',
    'Consistency: rank $A$ = rank $[A|b]$. Unique iff that rank equals the number of unknowns.',
    'Gaussian elimination: count pivots to get the rank; row operations do not change the row space.'
  ],
  ex: { q: R`Two planes through the origin in $\mathbb{R}^3$ (distinct). Dimension of their intersection?`, a: R`$2 + 2 - 3 = \mathbf{1}$ (a line).` },
  trap: 'Counting rows instead of columns for nullity.'
},

/* ---------- Calculus & Optimisation ---------- */
'calc-limit': {
  spot: 'Limits, continuity/differentiability of piecewise functions, Taylor series coefficients.',
  trick: [
    'Taylor at 0: $e^x = 1 + x + \\frac{x^2}{2} + …$, $\\ln(1 + x) = x - \\frac{x^2}{2} + …$, $\\sin x = x - \\frac{x^3}{6}$, $\\cos x = 1 - \\frac{x^2}{2}$, $\\frac{1}{1-x} = 1 + x + x^2 + …$.',
    'The $n$-th Taylor coefficient is $\\frac{f^{(n)}(a)}{n!}$ — read higher derivatives off a known series instead of differentiating.',
    'Differentiable at $a$ ⇔ left and right derivatives agree. $x^k|x|$ is differentiable at 0 for $k \\ge 1$.',
    'Sigmoid: $\\sigma\'(x) = \\sigma(x)(1 - \\sigma(x))$, maximum $\\frac14$ at 0.'
  ],
  ex: { q: R`$\lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$`, a: R`Taylor: $\frac{x^2/2}{x^2} \to \mathbf{\frac12}$.` },
  trap: 'Stopping a Taylor expansion one term too early.'
},
'calc-opt': {
  spot: 'Max/min of a single-variable function, convexity, extrema on an interval, number of roots.',
  trick: [
    'Closed interval: compare $f$ at critical points **and endpoints**.',
    'Convex: $f\'\' \\ge 0$; a local minimum of a convex function is global. Sum of convex functions is convex; max of convex functions is convex.',
    'Count roots with the intermediate value theorem + monotonicity: if $f\' > 0$ everywhere there is at most one root.',
    'Gradient descent on $f(x) = \\frac{a}{2}x^2$ with step $\\eta$: $x \\leftarrow (1 - \\eta a)x$ — converges iff $0 < \\eta < \\frac2a$.'
  ],
  ex: { q: R`Minimum of $f(x) = x \ln x$ for $x > 0$?`, a: R`$f' = \ln x + 1 = 0$ → $x = \frac1e$, $f = -\frac1e$ → **−1/e**.` },
  trap: 'Ignoring endpoints or the domain restriction.'
},

/* ---------- Programming, DS & Algorithms ---------- */
'pdsa-python': {
  spot: 'Output of Python code: lists (aliasing, slicing), sets, dictionaries, closures, recursion, generators.',
  trick: [
    '`b = a` aliases the same list; `b = a[:]` or `list(a)` copies (shallow). `[[0]*3]*3` repeats the **same** inner list.',
    'Default arguments are evaluated once: `def f(x, l=[])` keeps growing the same list across calls.',
    'Closures capture variables, not values: `[lambda: i for i in range(3)]` all return 2.',
    'Slicing `a[::-1]` reverses; `a[1:4]` excludes index 4. Negative indices count from the end.',
    'Trace with a table, exactly as for C.'
  ],
  ex: { q: R`a = [1, 2]; b = a; b.append(3); print(len(a))`, a: R`Same list → **3**.` },
  trap: 'Assuming `b = a` copies a list.'
},
'pdsa-sort': {
  spot: 'Number of swaps/passes/comparisons in bubble, insertion, selection sort; binary search steps; quicksort partitions.',
  trick: [
    'Bubble/insertion swaps = number of **inversions**. Selection sort swaps ≤ $n - 1$; comparisons always $\\frac{n(n-1)}{2}$.',
    'Bubble-sort passes needed = (max distance any element must move **left**) + 1 for the final check (with early stop).',
    'Binary search on $n$ items: at most $\\lfloor \\log_2 n \\rfloor + 1$ comparisons.',
    'Quicksort with Lomuto partition on sorted input: $\\frac{n(n-1)}{2}$ comparisons.'
  ],
  ex: { q: R`Inversions in [4, 3, 2, 1]?`, a: R`All $\binom42 = \mathbf{6}$ pairs.` },
  trap: 'Counting comparisons when the question asks for swaps.'
},
'pdsa-ds': {
  spot: 'Stack/queue/deque operation sequences, tree properties, hash tables.',
  trick: [
    'Simulate operations in a small table, one column per data structure.',
    'Binary tree with $n$ nodes has height ≥ $\\lfloor \\log_2 n \\rfloor$; leaves ≤ $\\lceil n/2 \\rceil$.',
    'Hash table with chaining: expected chain length = load factor $\\frac{n}{m}$.'
  ],
  ex: { q: R`Push 1, 2, 3; pop; push 4; pop; pop. Last popped?`, a: R`Pops: 3, 4, 2 → **2**.` },
  trap: 'Mixing up the front and rear of a deque.'
},
'pdsa-graph': {
  spot: 'BFS/DFS order, shortest paths, topological sorting, reachability after reversing edges.',
  trick: [
    'Follow the given neighbour order exactly; ties change the traversal.',
    'Reversing all edges keeps strongly connected components; reachability "from s" becomes "to s".',
    'Unweighted shortest paths → BFS. Non-negative weights → Dijkstra.'
  ],
  ex: { q: R`Topological orders of a→b, a→c?`, a: R`a b c and a c b → **2**.` },
  trap: 'Using Dijkstra with negative edges.'
},

/* ---------- Databases & Warehousing ---------- */
'dbw-sql': {
  spot: 'SQL query output, NULL handling, relational algebra division, tuple calculus.',
  trick: [
    'WHERE filters rows before grouping; HAVING filters groups. COUNT(*) counts NULL rows, COUNT(col) does not.',
    'NULL = NULL is unknown → the row is dropped by WHERE. `NOT IN (… NULL …)` returns no rows.',
    'Division ÷ = "for all" queries: students who took **every** course.'
  ],
  ex: { q: R`Table T(x) = {1, NULL, 3}. SELECT COUNT(*), COUNT(x) FROM T?`, a: R`**3, 2**.` },
  trap: 'Expecting NULL = NULL to be true.'
},
'dbw-design': {
  spot: 'Candidate keys, BCNF checks, foreign keys, ER → tables, B+ tree basics.',
  trick: [
    'Attributes never on the right-hand side of an FD are in every key.',
    'BCNF: every non-trivial FD has a superkey on the left.',
    'Foreign keys may be NULL unless declared NOT NULL; they must match an existing key otherwise.'
  ],
  ex: { q: R`R(A,B,C), A→B, B→C. Is R in BCNF?`, a: R`B→C with B not a key → **no**.` },
  trap: 'Calling a relation BCNF because it is in 3NF.'
},
'dbw-wh': {
  spot: 'OLAP operations (roll-up, drill-down, slice, dice, pivot), number of cuboids, star/snowflake schemas, normalisation/discretisation.',
  trick: [
    'Number of cuboids in a data cube with $n$ dimensions (no hierarchies): $2^n$. With $L_i$ levels in dimension $i$: $\\prod (L_i + 1)$.',
    'Roll-up = aggregate up a hierarchy (city → country); drill-down = the reverse; slice = fix one dimension; dice = select a sub-cube on several; pivot = rotate axes.',
    'Star schema: one fact table + denormalised dimension tables; snowflake normalises the dimensions.',
    'Min–max normalisation: $x\' = \\frac{x - \\min}{\\max - \\min}$; z-score: $\\frac{x - \\mu}{\\sigma}$.'
  ],
  ex: { q: R`A cube with dimensions time, item, location (no hierarchies). Cuboids?`, a: R`$2^3 = \mathbf{8}$ (including the apex and base cuboids).` },
  trap: 'Confusing slice (one dimension fixed) with dice (a range on several).'
},

/* ---------- Machine Learning ---------- */
'ml-reg': {
  spot: 'Least-squares coefficients, ridge solution, logistic regression output, bias–variance, gradient steps.',
  trick: [
    'Simple linear regression: slope $= \\frac{\\text{Cov}(x,y)}{\\text{Var}(x)}$, intercept $= \\bar y - \\text{slope}\\cdot\\bar x$. The line passes through $(\\bar x, \\bar y)$.',
    'Without intercept: $w = \\frac{\\sum x_iy_i}{\\sum x_i^2}$. Ridge: $w = (X^TX + \\lambda I)^{-1}X^Ty$ — shrinks towards 0 as $\\lambda$ grows.',
    'Logistic regression: decision boundary $w^Tx + b = 0$ is linear; output $\\sigma(w^Tx + b)$.',
    'More complexity → lower bias, higher variance. Regularisation does the opposite.'
  ],
  ex: { q: R`Points (1, 2), (2, 4), (3, 6). Least-squares line through the origin?`, a: R`$w = \frac{2 + 8 + 18}{1 + 4 + 9} = \frac{28}{14} = \mathbf{2}$.` },
  trap: 'Forgetting that ridge penalises the weights, not the intercept (usually).'
},
'ml-class': {
  spot: 'k-NN prediction, naive Bayes posterior, LDA direction, SVM margin/support vectors, decision-tree entropy/Gini, confusion-matrix metrics.',
  trick: [
    'k-NN: compute distances, sort, vote. With $k = 1$ training error is 0.',
    'Naive Bayes: $P(c \\mid x) \\propto P(c)\\prod P(x_i \\mid c)$ — compare the unnormalised products.',
    'Entropy of a $p$/$1-p$ split: $-p\\log_2 p - (1-p)\\log_2(1-p)$ (1 bit at 0.5). Information gain = parent entropy − weighted child entropy. Gini $= 1 - \\sum p_i^2$.',
    'Hard-margin SVM: margin $= \\frac{2}{\\|w\\|}$; only support vectors (on the margin) affect the boundary.',
    'Precision $= \\frac{TP}{TP + FP}$, recall $= \\frac{TP}{TP + FN}$, F1 = harmonic mean.'
  ],
  ex: { q: R`A node has 8 positive and 8 negative examples. Entropy?`, a: R`$p = 0.5$ → **1 bit**.` },
  trap: 'Swapping FP and FN in precision/recall.'
},
'ml-nn': {
  spot: 'Output of a small network, perceptron updates, backpropagation through ReLU/sigmoid, XOR separability.',
  trick: [
    'Forward pass layer by layer: $z = Wx + b$, $a = \\text{act}(z)$. Keep a small table of values.',
    'ReLU gradient is 1 for $z > 0$, 0 for $z < 0$. Sigmoid gradient $\\sigma(1 - \\sigma) \\le \\frac14$.',
    'Perceptron update on a mistake: $w \\leftarrow w + \\eta\\,y\\,x$. It converges only if the data are linearly separable.',
    'A single perceptron cannot represent XOR; one hidden layer can.'
  ],
  ex: { q: R`ReLU unit with $w = (1, -1)$, $b = 0$, input $(2, 3)$. Output and gradient w.r.t. $w$?`, a: R`$z = -1$ → output **0**, gradient **0** (inactive unit).` },
  trap: 'Passing a gradient through a ReLU whose input was negative.'
},
'ml-unsup': {
  spot: 'k-means iterations, single/complete-linkage dendrograms, PCA variance explained.',
  trick: [
    'k-means: assign each point to the nearest centre, then move each centre to the **mean** of its points (k-medoids: to the member minimising total distance). Repeat.',
    'Single linkage merges clusters with the closest pair of points (chains); complete linkage uses the farthest pair.',
    'PCA: principal components are eigenvectors of the covariance matrix; variance explained by PC $i$ = $\\frac{\\lambda_i}{\\sum \\lambda}$.',
    'Standardise features before PCA/k-means when units differ.'
  ],
  ex: { q: R`Covariance eigenvalues 6, 3, 1. Variance explained by the first two PCs?`, a: R`$\frac{9}{10} = \mathbf{90\%}$.` },
  trap: 'Using the median as the k-means centre (that is k-medians).'
},
'ml-cv': {
  spot: 'LOO / k-fold cross-validation counts and errors, bias–variance trade-off.',
  trick: [
    'k-fold trains $k$ models, each on $\\frac{k-1}{k}$ of the data. LOO = $n$-fold.',
    'LOO error for 1-NN: count points whose nearest **other** point has a different label.',
    'Training error falls with complexity; validation error is U-shaped.'
  ],
  ex: { q: R`100 points, 5-fold CV. Training-set size per fold?`, a: R`**80**.` },
  trap: 'Letting a point be its own neighbour in LOO.'
},

/* ---------- AI ---------- */
'ai-search': {
  spot: 'Order of node expansion in BFS/DFS/UCS/A*, admissible heuristics, minimax value, alpha–beta pruning.',
  trick: [
    'A* expands the node with the smallest $f = g + h$. Admissible ($h \\le h^*$) ⇒ optimal tree search; consistent ⇒ optimal graph search.',
    'UCS = A* with $h = 0$. Greedy best-first uses only $h$ (not optimal).',
    'Minimax: back up values from the leaves — max at MAX levels, min at MIN levels.',
    'Alpha–beta: prune a MIN node\'s remaining children once its value ≤ α (best MAX option so far); prune at MAX once ≥ β. Order matters: best moves first prune the most.'
  ],
  ex: { q: R`MAX root with two MIN children: leaves (3, 5) and (2, 9). Minimax value? What is pruned?`, a: R`Left MIN = 3. The right MIN sees 2 first, so its value is ≤ 2 < 3: leaf **9 is pruned**. Root value **3**.` },
  trap: 'Expanding by $h$ alone when the question says A*.'
},
'ai-logic': {
  spot: 'Entailment, validity/satisfiability, CNF and resolution, first-order translation.',
  trick: [
    '$KB \\models \\alpha$ ⇔ $KB \\land \\neg\\alpha$ is unsatisfiable (refutation). Resolution derives the empty clause.',
    'Valid = true in all models; satisfiable = true in some. $\\alpha$ valid ⇔ $\\neg\\alpha$ unsatisfiable.',
    'Translate "All A are B" with →, "Some A are B" with ∧.'
  ],
  ex: { q: R`Does $\{P \to Q, Q \to R, P\}$ entail $R$?`, a: R`Chain the implications → **yes**.` },
  trap: 'Mixing "satisfiable" with "valid".'
},
'ai-bayes': {
  spot: 'Bayesian network joint probability, conditional independence (d-separation), variable elimination, sampling.',
  trick: [
    'Joint = product of each node given its parents: $P(x_1..x_n) = \\prod P(x_i \\mid \\text{parents}(x_i))$.',
    'd-separation: a chain or fork is blocked when the middle node is observed; a **collider** (A → C ← B) is blocked unless C or a descendant is observed.',
    'Variable elimination: sum out hidden variables one at a time, multiplying only the factors that mention them.',
    'Parameters for a Boolean node with $k$ Boolean parents: $2^k$.'
  ],
  ex: { q: R`Burglary → Alarm ← Earthquake. Are B and E independent? Given Alarm?`, a: R`Independent with nothing observed; **dependent** once Alarm is observed (explaining away).` },
  trap: 'Treating a collider like a chain.'
}

}; })());
