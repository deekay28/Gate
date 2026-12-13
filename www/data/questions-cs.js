/* GATE CS — GATE-style practice questions with hint ladder + full solution.
   Code blocks are fenced with ~~~ . Math uses $...$ (KaTeX). */
window.GM = window.GM || {};
(GM.questions = GM.questions || []).push(...(() => { const R = String.raw; const P = ['CS']; return [

/* ---------------- Engineering Mathematics ---------------- */
{ id: 'cs-em-001', papers: P, subject: 'em', topic: 'Sets, relations, functions', type: 'NAT', marks: 1, source: 'practice',
  q: R`The number of reflexive relations on a set with 4 elements is ________.`,
  answer: [4096, 4096],
  hints: ['A relation is a subset of A × A, which has n² ordered pairs.', 'The n diagonal pairs (a, a) are forced to be present; the rest are free.'],
  sol: R`Of the $n^2 = 16$ pairs, the 4 diagonal pairs must be included. The remaining $n^2 - n = 12$ pairs can each be in or out: $2^{12} = \mathbf{4096}$.` },

{ id: 'cs-em-002', papers: P, subject: 'em', topic: 'Propositional logic', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Which of the following is a tautology?`,
  options: [R`$(p \to q) \to (q \to p)$`, R`$(p \land (p \to q)) \to q$`, R`$p \to (p \land q)$`, R`$(p \lor q) \to p$`],
  answer: 'B',
  hints: ['A tautology is true in every row of the truth table. Try to make it false.', 'An implication is false only when the premise is true and the conclusion is false. That is modus ponens in option B.'],
  sol: R`For (B) to be false we need $q = F$ and $p \land (p \to q) = T$, i.e. $p = T$ and $p \to q = T$, which forces $q = T$ — a contradiction. So (B) is always true (modus ponens). Counterexamples: (A) $p=F, q=T$; (C) $p=T,q=F$; (D) $p=F,q=T$.` },

{ id: 'cs-em-003', papers: P, subject: 'em', topic: 'Graphs', type: 'NAT', marks: 1, source: 'practice',
  q: R`A connected planar graph has 10 vertices and 15 edges. The number of faces (including the outer face) in any planar embedding is ________.`,
  answer: [7, 7],
  hints: ["Use Euler's formula for connected planar graphs.", 'V − E + F = 2.'],
  sol: R`$F = 2 - V + E = 2 - 10 + 15 = \mathbf{7}$.` },

{ id: 'cs-em-004', papers: P, subject: 'em', topic: 'Groups', type: 'NAT', marks: 1, source: 'practice',
  q: R`The number of generators of the cyclic group $(\mathbb{Z}_{12}, +_{12})$ is ________.`,
  answer: [4, 4],
  hints: ['An element k generates Z_n iff gcd(k, n) = 1.', "Count with Euler's totient φ(12)."],
  sol: R`Generators are $k$ with $\gcd(k,12)=1$: $\{1, 5, 7, 11\}$. So $\varphi(12) = \mathbf{4}$.` },

{ id: 'cs-em-005', papers: P, subject: 'em', topic: 'Combinatorics', type: 'NAT', marks: 2, source: 'practice',
  q: R`The number of ways to put 10 identical balls into 4 distinct boxes (boxes may be empty) is ________.`,
  answer: [286, 286],
  hints: ['This is "stars and bars".', 'Number of non-negative solutions of x₁+x₂+x₃+x₄ = 10 is C(n + k − 1, k − 1).'],
  sol: R`$\binom{10 + 4 - 1}{4 - 1} = \binom{13}{3} = \frac{13\cdot 12\cdot 11}{6} = \mathbf{286}$.` },

{ id: 'cs-em-006', papers: P, subject: 'em', topic: 'Partial orders and lattices', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Let $D_n$ denote the set of positive divisors of $n$, ordered by divisibility. Which of the following posets are Boolean algebras?`,
  options: [R`$D_{30}$`, R`$D_{12}$`, R`$D_{42}$`, R`$D_{8}$`],
  answer: ['A', 'C'],
  hints: ['D_n is always a distributive lattice. The question is whether every element has a complement.', 'D_n is Boolean exactly when n is square-free (product of distinct primes).'],
  sol: R`$30 = 2\cdot3\cdot5$ and $42 = 2\cdot3\cdot7$ are square-free, so $D_{30}$ and $D_{42}$ are Boolean (isomorphic to the power set of a 3-element set). $12 = 2^2\cdot 3$ and $8 = 2^3$ are not square-free: e.g. in $D_8$, the element 2 has no complement. Answer: **A, C**.` },

{ id: 'cs-em-007', papers: P, subject: 'em', topic: 'Eigenvalues and eigenvectors', type: 'NAT', marks: 2, source: 'practice',
  q: R`A $3 \times 3$ real matrix $A$ has eigenvalues $1, 2, 3$. The value of $\det(A^2 + I)$ is ________.`,
  answer: [100, 100],
  hints: ['If λ is an eigenvalue of A, then p(λ) is an eigenvalue of p(A) for a polynomial p.', 'The determinant is the product of the eigenvalues.'],
  sol: R`Eigenvalues of $A^2 + I$ are $1+1, 4+1, 9+1 = 2, 5, 10$. Determinant $= 2 \cdot 5 \cdot 10 = \mathbf{100}$.` },

{ id: 'cs-em-008', papers: P, subject: 'em', topic: 'Matrices', type: 'NAT', marks: 1, source: 'practice',
  q: R`The rank of the matrix $\begin{bmatrix}1 & 2 & 3\\ 2 & 4 & 6\\ 1 & 1 & 1\end{bmatrix}$ is ________.`,
  answer: [2, 2],
  hints: ['Look for rows that are multiples of each other.', 'Row 2 = 2 × Row 1. Are Row 1 and Row 3 independent?'],
  sol: R`$R_2 = 2R_1$, so at most 2 independent rows. $R_1 = (1,2,3)$ and $R_3 = (1,1,1)$ are not proportional, so rank $= \mathbf{2}$.` },

{ id: 'cs-em-009', papers: P, subject: 'em', topic: 'Systems of linear equations', type: 'MCQ', marks: 2, source: 'practice',
  q: R`The system $x + y + z = 6$, $x + 2y + 3z = 14$, $x + 4y + \lambda z = \mu$ has **no solution** when`,
  options: [R`$\lambda = 7,\ \mu = 30$`, R`$\lambda = 7,\ \mu \ne 30$`, R`$\lambda \ne 7$, any $\mu$`, R`$\lambda = 5,\ \mu \ne 26$`],
  answer: 'B',
  hints: ['Row-reduce the augmented matrix.', 'After elimination the last row becomes (λ − 7) z = μ − 30.'],
  sol: R`$R_2 - R_1: y + 2z = 8$. $R_3 - R_1: 3y + (\lambda - 1)z = \mu - 6$. Subtract 3 × the first: $(\lambda - 7)z = \mu - 30$. No solution when the coefficient is 0 but the RHS is not: $\lambda = 7, \mu \ne 30$. (λ = 7, μ = 30 gives infinitely many; λ ≠ 7 gives a unique solution.)` },

{ id: 'cs-em-010', papers: P, subject: 'em', topic: 'Calculus', type: 'NAT', marks: 1, source: 'practice',
  q: R`$\displaystyle \lim_{x \to 0} \frac{1 - \cos x}{x^2} = $ ________ (up to 2 decimal places).`,
  answer: [0.5, 0.5],
  hints: ['It is a 0/0 form, so use L\'Hôpital or a series.', 'cos x ≈ 1 − x²/2 near 0.'],
  sol: R`$1 - \cos x \approx \frac{x^2}{2}$, so the limit is $\mathbf{0.5}$.` },

{ id: 'cs-em-011', papers: P, subject: 'em', topic: 'Calculus', type: 'NAT', marks: 1, source: 'practice',
  q: R`$\displaystyle \int_0^{\pi/2} \sin^2 x \, dx = $ ________ (up to 2 decimal places).`,
  answer: [0.78, 0.79],
  hints: ['Use sin²x = (1 − cos 2x)/2.', 'Or note that ∫sin² = ∫cos² over [0, π/2] and they add to π/2.'],
  sol: R`$\int_0^{\pi/2} \frac{1 - \cos 2x}{2}dx = \frac{\pi}{4} \approx \mathbf{0.785}$.` },

{ id: 'cs-em-012', papers: P, subject: 'em', topic: 'Maxima and minima', type: 'NAT', marks: 2, source: 'practice',
  q: R`The minimum value of $f(x) = x^3 - 3x^2 + 2$ on the interval $[0, 3]$ is ________.`,
  answer: [-2, -2],
  hints: ['Check critical points AND end points.', "f'(x) = 3x² − 6x = 0 gives x = 0, 2."],
  sol: R`$f(0) = 2$, $f(2) = 8 - 12 + 2 = -2$, $f(3) = 27 - 27 + 2 = 2$. Minimum $= \mathbf{-2}$.` },

{ id: 'cs-em-013', papers: P, subject: 'em', topic: 'Probability: Bayes theorem', type: 'NAT', marks: 2, source: 'practice',
  q: R`1% of a population has a disease. A test detects it with probability 0.99 when present, and gives a false positive with probability 0.05 when absent. If a person tests positive, the probability that they actually have the disease is ________ (up to 2 decimal places).`,
  answer: [0.16, 0.17],
  hints: ['P(D | +) = P(+ | D) P(D) / P(+).', 'P(+) = 0.99 × 0.01 + 0.05 × 0.99.'],
  sol: R`$P(+) = 0.0099 + 0.0495 = 0.0594$. $P(D \mid +) = 0.0099 / 0.0594 \approx \mathbf{0.167}$. (A low base rate makes most positives false!)` },

{ id: 'cs-em-014', papers: P, subject: 'em', topic: 'Distributions', type: 'NAT', marks: 1, source: 'practice',
  q: R`The number of requests to a server per second follows a Poisson distribution with mean 2. The probability of zero requests in a given second is ________ (up to 2 decimal places).`,
  answer: [0.13, 0.14],
  hints: ['Poisson PMF: P(X = k) = e^{−λ} λ^k / k!.', 'Put k = 0.'],
  sol: R`$P(X = 0) = e^{-2} \approx \mathbf{0.135}$.` },

{ id: 'cs-em-015', papers: P, subject: 'em', topic: 'Random variables', type: 'NAT', marks: 1, source: 'practice',
  q: R`A fair coin is tossed repeatedly until the first head appears. The expected number of tosses is ________.`,
  answer: [2, 2],
  hints: ['The number of tosses is geometric with p = 1/2.', 'Mean of a geometric(p) variable = 1/p.'],
  sol: R`$E[X] = 1/p = \mathbf{2}$.` },

/* ---------------- Digital Logic ---------------- */
{ id: 'cs-dl-001', papers: P, subject: 'dl', topic: 'Minimization', type: 'MCQ', marks: 2, source: 'practice',
  q: R`The minimal sum-of-products form of $F(A,B,C) = \sum m(0, 2, 4, 5, 6)$ is`,
  options: [R`$C' + AB'$`, R`$A'C' + AB'$`, R`$C' + AB$`, R`$B'C' + AC'$`],
  answer: 'A',
  hints: ['Draw the 3-variable K-map (rows A, columns BC in Gray order 00, 01, 11, 10).', 'Minterms 0, 2, 4, 6 are exactly the cells with C = 0.'],
  sol: R`$m_0, m_2, m_4, m_6$ form a quad: $C'$. The remaining $m_5$ (101) pairs with $m_4$ (100): $AB'$. So $F = \mathbf{C' + AB'}$.` },

{ id: 'cs-dl-002', papers: P, subject: 'dl', topic: 'Number representation', type: 'MCQ', marks: 1, source: 'practice',
  q: R`The 8-bit two's complement representation of $-45$ is`,
  options: ['11010011', '11010010', '10101101', '01010011'], answer: 'A',
  hints: ['Write +45 in binary, then invert all bits and add 1.', '45 = 00101101.'],
  sol: R`$45 = 00101101$. Invert: $11010010$. Add 1: $\mathbf{11010011}$ (0xD3).` },

{ id: 'cs-dl-003', papers: P, subject: 'dl', topic: 'Combinational circuits', type: 'NAT', marks: 1, source: 'practice',
  q: R`The minimum number of 2-input NAND gates needed to implement a 2-input XOR gate is ________.`,
  answer: [4, 4],
  hints: ['Start with a NAND of A and B and share it.', 'XOR = NAND( NAND(A, NAND(A,B)), NAND(B, NAND(A,B)) ).'],
  sol: R`Let $X = \overline{AB}$. Then $A \oplus B = \overline{\overline{AX}\cdot\overline{BX}}$: gates $X$, $\overline{AX}$, $\overline{BX}$, and the final NAND — **4** gates.` },

{ id: 'cs-dl-004', papers: P, subject: 'dl', topic: 'Floating point', type: 'MCQ', marks: 2, source: 'practice',
  q: R`The IEEE 754 single-precision representation (in hex) of $-6.25$ is`,
  options: ['C0C80000', 'C0A40000', '40C80000', 'C1480000'], answer: 'A',
  hints: ['6.25 = 110.01₂ = 1.1001 × 2².', 'Biased exponent = 2 + 127 = 129 = 10000001.'],
  sol: R`Sign 1, exponent $10000001$, mantissa $1001\,000\ldots$. Bits: $1\,10000001\,1001000\ldots0$ = $1100\ 0000\ 1100\ 1000\ 0\ldots$ = **C0C80000**.` },

{ id: 'cs-dl-005', papers: P, subject: 'dl', topic: 'Sequential circuits', type: 'NAT', marks: 1, source: 'practice',
  q: R`The minimum number of flip-flops needed to build a counter that counts through 10 distinct states (mod-10 counter) is ________.`,
  answer: [4, 4],
  hints: ['k flip-flops give 2^k states.', 'Find the smallest k with 2^k ≥ 10.'],
  sol: R`$2^3 = 8 < 10 \le 16 = 2^4$, so **4** flip-flops.` },

/* ---------------- COA ---------------- */
{ id: 'cs-coa-001', papers: P, subject: 'coa', topic: 'Pipelining', type: 'NAT', marks: 2, source: 'practice',
  q: R`A 5-stage pipeline has stage delays of 150, 120, 160, 140 and 130 ps. Each pipeline register (latch) adds 10 ps. Ignoring hazards, the time (in ns) to execute 1000 instructions is ________ (up to 2 decimal places).`,
  answer: [170.6, 170.7],
  hints: ['Clock period = slowest stage + latch delay.', 'Total cycles for n instructions in a k-stage pipeline = k + n − 1.'],
  sol: R`Clock $= 160 + 10 = 170$ ps. Cycles $= 5 + 1000 - 1 = 1004$. Time $= 1004 \times 170 = 170680$ ps $= \mathbf{170.68}$ ns.` },

{ id: 'cs-coa-002', papers: P, subject: 'coa', topic: 'Cache memory', type: 'NAT', marks: 1, source: 'practice',
  q: R`A 32 KB direct-mapped cache has 64-byte blocks. Memory addresses are 32 bits. The number of tag bits is ________.`,
  answer: [17, 17],
  hints: ['Offset bits = log₂(block size); index bits = log₂(number of lines).', 'Lines = 32 KB / 64 B = 512.'],
  sol: R`Offset $= 6$ bits, index $= \log_2 512 = 9$ bits, tag $= 32 - 9 - 6 = \mathbf{17}$ bits.` },

{ id: 'cs-coa-003', papers: P, subject: 'coa', topic: 'Memory hierarchy', type: 'NAT', marks: 1, source: 'practice',
  q: R`A cache has a hit time of 1 ns, a miss rate of 5% and a miss penalty of 100 ns. The average memory access time (in ns) is ________.`,
  answer: [6, 6],
  hints: ['AMAT = hit time + miss rate × miss penalty.', 'Plug in: 1 + 0.05 × 100.'],
  sol: R`$1 + 0.05 \times 100 = \mathbf{6}$ ns.` },

{ id: 'cs-coa-004', papers: P, subject: 'coa', topic: 'Addressing modes', type: 'MCQ', marks: 1, source: 'practice',
  q: R`An instruction computes the effective address of its operand as (contents of a register) + (a constant stored in the instruction). This addressing mode is best suited for accessing`,
  options: ['Constants used in the program', 'Elements of an array / fields of a record', 'Operands already in registers', 'Absolute I/O ports'],
  answer: 'B',
  hints: ['This is indexed / base-plus-displacement addressing.', 'Changing the register value walks through consecutive memory locations.'],
  sol: R`Base + displacement (indexed) addressing is ideal for **arrays and record fields**: the base or index register selects the element and the constant gives the offset. Constants use immediate mode; register operands use register mode.` },

{ id: 'cs-coa-005', papers: P, subject: 'coa', topic: 'Pipeline hazards', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Which of the following statements about pipeline hazards are TRUE?`,
  options: ['Operand forwarding can remove all stalls caused by a load followed immediately by a dependent ALU instruction in a classic 5-stage pipeline.', 'A RAW (read-after-write) dependence is a true data dependence.', 'Branch prediction reduces control-hazard penalties.', 'Structural hazards arise when two instructions need the same hardware resource in the same cycle.'],
  answer: ['B', 'C', 'D'],
  hints: ['Think about the load-use case: when is the loaded value available?', 'Load data is ready only after MEM, but the next instruction needs it at the start of EX.'],
  sol: R`A load followed by a dependent instruction still needs **1 stall** even with forwarding (load-use hazard), so (A) is false. (B), (C) and (D) are standard true facts.` },

/* ---------------- Programming & Data Structures ---------------- */
{ id: 'cs-pds-001', papers: P, subject: 'pds', topic: 'Recursion', type: 'NAT', marks: 1, source: 'practice',
  q: R`What does the following C program print?
~~~
int f(int n) {
    if (n <= 1) return 1;
    return f(n - 1) + f(n - 2);
}
int main() { printf("%d", f(5)); return 0; }
~~~`,
  answer: [8, 8],
  hints: ['f(0) = f(1) = 1. Build upward.', 'f(2) = 2, f(3) = 3, ...'],
  sol: R`$f(2)=2, f(3)=3, f(4)=5, f(5)=\mathbf{8}$.` },

{ id: 'cs-pds-002', papers: P, subject: 'pds', topic: 'Pointers and arrays', type: 'NAT', marks: 1, source: 'practice',
  q: R`What is printed?
~~~
int a[] = {10, 20, 30, 40, 50};
int *p = a + 1;
printf("%d", *(p + 2) - *p);
~~~`,
  answer: [20, 20],
  hints: ['p points to a[1].', 'p + 2 points to a[3].'],
  sol: R`$*p = a[1] = 20$ and $*(p+2) = a[3] = 40$. Output: $40 - 20 = \mathbf{20}$.` },

{ id: 'cs-pds-003', papers: P, subject: 'pds', topic: 'Storage classes', type: 'NAT', marks: 1, source: 'practice',
  q: R`What is printed?
~~~
int g() { static int c = 0; c += 2; return c; }
int main() {
    int s = 0;
    for (int i = 0; i < 3; i++) s += g();
    printf("%d", s);
}
~~~`,
  answer: [12, 12],
  hints: ['A static local is initialised once and keeps its value between calls.', 'g() returns 2, then 4, then 6.'],
  sol: R`$2 + 4 + 6 = \mathbf{12}$.` },

{ id: 'cs-pds-004', papers: P, subject: 'pds', topic: 'Stacks', type: 'NAT', marks: 1, source: 'practice',
  q: R`The value of the postfix expression $6\ 2\ 3\ +\ -\ 3\ 8\ 2\ /\ +\ *$ is ________.`,
  answer: [7, 7],
  hints: ['Push operands; on an operator pop two (second popped is the left operand).', 'First evaluate 2 + 3, then 6 − 5.'],
  sol: R`$2+3=5$; $6-5=1$; $8/2=4$; $3+4=7$; $1 \times 7 = \mathbf{7}$.` },

{ id: 'cs-pds-005', papers: P, subject: 'pds', topic: 'Binary search trees', type: 'NAT', marks: 1, source: 'practice',
  q: R`The number of structurally distinct binary search trees that can be formed with 4 distinct keys is ________.`,
  answer: [14, 14],
  hints: ['The count is the Catalan number C_n.', 'C_n = (2n)! / ((n+1)! n!).'],
  sol: R`$C_4 = \frac{8!}{5!\,4!} = \frac{40320}{120 \cdot 24} = \mathbf{14}$.` },

{ id: 'cs-pds-006', papers: P, subject: 'pds', topic: 'Binary heaps', type: 'MCQ', marks: 2, source: 'practice',
  q: R`The keys 10, 5, 3, 8, 2 are inserted in this order into an initially empty binary min-heap (array representation). The resulting array is`,
  options: ['2, 3, 5, 10, 8', '2, 3, 5, 8, 10', '2, 5, 3, 10, 8', '3, 2, 5, 10, 8'],
  answer: 'A',
  hints: ['Insert at the end, then sift up while smaller than the parent.', 'After inserting 10, 5, 3, 8 the heap is [3, 8, 5, 10].'],
  sol: R`[10] → [5,10] → [3,10,5] → insert 8 under 10, swap → [3,8,5,10] → insert 2 under 8, swap → [3,2,5,10,8], swap with 3 → **[2, 3, 5, 10, 8]**.` },

{ id: 'cs-pds-007', papers: P, subject: 'pds', topic: 'Trees (AVL)', type: 'NAT', marks: 2, source: 'practice',
  q: R`The minimum number of nodes in an AVL tree of height 5 (a single node has height 0) is ________.`,
  answer: [20, 20],
  hints: ['N(h) = N(h−1) + N(h−2) + 1.', 'N(0) = 1, N(1) = 2.'],
  sol: R`$N(2)=4, N(3)=7, N(4)=12, N(5)=12+7+1=\mathbf{20}$.` },

{ id: 'cs-pds-008', papers: P, subject: 'pds', topic: 'Linked lists', type: 'MCQ', marks: 1, source: 'practice',
  q: R`In a singly linked list with only a head pointer, which operation takes $O(n)$ time in the worst case?`,
  options: ['Insert at the front', 'Delete the first node', 'Delete the last node', 'Read the first element'],
  answer: 'C',
  hints: ['Which operations need the node before the target?', 'To delete the last node you need its predecessor.'],
  sol: R`Deleting the **last node** needs the second-last node, which you can only reach by walking the list: $O(n)$. The other operations are $O(1)$.` },

/* ---------------- Algorithms ---------------- */
{ id: 'cs-algo-001', papers: P, subject: 'algo', topic: 'Asymptotic analysis', type: 'MCQ', marks: 1, source: 'practice',
  q: R`The solution of $T(n) = 4T(n/2) + n^2$ is`,
  options: [R`$\Theta(n^2)$`, R`$\Theta(n^2 \log n)$`, R`$\Theta(n^3)$`, R`$\Theta(n \log n)$`],
  answer: 'B',
  hints: ['Compare f(n) with n^{log_b a}.', 'log₂4 = 2, so n^{log_b a} = n² = f(n): Master theorem case 2.'],
  sol: R`$n^{\log_2 4} = n^2 = \Theta(f(n))$, so $T(n) = \Theta(n^2 \log n)$.` },

{ id: 'cs-algo-002', papers: P, subject: 'algo', topic: 'Sorting', type: 'MSQ', marks: 1, source: 'practice',
  q: R`Which of the following statements are TRUE?`,
  options: ['Insertion sort runs in O(n) time on an already sorted array.', 'Heap sort has worst-case time O(n log n).', 'Quick sort has worst-case time O(n log n).', 'Standard array merge sort is in-place (O(1) extra space).'],
  answer: ['A', 'B'],
  hints: ['Think about the worst pivot choice for quick sort.', 'Merge sort needs an auxiliary array for merging.'],
  sol: R`(A) true — one comparison per element. (B) true. (C) false — the worst case is $\Theta(n^2)$. (D) false — it needs $\Theta(n)$ extra space.` },

{ id: 'cs-algo-003', papers: P, subject: 'algo', topic: 'Hashing', type: 'NAT', marks: 1, source: 'practice',
  q: R`Keys 12, 22, 32, 15, 25 are inserted in this order into an initially empty hash table of size 10 using $h(k) = k \bmod 10$ and linear probing. The slot index where 25 is stored is ________.`,
  answer: [6, 6],
  hints: ['12 → 2; 22 collides and moves on, and so on.', 'Slots 2, 3, 4, 5 are filled before 25 arrives.'],
  sol: R`12→2, 22→3, 32→4, 15→5, 25: slot 5 is taken → **6**.` },

{ id: 'cs-algo-004', papers: P, subject: 'algo', topic: 'Minimum spanning trees', type: 'NAT', marks: 2, source: 'practice',
  q: R`An undirected graph has vertices A, B, C, D, E and edge weights: AB = 4, AC = 1, BC = 2, BD = 5, CD = 8, CE = 10, DE = 2, BE = 6. The weight of its minimum spanning tree is ________.`,
  answer: [10, 10],
  hints: ["Use Kruskal's algorithm: sort the edges, skip any that form a cycle.", 'Order: AC 1, BC 2, DE 2, AB 4, BD 5, ...'],
  sol: R`Take AC(1), BC(2), DE(2). Skip AB(4) (it makes a cycle A-B-C). Take BD(5) to join {A,B,C} with {D,E}. Total $= 1+2+2+5 = \mathbf{10}$.` },

{ id: 'cs-algo-005', papers: P, subject: 'algo', topic: 'Dynamic programming', type: 'NAT', marks: 2, source: 'practice',
  q: R`The length of the longest common subsequence of "ABCBDAB" and "BDCABA" is ________.`,
  answer: [4, 4],
  hints: ['L[i][j] = L[i−1][j−1] + 1 if the characters match, else max(L[i−1][j], L[i][j−1]).', 'One candidate: B C B A.'],
  sol: R`Filling the DP table gives 4, e.g. **BCBA** (also BDAB, BCAB). Answer: **4**.` },

{ id: 'cs-algo-006', papers: P, subject: 'algo', topic: 'Divide and conquer', type: 'NAT', marks: 2, source: 'practice',
  q: R`The minimum number of comparisons needed in the worst case to find both the maximum and the minimum of 100 numbers is ________.`,
  answer: [148, 148],
  hints: ['Process elements in pairs: compare the pair first, then the larger with max and the smaller with min.', 'For even n: 3n/2 − 2.'],
  sol: R`$\lceil 3n/2 \rceil - 2 = 150 - 2 = \mathbf{148}$.` },

{ id: 'cs-algo-007', papers: P, subject: 'algo', topic: 'Graph traversals', type: 'MCQ', marks: 1, source: 'practice',
  q: R`In a depth-first search of an **undirected** graph, the non-tree edges are always`,
  options: ['Cross edges', 'Forward edges', 'Back edges', 'Either cross or forward edges'],
  answer: 'C',
  hints: ['Suppose (u, v) is an edge and u is discovered first.', 'DFS must reach v before finishing u, so v is a descendant of u.'],
  sol: R`In undirected DFS every edge is either a tree edge or a **back edge** (it connects a vertex to an ancestor). Cross and forward edges cannot occur.` },

{ id: 'cs-algo-008', papers: P, subject: 'algo', topic: 'Shortest paths', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Which of the following statements are TRUE?`,
  options: ["Dijkstra's algorithm may give wrong answers when some edge weights are negative.", 'Bellman–Ford can detect a negative-weight cycle reachable from the source.', 'BFS gives shortest paths in an unweighted graph.', "Dijkstra's algorithm with a binary heap runs in O(V²) time on all graphs."],
  answer: ['A', 'B', 'C'],
  hints: ['Dijkstra finalises a vertex greedily when it is extracted.', 'With a binary heap, the cost is O((V + E) log V).'],
  sol: R`(A), (B), (C) are standard facts. (D) is false: with a binary heap it is $O((V+E)\log V)$; $O(V^2)$ is the simple array version.` },

/* ---------------- Theory of Computation ---------------- */
{ id: 'cs-toc-001', papers: P, subject: 'toc', topic: 'Finite automata', type: 'NAT', marks: 1, source: 'practice',
  q: R`The minimum number of states in a DFA that accepts binary strings which, read as unsigned binary numbers (most significant bit first), are divisible by 5 is ________.`,
  answer: [5, 5],
  hints: ['Track the remainder mod 5 as you read bits: r → (2r + b) mod 5.', 'Are all 5 remainders distinguishable?'],
  sol: R`States = remainders $\{0,1,2,3,4\}$, transition $r \to (2r + b) \bmod 5$. All remainders are distinguishable, so **5** states.` },

{ id: 'cs-toc-002', papers: P, subject: 'toc', topic: 'Regular languages', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Which of the following languages over $\{a, b\}$ (or $\{0,1\}$) are regular?`,
  options: [R`$\{a^n b^n \mid n \ge 0\}$`, R`$\{w \in \{0,1\}^* \mid w$ has equally many occurrences of 01 and 10 as substrings$\}$`, R`$\{a^m b^n \mid m, n \ge 0\}$`, R`$\{ww \mid w \in \{a,b\}^*\}$`],
  answer: ['B', 'C'],
  hints: ['(B) is a classic trap. Check which strings satisfy it.', '#01 = #10 exactly when the string starts and ends with the same symbol (or is empty).'],
  sol: R`(A) needs counting — not regular. (B) is equivalent to "first symbol = last symbol (or length ≤ 1)" — **regular**. (C) is $a^*b^*$ — **regular**. (D) is not even context-free. Answer: **B, C**.` },

{ id: 'cs-toc-003', papers: P, subject: 'toc', topic: 'Undecidability', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Which of the following problems is **undecidable**?`,
  options: ['Is the language of a given DFA empty?', 'Is a given context-free grammar ambiguous?', 'Does a given CFG generate a given string w?', 'Is the language of a given DFA finite?'],
  answer: 'B',
  hints: ['Emptiness and finiteness of DFAs reduce to graph reachability/cycles.', 'Membership for CFGs is solved by the CYK algorithm.'],
  sol: R`CFG **ambiguity is undecidable** (reduction from PCP). The others are decidable.` },

{ id: 'cs-toc-004', papers: P, subject: 'toc', topic: 'Context-free languages', type: 'MCQ', marks: 2, source: 'practice',
  q: R`$L = \{a^i b^j c^k \mid i = j \text{ or } j = k\}$ is`,
  options: ['Regular', 'Deterministic context-free', 'Context-free but not deterministic context-free', 'Not context-free'],
  answer: 'C',
  hints: ['It is the union of two CFLs.', 'A DPDA cannot "guess" which equality to check; L is inherently ambiguous.'],
  sol: R`$L = \{a^ib^ic^k\} \cup \{a^ib^jc^j\}$, a union of CFLs, so it is a **CFL**. It is inherently ambiguous, and every DCFL has an unambiguous grammar, so it is **not a DCFL**.` },

{ id: 'cs-toc-005', papers: P, subject: 'toc', topic: 'Closure properties', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Which of the following closure properties hold?`,
  options: ['CFLs are closed under intersection.', 'CFLs are closed under intersection with regular languages.', 'Recursive languages are closed under complement.', 'Recursively enumerable languages are closed under complement.'],
  answer: ['B', 'C'],
  hints: ['Use {aⁿbⁿcᵐ} ∩ {aᵐbⁿcⁿ}.', 'If L and its complement are both RE, then L is recursive.'],
  sol: R`(A) false: the intersection above is $\{a^nb^nc^n\}$, not a CFL. (B) true (product of PDA and DFA). (C) true (swap accept/reject of a total TM). (D) false (e.g. the halting problem's complement is not RE).` },

/* ---------------- Compiler Design ---------------- */
{ id: 'cs-cd-001', papers: P, subject: 'cd', topic: 'Lexical analysis', type: 'NAT', marks: 1, source: 'practice',
  q: R`The number of tokens in the following C statement is ________.
~~~
printf("i = %d, &i = %x", i, &i);
~~~`,
  answer: [10, 10],
  hints: ['A string literal is a single token no matter what it contains.', 'Count identifiers, punctuation and operators separately.'],
  sol: R`printf | ( | "i = %d, &i = %x" | , | i | , | & | i | ) | ; → **10** tokens.` },

{ id: 'cs-cd-002', papers: P, subject: 'cd', topic: 'Parsing', type: 'MSQ', marks: 2, source: 'practice',
  q: R`Which of the following statements are TRUE?`,
  options: ['Every SLR(1) grammar is LALR(1).', 'Every LALR(1) grammar is CLR(1) (canonical LR(1)).', 'An ambiguous grammar can be LR(1).', 'An LL(1) grammar can be left-recursive.'],
  answer: ['A', 'B'],
  hints: ['Recall the hierarchy SLR ⊂ LALR ⊂ CLR.', 'No ambiguous grammar is LR(k) or LL(k).'],
  sol: R`(A) and (B) are true. (C) is false — an ambiguous grammar always gives a conflict. (D) is false — left recursion causes FIRST-set conflicts.` },

{ id: 'cs-cd-003', papers: P, subject: 'cd', topic: 'Syntax-directed translation', type: 'MCQ', marks: 1, source: 'practice',
  q: R`An SDD in which every attribute is synthesized is called`,
  options: ['L-attributed only', 'S-attributed', 'Inherited', 'Circular'],
  answer: 'B',
  hints: ['S for Synthesized.', 'Such SDDs can be evaluated bottom-up during LR parsing.'],
  sol: R`It is **S-attributed**. (Every S-attributed SDD is also L-attributed, but "S-attributed" is the precise name.)` },

{ id: 'cs-cd-004', papers: P, subject: 'cd', topic: 'Data-flow analysis', type: 'MCQ', marks: 2, source: 'practice',
  q: R`Consider the basic block:
~~~
1: a = b + c
2: d = a - e
3: b = d * 2
4: return b + a
~~~
Which variables are live **just before** statement 3?`,
  options: ['{a, d}', '{a, b, d}', '{d}', '{a, d, e}'],
  answer: 'A',
  hints: ['Liveness goes backward: live_in = use ∪ (live_out − def).', 'Before 4, live = {a, b}. Statement 3 defines b and uses d.'],
  sol: R`Before stmt 4: $\{a, b\}$. Statement 3 kills $b$ and uses $d$: $(\{a,b\} - \{b\}) \cup \{d\} = \mathbf{\{a, d\}}$.` },

/* ---------------- Operating Systems ---------------- */
{ id: 'cs-os-001', papers: P, subject: 'os', topic: 'CPU scheduling', type: 'NAT', marks: 2, source: 'practice',
  q: R`Using preemptive SRTF scheduling, find the average waiting time (ms):
P1 (arrival 0, burst 8), P2 (arrival 1, burst 4), P3 (arrival 2, burst 9), P4 (arrival 3, burst 5).`,
  answer: [6.5, 6.5],
  hints: ['At each arrival compare the new burst with the remaining time of the running process.', 'Gantt: P1(0–1), P2(1–5), P4(5–10), P1(10–17), P3(17–26).'],
  sol: R`Waiting = completion − arrival − burst: P1 $17-0-8=9$, P2 $5-1-4=0$, P3 $26-2-9=15$, P4 $10-3-5=2$. Average $= 26/4 = \mathbf{6.5}$ ms.` },

{ id: 'cs-os-002', papers: P, subject: 'os', topic: 'Virtual memory: page replacement', type: 'NAT', marks: 2, source: 'practice',
  q: R`With 3 initially empty frames and LRU replacement, how many page faults occur for the reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2?`,
  answer: [9, 9],
  hints: ['On each fault, evict the page whose last use is furthest in the past.', 'The first 4 references (7, 0, 1, 2) are all faults.'],
  sol: R`Faults: 7,0,1,2 (4) · 0 hit · 3 (evict 1) · 0 hit · 4 (evict 2) · 2 (evict 3) · 3 (evict 0) · 0 (evict 4) · 3 hit · 2 hit. Total **9**.` },

{ id: 'cs-os-003', papers: P, subject: 'os', topic: 'Deadlock', type: 'NAT', marks: 1, source: 'practice',
  q: R`3 processes share identical units of a resource, and each process may need up to 4 units. The minimum number of units that guarantees no deadlock is ________.`,
  answer: [10, 10],
  hints: ['Worst case: every process holds one less than its maximum.', 'Then one extra unit lets someone finish.'],
  sol: R`$3 \times (4 - 1) + 1 = \mathbf{10}$.` },

{ id: 'cs-os-004', papers: P, subject: 'os', topic: 'Synchronization', type: 'NAT', marks: 1, source: 'practice',
  q: R`A counting semaphore is initialised to 10. Then 6 P (wait) and 4 V (signal) operations are done on it. Its final value is ________.`,
  answer: [8, 8],
  hints: ['P decrements, V increments.', '10 − 6 + 4.'],
  sol: R`$10 - 6 + 4 = \mathbf{8}$.` },

{ id: 'cs-os-005', papers: P, subject: 'os', topic: 'Memory management: paging', type: 'NAT', marks: 1, source: 'practice',
  q: R`A system has 32-bit virtual addresses, a 4 KB page size and 4-byte page table entries. The size of a single-level page table, in MB, is ________.`,
  answer: [4, 4],
  hints: ['Number of pages = 2^32 / 2^12.', 'Table size = number of pages × PTE size.'],
  sol: R`$2^{20}$ entries × 4 B $= 2^{22}$ B $= \mathbf{4}$ MB.` },

{ id: 'cs-os-006', papers: P, subject: 'os', topic: 'Processes: fork', type: 'NAT', marks: 1, source: 'practice',
  q: R`How many **child** processes does the following code create?
~~~
for (int i = 0; i < 3; i++)
    fork();
~~~`,
  answer: [7, 7],
  hints: ['Each fork doubles the number of processes.', 'Total processes = 2³; subtract the original.'],
  sol: R`$2^3 - 1 = \mathbf{7}$ children.` },

{ id: 'cs-os-007', papers: P, subject: 'os', topic: 'File systems', type: 'NAT', marks: 2, source: 'practice',
  q: R`A Unix-style inode has 10 direct block pointers, 1 single-indirect and 1 double-indirect pointer. Disk blocks are 1 KB and block pointers are 4 bytes. The maximum file size, in KB, is ________.`,
  answer: [65802, 65802],
  hints: ['Pointers per block = 1024 / 4 = 256.', 'Total blocks = 10 + 256 + 256².'],
  sol: R`$10 + 256 + 65536 = 65802$ blocks of 1 KB = **65802 KB**.` },

/* ---------------- Databases ---------------- */
{ id: 'cs-db-001', papers: P, subject: 'db', topic: 'Normal forms: keys', type: 'NAT', marks: 2, source: 'practice',
  q: R`Relation $R(A, B, C, D)$ has FDs $AB \to C,\ C \to D,\ D \to A$. The number of candidate keys is ________.`,
  answer: [3, 3],
  hints: ['B never appears on a right-hand side, so B is in every key.', 'Compute the closures of AB, BC, BD.'],
  sol: R`$B^+ = B$. $AB^+ = ABCD$, $BC^+$: $C\to D, D\to A$ → ABCD, $BD^+$: $D \to A$, $AB \to C$ → ABCD. All are minimal. Keys: AB, BC, BD → **3**.` },

{ id: 'cs-db-002', papers: P, subject: 'db', topic: 'Normal forms', type: 'MCQ', marks: 2, source: 'practice',
  q: R`For $R(A, B, C, D)$ with FDs $AB \to C,\ C \to D,\ D \to A$, the highest normal form satisfied by R is`,
  options: ['1NF', '2NF', '3NF', 'BCNF'],
  answer: 'C',
  hints: ['Candidate keys are AB, BC, BD. Which attributes are prime?', 'Every attribute is prime. Is C a superkey?'],
  sol: R`All attributes are prime, so every FD satisfies the 3NF condition (RHS is prime) → **3NF**. But $C \to D$ has a LHS that is not a superkey → not BCNF.` },

{ id: 'cs-db-003', papers: P, subject: 'db', topic: 'SQL', type: 'NAT', marks: 1, source: 'practice',
  q: R`Table Emp(id, dept, sal) has rows (1,A,40000), (2,A,70000), (3,B,30000), (4,B,50000), (5,C,90000). How many rows does this query return?
~~~
SELECT dept, COUNT(*) FROM Emp
GROUP BY dept HAVING AVG(sal) > 50000;
~~~`,
  answer: [2, 2],
  hints: ['Compute the average salary per department.', 'A: 55000, B: 40000, C: 90000.'],
  sol: R`Departments A (55000) and C (90000) pass the HAVING filter → **2** rows.` },

{ id: 'cs-db-004', papers: P, subject: 'db', topic: 'Transactions: serializability', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Schedule $S: r_1(X),\ r_2(X),\ w_1(X),\ w_2(X)$ is`,
  options: ['Conflict serializable, equivalent to T1 → T2', 'Conflict serializable, equivalent to T2 → T1', 'Not conflict serializable', 'Serial'],
  answer: 'C',
  hints: ['Draw the precedence graph from conflicting pairs (at least one write, same item, different transactions).', 'r₁(X) before w₂(X) gives T1→T2; r₂(X) before w₁(X) gives T2→T1.'],
  sol: R`The edges T1→T2 and T2→T1 form a cycle, so the schedule is **not conflict serializable** (a lost-update pattern).` },

{ id: 'cs-db-005', papers: P, subject: 'db', topic: 'Indexing: B+ trees', type: 'NAT', marks: 2, source: 'practice',
  q: R`A B+ tree internal node must fit in a 1024-byte block. The search key is 10 bytes and a block pointer is 8 bytes. The maximum number of child pointers (order p) in an internal node is ________.`,
  answer: [57, 57],
  hints: ['An internal node with p pointers has p − 1 keys.', '8p + 10(p − 1) ≤ 1024.'],
  sol: R`$18p - 10 \le 1024 \Rightarrow p \le 57.4$, so $p = \mathbf{57}$.` },

{ id: 'cs-db-006', papers: P, subject: 'db', topic: 'Relational algebra', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Relations $R(A,B)$ with 10 tuples and $S(B,C)$ with 20 tuples are joined with a natural join. B is a key of S, and R.B is a foreign key referencing S.B (no nulls). The number of tuples in $R \bowtie S$ is`,
  options: ['10', '20', '200', 'Between 0 and 10'],
  answer: 'A',
  hints: ['Each R tuple matches how many S tuples?', 'The foreign key guarantees at least one match; B being a key of S guarantees at most one.'],
  sol: R`Each of the 10 R tuples matches exactly one S tuple → **10** tuples.` },

/* ---------------- Computer Networks ---------------- */
{ id: 'cs-cn-001', papers: P, subject: 'cn', topic: 'IP addressing: CIDR', type: 'MCQ', marks: 1, source: 'practice',
  q: R`A host has IP address 172.16.45.130/27. Its network address and broadcast address are`,
  options: ['172.16.45.128 and 172.16.45.159', '172.16.45.96 and 172.16.45.127', '172.16.45.128 and 172.16.45.255', '172.16.45.0 and 172.16.45.31'],
  answer: 'A',
  hints: ['/27 leaves 5 host bits, so blocks of 32 in the last octet.', 'Which multiple of 32 is just below 130?'],
  sol: R`Block 128–159 contains 130, so network **172.16.45.128**, broadcast **172.16.45.159**.` },

{ id: 'cs-cn-002', papers: P, subject: 'cn', topic: 'Sliding window', type: 'NAT', marks: 2, source: 'practice',
  q: R`A 10 Mbps link has a round-trip time of 40 ms. Frames are 1000 bytes. Using Go-Back-N with window size at most $2^k - 1$, the minimum number of sequence-number bits $k$ needed for 100% utilisation is ________.`,
  answer: [6, 6],
  hints: ['Transmission time = 8000 bits / 10⁷ bps = 0.8 ms.', 'Window needed = (Tt + RTT) / Tt.'],
  sol: R`$W = (0.8 + 40)/0.8 = 51$. We need $2^k - 1 \ge 51 \Rightarrow k = \mathbf{6}$.` },

{ id: 'cs-cn-003', papers: P, subject: 'cn', topic: 'TCP congestion control', type: 'NAT', marks: 2, source: 'practice',
  q: R`A TCP connection starts with cwnd = 1 MSS and ssthresh = 8 MSS. There are no losses. What is cwnd (in MSS) at the start of the 6th RTT?`,
  answer: [10, 10],
  hints: ['Slow start doubles cwnd each RTT until it reaches ssthresh.', 'After that, congestion avoidance adds 1 MSS per RTT.'],
  sol: R`RTT1:1, RTT2:2, RTT3:4, RTT4:8 (reached ssthresh), RTT5:9, RTT6:**10**.` },

{ id: 'cs-cn-004', papers: P, subject: 'cn', topic: 'Error detection: CRC', type: 'MCQ', marks: 2, source: 'practice',
  q: R`The message 1101 is sent using CRC with generator polynomial $x^3 + x + 1$. The transmitted bit string is`,
  options: ['1101001', '1101010', '1101100', '1101111'],
  answer: 'A',
  hints: ['Append 3 zeros (degree of generator) → 1101000, then divide by 1011 using XOR.', 'The remainder is the CRC to append.'],
  sol: R`1101000 ÷ 1011 (mod-2) leaves remainder 001. Check with polynomials: $x^3 M(x) = x^6 + x^5 + x^3 \equiv 1 \pmod{x^3+x+1}$. Transmitted: **1101001**.` },

{ id: 'cs-cn-005', papers: P, subject: 'cn', topic: 'Application layer', type: 'MSQ', marks: 1, source: 'practice',
  q: R`Which of the following statements are TRUE?`,
  options: ['SMTP runs over TCP, port 25.', 'DHCP runs over TCP.', 'DNS queries normally use UDP, port 53.', 'The FTP control connection uses port 21.'],
  answer: ['A', 'C', 'D'],
  hints: ['A client that has no IP address yet cannot open a TCP connection.', 'DHCP uses UDP ports 67/68.'],
  sol: R`(A), (C) and (D) are correct. **DHCP uses UDP** (ports 67/68), so (B) is false.` },

{ id: 'cs-cn-006', papers: P, subject: 'cn', topic: 'MAC: Ethernet', type: 'NAT', marks: 2, source: 'practice',
  q: R`In a CSMA/CD network with a 1 Gbps data rate, a cable length of 2 km and signal speed $2 \times 10^8$ m/s, the minimum frame size in bytes is ________.`,
  answer: [2500, 2500],
  hints: ['Transmission time must be at least 2 × propagation delay.', 'Propagation delay = 2000 / (2 × 10⁸) = 10 µs.'],
  sol: R`$T_t \ge 2 \times 10\,\mu s = 20\,\mu s$. Bits $= 10^9 \times 20\times10^{-6} = 20000$ bits $= \mathbf{2500}$ bytes.` },

{ id: 'cs-cn-007', papers: P, subject: 'cn', topic: 'IPv4 fragmentation', type: 'NAT', marks: 2, source: 'practice',
  q: R`An IPv4 datagram with a 20-byte header and a 4000-byte payload reaches a link with MTU 1500 bytes. The number of fragments created is ________.`,
  answer: [3, 3],
  hints: ['Each fragment can carry 1500 − 20 = 1480 bytes of payload (1480 is a multiple of 8).', 'Divide 4000 by 1480 and round up.'],
  sol: R`$\lceil 4000/1480 \rceil = 3$ fragments carrying 1480, 1480 and 1040 bytes → **3**.` }

]; })());
