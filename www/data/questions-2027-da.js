/* GATE 2027 predicted paper — DA subject questions (Q11–65).
   Original questions written for GateMentor, following the mix of the DA papers 2024–2026
   (Probability & Statistics and Machine Learning carry the most marks). */
window.GM = window.GM || {};
(GM.questions = GM.questions || []).push(...(() => { const R = String.raw; const P = ['DA']; const M = { source: 'practice', mock: 'gate2027' }; return [

/* ---------- 1-mark questions (Q11–35) ---------- */
{ id: 'p27-da-11', qno: 11, papers: P, subject: 'ps', topic: 'Distributions: binomial variance', type: 'MCQ', marks: 1, ...M,
  q: R`X follows a binomial distribution with $n = 10$ and $p = 0.3$. The variance of X is`,
  options: ['2.1', '3', '0.21', '7'],
  answer: 'A',
  hints: [R`$\text{Var}(X) = np(1 - p)$.`, 'Multiply the three numbers.'],
  sol: R`$10 \times 0.3 \times 0.7 = \mathbf{2.1}$. → **(A)**` },

{ id: 'p27-da-12', qno: 12, papers: P, subject: 'ps', topic: 'Distributions: exponential (memoryless)', type: 'MCQ', marks: 1, ...M,
  q: R`X is exponentially distributed with rate $\lambda = 0.5$. The value of $P(X > 5 \mid X > 3)$ is`,
  options: [R`$e^{-1}$`, R`$e^{-2.5}$`, R`$e^{-1.5}$`, R`$1 - e^{-1}$`],
  answer: 'A',
  hints: ['The exponential distribution is memoryless.', R`$P(X > s + t \mid X > s) = P(X > t)$.`],
  sol: R`$P(X > 5 \mid X > 3) = P(X > 2) = e^{-0.5 \times 2} = e^{-1}$ → **(A)**.` },

{ id: 'p27-da-13', qno: 13, papers: P, subject: 'ps', topic: 'Probability: independent events', type: 'MCQ', marks: 1, ...M,
  q: R`A and B are independent events with $P(A) = 0.5$ and $P(B) = 0.4$. The value of $P(A \cup B)$ is`,
  options: ['0.9', '0.2', '0.7', '0.5'],
  answer: 'C',
  hints: [R`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`, R`For independent events, $P(A \cap B) = P(A)P(B)$.`],
  sol: R`$0.5 + 0.4 - 0.2 = \mathbf{0.7}$. → **(C)**` },

{ id: 'p27-da-14', qno: 14, papers: P, subject: 'ps', topic: 'Random variables: correlation', type: 'MSQ', marks: 1, ...M,
  q: R`For random variables X and Y with non-zero, finite variances, which of the following statements is/are TRUE? ($\rho$ denotes the correlation coefficient.)`,
  options: [R`$-1 \le \rho(X, Y) \le 1$`, R`If X and Y are independent, then $\rho(X, Y) = 0$.`, R`If $\rho(X, Y) = 0$, then X and Y are independent.`, R`$\rho(2X + 3, Y) = \rho(X, Y)$`],
  answer: ['A', 'B', 'D'],
  hints: ['Zero correlation only rules out a linear relationship.', 'Correlation does not change under a positive scaling or a shift.'],
  sol: R`(A) True (Cauchy–Schwarz). (B) True. (C) False: take $X \sim U(-1, 1)$, $Y = X^2$: $\rho = 0$ but Y depends on X. (D) True: positive scale and shift cancel → **A, B, D**.` },

{ id: 'p27-da-15', qno: 15, papers: P, subject: 'la', topic: 'Vector spaces: rank', type: 'MCQ', marks: 1, ...M,
  q: R`The rank of the matrix $\begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 1 & 1 \end{pmatrix}$ is`,
  options: ['1', '3', '0', '2'],
  answer: 'D',
  hints: ['Look for a row that is a multiple of another.', 'Is row 3 a multiple of row 1?'],
  sol: R`Row 2 = 2 × row 1. Row 3 is not a multiple of row 1, so rows 1 and 3 are independent → rank **2**. → **(D)**` },

{ id: 'p27-da-16', qno: 16, papers: P, subject: 'la', topic: 'Eigenvalues: idempotent matrices', type: 'MCQ', marks: 1, ...M,
  q: R`A is a $4 \times 4$ real matrix with $A^2 = A$ and $\text{trace}(A) = 2$. The value of $\det(A + I)$ is`,
  options: ['2', '4', '6', '16'],
  answer: 'B',
  hints: [R`If $Av = \lambda v$, then $A^2 v = \lambda^2 v$. So $\lambda^2 = \lambda$.`, 'The trace is the sum of the eigenvalues.'],
  sol: R`Eigenvalues are 0 or 1; trace 2 → two 1s and two 0s. (Idempotent matrices are diagonalizable.) Eigenvalues of $A + I$: 2, 2, 1, 1 → $\det = \mathbf{4}$. → **(B)**` },

{ id: 'p27-da-17', qno: 17, papers: P, subject: 'calc', topic: 'Limits: Taylor series', type: 'NAT', marks: 1, ...M,
  q: R`The value of $\displaystyle\lim_{x \to 0} \frac{\sin x - x}{x^3}$ is ________ (rounded off to two decimal places).`,
  answer: [-0.17, -0.16],
  hints: [R`$\sin x = x - \frac{x^3}{6} + \dots$`, 'Substitute and cancel.'],
  sol: R`$\frac{-x^3/6 + O(x^5)}{x^3} \to -\frac16 \approx \mathbf{-0.17}$.` },

{ id: 'p27-da-18', qno: 18, papers: P, subject: 'calc', topic: 'Continuity and differentiability', type: 'MCQ', marks: 1, ...M,
  q: R`The function $f(x) = |x|^3$ at $x = 0$ is`,
  options: [R`differentiable, with $f'(0) = 0$`, 'continuous but not differentiable', 'not continuous', R`differentiable, with $f'(0) = 1$`],
  answer: 'A',
  hints: [R`Use the definition: $\lim_{h\to 0} \frac{f(h) - f(0)}{h}$.`, R`$\frac{|h|^3}{h} = h|h|$.`],
  sol: R`$\frac{|h|^3}{h} = h|h| \to 0$ from both sides → differentiable with $f'(0) = 0$ → **(A)**.` },

{ id: 'p27-da-19', qno: 19, papers: P, subject: 'pdsa', topic: 'Python: lists and aliasing', type: 'MCQ', marks: 1, ...M,
  q: R`What does the following Python code print?
~~~
a = [1, 2, 3]
b = a
b.append(4)
print(len(a), len(b))
~~~`,
  options: ['4 4', '3 4', '4 3', '3 3'],
  answer: 'A',
  hints: ['Assignment does not copy a list.', 'a and b name the same object.'],
  sol: R`b = a makes both names refer to the same list, so appending through b changes a too → **4 4** → **(A)**.` },

{ id: 'p27-da-20', qno: 20, papers: P, subject: 'pdsa', topic: 'Sorting: inversions and insertion sort', type: 'MCQ', marks: 1, ...M,
  q: R`Insertion sort is run on the array [5, 3, 4, 1, 2]. The number of swaps of adjacent elements it performs is`,
  options: ['6', '7', '8', '10'],
  answer: 'C',
  hints: ['Each adjacent swap removes exactly one inversion.', 'Count pairs (i < j) with a[i] > a[j].'],
  sol: R`Inversions: 5 with 3, 4, 1, 2 (4); 3 with 1, 2 (2); 4 with 1, 2 (2) → **8**. → **(C)**` },

{ id: 'p27-da-21', qno: 21, papers: P, subject: 'pdsa', topic: 'Searching: binary search comparisons', type: 'MCQ', marks: 1, ...M,
  q: R`Binary search is used on a sorted array of 1000 distinct elements. The maximum number of comparisons (of the key with an array element) needed for a successful search is`,
  options: ['10', '9', '11', '500'],
  answer: 'A',
  hints: ['Each comparison halves the range.', R`Worst case $= \lfloor \log_2 n \rfloor + 1$.`],
  sol: R`$\lfloor \log_2 1000 \rfloor + 1 = 9 + 1 = \mathbf{10}$. → **(A)**` },

{ id: 'p27-da-22', qno: 22, papers: P, subject: 'pdsa', topic: 'Data structures: stack operations', type: 'MCQ', marks: 1, ...M,
  q: R`Starting with an empty stack, the operations push(1), push(2), push(3), pop(), pop(), push(4), push(5), pop() are performed. The sum of the elements left in the stack is`,
  options: ['9', '5', '4', '1'],
  answer: 'B',
  hints: ['Track the stack after each step.', 'Pop removes the most recently pushed element.'],
  sol: R`[1, 2, 3] → [1] → [1, 4, 5] → [1, 4]. Sum **5**. → **(B)**` },

{ id: 'p27-da-23', qno: 23, papers: P, subject: 'pdsa', topic: 'Graphs: BFS', type: 'MSQ', marks: 1, ...M,
  q: R`Which of the following statements about breadth-first search (BFS) on a graph with V vertices and E edges, stored as adjacency lists, is/are TRUE?`,
  options: ['BFS from s finds the minimum number of edges from s to every reachable vertex.', 'BFS is implemented with a queue.', 'In an undirected graph, a non-tree edge of the BFS tree can join vertices whose levels differ by 2.', 'BFS runs in O(V + E) time.'],
  answer: ['A', 'B', 'D'],
  hints: ['BFS explores level by level.', 'If an edge joined levels i and i + 2, the deeper vertex would have been found at level i + 1.'],
  sol: R`(A), (B), (D) are standard facts. (C) False: in an undirected graph, every edge joins vertices whose levels differ by at most 1 → **A, B, D**.` },

{ id: 'p27-da-24', qno: 24, papers: P, subject: 'dbw', topic: 'Data warehousing: data cube cuboids', type: 'MCQ', marks: 1, ...M,
  q: R`A data cube has 4 dimensions, none of which has a concept hierarchy. The total number of cuboids (including the apex and base cuboids) is`,
  options: ['8', '4', '24', '16'],
  answer: 'D',
  hints: ['Each cuboid corresponds to a subset of the dimensions.', 'How many subsets does a 4-element set have?'],
  sol: R`$2^4 = \mathbf{16}$. → **(D)**` },

{ id: 'p27-da-25', qno: 25, papers: P, subject: 'dbw', topic: 'SQL: aggregates and NULL', type: 'MCQ', marks: 1, ...M,
  q: R`Column x of table T holds the values 3, NULL, 5, NULL, 7 (one per row). The result of SELECT COUNT(*) − COUNT(x) FROM T is`,
  options: ['3', '5', '0', '2'],
  answer: 'D',
  hints: ['COUNT(*) counts rows.', 'COUNT(x) skips NULLs.'],
  sol: R`$5 - 3 = \mathbf{2}$. → **(D)**` },

{ id: 'p27-da-26', qno: 26, papers: P, subject: 'dbw', topic: 'Data warehousing: OLAP operations', type: 'MCQ', marks: 1, ...M,
  q: R`Moving from a view of sales per city to a view of sales per country is an example of which OLAP operation?`,
  options: ['Roll-up', 'Drill-down', 'Slice', 'Pivot'],
  answer: 'A',
  hints: ['Is the data becoming more or less detailed?', 'Climbing a concept hierarchy aggregates the data.'],
  sol: R`City → country climbs the location hierarchy and aggregates: **roll-up** → **(A)**.` },

{ id: 'p27-da-27', qno: 27, papers: P, subject: 'ml', topic: 'Classification: k-nearest neighbours (bias–variance)', type: 'MCQ', marks: 1, ...M,
  q: R`In a k-nearest-neighbour classifier, as k is increased from 1, typically`,
  options: ['bias increases and variance decreases', 'bias decreases and variance increases', 'both bias and variance increase', 'both bias and variance decrease'],
  answer: 'A',
  hints: ['k = 1 follows every point, including noise.', 'A large k averages over many neighbours, smoothing the boundary.'],
  sol: R`Larger k gives a smoother, simpler decision boundary: more bias, less variance → **(A)**.` },

{ id: 'p27-da-28', qno: 28, papers: P, subject: 'ml', topic: 'Decision trees: entropy', type: 'NAT', marks: 1, ...M,
  q: R`A decision-tree node has 6 positive and 2 negative examples. Its entropy (with logarithm to base 2) is ________ (rounded off to two decimal places).`,
  answer: [0.8, 0.82],
  hints: [R`$H = -\sum p_i \log_2 p_i$.`, 'Here the proportions are 3/4 and 1/4.'],
  sol: R`$H = -\tfrac34\log_2\tfrac34 - \tfrac14\log_2\tfrac14 = 0.311 + 0.5 = \mathbf{0.81}$.` },

{ id: 'p27-da-29', qno: 29, papers: P, subject: 'ml', topic: 'Regression: ridge regression', type: 'MSQ', marks: 1, ...M,
  q: R`Which of the following statements about ridge regression (with regularisation parameter $\lambda > 0$) is/are TRUE?`,
  options: [R`It adds the penalty $\lambda\lVert w \rVert_2^2$ to the squared-error loss.`, R`Increasing $\lambda$ shrinks the weights towards zero.`, 'It typically sets many weights exactly to zero.', R`It has the closed-form solution $w = (X^\top X + \lambda I)^{-1}X^\top y$.`],
  answer: ['A', 'B', 'D'],
  hints: ['Ridge uses the L2 norm; lasso uses the L1 norm.', 'Which norm produces exact zeros?'],
  sol: R`(A), (B), (D) are true. (C) describes lasso (L1), not ridge → **A, B, D**.` },

{ id: 'p27-da-30', qno: 30, papers: P, subject: 'ml', topic: 'PCA: explained variance', type: 'MCQ', marks: 1, ...M,
  q: R`The eigenvalues of the covariance matrix of a 4-dimensional dataset are 5, 3, 1.5 and 0.5. The fraction of the total variance captured by the first two principal components is`,
  options: ['0.5', '0.8', '0.53', '0.95'],
  answer: 'B',
  hints: ['Each eigenvalue is the variance along its principal component.', 'Divide by the sum of all eigenvalues.'],
  sol: R`$\frac{5 + 3}{5 + 3 + 1.5 + 0.5} = \frac{8}{10} = \mathbf{0.8}$. → **(B)**` },

{ id: 'p27-da-31', qno: 31, papers: P, subject: 'ml', topic: 'Clustering: supervised vs unsupervised', type: 'MCQ', marks: 1, ...M,
  q: R`Which one of the following is an unsupervised learning algorithm?`,
  options: ['Logistic regression', 'Support vector machine', 'k-means clustering', 'Naive Bayes classifier'],
  answer: 'C',
  hints: ['Which method needs no labels?', 'Clustering groups unlabelled points.'],
  sol: R`k-means uses no labels → **(C)**. The others are supervised classifiers.` },

{ id: 'p27-da-32', qno: 32, papers: P, subject: 'ml', topic: 'Classification: precision and recall', type: 'NAT', marks: 1, ...M,
  q: R`A classifier has 20 true positives, 5 false positives and 10 false negatives. Its recall is ________ (rounded off to two decimal places).`,
  answer: [0.66, 0.67],
  hints: ['Recall = TP / (TP + FN).', 'False positives affect precision, not recall.'],
  sol: R`$\frac{20}{20 + 10} = \mathbf{0.67}$. (Precision would be $\frac{20}{25} = 0.8$.)` },

{ id: 'p27-da-33', qno: 33, papers: P, subject: 'ai', topic: 'Search: admissible heuristics', type: 'MSQ', marks: 1, ...M,
  q: R`For the 8-puzzle, which of the following heuristics is/are admissible?`,
  options: ['Number of misplaced tiles', 'Sum of Manhattan distances of the tiles from their goal positions', 'Twice the sum of Manhattan distances', 'h(n) = 0 for every state'],
  answer: ['A', 'B', 'D'],
  hints: ['Admissible: never more than the true cost.', 'Each move shifts one tile by one square.'],
  sol: R`(A) and (B) never overestimate; (D) trivially. (C) can overestimate (e.g. one tile one step away: true cost 1, heuristic 2) → **A, B, D**.` },

{ id: 'p27-da-34', qno: 34, papers: P, subject: 'ai', topic: 'Logic: inference rules', type: 'MCQ', marks: 1, ...M,
  q: R`The inference rule that derives Q from P and $P \to Q$ is called`,
  options: ['Modus tollens', 'Modus ponens', 'Resolution', 'Contraposition'],
  answer: 'B',
  hints: ['"ponens" = affirming.', 'Modus tollens works from ¬Q.'],
  sol: R`**Modus ponens** → **(B)**.` },

{ id: 'p27-da-35', qno: 35, papers: P, subject: 'ai', topic: 'Bayesian networks: number of parameters', type: 'MCQ', marks: 1, ...M,
  q: R`A Bayesian network has Boolean variables A, B, C, D with edges A → C, B → C and C → D. The number of independent parameters needed to specify its conditional probability tables is`,
  options: ['15', '6', '8', '10'],
  answer: 'C',
  hints: ['A Boolean node with k Boolean parents needs $2^k$ numbers.', 'Add them up over the nodes.'],
  sol: R`A: 1, B: 1, C: $2^2 = 4$, D: 2 → **8** (a full joint table would need 15). → **(C)**` },

/* ---------- 2-mark questions (Q36–65) ---------- */
{ id: 'p27-da-36', qno: 36, papers: P, subject: 'ps', topic: "Probability: Bayes' theorem (medical test)", type: 'NAT', marks: 2, ...M,
  q: R`A disease affects 1% of a population. A test detects it in 95% of people who have it, and gives a false positive for 5% of people who do not. A randomly chosen person tests positive. The probability that the person has the disease is ________ (rounded off to two decimal places).`,
  answer: [0.16, 0.17],
  hints: ['Draw a tree for 10 000 people.', R`$P(D \mid +) = \frac{P(+ \mid D)P(D)}{P(+)}$.`],
  sol: R`$P(+) = 0.95 \times 0.01 + 0.05 \times 0.99 = 0.0095 + 0.0495 = 0.059$. $P(D \mid +) = \frac{0.0095}{0.059} \approx \mathbf{0.16}$.` },

{ id: 'p27-da-37', qno: 37, papers: P, subject: 'ps', topic: 'Random variables: sum of uniforms', type: 'NAT', marks: 2, ...M,
  q: R`X and Y are independent and each uniformly distributed on $[0, 1]$. The value of $P(X + Y \le 1.5)$ is ________ (rounded off to three decimal places).`,
  answer: [0.875, 0.875],
  hints: ['Draw the unit square and the line x + y = 1.5.', 'The region above the line is a small triangle.'],
  sol: R`Above the line: a right triangle with legs 0.5, area $\frac{0.25}{2} = 0.125$. So $1 - 0.125 = \mathbf{0.875}$.` },

{ id: 'p27-da-38', qno: 38, papers: P, subject: 'ps', topic: "Probability: Bayes' theorem (coins)", type: 'NAT', marks: 2, ...M,
  q: R`A bag contains one fair coin and one coin with heads on both sides. A coin is picked at random and tossed, and it shows heads. The probability that the two-headed coin was picked is ________ (rounded off to two decimal places).`,
  answer: [0.66, 0.67],
  hints: [R`$P(H) = \tfrac12 \cdot \tfrac12 + \tfrac12 \cdot 1$.`, 'Divide the two-headed branch by P(H).'],
  sol: R`$P(H) = 0.75$. $P(\text{two-headed} \mid H) = \frac{0.5}{0.75} = \frac23 \approx \mathbf{0.67}$.` },

{ id: 'p27-da-39', qno: 39, papers: P, subject: 'ps', topic: 'Inference: central limit theorem', type: 'NAT', marks: 2, ...M,
  q: R`A population has mean 50 and standard deviation 10. A random sample of size 100 is taken. Using the central limit theorem, the probability that the sample mean exceeds 52 is ________ (rounded off to three decimal places). (Use $\Phi(2) = 0.977$.)`,
  answer: [0.022, 0.024],
  hints: [R`The sample mean has standard error $\sigma/\sqrt n$.`, 'Convert 52 to a z-score.'],
  sol: R`$SE = \frac{10}{10} = 1$. $z = \frac{52 - 50}{1} = 2$. $P = 1 - 0.977 = \mathbf{0.023}$.` },

{ id: 'p27-da-40', qno: 40, papers: P, subject: 'ps', topic: 'Inference: confidence intervals', type: 'MCQ', marks: 2, ...M,
  q: R`A sample of size 25 is drawn from a normal population with known standard deviation 10. The margin of error of a 95% confidence interval for the mean is (Use $z_{0.025} = 1.96$.)`,
  options: ['1.96', '3.92', '0.78', '7.84'],
  answer: 'B',
  hints: [R`Margin $= z \cdot \sigma/\sqrt n$.`, R`$\sqrt{25} = 5$.`],
  sol: R`$1.96 \times \frac{10}{5} = \mathbf{3.92}$. → **(B)**` },

{ id: 'p27-da-41', qno: 41, papers: P, subject: 'ps', topic: 'Inference: hypothesis testing', type: 'MSQ', marks: 2, ...M,
  q: R`Which of the following statements about hypothesis testing is/are TRUE?`,
  options: [R`The p-value is the probability, assuming $H_0$ is true, of observing a result at least as extreme as the one observed.`, R`The p-value is the probability that $H_0$ is true.`, R`The probability of a Type I error equals the significance level $\alpha$.`, R`For a fixed $\alpha$, increasing the sample size increases the power of the test.`],
  answer: ['A', 'C', 'D'],
  hints: ['The p-value is computed assuming $H_0$; it is not a probability about $H_0$.', 'Power = 1 − P(Type II error).'],
  sol: R`(A) True — the definition. (B) False — a common misreading. (C) True. (D) True: more data narrows the sampling distribution → **A, C, D**.` },

{ id: 'p27-da-42', qno: 42, papers: P, subject: 'ps', topic: 'Distributions: Poisson process', type: 'NAT', marks: 2, ...M,
  q: R`Calls arrive at a help desk as a Poisson process at an average rate of 3 per hour. The probability of receiving at least 2 calls in a 30-minute period is ________ (rounded off to two decimal places).`,
  answer: [0.44, 0.45],
  hints: ['Scale the rate to the interval: λ = 3 × 0.5.', R`$P(X \ge 2) = 1 - P(0) - P(1)$.`],
  sol: R`$\lambda = 1.5$. $P(0) = e^{-1.5} = 0.2231$, $P(1) = 1.5e^{-1.5} = 0.3347$. $1 - 0.5578 = \mathbf{0.44}$.` },

{ id: 'p27-da-43', qno: 43, papers: P, subject: 'la', topic: 'Eigenvalues: matrix polynomials', type: 'NAT', marks: 2, ...M,
  q: R`Let $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$. The value of $\det(A^2 - 3A)$ is ________.`,
  answer: [-20, -20],
  hints: ['Find the eigenvalues from trace and determinant.', R`Eigenvalues of $p(A)$ are $p(\lambda)$.`],
  sol: R`Trace 7, det 10 → $\lambda = 5, 2$. $p(\lambda) = \lambda^2 - 3\lambda$: $p(5) = 10$, $p(2) = -2$. $\det = 10 \times (-2) = \mathbf{-20}$.` },

{ id: 'p27-da-44', qno: 44, papers: P, subject: 'la', topic: 'Projections: projection onto a line', type: 'NAT', marks: 2, ...M,
  q: R`Let $v = (3, 1, 2)^\top$ and $u = (1, 1, 0)^\top$. If p is the orthogonal projection of v onto the line spanned by u, the value of $\lVert v - p \rVert^2$ is ________.`,
  answer: [6, 6],
  hints: [R`$p = \frac{u^\top v}{u^\top u}u$.`, 'The residual v − p is perpendicular to u.'],
  sol: R`$u^\top v = 4$, $u^\top u = 2$ → $p = (2, 2, 0)$. $v - p = (1, -1, 2)$, squared length $1 + 1 + 4 = \mathbf{6}$.` },

{ id: 'p27-da-45', qno: 45, papers: P, subject: 'la', topic: 'SVD: singular values', type: 'MSQ', marks: 2, ...M,
  q: R`Let $A = \begin{pmatrix} 3 & 4 \\ 6 & 8 \\ 6 & 8 \end{pmatrix}$. Which of the following is/are TRUE?`,
  options: ['A has exactly two non-zero singular values.', 'The largest singular value of A is 15.', 'The rank of A is 1.', R`The eigenvalues of $A^\top A$ are 225 and 0.`],
  answer: ['B', 'C', 'D'],
  hints: [R`A has rank 1: $A = xy^\top$ with $x = (1, 2, 2)^\top$, $y = (3, 4)^\top$.`, R`Singular values are square roots of the eigenvalues of $A^\top A$.`],
  sol: R`Rows are multiples of (3, 4) → rank 1 (C), so only one non-zero singular value (A false): $\sigma = \lVert x \rVert \lVert y \rVert = 3 \times 5 = 15$ (B). $A^\top A$ has eigenvalues $\sigma^2 = 225$ and 0 (D) → **B, C, D**.` },

{ id: 'p27-da-46', qno: 46, papers: P, subject: 'la', topic: 'Quadratic forms: definiteness', type: 'MSQ', marks: 2, ...M,
  q: R`Consider the quadratic form $q(x_1, x_2) = 2x_1^2 + 2x_2^2 + 2x_1x_2$. Which of the following is/are TRUE?`,
  options: [R`$q(x) = x^\top A x$ with $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.`, 'q is indefinite.', R`The minimum of q on the unit circle $x_1^2 + x_2^2 = 1$ is 1.`, R`The maximum of q on the unit circle is 3.`],
  answer: ['A', 'C', 'D'],
  hints: ['Split the cross term equally between the two off-diagonal entries.', 'On the unit circle, q ranges between the smallest and largest eigenvalue of A.'],
  sol: R`$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, eigenvalues 3 and 1 (both positive → positive definite, so B is false). Min 1, max 3 on the unit circle → **A, C, D**.` },

{ id: 'p27-da-47', qno: 47, papers: P, subject: 'calc', topic: 'Taylor series: coefficients', type: 'NAT', marks: 2, ...M,
  q: R`The coefficient of $x^3$ in the Maclaurin series of $e^x \sin x$ is ________ (rounded off to two decimal places).`,
  answer: [0.33, 0.34],
  hints: [R`$e^x = 1 + x + \frac{x^2}{2} + \dots$, $\sin x = x - \frac{x^3}{6} + \dots$`, 'Multiply and collect the $x^3$ terms.'],
  sol: R`$x^3$ terms: $1 \cdot (-\frac{x^3}{6}) + \frac{x^2}{2} \cdot x = (-\frac16 + \frac12)x^3 = \frac13 x^3$ → **0.33**.` },

{ id: 'p27-da-48', qno: 48, papers: P, subject: 'calc', topic: 'Optimization: maxima', type: 'NAT', marks: 2, ...M,
  q: R`The maximum value of $f(x) = x e^{-x}$ for $x \ge 0$ is ________ (rounded off to two decimal places).`,
  answer: [0.36, 0.37],
  hints: [R`$f'(x) = e^{-x}(1 - x)$.`, 'Check the sign of f′ on either side of the critical point.'],
  sol: R`$f'(x) = 0$ at $x = 1$ (f rises before, falls after). $f(1) = e^{-1} \approx \mathbf{0.37}$.` },

{ id: 'p27-da-49', qno: 49, papers: P, subject: 'pdsa', topic: 'Python: recursion', type: 'MSQ', marks: 2, ...M,
  q: R`Consider the Python function below. Which of the following is/are TRUE?
~~~
def f(n):
    if n <= 2:
        return n
    return f(n - 1) + f(n - 2)
~~~`,
  options: ['print(f(7)) prints 21.', 'f(5) returns 5.', 'Calling f(4) makes 5 calls to f in total, counting the first call.', 'The total number of calls made by f(n) grows linearly with n.'],
  answer: ['A', 'C'],
  hints: ['Compute bottom-up from f(1) = 1, f(2) = 2.', 'Draw the call tree for f(4).'],
  sol: R`f(1..7) = 1, 2, 3, 5, 8, 13, 21 → (A) true, (B) false (f(5) = 8). f(4) calls f(3) and f(2); f(3) calls f(2) and f(1): 5 calls (C true). The call tree grows like the Fibonacci numbers — exponentially (D false) → **A, C**.` },

{ id: 'p27-da-50', qno: 50, papers: P, subject: 'pdsa', topic: 'Python: mutable default arguments', type: 'MCQ', marks: 2, ...M,
  q: R`What does the following Python program print?
~~~
def add(x, lst=[]):
    lst.append(x)
    return lst

a = add(1)
b = add(2)
c = add(1, [])
d = add(3)
print(len(a), len(b), len(c), len(d))
~~~`,
  options: ['3 3 1 3', '1 1 1 1', '1 2 1 3', '1 2 1 1'],
  answer: 'A',
  hints: ['The default list is created once, when the function is defined.', 'a, b and d all refer to that one shared list.'],
  sol: R`The shared default list becomes [1], then [1, 2], then (after c uses its own list) [1, 2, 3]. a, b, d are that same list (length 3); c is [1] → **3 3 1 3** → **(A)**.` },

{ id: 'p27-da-51', qno: 51, papers: P, subject: 'pdsa', topic: "Graphs: Dijkstra's algorithm", type: 'MSQ', marks: 2, ...M,
  q: R`A directed graph has the weighted edges S→A (2), S→B (5), A→B (1), A→C (6), B→C (2), B→T (6), C→T (1). Dijkstra's algorithm is run from S. Which of the following is/are TRUE?`,
  options: ['The shortest distance from S to T is 7.', 'The shortest path from S to T passes through B.', 'The shortest distance from S to C is 5.', 'The edge S→B lies on a shortest path from S to B.'],
  answer: ['B', 'C'],
  hints: ['Settle the closest unsettled vertex each time.', 'B is cheaper through A than directly.'],
  sol: R`d(A) = 2, d(B) = min(5, 3) = 3 via A (D false), d(C) = 5 (C true), d(T) = min(3 + 6, 5 + 1) = 6 (A false) along S→A→B→C→T, which passes through B (B true) → **B, C**.` },

{ id: 'p27-da-52', qno: 52, papers: P, subject: 'pdsa', topic: 'Sorting: quicksort worst case', type: 'MCQ', marks: 2, ...M,
  q: R`Quicksort that always picks the first element as the pivot is run on an already sorted array of 8 distinct elements. The total number of element comparisons is`,
  options: ['28', '36', '24', '56'],
  answer: 'A',
  hints: ['Each partition peels off only the pivot.', 'Partitioning m elements costs m − 1 comparisons.'],
  sol: R`$7 + 6 + \dots + 1 = \frac{8 \times 7}{2} = \mathbf{28}$. → **(A)**` },

{ id: 'p27-da-53', qno: 53, papers: P, subject: 'pdsa', topic: 'Hashing: separate chaining', type: 'MSQ', marks: 2, ...M,
  q: R`n keys are stored in a hash table with m slots using separate chaining, under simple uniform hashing. Let $\alpha = n/m$. Which of the following is/are TRUE?`,
  options: [R`The expected length of a chain is $\alpha$.`, R`The expected time of an unsuccessful search is $\Theta(1 + \alpha)$.`, R`The worst-case time of a search is $\Theta(n)$.`, R`The load factor $\alpha$ must be at most 1.`],
  answer: ['A', 'B', 'C'],
  hints: ['Chains can grow without limit.', 'In the worst case all keys hash to the same slot.'],
  sol: R`(A), (B), (C) are true. (D) False: with chaining, $\alpha$ can exceed 1 (that limit applies to open addressing) → **A, B, C**.` },

{ id: 'p27-da-54', qno: 54, papers: P, subject: 'dbw', topic: 'SQL: GROUP BY and HAVING', type: 'MSQ', marks: 2, ...M,
  q: R`Table Emp(dept, salary) has the rows (A, 10), (A, 20), (B, 30), (B, 40), (B, 50), (C, 60). Consider the query below. Which of the following is/are TRUE?
~~~
SELECT dept FROM Emp
GROUP BY dept
HAVING COUNT(*) >= 2 AND AVG(salary) > 12;
~~~`,
  options: ['The query returns 2 rows.', 'Department C appears in the result.', 'Without the HAVING clause, the query would return 3 rows.', 'If AVG(salary) > 12 is changed to AVG(salary) > 20, the query returns exactly 1 row.'],
  answer: ['A', 'C', 'D'],
  hints: ['Form the groups A, B, C first.', 'HAVING filters whole groups.'],
  sol: R`Groups: A (2 rows, avg 15), B (3, avg 40), C (1, avg 60). A and B pass → 2 rows (A true, B false). With no HAVING there are 3 groups (C true). With > 20, only B passes (D true) → **A, C, D**.` },

{ id: 'p27-da-55', qno: 55, papers: P, subject: 'dbw', topic: 'Functional dependencies: candidate keys', type: 'MSQ', marks: 2, ...M,
  q: R`Relation $R(A, B, C, D)$ has the functional dependencies $A \to C$, $C \to D$, $D \to A$. Which of the following is/are TRUE?`,
  options: ['AB is a candidate key of R.', 'R has exactly 3 candidate keys.', 'ABC is a candidate key of R.', 'R is in BCNF.'],
  answer: ['A', 'B'],
  hints: ['B never appears on a right-hand side, so it is in every key.', 'A, C, D determine each other in a cycle.'],
  sol: R`$AB^+ = BC^+ = BD^+ = \{A, B, C, D\}$ and $B^+ = B$, so the keys are AB, BC, BD (A, B true). ABC is a superkey but not minimal (C false). $A \to C$ has a left side that is not a superkey → not BCNF (D false) → **A, B**.` },

{ id: 'p27-da-56', qno: 56, papers: P, subject: 'dbw', topic: 'Data preprocessing: min–max normalisation', type: 'MSQ', marks: 2, ...M,
  q: R`An attribute takes the values 20, 40, 60 and 100. It is min–max normalised to the range [0, 1]. Which of the following is/are TRUE?`,
  options: ['40 maps to 0.25.', '60 maps to 0.6.', '100 maps to 1.', '20 maps to 0.'],
  answer: ['A', 'C', 'D'],
  hints: [R`$x' = \frac{x - \min}{\max - \min}$.`, 'min = 20, max = 100.'],
  sol: R`$x' = \frac{x - 20}{80}$: 40 → 0.25 (A), 60 → 0.5 (B false), 100 → 1 (C), 20 → 0 (D) → **A, C, D**.` },

{ id: 'p27-da-57', qno: 57, papers: P, subject: 'dbw', topic: 'Data warehousing: star vs snowflake schema', type: 'MCQ', marks: 2, ...M,
  q: R`Which one of the following statements is TRUE?`,
  options: ['A snowflake schema normalises dimension tables into several related tables.', 'A star schema has several fact tables that share no dimension tables.', 'A snowflake schema usually needs fewer joins than a star schema.', 'In a star schema, the fact table stores only descriptive attributes and no measures.'],
  answer: 'A',
  hints: ['Snowflake = a star whose dimensions are split into sub-tables.', 'Fact tables hold measures and foreign keys.'],
  sol: R`(A) is the definition of a snowflake schema. (B) describes nothing standard; (C) is reversed (more tables → more joins); (D) is backwards → **(A)**.` },

{ id: 'p27-da-58', qno: 58, papers: P, subject: 'ml', topic: 'Regression: least-squares slope', type: 'NAT', marks: 2, ...M,
  q: R`A least-squares line $y = a + bx$ is fitted to the points (1, 2), (2, 3), (3, 5), (4, 6). The slope b is ________ (rounded off to one decimal place).`,
  answer: [1.4, 1.4],
  hints: [R`$b = \frac{\sum (x - \bar x)(y - \bar y)}{\sum (x - \bar x)^2}$.`, R`$\bar x = 2.5$, $\bar y = 4$.`],
  sol: R`Deviations of x: −1.5, −0.5, 0.5, 1.5; of y: −2, −1, 1, 2. $S_{xy} = 3 + 0.5 + 0.5 + 3 = 7$, $S_{xx} = 5$. $b = \mathbf{1.4}$.` },

{ id: 'p27-da-59', qno: 59, papers: P, subject: 'ml', topic: 'Clustering: k-means iterations', type: 'NAT', marks: 2, ...M,
  q: R`k-means with k = 2 is run on the one-dimensional points 1, 3, 6, 8, 9, starting with centres 1 and 6. When the algorithm converges, the larger centre is ________ (rounded off to two decimal places).`,
  answer: [7.66, 7.68],
  hints: ['Assign each point to its nearest centre, then recompute the means.', 'Repeat until the assignment stops changing.'],
  sol: R`Assignment: {1, 3} (3 is 2 from 1, 3 from 6) and {6, 8, 9}. New centres 2 and $\frac{23}{3} = 7.67$. Reassigning changes nothing → **7.67**.` },

{ id: 'p27-da-60', qno: 60, papers: P, subject: 'ml', topic: 'SVM: margin', type: 'MCQ', marks: 2, ...M,
  q: R`A hard-margin linear SVM has learned the separating hyperplane $w^\top x + b = 0$ with $w = (3, 4)$, and its support vectors satisfy $|w^\top x + b| = 1$. The width of the margin (distance between the two supporting hyperplanes) is`,
  options: ['0.2', '5', '0.4', '2.5'],
  answer: 'C',
  hints: [R`Margin width $= \frac{2}{\lVert w \rVert}$.`, R`$\lVert (3, 4) \rVert = 5$.`],
  sol: R`$\frac{2}{5} = \mathbf{0.4}$. → **(C)**` },

{ id: 'p27-da-61', qno: 61, papers: P, subject: 'ml', topic: 'Neural networks: forward pass', type: 'MSQ', marks: 2, ...M,
  q: R`A network has input $x = (1, 2)^\top$, a hidden layer $h = \text{ReLU}(Wx + c)$ with $W = \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix}$ and $c = (0, -1)^\top$, and a linear output $y = v^\top h$ with $v = (2, 1)^\top$. Which of the following is/are TRUE?`,
  options: ['The output y is 3.', 'The first hidden unit outputs 0.', 'The network has 4 weights in total, not counting biases.', 'If ReLU were replaced by the identity function, y would be 1.'],
  answer: ['A', 'B', 'D'],
  hints: ['Compute Wx + c first.', 'ReLU sets negative entries to 0.'],
  sol: R`$Wx + c = (-1, 3)$; ReLU gives $(0, 3)$ (B true); $y = 0 + 3 = 3$ (A true). Weights: 4 in W + 2 in v = 6 (C false). With identity, $y = 2(-1) + 3 = 1$ (D true) → **A, B, D**.` },

{ id: 'p27-da-62', qno: 62, papers: P, subject: 'ml', topic: 'Model selection: cross-validation', type: 'MSQ', marks: 2, ...M,
  q: R`Which of the following statements about cross-validation is/are TRUE?`,
  options: ['k-fold cross-validation trains the model k times.', 'Leave-one-out cross-validation on n points is n-fold cross-validation.', 'The final test set should not be used to choose hyperparameters.', 'Increasing k always reduces both the bias and the variance of the error estimate.'],
  answer: ['A', 'B', 'C'],
  hints: ['Each fold is held out once.', 'Larger k lowers bias but the training sets overlap more.'],
  sol: R`(A), (B), (C) are true. (D) False: larger k lowers bias, but the estimate's variance can rise because the k models are trained on nearly the same data → **A, B, C**.` },

{ id: 'p27-da-63', qno: 63, papers: P, subject: 'ai', topic: 'Adversarial search: alpha–beta pruning', type: 'MSQ', marks: 2, ...M,
  q: R`A game tree has a MAX root with two MIN children. The left MIN node has leaves 3 and 5 (left to right); the right MIN node has leaves 2 and 9. Alpha–beta pruning is applied with left-to-right evaluation. Which of the following is/are TRUE?`,
  options: ['Alpha–beta pruning can change the value computed at the root.', 'The value at the root is 3.', 'If the right MIN node\'s leaves were in the order 9, 2, no leaf would be pruned.', 'Exactly one leaf is not evaluated.'],
  answer: ['B', 'C', 'D'],
  hints: ['After the left subtree, the root knows it can get at least 3 (α = 3).', 'The right MIN node is cut off as soon as it sees a value ≤ α.'],
  sol: R`Left MIN = 3, so α = 3. Right MIN sees 2 ≤ 3 → leaf 9 is pruned (D true); root = 3 (B true). In the order 9, 2, the first leaf 9 > 3 gives no cut-off, so both are evaluated (C true). Pruning never changes the root value (A false) → **B, C, D**.` },

{ id: 'p27-da-64', qno: 64, papers: P, subject: 'ai', topic: 'Bayesian networks: d-separation', type: 'MSQ', marks: 2, ...M,
  q: R`A Bayesian network has edges A → C, B → C and C → D. Which of the following independence statements is/are implied by the network structure?`,
  options: ['A and B are independent.', 'A and B are independent given C.', 'A and B are independent given D.', 'A and D are independent given C.'],
  answer: ['A', 'D'],
  hints: ['C is a collider (v-structure) on the path A → C ← B.', 'Observing a collider, or any of its descendants, opens the path.'],
  sol: R`(A) True: the collider blocks the path when nothing is observed. (B) False: observing C opens it. (C) False: D is a descendant of C, so it opens it too. (D) True: C blocks the chain A → C → D → **A, D**.` },

{ id: 'p27-da-65', qno: 65, papers: P, subject: 'ai', topic: 'Uncertainty: naive Bayes spam filter', type: 'NAT', marks: 2, ...M,
  q: R`40% of emails are spam. The word "offer" appears in 60% of spam emails and in 10% of non-spam emails. An email contains "offer". The probability that it is spam is ________ (rounded off to two decimal places).`,
  answer: [0.79, 0.81],
  hints: [R`$P(\text{offer}) = 0.6 \times 0.4 + 0.1 \times 0.6$.`, 'Divide the spam branch by the total.'],
  sol: R`$\frac{0.24}{0.24 + 0.06} = \frac{0.24}{0.30} = \mathbf{0.80}$.` }

]; })());
