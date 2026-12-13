/* Formula & key-point flashcards. front = prompt, back = answer. papers: which paper(s) a card belongs to. */
window.GM = window.GM || {};
GM.flashcards = (() => { const R = String.raw; const CS = ['CS'], DA = ['DA'], B = ['CS', 'DA']; let n = 0;
const c = (papers, subject, front, back) => ({ id: `fc-${++n}`, papers, subject, front, back });
return [
  // General aptitude
  c(B, 'ga', 'Percentage change in consumption to keep expenditure fixed when price rises by r%', R`Decrease by $\frac{r}{100 + r} \times 100\%$`),
  c(B, 'ga', 'Clock angle between hands at H:M', R`$|30H - 5.5M|$ degrees (take 360 minus it if over 180)`),
  c(B, 'ga', 'Work: A alone takes a days, B alone takes b days. Together?', R`$\frac{ab}{a+b}$ days`),
  c(B, 'ga', 'Painted cube cut into n³ small cubes: how many have 3, 2, 1, 0 painted faces?', R`3 faces: 8 · 2 faces: $12(n-2)$ · 1 face: $6(n-2)^2$ · 0 faces: $(n-2)^3$`),
  // Engineering Math (CS)
  c(CS, 'em', 'Number of reflexive / symmetric / antisymmetric relations on an n-element set', R`Reflexive $2^{n^2-n}$; symmetric $2^{n(n+1)/2}$; antisymmetric $2^n \cdot 3^{n(n-1)/2}$`),
  c(CS, 'em', "Euler's formula for a connected planar graph", R`$V - E + F = 2$; for a simple planar graph with $V \ge 3$: $E \le 3V - 6$`),
  c(CS, 'em', 'Number of non-negative integer solutions of x₁ + … + x_k = n', R`$\binom{n + k - 1}{k - 1}$`),
  c(CS, 'em', 'Determinant and trace in terms of eigenvalues', R`$\det A = \prod \lambda_i$, $\operatorname{tr} A = \sum \lambda_i$`),
  c(CS, 'em', "Bayes' theorem", R`$P(A\mid B) = \frac{P(B\mid A)P(A)}{\sum_i P(B\mid A_i)P(A_i)}$`),
  c(CS, 'em', 'Poisson(λ): PMF, mean, variance', R`$P(k) = e^{-\lambda}\lambda^k/k!$; mean = variance = $\lambda$`),
  c(CS, 'em', 'Number of generators of the cyclic group Zₙ', R`$\varphi(n)$ (Euler's totient)`),
  // Digital Logic
  c(CS, 'dl', 'IEEE 754 single precision layout', R`1 sign · 8 exponent (bias 127) · 23 mantissa; value $= (-1)^s \times 1.M \times 2^{E-127}$`),
  c(CS, 'dl', "Range of n-bit two's complement", R`$-2^{n-1}$ to $2^{n-1} - 1$`),
  c(CS, 'dl', 'Overflow rule in two\'s complement addition', 'Overflow iff both operands have the same sign and the result has the opposite sign (carry into MSB ≠ carry out of MSB).'),
  // COA
  c(CS, 'coa', 'Pipeline time for n instructions on a k-stage pipeline', R`$(k + n - 1) \times T_{clk}$, with $T_{clk}$ = max stage delay + latch delay`),
  c(CS, 'coa', 'AMAT (average memory access time)', R`$T_{hit} + \text{miss rate} \times \text{miss penalty}$`),
  c(CS, 'coa', 'Cache address split', R`offset = $\log_2(\text{block})$; set index = $\log_2(\#\text{sets})$; tag = rest. Sets = lines / associativity.`),
  // PDS
  c(CS, 'pds', 'Number of distinct BSTs / binary tree shapes with n nodes', R`Catalan: $C_n = \frac{1}{n+1}\binom{2n}{n}$ (1, 1, 2, 5, 14, 42…)`),
  c(CS, 'pds', 'Minimum nodes in an AVL tree of height h', R`$N(h) = N(h-1) + N(h-2) + 1$, $N(0)=1, N(1)=2$`),
  c(CS, 'pds', 'Array heap: children and parent of index i (0-based)', R`children $2i+1, 2i+2$; parent $\lfloor (i-1)/2 \rfloor$`),
  // Algorithms
  c(CS, 'algo', 'Master theorem T(n) = aT(n/b) + f(n)', R`Compare $f$ with $n^{\log_b a}$: smaller → $\Theta(n^{\log_b a})$; equal → $\Theta(n^{\log_b a}\log n)$; larger (+regularity) → $\Theta(f(n))$`),
  c(CS, 'algo', 'Sorting complexities (best / avg / worst)', 'Insertion n / n² / n² · Merge n log n (all) · Heap n log n (all) · Quick n log n / n log n / n²'),
  c(CS, 'algo', 'Dijkstra / Bellman–Ford / Floyd–Warshall complexities', R`Dijkstra (binary heap) $O((V+E)\log V)$ · BF $O(VE)$ · FW $O(V^3)$`),
  c(CS, 'algo', 'Min + max of n elements, optimal comparisons', R`$\lceil 3n/2 \rceil - 2$`),
  // TOC
  c(CS, 'toc', 'Closure: regular languages', 'Closed under union, intersection, complement, concatenation, star, reversal, homomorphism, inverse homomorphism.'),
  c(CS, 'toc', 'Closure: context-free languages', 'Closed under union, concatenation, star, homomorphism, ∩ regular. NOT closed under intersection or complement.'),
  c(CS, 'toc', 'Decidable vs undecidable (quick list)', 'Decidable: DFA emptiness/finiteness/equivalence, CFG membership/emptiness. Undecidable: CFG ambiguity, CFG equivalence, TM halting, Rice-type properties of RE languages.'),
  // CD
  c(CS, 'cd', 'Parser power hierarchy', 'LR(0) ⊂ SLR(1) ⊂ LALR(1) ⊂ CLR(1). Every LL(1) grammar is LR(1). Ambiguous grammars are never LL(k) or LR(k).'),
  c(CS, 'cd', 'Liveness equation', R`$in[B] = use[B] \cup (out[B] - def[B])$; $out[B] = \bigcup_{S \in succ(B)} in[S]$ (backward analysis)`),
  // OS
  c(CS, 'os', 'Deadlock-free minimum resources: n processes each needing up to m units', R`$n(m - 1) + 1$`),
  c(CS, 'os', 'Turnaround and waiting time', 'TAT = completion − arrival; WT = TAT − burst.'),
  c(CS, 'os', 'Effective access time with a TLB', R`$EAT = h(t + m) + (1-h)(t + 2m)$ for single-level paging (t = TLB time, m = memory time)`),
  c(CS, 'os', 'Belady\'s anomaly', 'More frames can cause MORE page faults under FIFO. Stack algorithms (LRU, Optimal) never show it.'),
  // DBMS
  c(CS, 'db', 'BCNF vs 3NF condition for X → A', 'BCNF: X must be a superkey. 3NF: X is a superkey OR A is a prime attribute.'),
  c(CS, 'db', 'Order p of a B+ tree internal node', R`$p \cdot P_{ptr} + (p-1) \cdot K \le \text{Block size}$`),
  c(CS, 'db', 'Conflict serializability test', 'Build the precedence graph (edge Ti→Tj for conflicting ops, Ti first). The schedule is serializable iff the graph has no cycle.'),
  // CN
  c(CS, 'cn', 'Sliding window efficiency', R`$\eta = \frac{W \cdot T_t}{T_t + 2T_p}$ (capped at 1). GBN window $\le 2^k - 1$; SR window $\le 2^{k-1}$`),
  c(CS, 'cn', 'CSMA/CD minimum frame size', R`$L_{min} = 2 \times T_p \times \text{bandwidth}$`),
  c(CS, 'cn', 'Usable hosts in a /n IPv4 subnet', R`$2^{32-n} - 2$`),
  c(CS, 'cn', 'Well-known ports', 'FTP 20/21 · SSH 22 · Telnet 23 · SMTP 25 · DNS 53 · DHCP 67/68 (UDP) · HTTP 80 · POP3 110 · IMAP 143 · HTTPS 443'),
  // DA – Prob & Stats
  c(DA, 'ps', 'Var(aX + b), Var(X + Y)', R`$a^2\mathrm{Var}(X)$; $\mathrm{Var}(X)+\mathrm{Var}(Y)+2\mathrm{Cov}(X,Y)$`),
  c(DA, 'ps', 'Mean & variance: Bernoulli, Binomial, Poisson, Uniform(a,b), Exponential(λ)', R`$p, p(1-p)$ · $np, np(1-p)$ · $\lambda, \lambda$ · $\frac{a+b}{2}, \frac{(b-a)^2}{12}$ · $\frac1\lambda, \frac1{\lambda^2}$`),
  c(DA, 'ps', 'Central limit theorem', R`$\bar X \approx N(\mu, \sigma^2/n)$ for large $n$; standard error $\sigma/\sqrt n$`),
  c(DA, 'ps', 'z-test vs t-test', R`σ known (or large n) → $z = \frac{\bar x - \mu_0}{\sigma/\sqrt n}$; σ unknown, small n → $t_{n-1} = \frac{\bar x - \mu_0}{s/\sqrt n}$`),
  c(DA, 'ps', 'Chi-squared statistic & df', R`$\chi^2 = \sum \frac{(O-E)^2}{E}$; independence test df = $(r-1)(c-1)$; goodness-of-fit df = $k - 1 - $ (#estimated params)`),
  c(DA, 'ps', 'Correlation coefficient', R`$\rho = \frac{\mathrm{Cov}(X,Y)}{\sigma_X\sigma_Y} \in [-1, 1]$; independence ⇒ ρ = 0 but not the reverse`),
  // DA – Linear algebra
  c(DA, 'la', 'Projection onto the column space of A', R`$P = A(A^TA)^{-1}A^T$; $P^2 = P$, $P^T = P$; onto a vector: $\frac{aa^T}{a^Ta}$`),
  c(DA, 'la', 'Rank–nullity theorem', R`$\text{rank}(A) + \text{nullity}(A) = $ number of columns`),
  c(DA, 'la', 'SVD', R`$A = U\Sigma V^T$; singular values $= \sqrt{\text{eig}(A^TA)}$; rank = number of non-zero singular values`),
  c(DA, 'la', 'Definiteness of a quadratic form xᵀAx', 'All eigenvalues > 0 → positive definite; ≥ 0 → PSD; mixed signs → indefinite. (2×2: a > 0 and det > 0 ⇒ PD.)'),
  // DA – Calculus
  c(DA, 'calc', 'Taylor series about a', R`$f(x) = \sum_{n} \frac{f^{(n)}(a)}{n!}(x-a)^n$; $e^x, \sin x, \ln(1+x)$ about 0`),
  c(DA, 'calc', 'Second-derivative test', R`$f'(c) = 0$: $f''(c) > 0$ → local min; $f''(c) < 0$ → local max; $= 0$ → inconclusive`),
  c(DA, 'ps', "Bayes' theorem", R`$P(A\mid B) = \frac{P(B\mid A)P(A)}{\sum_i P(B\mid A_i)P(A_i)}$`),
  c(DA, 'dbw', 'BCNF vs 3NF condition for X → A', 'BCNF: X must be a superkey. 3NF: X is a superkey OR A is a prime attribute.'),
  // DA – PDSA
  c(DA, 'pdsa', 'Python gotchas', 'Mutable default args are shared · slicing s[a:b:c] excludes b · integer division // floors toward −∞ · lists are copied by reference'),
  c(DA, 'pdsa', 'Search & simple sort costs', R`Binary search $O(\log n)$ · Bubble/Selection/Insertion $O(n^2)$ worst · Insertion best $O(n)$ · Selection always $\Theta(n^2)$ comparisons`),
  // DA – DBW
  c(DA, 'dbw', 'Number of cuboids in a data cube', R`No hierarchies: $2^n$; with hierarchies of $L_i$ levels: $\prod (L_i + 1)$`),
  c(DA, 'dbw', 'Measure categories', 'Distributive: sum, count, min, max · Algebraic: avg, std-dev · Holistic: median, mode, rank'),
  c(DA, 'dbw', 'Star vs snowflake vs fact constellation', 'Star: one fact table, denormalised dimensions · Snowflake: normalised dimensions · Constellation: several fact tables share dimensions'),
  // DA – ML
  c(DA, 'ml', 'OLS and ridge closed forms', R`OLS $\hat\beta = (X^TX)^{-1}X^Ty$; Ridge $\hat\beta = (X^TX + \lambda I)^{-1}X^Ty$`),
  c(DA, 'ml', 'Entropy & information gain', R`$H = -\sum p_i \log_2 p_i$; $IG = H(\text{parent}) - \sum \frac{|S_v|}{|S|}H(S_v)$; Gini $= 1 - \sum p_i^2$`),
  c(DA, 'ml', 'SVM margin', R`Margin width $= \frac{2}{\|w\|}$; maximise it ⇔ minimise $\frac12\|w\|^2$`),
  c(DA, 'ml', 'Sigmoid & logistic loss', R`$\sigma(z) = \frac{1}{1+e^{-z}}$, $\sigma'(z) = \sigma(z)(1-\sigma(z))$; loss = binary cross-entropy`),
  c(DA, 'ml', 'Linkage criteria', 'Single = min pairwise distance (chaining) · Complete = max · Average = mean · Ward = increase in within-cluster variance'),
  c(DA, 'ml', 'PCA in 3 steps', 'Centre the data → eigen-decompose the covariance (or SVD) → project onto the top-k eigenvectors; explained variance = λᵢ / Σλ'),
  // DA – AI
  c(DA, 'ai', 'Search algorithm properties', 'BFS: complete, optimal (unit cost) · UCS: complete, optimal · DFS: neither · IDS: complete, optimal (unit cost), O(bd) memory · A*: optimal with admissible h (tree) / consistent h (graph)'),
  c(DA, 'ai', 'd-separation rules', 'Chain A→B→C and fork A←B→C: blocked if B is observed. Collider A→C←B: blocked unless C (or a descendant) is observed.'),
  c(DA, 'ai', 'Sampling-based inference', 'Prior sampling · Rejection sampling (discard samples inconsistent with evidence) · Likelihood weighting (fix evidence, weight samples) · Gibbs (MCMC)')
]; })();
