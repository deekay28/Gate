/* GATE DA (Data Science & AI) — GATE-style practice questions with hint ladder + full solution. */
window.GM = window.GM || {};
(GM.questions = GM.questions || []).push(...(() => { const R = String.raw; const P = ['DA']; return [

/* ---------------- Probability & Statistics ---------------- */
{ id: 'da-ps-001', papers: P, subject: 'ps', topic: 'Variance', type: 'NAT', marks: 1, source: 'practice',
  q: R`If $\mathrm{Var}(X) = 4$, then $\mathrm{Var}(2X + 3) = $ ________.`,
  answer: [16, 16],
  hints: ['Adding a constant does not change the variance.', 'Var(aX) = a² Var(X).'],
  sol: R`$\mathrm{Var}(2X+3) = 4 \cdot 4 = \mathbf{16}$.` },

{ id: 'da-ps-002', papers: P, subject: 'ps', topic: 'Binomial distribution', type: 'NAT', marks: 1, source: 'practice',
  q: R`$X \sim \text{Binomial}(n = 10, p = 0.3)$. The variance of $X$ is ________ (up to 1 decimal place).`,
  answer: [2.1, 2.1],
  hints: ['Var = np(1 − p).', '10 × 0.3 × 0.7.'],
  sol: R`$10 \times 0.3 \times 0.7 = \mathbf{2.1}$.` },

{ id: 'da-ps-003', papers: P, subject: 'ps', topic: 'Covariance and correlation', type: 'MCQ', marks: 2, source: 'practice',
  q: R`Let $X$ be uniform on $\{-1, 0, 1\}$ and $Y = X^2$. Which statement is correct?`,
  options: ['X and Y are independent and uncorrelated', 'X and Y are uncorrelated but not independent', 'X and Y are correlated and dependent', 'X and Y are independent but correlated'],
  answer: 'B',
  hints: ['Cov(X, Y) = E[XY] − E[X]E[Y] = E[X³] − E[X]E[X²].', 'Is P(Y = 0 | X = 0) equal to P(Y = 0)?'],
  sol: R`$E[X] = 0$ and $E[X^3] = 0$, so $\mathrm{Cov} = 0$: **uncorrelated**. But $Y$ is a function of $X$: $P(Y=0 \mid X=0) = 1 \ne 1/3 = P(Y=0)$, so they are **dependent**.` },

{ id: 'da-ps-004', papers: P, subject: 'ps', topic: 'Central limit theorem', type: 'NAT', marks: 1, source: 'practice',
  q: R`A population has standard deviation 20. For random samples of size 100, the standard error of the sample mean is ________.`,
  answer: [2, 2],
  hints: ['SE = σ / √n.', '√100 = 10.'],
  sol: R`$20 / 10 = \mathbf{2}$.` },

{ id: 'da-ps-005', papers: P, subject: 'ps', topic: 'Confidence intervals', type: 'NAT', marks: 2, source: 'practice',
  q: R`A sample of 25 observations has mean 50. The population standard deviation is known to be 10. The **upper** limit of the 95% confidence interval for the population mean is ________ (up to 2 decimals). Use $z_{0.025} = 1.96$.`,
  answer: [53.9, 53.95],
  hints: ['CI = x̄ ± z · σ/√n.', 'σ/√n = 10/5 = 2.'],
  sol: R`$50 + 1.96 \times 2 = \mathbf{53.92}$.` },

{ id: 'da-ps-006', papers: P, subject: 'ps', topic: 'Exponential distribution', type: 'NAT', marks: 1, source: 'practice',
  q: R`$X$ is exponential with rate $\lambda = 0.5$. $P(X > 2) = $ ________ (up to 2 decimals).`,
  answer: [0.36, 0.37],
  hints: ['P(X > x) = e^{−λx}.', 'λx = 1.'],
  sol: R`$e^{-1} \approx \mathbf{0.368}$.` },

{ id: 'da-ps-007', papers: P, subject: 'ps', topic: 'Exponential distribution', type: 'MCQ', marks: 1, source: 'practice',
  q: R`For an exponential random variable $X$, $P(X > 5 \mid X > 3)$ equals`,
  options: [R`$P(X > 5)$`, R`$P(X > 2)$`, R`$P(X > 3)$`, R`$P(X > 8)$`],
  answer: 'B',
  hints: ['The exponential distribution is memoryless.', 'P(X > s + t | X > s) = P(X > t).'],
  sol: R`By memorylessness, $P(X > 3 + 2 \mid X > 3) = \mathbf{P(X > 2)}$.` },

{ id: 'da-ps-008', papers: P, subject: 'ps', topic: 'Conditional expectation', type: 'NAT', marks: 1, source: 'practice',
  q: R`A fair six-sided die is rolled. Given that the outcome is even, the expected value of the outcome is ________.`,
  answer: [4, 4],
  hints: ['Condition on the event {2, 4, 6}.', 'Each of the three is equally likely.'],
  sol: R`$(2 + 4 + 6)/3 = \mathbf{4}$.` },

{ id: 'da-ps-009', papers: P, subject: 'ps', topic: 'Chi-squared test', type: 'NAT', marks: 1, source: 'practice',
  q: R`The degrees of freedom of the chi-squared test of independence on a $3 \times 4$ contingency table is ________.`,
  answer: [6, 6],
  hints: ['df = (r − 1)(c − 1).', '2 × 3.'],
  sol: R`$(3-1)(4-1) = \mathbf{6}$.` },

{ id: 'da-ps-010', papers: P, subject: 'ps', topic: 'Hypothesis testing', type: 'MCQ', marks: 1, source: 'practice',
  q: R`To test a hypothesis about a population mean from a small sample ($n = 12$) of normal data with **unknown** population variance, the appropriate test statistic follows`,
  options: ['Standard normal distribution', 't-distribution with 11 degrees of freedom', 't-distribution with 12 degrees of freedom', 'Chi-squared distribution with 11 degrees of freedom'],
  answer: 'B',
  hints: ['Unknown σ is replaced by the sample s.', 'Degrees of freedom = n − 1.'],
  sol: R`$T = \frac{\bar{x} - \mu_0}{s/\sqrt{n}} \sim t_{n-1} = $ **t with 11 df**.` },

{ id: 'da-ps-011', papers: P, subject: 'ps', topic: 'Normal distribution', type: 'NAT', marks: 1, source: 'practice',
  q: R`For a standard normal variable $Z$, $P(-1 \le Z \le 1)$ is approximately ________ (up to 2 decimals).`,
  answer: [0.68, 0.69],
  hints: ['Recall the 68–95–99.7 rule.', 'Φ(1) ≈ 0.8413.'],
  sol: R`$2\Phi(1) - 1 \approx 2(0.8413) - 1 = \mathbf{0.6827}$.` },

{ id: 'da-ps-012', papers: P, subject: 'ps', topic: 'Counting', type: 'NAT', marks: 1, source: 'practice',
  q: R`A committee of 3 is to be chosen from 5 men and 4 women. The number of committees with at least one woman is ________.`,
  answer: [74, 74],
  hints: ['Use the complement: all committees minus all-men committees.', 'C(9,3) − C(5,3).'],
  sol: R`$84 - 10 = \mathbf{74}$.` },

{ id: 'da-ps-013', papers: P, subject: 'ps', topic: 'Bayes theorem', type: 'NAT', marks: 2, source: 'practice',
  q: R`Box 1 has 3 red and 2 blue balls; Box 2 has 1 red and 4 blue balls. A box is chosen at random and a ball drawn from it is red. The probability that it came from Box 1 is ________ (up to 2 decimals).`,
  answer: [0.75, 0.75],
  hints: ['P(red) = ½·(3/5) + ½·(1/5).', 'P(B1 | red) = P(red | B1) P(B1) / P(red).'],
  sol: R`$P(\text{red}) = 0.3 + 0.1 = 0.4$. $P(B_1 \mid \text{red}) = 0.3/0.4 = \mathbf{0.75}$.` },

/* ---------------- Linear Algebra ---------------- */
{ id: 'da-la-001', papers: P, subject: 'la', topic: 'Projection matrices', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Let $P = \frac{aa^T}{a^Ta}$ with $a = [1, 1]^T$. Which of the following are TRUE?`,
  options: [R`$P^2 = P$`, R`$P$ is symmetric`, R`The eigenvalues of $P$ are 0 and 1`, R`$P$ is invertible`],
  answer: ['A', 'B', 'C'],
  hints: ['P projects onto the line spanned by a.', 'Projecting twice is the same as projecting once; a projection onto a line has rank 1.'],
  sol: R`$P = \frac12\begin{bmatrix}1&1\\1&1\end{bmatrix}$: idempotent, symmetric, eigenvalues 1 (along $a$) and 0 (orthogonal to $a$). Rank 1, so **not invertible**. Answer: **A, B, C**.` },

{ id: 'da-la-002', papers: P, subject: 'la', topic: 'SVD', type: 'NAT', marks: 1, source: 'practice',
  q: R`The largest singular value of $\begin{bmatrix} 3 & 0 \\ 0 & -4 \end{bmatrix}$ is ________.`,
  answer: [4, 4],
  hints: ['Singular values are square roots of the eigenvalues of AᵀA.', 'AᵀA = diag(9, 16).'],
  sol: R`Singular values are $3, 4$ → largest **4** (singular values are never negative).` },

{ id: 'da-la-003', papers: P, subject: 'la', topic: 'Rank and nullity', type: 'NAT', marks: 1, source: 'practice',
  q: R`A $5 \times 7$ matrix has rank 3. The dimension of its null space is ________.`,
  answer: [4, 4],
  hints: ['Rank–nullity: rank + nullity = number of columns.', '7 − 3.'],
  sol: R`Nullity $= 7 - 3 = \mathbf{4}$.` },

{ id: 'da-la-004', papers: P, subject: 'la', topic: 'Quadratic forms', type: 'MCQ', marks: 2, source: 'practice',
  q: R`The quadratic form $Q(x, y) = x^2 + 4xy + y^2$ is`,
  options: ['Positive definite', 'Positive semi-definite', 'Negative definite', 'Indefinite'],
  answer: 'D',
  hints: ['Symmetric matrix: [[1, 2], [2, 1]].', 'Its eigenvalues are 1 ± 2.'],
  sol: R`Eigenvalues $3$ and $-1$ have opposite signs, so the form is **indefinite** (e.g. $Q(1,-1) = -2 < 0 < Q(1,1) = 6$).` },

{ id: 'da-la-005', papers: P, subject: 'la', topic: 'Orthogonal matrices', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Let $Q$ be a real orthogonal $n \times n$ matrix. Which of the following are always TRUE?`,
  options: [R`$Q^{-1} = Q^T$`, R`$\det Q = 1$`, R`$\|Qx\| = \|x\|$ for all $x$`, R`All eigenvalues of $Q$ are real`],
  answer: ['A', 'C'],
  hints: ['A reflection is orthogonal too.', 'A 2-D rotation by 90° has eigenvalues ±i.'],
  sol: R`$Q^TQ = I$ gives (A) and length preservation (C). $\det Q = \pm 1$ (a reflection has −1), so (B) fails. Rotations have complex eigenvalues, so (D) fails.` },

{ id: 'da-la-006', papers: P, subject: 'la', topic: 'Idempotent matrices', type: 'NAT', marks: 1, source: 'practice',
  q: R`A $4 \times 4$ idempotent matrix $A$ ($A^2 = A$) has trace 2. The rank of $A$ is ________.`,
  answer: [2, 2],
  hints: ['Eigenvalues of an idempotent matrix are 0 or 1.', 'For idempotent matrices, rank = trace.'],
  sol: R`Trace = number of eigenvalues equal to 1 = rank = **2**.` },

{ id: 'da-la-007', papers: P, subject: 'la', topic: 'Linear independence', type: 'NAT', marks: 1, source: 'practice',
  q: R`The dimension of the subspace of $\mathbb{R}^3$ spanned by $(1,2,3), (4,5,6), (7,8,9)$ is ________.`,
  answer: [2, 2],
  hints: ['Check whether the third vector is a combination of the first two.', '(7,8,9) = 2·(4,5,6) − (1,2,3).'],
  sol: R`The vectors are dependent (the third is $2v_2 - v_1$), and $v_1, v_2$ are independent → dimension **2**.` },

{ id: 'da-la-008', papers: P, subject: 'la', topic: 'Eigenvalues', type: 'NAT', marks: 2, source: 'practice',
  q: R`The eigenvalues of $A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$ are $\lambda_1 > \lambda_2$. The value of $\lambda_1$ is ________.`,
  answer: [5, 5],
  hints: ['Sum of eigenvalues = trace = 7; product = det = 10.', 'Solve λ² − 7λ + 10 = 0.'],
  sol: R`$(\lambda - 5)(\lambda - 2) = 0$ → $\lambda_1 = \mathbf{5}$.` },

{ id: 'da-la-009', papers: P, subject: 'la', topic: 'LU decomposition', type: 'NAT', marks: 2, source: 'practice',
  q: R`In the Doolittle LU decomposition (L unit lower triangular) of $A = \begin{bmatrix} 2 & 3 \\ 4 & 7 \end{bmatrix}$, the entry $u_{22}$ of $U$ is ________.`,
  answer: [1, 1],
  hints: ['l₂₁ = a₂₁ / a₁₁ = 2.', 'u₂₂ = a₂₂ − l₂₁ · u₁₂.'],
  sol: R`$u_{11}=2, u_{12}=3, l_{21}=2, u_{22} = 7 - 2\cdot 3 = \mathbf{1}$.` },

/* ---------------- Calculus & Optimization ---------------- */
{ id: 'da-calc-001', papers: P, subject: 'calc', topic: 'Taylor series', type: 'NAT', marks: 1, source: 'practice',
  q: R`The coefficient of $x^3$ in the Maclaurin series of $e^x$ is ________ (up to 3 decimals).`,
  answer: [0.166, 0.167],
  hints: ['eˣ = Σ xⁿ / n!.', 'n = 3.'],
  sol: R`$1/3! = 1/6 \approx \mathbf{0.167}$.` },

{ id: 'da-calc-002', papers: P, subject: 'calc', topic: 'Optimization', type: 'NAT', marks: 1, source: 'practice',
  q: R`The minimum value of $f(x) = x^2 - 6x + 13$ over all real $x$ is ________.`,
  answer: [4, 4],
  hints: ["Set f'(x) = 0.", 'Or complete the square: (x − 3)² + 4.'],
  sol: R`$f(x) = (x-3)^2 + 4$, minimum **4** at $x = 3$.` },

{ id: 'da-calc-003', papers: P, subject: 'calc', topic: 'Maxima and minima', type: 'NAT', marks: 2, source: 'practice',
  q: R`The maximum value of $f(x) = x e^{-x}$ for $x \ge 0$ is ________ (up to 2 decimals).`,
  answer: [0.36, 0.37],
  hints: ["f'(x) = e^{−x}(1 − x).", 'The critical point is x = 1.'],
  sol: R`At $x = 1$: $f = e^{-1} \approx \mathbf{0.368}$. ($f'' < 0$ there, so it is a maximum.)` },

{ id: 'da-calc-004', papers: P, subject: 'calc', topic: 'Limits', type: 'NAT', marks: 1, source: 'practice',
  q: R`$\displaystyle\lim_{x \to \infty}\left(1 + \frac{2}{x}\right)^x = $ ________ (up to 2 decimals).`,
  answer: [7.38, 7.4],
  hints: ['(1 + a/x)^x → e^a.', 'a = 2.'],
  sol: R`$e^2 \approx \mathbf{7.389}$.` },

{ id: 'da-calc-005', papers: P, subject: 'calc', topic: 'Continuity and differentiability', type: 'MCQ', marks: 1, source: 'practice',
  q: R`The function $f(x) = |x|$ at $x = 0$ is`,
  options: ['Continuous and differentiable', 'Continuous but not differentiable', 'Differentiable but not continuous', 'Neither continuous nor differentiable'],
  answer: 'B',
  hints: ['Compare the left and right derivatives.', 'The left derivative is −1 and the right derivative is +1.'],
  sol: R`$|x|$ has no break at 0 (continuous), but its slopes from the two sides differ (−1 vs +1), so it is **continuous but not differentiable**.` },

/* ---------------- Programming, DS & Algorithms (Python) ---------------- */
{ id: 'da-pdsa-001', papers: P, subject: 'pdsa', topic: 'Python', type: 'NAT', marks: 1, source: 'practice',
  q: R`What is printed?
~~~
def f(lst):
    return [x * x for x in lst if x % 2 == 1]
print(sum(f(range(6))))
~~~`,
  answer: [35, 35],
  hints: ['range(6) is 0..5; keep only the odd values.', 'Square 1, 3, 5 and add.'],
  sol: R`$1 + 9 + 25 = \mathbf{35}$.` },

{ id: 'da-pdsa-002', papers: P, subject: 'pdsa', topic: 'Python', type: 'NAT', marks: 2, source: 'practice',
  q: R`What is printed?
~~~
def add(x, acc=[]):
    acc.append(x)
    return len(acc)
add(1)
add(2)
print(add(3))
~~~`,
  answer: [3, 3],
  hints: ['Default argument values are evaluated once, when the function is defined.', 'The same list object is shared across calls.'],
  sol: R`The shared default list grows to [1, 2, 3], so it prints **3** (a classic Python trap).` },

{ id: 'da-pdsa-003', papers: P, subject: 'pdsa', topic: 'Sorting', type: 'NAT', marks: 1, source: 'practice',
  q: R`How many swaps does bubble sort perform to sort [5, 1, 4, 2, 8] in ascending order?`,
  answer: [4, 4],
  hints: ['Each adjacent swap fixes exactly one inversion.', 'Count pairs (i < j) with a[i] > a[j].'],
  sol: R`Inversions: (5,1), (5,4), (5,2), (4,2) → **4** swaps.` },

{ id: 'da-pdsa-004', papers: P, subject: 'pdsa', topic: 'Binary search', type: 'NAT', marks: 1, source: 'practice',
  q: R`The maximum number of element comparisons binary search makes on a sorted array of 1000 elements (one three-way comparison per probe) is ________.`,
  answer: [10, 10],
  hints: ['Each probe halves the search space.', '⌊log₂ n⌋ + 1.'],
  sol: R`$\lfloor \log_2 1000 \rfloor + 1 = 9 + 1 = \mathbf{10}$.` },

{ id: 'da-pdsa-005', papers: P, subject: 'pdsa', topic: 'Sorting', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Which of the following statements are TRUE?`,
  options: ['Selection sort makes O(n) swaps in the worst case.', 'Insertion sort is stable.', 'Quick sort is stable in its usual in-place implementation.', 'Merge sort runs in Θ(n log n) time in every case.'],
  answer: ['A', 'B', 'D'],
  hints: ['Selection sort swaps at most once per pass.', 'In-place partitioning can jump equal keys over each other.'],
  sol: R`(A) true (n − 1 swaps). (B) true. (C) false — partitioning is not stable. (D) true.` },

{ id: 'da-pdsa-006', papers: P, subject: 'pdsa', topic: 'Python', type: 'MCQ', marks: 1, source: 'practice',
  q: R`What does the following print?
~~~
s = "DATASCIENCE"
print(s[2:8:2])
~~~`,
  options: ['TSI', 'TAS', 'ASE', 'TSE'],
  answer: 'A',
  hints: ['Indices 2, 4, 6 (the stop index 8 is excluded).', 'D0 A1 T2 A3 S4 C5 I6 E7 ...'],
  sol: R`$s[2] = T, s[4] = S, s[6] = I$ → **TSI**.` },

{ id: 'da-pdsa-007', papers: P, subject: 'pdsa', topic: 'Graph algorithms', type: 'MCQ', marks: 1, source: 'practice',
  q: R`To find shortest paths (by number of edges) from a source in an **unweighted** graph, the most efficient choice is`,
  options: ['DFS', 'BFS', 'Bellman–Ford', 'Floyd–Warshall'],
  answer: 'B',
  hints: ['Which traversal visits vertices in increasing order of distance?', 'It runs in O(V + E).'],
  sol: R`**BFS** explores level by level, so it gives shortest edge counts in $O(V+E)$.` },

{ id: 'da-pdsa-008', papers: P, subject: 'pdsa', topic: 'Stacks and queues', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Elements 1, 2, 3, 4 are pushed onto a stack in this order, and pops may happen at any time. Which output sequence is **impossible**?`,
  options: ['4, 3, 2, 1', '1, 2, 3, 4', '3, 1, 2, 4', '2, 1, 4, 3'],
  answer: 'C',
  hints: ['After popping 3, the stack still has 1, 2 with 2 on top.', 'Can 1 come out before 2 then?'],
  sol: R`To output 3 first, 1 and 2 are still on the stack with 2 on top, so 1 cannot come before 2. **3, 1, 2, 4** is impossible.` },

{ id: 'da-pdsa-009', papers: P, subject: 'pdsa', topic: 'Hash tables', type: 'NAT', marks: 2, source: 'practice',
  q: R`A hash table with chaining has 100 slots and stores 250 keys with simple uniform hashing. The expected number of key comparisons in an **unsuccessful** search (not counting the hash computation) is ________.`,
  answer: [2.5, 2.5],
  hints: ['Load factor α = n / m.', 'An unsuccessful search scans one whole chain: expected length α.'],
  sol: R`$\alpha = 250/100 = \mathbf{2.5}$.` },

/* ---------------- Database Management & Warehousing ---------------- */
{ id: 'da-dbw-001', papers: P, subject: 'dbw', topic: 'Data warehouse schemas', type: 'MCQ', marks: 1, source: 'practice',
  q: R`In which data warehouse schema are the dimension tables normalized into several related tables?`,
  options: ['Star schema', 'Snowflake schema', 'Fact constellation only', 'Flat schema'],
  answer: 'B',
  hints: ['Picture a star whose points branch further.', 'Normalising dimensions reduces redundancy but adds joins.'],
  sol: R`The **snowflake schema** normalises dimensions (e.g. city → state → country tables).` },

{ id: 'da-dbw-002', papers: P, subject: 'dbw', topic: 'Data transformation: normalization', type: 'NAT', marks: 1, source: 'practice',
  q: R`Using min-max normalization to $[0, 1]$, an attribute with min 20 and max 100 maps the value 60 to ________.`,
  answer: [0.5, 0.5],
  hints: ["v' = (v − min) / (max − min).", '(60 − 20) / 80.'],
  sol: R`$40/80 = \mathbf{0.5}$.` },

{ id: 'da-dbw-003', papers: P, subject: 'dbw', topic: 'Data transformation: normalization', type: 'NAT', marks: 1, source: 'practice',
  q: R`An attribute has mean 60 and standard deviation 5. The z-score normalized value of 70 is ________.`,
  answer: [2, 2],
  hints: ['z = (x − μ) / σ.', '(70 − 60) / 5.'],
  sol: R`$10/5 = \mathbf{2}$.` },

{ id: 'da-dbw-004', papers: P, subject: 'dbw', topic: 'Data cube and concept hierarchies', type: 'NAT', marks: 2, source: 'practice',
  q: R`A data cube has 3 dimensions. Each dimension has a concept hierarchy with 2 levels (not counting the virtual top level "all"). The total number of cuboids is ________.`,
  answer: [27, 27],
  hints: ['With hierarchies, total cuboids = Π (Lᵢ + 1).', 'Each dimension contributes 2 + 1 = 3 choices.'],
  sol: R`$(2+1)^3 = \mathbf{27}$. (Without hierarchies it would be $2^3 = 8$.)` },

{ id: 'da-dbw-005', papers: P, subject: 'dbw', topic: 'OLAP operations', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Choosing a single value on one dimension of a cube (e.g. Year = 2025) to get a sub-cube is called`,
  options: ['Roll-up', 'Drill-down', 'Slice', 'Pivot'],
  answer: 'C',
  hints: ['A selection on one dimension.', 'Dice selects on two or more dimensions.'],
  sol: R`That is a **slice**. Dice = selection on several dimensions; roll-up/drill-down move along hierarchies; pivot rotates the axes.` },

{ id: 'da-dbw-006', papers: P, subject: 'dbw', topic: 'Measures', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Which of the following aggregate measures is **holistic**?`,
  options: ['SUM', 'COUNT', 'AVG', 'MEDIAN'],
  answer: 'D',
  hints: ['Distributive: can be merged from partial results (sum, count). Algebraic: computed from a fixed number of distributive values (avg = sum/count).', 'Which one cannot be computed from bounded-size summaries of the parts?'],
  sol: R`**MEDIAN** is holistic: no constant-size summary of the partitions is enough to compute it.` },

{ id: 'da-dbw-007', papers: P, subject: 'dbw', topic: 'SQL', type: 'NAT', marks: 2, source: 'practice',
  q: R`Tables: R(a) has values {1, 2, 2, 3} and S(a) has values {2, 3, 3, 4}. How many rows does the following return?
~~~
SELECT * FROM R INNER JOIN S ON R.a = S.a;
~~~`,
  answer: [4, 4],
  hints: ['Count matches value by value; duplicates multiply.', 'Value 2: 2 × 1; value 3: 1 × 2.'],
  sol: R`$2\cdot1 + 1\cdot2 = \mathbf{4}$ rows.` },

{ id: 'da-dbw-008', papers: P, subject: 'dbw', topic: 'Discretization', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Splitting a numeric attribute into bins so that each bin holds about the same number of records is called`,
  options: ['Equal-width binning', 'Equal-frequency (equal-depth) binning', 'Z-score normalization', 'Clustering-based sampling'],
  answer: 'B',
  hints: ['"Same number of records" means the same frequency.', 'Equal-width gives the same range per bin.'],
  sol: R`**Equal-frequency (equal-depth) binning**.` },

/* ---------------- Machine Learning ---------------- */
{ id: 'da-ml-001', papers: P, subject: 'ml', topic: 'Simple linear regression', type: 'NAT', marks: 2, source: 'practice',
  q: R`Fit a least-squares line $y = \beta_0 + \beta_1 x$ to the points (1, 2), (2, 3), (3, 5). The slope $\beta_1$ is ________.`,
  answer: [1.5, 1.5],
  hints: ['β₁ = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)².', 'x̄ = 2, ȳ = 10/3.'],
  sol: R`$S_{xy} = (-1)(-\tfrac43) + 0 + (1)(\tfrac53) = 3$, $S_{xx} = 2$ → $\beta_1 = \mathbf{1.5}$.` },

{ id: 'da-ml-002', papers: P, subject: 'ml', topic: 'Naive Bayes', type: 'NAT', marks: 2, source: 'practice',
  q: R`In a spam filter, $P(\text{spam}) = 0.4$, $P(\text{"offer"} \mid \text{spam}) = 0.6$ and $P(\text{"offer"} \mid \text{ham}) = 0.1$. The probability that an email containing "offer" is spam is ________ (up to 2 decimals).`,
  answer: [0.8, 0.8],
  hints: ['Apply Bayes: numerator 0.4 × 0.6.', 'Denominator adds 0.6 × 0.1.'],
  sol: R`$\frac{0.24}{0.24 + 0.06} = \mathbf{0.8}$.` },

{ id: 'da-ml-003', papers: P, subject: 'ml', topic: 'Decision trees', type: 'NAT', marks: 2, source: 'practice',
  q: R`A node has 9 positive and 5 negative examples. Its entropy (base 2) is ________ (up to 2 decimals).`,
  answer: [0.93, 0.95],
  hints: ['H = −p log₂ p − q log₂ q.', 'p = 9/14, q = 5/14.'],
  sol: R`$-\frac{9}{14}\log_2\frac{9}{14} - \frac{5}{14}\log_2\frac{5}{14} \approx 0.410 + 0.530 = \mathbf{0.940}$.` },

{ id: 'da-ml-004', papers: P, subject: 'ml', topic: 'Logistic regression', type: 'NAT', marks: 1, source: 'practice',
  q: R`In logistic regression, the linear score of a point is $w^Tx + b = \ln 3$. The predicted probability of class 1 is ________ (up to 2 decimals).`,
  answer: [0.75, 0.75],
  hints: ['σ(z) = 1 / (1 + e^{−z}).', 'e^{−ln 3} = 1/3.'],
  sol: R`$\frac{1}{1 + 1/3} = \mathbf{0.75}$.` },

{ id: 'da-ml-005', papers: P, subject: 'ml', topic: 'k-means clustering', type: 'NAT', marks: 2, source: 'practice',
  q: R`1-D points {1, 2, 4, 8, 9, 10} are clustered with k-means (k = 2), starting with centroids 1 and 10. After one assignment + update step, the new centroid of the first cluster is ________ (up to 2 decimals).`,
  answer: [2.33, 2.34],
  hints: ['Assign each point to its nearest centroid.', '4 is 3 away from 1 and 6 away from 10.'],
  sol: R`Cluster 1 = {1, 2, 4} → mean $7/3 \approx \mathbf{2.33}$. Cluster 2 = {8, 9, 10} → 9.` },

{ id: 'da-ml-006', papers: P, subject: 'ml', topic: 'PCA', type: 'NAT', marks: 1, source: 'practice',
  q: R`A covariance matrix has eigenvalues 5, 3 and 2. The fraction of total variance explained by the first principal component is ________.`,
  answer: [0.5, 0.5],
  hints: ['Variance explained by a PC = its eigenvalue.', 'Divide by the trace, 10.'],
  sol: R`$5/10 = \mathbf{0.5}$.` },

{ id: 'da-ml-007', papers: P, subject: 'ml', topic: 'Bias-variance trade-off', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Which of the following statements are TRUE?`,
  options: ['Increasing λ in ridge regression typically increases bias and decreases variance.', 'In k-NN, a very small k (e.g. k = 1) tends to give high variance.', 'Adding more training data usually reduces variance.', 'A very deep, unpruned decision tree usually has high bias.'],
  answer: ['A', 'B', 'C'],
  hints: ['Regularisation shrinks the coefficients, giving a simpler model.', 'Deep trees memorise the training data.'],
  sol: R`(A), (B), (C) are true. (D) is false: deep trees overfit — **low bias, high variance**.` },

{ id: 'da-ml-008', papers: P, subject: 'ml', topic: 'Cross-validation', type: 'NAT', marks: 1, source: 'practice',
  q: R`Leave-one-out cross-validation on a dataset of 50 points trains how many models?`,
  answer: [50, 50],
  hints: ['LOOCV = k-fold with k = n.', 'Each point is held out once.'],
  sol: R`**50** models.` },

{ id: 'da-ml-009', papers: P, subject: 'ml', topic: 'Hierarchical clustering', type: 'NAT', marks: 1, source: 'practice',
  q: R`On a line, cluster X = {1, 2} and cluster Y = {6, 9}. The single-linkage distance between X and Y is ________.`,
  answer: [4, 4],
  hints: ['Single linkage uses the closest pair.', 'Complete linkage would use the farthest pair (9 − 1 = 8).'],
  sol: R`Closest pair (2, 6) → **4**.` },

{ id: 'da-ml-010', papers: P, subject: 'ml', topic: 'Feed-forward neural networks', type: 'NAT', marks: 2, source: 'practice',
  q: R`A fully connected network has 4 inputs, one hidden layer of 5 units and 3 outputs, with biases in the hidden and output layers. The total number of trainable parameters is ________.`,
  answer: [43, 43],
  hints: ['Layer parameters = inputs × outputs + outputs (biases).', '(4·5 + 5) + (5·3 + 3).'],
  sol: R`$25 + 18 = \mathbf{43}$.` },

{ id: 'da-ml-011', papers: P, subject: 'ml', topic: 'Support vector machines', type: 'NAT', marks: 1, source: 'practice',
  q: R`A hard-margin linear SVM has weight vector $w = (3, 4)$. The width of the margin (distance between the two supporting hyperplanes) is ________.`,
  answer: [0.4, 0.4],
  hints: ['Margin = 2 / ‖w‖.', '‖w‖ = 5.'],
  sol: R`$2/5 = \mathbf{0.4}$.` },

{ id: 'da-ml-012', papers: P, subject: 'ml', topic: 'Linear discriminant analysis', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Linear discriminant analysis (LDA) gives a **linear** decision boundary because it assumes`,
  options: ['Classes have equal priors', 'Class-conditional densities are Gaussian with a common covariance matrix', 'Features are conditionally independent given the class', 'Data is linearly separable'],
  answer: 'B',
  hints: ['With different covariances you get QDA.', 'The quadratic terms cancel only if the Σ_k are equal.'],
  sol: R`With a **shared covariance** Σ, the $x^T\Sigma^{-1}x$ terms cancel in the log-ratio, leaving a linear boundary. Different covariances give QDA (quadratic). Option (C) is the naive Bayes assumption.` },

{ id: 'da-ml-013', papers: P, subject: 'ml', topic: 'k-nearest neighbour', type: 'MCQ', marks: 1, source: 'practice',
  q: R`A query point has 5 nearest neighbours with labels (nearest first): A, B, B, A, A. The prediction with 3-NN and with 5-NN (majority vote) is`,
  options: ['A and A', 'B and A', 'B and B', 'A and B'],
  answer: 'B',
  hints: ['3-NN looks at A, B, B.', '5-NN looks at all five.'],
  sol: R`3-NN: B wins 2–1 → **B**. 5-NN: A wins 3–2 → **A**.` },

{ id: 'da-ml-014', papers: P, subject: 'ml', topic: 'Ridge regression', type: 'MCQ', marks: 2, source: 'practice',
  q: R`The closed-form ridge regression estimate (penalty $\lambda\|\beta\|^2$) is`,
  options: [R`$(X^TX)^{-1}X^Ty$`, R`$(X^TX + \lambda I)^{-1}X^Ty$`, R`$(X^TX - \lambda I)^{-1}X^Ty$`, R`$X^T(XX^T + \lambda)^{-1}$`],
  answer: 'B',
  hints: ['Differentiate ‖y − Xβ‖² + λ‖β‖² and set it to zero.', '−2Xᵀ(y − Xβ) + 2λβ = 0.'],
  sol: R`$(X^TX + \lambda I)\beta = X^Ty$ → $\hat\beta = \mathbf{(X^TX + \lambda I)^{-1}X^Ty}$. Adding $\lambda I$ also makes the matrix invertible.` },

/* ---------------- Artificial Intelligence ---------------- */
{ id: 'da-ai-001', papers: P, subject: 'ai', topic: 'Search', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Which of the following statements are TRUE?`,
  options: ['BFS is complete and optimal when all step costs are equal.', 'DFS is optimal.', 'A* tree search with an admissible heuristic is optimal.', 'Uniform-cost search expands nodes in order of path cost g(n).'],
  answer: ['A', 'C', 'D'],
  hints: ['DFS may find a deep solution before a shallow one.', 'Admissible: h(n) never overestimates.'],
  sol: R`(A), (C), (D) are standard results. DFS is neither optimal nor (in infinite spaces) complete.` },

{ id: 'da-ai-002', papers: P, subject: 'ai', topic: 'Adversarial search', type: 'NAT', marks: 2, source: 'practice',
  q: R`A MAX root has three MIN children. Their leaves (left to right) are: MIN₁: 3, 12, 8; MIN₂: 2, 4, 6; MIN₃: 14, 5, 2. With alpha-beta pruning in left-to-right order, how many leaves are **pruned** (never evaluated)?`,
  answer: [2, 2],
  hints: ['After MIN₁ the root has α = 3.', 'In MIN₂, seeing 2 ≤ α allows a cut. In MIN₃ no leaf is ≤ 3 until the last one.'],
  sol: R`MIN₁ = 3 (α = 3). MIN₂: first leaf 2 ≤ 3 → prune 4 and 6 (2 leaves). MIN₃: 14, 5 > 3, so continue; the last leaf 2 is still evaluated. Root value 3. Pruned: **2**.` },

{ id: 'da-ai-003', papers: P, subject: 'ai', topic: 'Bayesian networks', type: 'NAT', marks: 2, source: 'practice',
  q: R`In a Bayesian network A → B, $P(A) = 0.3$, $P(B \mid A) = 0.9$ and $P(B \mid \neg A) = 0.2$. Then $P(B) = $ ________ (up to 2 decimals).`,
  answer: [0.41, 0.41],
  hints: ['Marginalise over A (law of total probability).', '0.3 × 0.9 + 0.7 × 0.2.'],
  sol: R`$0.27 + 0.14 = \mathbf{0.41}$.` },

{ id: 'da-ai-004', papers: P, subject: 'ai', topic: 'Conditional independence', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Which of the following conditional-independence statements hold in **every** distribution consistent with the given Bayesian network structure?`,
  options: [R`Chain $A \to B \to C$: $A \perp C \mid B$`, R`Fork $A \leftarrow B \to C$: $A \perp C \mid B$`, R`Collider $A \to C \leftarrow B$: $A \perp B$`, R`Collider $A \to C \leftarrow B$: $A \perp B \mid C$`],
  answer: ['A', 'B', 'C'],
  hints: ['Observing the middle node blocks chains and forks.', 'Observing a collider OPENS the path (explaining away).'],
  sol: R`Chains and forks are blocked by observing the middle node: (A), (B). A collider path is blocked when the collider is unobserved: (C). Conditioning on the collider makes A and B dependent, so (D) fails.` },

{ id: 'da-ai-005', papers: P, subject: 'ai', topic: 'Propositional logic', type: 'MCQ', marks: 1, source: 'practice',
  q: R`From premises $P \to Q$ and $\neg Q$, which conclusion is valid?`,
  options: [R`$P$`, R`$\neg P$`, R`$Q$`, 'Nothing can be concluded'],
  answer: 'B',
  hints: ['This is modus tollens.', 'If P were true, Q would be true.'],
  sol: R`Modus tollens gives **¬P**.` },

{ id: 'da-ai-006', papers: P, subject: 'ai', topic: 'Heuristics', type: 'MCQ', marks: 1, source: 'practice',
  q: R`A heuristic $h$ is admissible if, for every node $n$ (with $h^*(n)$ the true cost to the nearest goal),`,
  options: [R`$h(n) \ge h^*(n)$`, R`$h(n) \le h^*(n)$`, R`$h(n) = h^*(n)$`, R`$h(n) \le c(n, n') + h(n')$ only`],
  answer: 'B',
  hints: ['It must never overestimate.', 'Option D is the definition of consistency.'],
  sol: R`Admissible: $h(n) \le h^*(n)$ (optimistic). Option D defines **consistency**, which implies admissibility (given $h(\text{goal}) = 0$).` },

{ id: 'da-ai-007', papers: P, subject: 'ai', topic: 'Approximate inference', type: 'MCQ', marks: 1, source: 'practice',
  q: R`In **likelihood weighting** for Bayesian-network inference,`,
  options: ['Samples that disagree with the evidence are thrown away', 'Evidence variables are fixed to their observed values and each sample is weighted by the likelihood of the evidence', 'Variables are summed out one at a time', 'Samples are drawn only from the posterior directly'],
  answer: 'B',
  hints: ['Option A describes rejection sampling.', 'Option C describes exact variable elimination.'],
  sol: R`Likelihood weighting **fixes evidence values and weights each sample** by $\prod P(e_i \mid \text{parents})$, so no samples are wasted.` },

{ id: 'da-ai-008', papers: P, subject: 'ai', topic: 'Predicate logic', type: 'MCQ', marks: 1, source: 'practice',
  q: R`"Every student likes some course" is correctly written as`,
  options: [R`$\exists c\, \forall s\, (\text{Student}(s) \to \text{Likes}(s,c))$`, R`$\forall s\, (\text{Student}(s) \to \exists c\, \text{Likes}(s,c))$`, R`$\forall s\, \exists c\, (\text{Student}(s) \land \text{Likes}(s,c))$`, R`$\forall s\, (\text{Student}(s) \land \exists c\, \text{Likes}(s,c))$`],
  answer: 'B',
  hints: ['Use → with ∀ and ∧ with ∃.', 'Each student may like a different course, so ∃ comes after ∀.'],
  sol: R`**∀s (Student(s) → ∃c Likes(s,c))**. Option A says one single course is liked by all; C and D wrongly claim everything is a student.` }

]; })());
