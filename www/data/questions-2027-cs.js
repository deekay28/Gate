/* GATE 2027 predicted paper — CS subject questions (Q11–65).
   Original questions written for GateMentor. The mix follows recent CS papers (2024–2026: about 30 MCQ, 17 MSQ,
   18 NAT; Engineering Maths about 13 marks) and leans on the most frequent patterns and on topics added to the
   2027 syllabus by IIT Madras (control-unit design, memory interfacing, tabular minimisation, network performance). */
window.GM = window.GM || {};
(GM.questions = GM.questions || []).push(...(() => { const R = String.raw; const P = ['CS']; const M = { source: 'practice', mock: 'gate2027' }; return [

/* ---------- 1-mark questions (Q11–35) ---------- */
{ id: 'p27-cs-11', qno: 11, papers: P, subject: 'em', topic: 'Propositional logic: tautologies', type: 'MCQ', marks: 1, ...M,
  q: R`Which one of the following is **NOT** a tautology?`,
  options: [R`$p \to (q \to p)$`, R`$(p \land q) \to p$`, R`$(p \to q) \to (\neg p \to \neg q)$`, R`$\neg(p \land \neg p)$`],
  answer: 'C',
  hints: ['Try to make each formula false: an implication is false only when its left side is true and its right side false.', 'Option C relates an implication to its inverse.'],
  sol: R`For (C) take $p = F, q = T$: $p \to q = T$, but $\neg p \to \neg q = T \to F = F$. So (C) is false in that row → not a tautology → **(C)**. (A), (B), (D) cannot be made false.` },

{ id: 'p27-cs-12', qno: 12, papers: P, subject: 'em', topic: 'Linear Algebra: eigenvalues', type: 'MCQ', marks: 1, ...M,
  q: R`Let $A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 3 & 1 \\ 0 & 0 & 4 \end{pmatrix}$. The sum of the eigenvalues of $A^2 + I$ is`,
  options: ['32', '29', '38', '12'],
  answer: 'A',
  hints: ['A is upper triangular: its eigenvalues are its diagonal entries.', R`If $\lambda$ is an eigenvalue of A, then $\lambda^2 + 1$ is an eigenvalue of $A^2 + I$.`],
  sol: R`Eigenvalues of $A$: 2, 3, 4. Of $A^2 + I$: 5, 10, 17. Sum $= \mathbf{32}$. → **(A)**` },

{ id: 'p27-cs-13', qno: 13, papers: P, subject: 'em', topic: 'Probability: drawing without replacement', type: 'NAT', marks: 1, ...M,
  q: R`A box has 4 red and 6 blue balls. Two balls are drawn at random without replacement. The probability that both balls have the same colour is ________ (rounded off to two decimal places).`,
  answer: [0.46, 0.47],
  hints: ['Count pairs: choose 2 of 10.', 'Same colour = both red or both blue.'],
  sol: R`$\frac{\binom42 + \binom62}{\binom{10}{2}} = \frac{6 + 15}{45} = \frac{21}{45} \approx \mathbf{0.47}$.` },

{ id: 'p27-cs-14', qno: 14, papers: P, subject: 'dl', topic: "Number Systems: 2's complement", type: 'MCQ', marks: 1, ...M,
  q: R`The 8-bit 2's complement representation of $-37$, written in hexadecimal, is`,
  options: ['DB', 'DA', 'A5', '25'],
  answer: 'A',
  hints: ['Write +37 in binary, then invert all bits and add 1.', '$37 = 32 + 4 + 1$.'],
  sol: R`$+37 = 0010\,0101$. Invert: $1101\,1010$. Add 1: $1101\,1011$ = **DB** → **(A)**.` },

{ id: 'p27-cs-15', qno: 15, papers: P, subject: 'dl', topic: 'Boolean minimisation: prime implicants (tabular method)', type: 'NAT', marks: 1, ...M,
  q: R`The number of prime implicants of $f(a, b, c) = \sum m(0, 1, 2, 5, 6, 7)$ is ________.`,
  answer: [6, 6],
  hints: ['Draw the 3-variable K-map (or group minterms by number of 1s, as in the tabular method).', 'Every adjacent pair of 1s here forms a prime implicant; no group of four exists.'],
  sol: R`Adjacent pairs: $(0,1) = \bar a\bar b$, $(0,2) = \bar a \bar c$, $(1,5) = \bar b c$, $(2,6) = b\bar c$, $(5,7) = ac$, $(6,7) = ab$. No group of 4 is all 1s, so each pair is prime: **6** prime implicants (this is the classic cyclic function: none is essential).` },

{ id: 'p27-cs-16', qno: 16, papers: P, subject: 'coa', topic: 'Control unit: microprogrammed (horizontal) control word', type: 'MCQ', marks: 1, ...M,
  q: R`A microprogrammed control unit uses horizontal microinstructions with one bit for each of 48 control signals, a 4-bit condition-select field, and a next-address field. The control memory has 1024 words. The width of a microinstruction (in bits) is`,
  options: ['58', '52', '62', '1086'],
  answer: 'C',
  hints: ['Horizontal microcode: one bit per control signal.', 'The next-address field must address 1024 words.'],
  sol: R`$48 + 4 + \log_2 1024 = 48 + 4 + 10 = \mathbf{62}$ bits. → **(C)**` },

{ id: 'p27-cs-17', qno: 17, papers: P, subject: 'coa', topic: 'Memory interfacing: building memory from chips', type: 'MCQ', marks: 1, ...M,
  q: R`A $16\text{K} \times 8$ memory is built from $2\text{K} \times 4$ RAM chips. The number of chips needed, and the number of address lines connected to each chip, are respectively`,
  options: ['16 and 11', '8 and 11', '16 and 14', '32 and 11'],
  answer: 'A',
  hints: ['Depth: how many chips stacked to get 16K words? Width: how many side by side to get 8 bits?', R`A 2K-word chip needs $\log_2 2048$ address lines.`],
  sol: R`Depth $\frac{16\text{K}}{2\text{K}} = 8$ rows, width $\frac{8}{4} = 2$ columns → 16 chips. Each chip has $2\text{K} = 2^{11}$ words → 11 address lines (the remaining 3 go to a 3-to-8 decoder) → **(A)**.` },

{ id: 'p27-cs-18', qno: 18, papers: P, subject: 'coa', topic: 'Pipelining: hazards', type: 'MSQ', marks: 1, ...M,
  q: R`Consider a classic 5-stage in-order pipeline (IF, ID, EX, MEM, WB) in which registers are read in ID and written in WB. Which of the following statements is/are TRUE?`,
  options: ['Operand forwarding removes every stall caused by a load instruction followed immediately by an instruction that uses the loaded value.', 'A structural hazard occurs when two instructions need the same hardware resource in the same clock cycle.', 'Branch prediction can reduce the stalls caused by control hazards.', 'WAR (write-after-read) hazards cannot occur in this pipeline.'],
  answer: ['B', 'C', 'D'],
  hints: ['When is a loaded value available? At the end of MEM.', 'WAR needs a later instruction to write before an earlier one reads; here reads (ID) always come before writes (WB) in program order.'],
  sol: R`(A) False: the load value is ready only after MEM, so a dependent instruction right after it still needs one stall even with forwarding. (B) True — that is the definition. (C) True. (D) True: in-order issue with reads in ID and writes in WB cannot produce WAR. → **B, C, D**.` },

{ id: 'p27-cs-19', qno: 19, papers: P, subject: 'pds', topic: 'C Programming: pointer arithmetic', type: 'NAT', marks: 1, ...M,
  q: R`What does the following C program print?
~~~
#include <stdio.h>
int main() {
    int a[] = {10, 20, 30, 40, 50};
    int *p = a + 1, *q = &a[4];
    printf("%d", (q - p) * *p + p[2]);
    return 0;
}
~~~`,
  answer: [100, 100],
  hints: ['Subtracting two pointers into the same array gives the number of elements between them.', 'p points to a[1], so p[2] is a[3].'],
  sol: R`$q - p = 4 - 1 = 3$. $*p = a[1] = 20$. $p[2] = a[3] = 40$. Output $3 \times 20 + 40 = \mathbf{100}$.` },

{ id: 'p27-cs-20', qno: 20, papers: P, subject: 'pds', topic: 'Stacks: postfix evaluation', type: 'MCQ', marks: 1, ...M,
  q: R`The value of the postfix expression 5 3 2 * + 4 2 / − is`,
  options: ['9', '7', '13', '11'],
  answer: 'A',
  hints: ['Push numbers; on an operator, pop two values (the first popped is the right operand).', 'Work left to right.'],
  sol: R`$3 \times 2 = 6$; $5 + 6 = 11$; $4 / 2 = 2$; $11 - 2 = 9$ → **(A)**.` },

{ id: 'p27-cs-21', qno: 21, papers: P, subject: 'pds', topic: 'Binary Trees: leaves and internal nodes', type: 'MCQ', marks: 1, ...M,
  q: R`A binary tree has exactly 15 nodes with two children. The number of leaf nodes in the tree is`,
  options: ['14', '15', '16', '17'],
  answer: 'C',
  hints: ['Count edges two ways.', 'In any binary tree, leaves = (nodes with two children) + 1.'],
  sol: R`$n_0 = n_2 + 1 = \mathbf{16}$ (nodes with one child do not change this). → **(C)**` },

{ id: 'p27-cs-22', qno: 22, papers: P, subject: 'pds', topic: 'Heaps: delete-min', type: 'MCQ', marks: 1, ...M,
  q: R`A min-heap is stored in an array as [2, 5, 3, 9, 6, 8, 4]. After one delete-min operation, the array is`,
  options: ['[3, 5, 4, 9, 6, 8]', '[3, 4, 5, 9, 6, 8]', '[4, 5, 3, 9, 6, 8]', '[3, 5, 8, 9, 6, 4]'],
  answer: 'A',
  hints: ['Move the last element to the root, then sift it down.', 'When sifting down in a min-heap, swap with the smaller child.'],
  sol: R`Remove 2 and move 4 to the root: [4, 5, 3, 9, 6, 8]. Children of 4 are 5 and 3 → swap with 3: [3, 5, 4, 9, 6, 8]. Now 4 (index 3) has one child 8 > 4 → stop → **(A)**.` },

{ id: 'p27-cs-23', qno: 23, papers: P, subject: 'algo', topic: 'Recurrences: master theorem', type: 'MCQ', marks: 1, ...M,
  q: R`The solution of $T(n) = 3T(n/3) + n\log n$ is`,
  options: [R`$\Theta(n \log n)$`, R`$\Theta(n \log^2 n)$`, R`$\Theta(n^2)$`, R`$\Theta(n)$`],
  answer: 'B',
  hints: [R`Compare $f(n)$ with $n^{\log_b a}$.`, R`Here $n^{\log_3 3} = n$ and $f(n) = n \log^1 n$.`],
  sol: R`$n^{\log_3 3} = n$. $f(n) = n\log n = \Theta(n \log^k n)$ with $k = 1$ → $T(n) = \Theta(n \log^{k+1} n) = \Theta(n\log^2 n)$ → **(B)**.` },

{ id: 'p27-cs-24', qno: 24, papers: P, subject: 'algo', topic: 'MST: Kruskal', type: 'NAT', marks: 1, ...M,
  q: R`An undirected weighted graph has the edges A–B (4), A–C (3), B–C (2), B–D (5), C–D (7), C–E (8), D–E (6). The weight of a minimum spanning tree is ________.`,
  answer: [16, 16],
  hints: ['Use Kruskal: take edges in increasing weight, skipping those that form a cycle.', 'You need 4 edges for 5 vertices.'],
  sol: R`B–C (2) ✓, A–C (3) ✓, A–B (4) ✗ cycle, B–D (5) ✓, D–E (6) ✓. Total $2 + 3 + 5 + 6 = \mathbf{16}$.` },

{ id: 'p27-cs-25', qno: 25, papers: P, subject: 'algo', topic: 'Sorting: stability', type: 'MSQ', marks: 1, ...M,
  q: R`Which of the following sorting algorithms, in their standard textbook implementations, are stable?`,
  options: ['Insertion sort', 'Merge sort', 'Heap sort', 'Quick sort'],
  answer: ['A', 'B'],
  hints: ['A stable sort keeps equal keys in their original order.', 'Algorithms that swap distant elements usually break stability.'],
  sol: R`Insertion sort and merge sort (taking from the left half on ties) are stable. Heap sort and quicksort move equal keys past each other → **A, B**.` },

{ id: 'p27-cs-26', qno: 26, papers: P, subject: 'toc', topic: 'DFA: minimum states (two counters)', type: 'MCQ', marks: 1, ...M,
  q: R`The minimum number of states in a DFA over $\{a, b\}$ that accepts exactly the strings in which the number of a's is divisible by 2 and the number of b's is divisible by 3 is`,
  options: ['8', '5', '7', '6'],
  answer: 'D',
  hints: ['Track (number of a\'s mod 2, number of b\'s mod 3).', 'Are all such pairs reachable and distinguishable?'],
  sol: R`The DFA needs to remember $(i \bmod 2, j \bmod 3)$: $2 \times 3 = \mathbf{6}$ states, all reachable and pairwise distinguishable. → **(D)**` },

{ id: 'p27-cs-27', qno: 27, papers: P, subject: 'toc', topic: 'Regular languages: identification', type: 'MCQ', marks: 1, ...M,
  q: R`Which one of the following languages is regular?`,
  options: [R`$\{a^n b^n \mid n \ge 0\}$`, R`$\{a^n b^m \mid n \ge m \ge 0\}$`, R`$\{a^n b^m \mid n + m \text{ is even}\}$`, R`$\{ww \mid w \in \{a, b\}^*\}$`],
  answer: 'C',
  hints: ['Does the machine need to compare two unbounded counts, or only remember something finite?', 'For (C) only the parity of the total length matters.'],
  sol: R`(C) needs only the parity of $n + m$ and whether we are still reading a's: a finite automaton suffices → **(C)**. (A), (B) need counting (CFL, not regular); (D) is not even context-free.` },

{ id: 'p27-cs-28', qno: 28, papers: P, subject: 'cd', topic: 'Lexical analysis: counting tokens', type: 'MSQ', marks: 1, ...M,
  q: R`A C compiler's lexical analyser processes the statement below. Which of the following is/are TRUE?
~~~
int x = a[i] + 10;
~~~`,
  options: ['The lexical analyser reports an error because a has not been declared.', 'The statement contains exactly 10 tokens.', 'The whitespace between tokens is passed to the parser as separate tokens.', 'int is returned as a keyword token, not as an identifier.'],
  answer: ['B', 'D'],
  hints: ['Keywords, identifiers, operators, constants and punctuation are each one token.', 'Checking declarations is the job of semantic analysis, not the lexer.'],
  sol: R`Tokens: int, x, =, a, [, i, ], +, 10, ; → 10 (B true). Keywords are recognised by the lexer (D true). Undeclared names are a semantic error (A false); whitespace is discarded (C false) → **B, D**.` },

{ id: 'p27-cs-29', qno: 29, papers: P, subject: 'cd', topic: 'Parsing: power of parsers', type: 'MCQ', marks: 1, ...M,
  q: R`Which one of the following statements is TRUE?`,
  options: ['Every LL(1) grammar is an LR(1) grammar.', 'Every LR(1) grammar is an LL(1) grammar.', 'LALR(1) parsers can parse more grammars than canonical LR(1) parsers.', 'An ambiguous grammar can be LALR(1).'],
  answer: 'A',
  hints: ['Order the grammar classes by power.', 'No ambiguous grammar is LR(k) or LL(k).'],
  sol: R`LL(1) ⊂ LR(1), so (A) is true. (B) reverses it. (C) is backwards: LALR(1) ⊂ LR(1). (D) is false: ambiguous grammars always cause conflicts → **(A)**.` },

{ id: 'p27-cs-30', qno: 30, papers: P, subject: 'os', topic: 'Processes: fork() in a loop', type: 'NAT', marks: 1, ...M,
  q: R`The number of **child** processes created by the following code (not counting the original process) is ________.
~~~
for (int i = 0; i < 4; i++)
    fork();
~~~`,
  answer: [15, 15],
  hints: ['Each fork doubles the number of processes.', 'Subtract the original process.'],
  sol: R`After 4 iterations there are $2^4 = 16$ processes, so $16 - 1 = \mathbf{15}$ children.` },

{ id: 'p27-cs-31', qno: 31, papers: P, subject: 'os', topic: 'CPU scheduling: starvation', type: 'MSQ', marks: 1, ...M,
  q: R`Which of the following CPU-scheduling algorithms can cause starvation?`,
  options: ['First-come, first-served', 'Shortest job first', 'Round robin', 'Priority scheduling without aging'],
  answer: ['B', 'D'],
  hints: ['Starvation: a ready process waits indefinitely because others keep being chosen first.', 'Which algorithms let newly arriving processes keep jumping the queue?'],
  sol: R`SJF can keep picking newly arriving short jobs; priority scheduling without aging can keep picking higher-priority arrivals. FCFS and RR serve everyone in turn → **B, D**.` },

{ id: 'p27-cs-32', qno: 32, papers: P, subject: 'os', topic: 'Paging: page-table size', type: 'NAT', marks: 1, ...M,
  q: R`A system has 32-bit virtual addresses, 8 KB pages and 4-byte page-table entries. The size of a single-level page table for one process is ________ MB.`,
  answer: [2, 2],
  hints: [R`Offset bits $= \log_2(8\text{K})$.`, R`Number of entries $= 2^{\text{page-number bits}}$.`],
  sol: R`Offset 13 bits → $2^{19}$ pages. $2^{19} \times 4\text{ B} = 2^{21}$ B $= \mathbf{2}$ MB.` },

{ id: 'p27-cs-33', qno: 33, papers: P, subject: 'db', topic: 'Functional dependencies: candidate keys', type: 'MCQ', marks: 1, ...M,
  q: R`Relation $R(A, B, C, D, E)$ has the functional dependencies $A \to B$, $BC \to D$, $D \to E$. The candidate key(s) of R is/are`,
  options: ['AC only', 'AB only', 'ABC only', 'AC and BC'],
  answer: 'A',
  hints: ['Attributes that never appear on the right-hand side must be in every key.', 'Compute the closure of those attributes.'],
  sol: R`A and C never appear on a right side, so every key contains AC. $\{A, C\}^+ = \{A, C, B, D, E\}$ — all attributes. So AC is the only candidate key → **(A)**. (BC lacks A, which nothing determines.)` },

{ id: 'p27-cs-34', qno: 34, papers: P, subject: 'db', topic: 'SQL: NULL values', type: 'MSQ', marks: 1, ...M,
  q: R`Which of the following statements about NULL in SQL is/are TRUE?`,
  options: ['COUNT(*) counts rows even if some of their columns are NULL.', 'The condition NULL = NULL evaluates to TRUE.', 'SUM(col) ignores rows in which col is NULL.', 'A WHERE clause keeps rows for which the condition evaluates to UNKNOWN.'],
  answer: ['A', 'C'],
  hints: ['Any comparison with NULL gives UNKNOWN.', 'Aggregate functions other than COUNT(*) skip NULLs.'],
  sol: R`(A) True. (B) False: it is UNKNOWN. (C) True. (D) False: WHERE keeps only TRUE rows → **A, C**.` },

{ id: 'p27-cs-35', qno: 35, papers: P, subject: 'cn', topic: 'IPv4: CIDR host count', type: 'NAT', marks: 1, ...M,
  q: R`The number of usable host addresses in the block 172.16.8.0/22 is ________.`,
  answer: [1022, 1022],
  hints: ['A /22 prefix leaves $32 - 22$ host bits.', 'Subtract the network and broadcast addresses.'],
  sol: R`$2^{10} - 2 = \mathbf{1022}$.` },

/* ---------- 2-mark questions (Q36–65) ---------- */
{ id: 'p27-cs-36', qno: 36, papers: P, subject: 'em', topic: 'Recurrences: binary strings', type: 'MCQ', marks: 2, ...M,
  q: R`The number of binary strings of length 10 that do **not** contain two consecutive 1s is`,
  options: ['89', '144', '233', '512'],
  answer: 'B',
  hints: ['Let $a_n$ be the count for length $n$. A valid string ends in 0 (any valid prefix) or in 01.', '$a_n = a_{n-1} + a_{n-2}$ with $a_1 = 2$, $a_2 = 3$.'],
  sol: R`$a_1..a_{10}$: 2, 3, 5, 8, 13, 21, 34, 55, 89, **144**. → **(B)**` },

{ id: 'p27-cs-37', qno: 37, papers: P, subject: 'em', topic: 'Graph theory: planar graphs', type: 'MSQ', marks: 2, ...M,
  q: R`Let G be a simple connected planar graph with 8 vertices. Which of the following statements is/are necessarily TRUE?`,
  options: ['G has at most 18 edges.', 'If G has no cycle of length 3, then G has at most 12 edges.', 'G has a vertex of degree at most 5.', 'The chromatic number of G is at most 3.'],
  answer: ['A', 'B', 'C'],
  hints: [R`Use $E \le 3V - 6$ and, without triangles, $E \le 2V - 4$.`, 'Is $K_4$ planar? What is its chromatic number?'],
  sol: R`(A) $3 \cdot 8 - 6 = 18$ ✓. (B) $2 \cdot 8 - 4 = 12$ ✓. (C) If every degree were ≥ 6, then $E \ge 24 > 18$ — impossible ✓. (D) False: a planar graph can contain $K_4$, which needs 4 colours → **A, B, C**.` },

{ id: 'p27-cs-38', qno: 38, papers: P, subject: 'em', topic: 'Random variables: Poisson', type: 'MSQ', marks: 2, ...M,
  q: R`X is a Poisson random variable with parameter $\lambda$, and $P(X = 1) = P(X = 2)$. Which of the following is/are TRUE?`,
  options: [R`$\lambda = 2$`, R`$\text{Var}(X) = 4$`, R`$E[X^2] = 6$`, R`$P(X = 0) = e^{-2}$`],
  answer: ['A', 'C', 'D'],
  hints: [R`$P(X = k) = \frac{e^{-\lambda}\lambda^k}{k!}$. Equate $k = 1$ and $k = 2$.`, 'For a Poisson variable, mean = variance = λ.'],
  sol: R`$\lambda e^{-\lambda} = \frac{\lambda^2}{2}e^{-\lambda}$ → $\lambda = 2$ (A). Variance $= \lambda = 2$, not 4 (B false). $E[X^2] = 2 + 2^2 = 6$ (C). $P(X = 0) = e^{-2}$ (D) → **A, C, D**.` },

{ id: 'p27-cs-39', qno: 39, papers: P, subject: 'em', topic: 'Linear Algebra: consistency of a system', type: 'MCQ', marks: 2, ...M,
  q: R`The system $x + y + z = 6$, $x + 2y + 3z = 10$, $x + 2y + \lambda z = \mu$ has **no** solution when`,
  options: [R`$\lambda = 3$ and $\mu \ne 10$`, R`$\lambda \ne 3$`, R`$\lambda = 3$ and $\mu = 10$`, R`$\lambda = 3$, for every $\mu$`],
  answer: 'A',
  hints: ['Subtract equations to eliminate x.', R`A row of the form $0 = c$ with $c \ne 0$ means no solution.`],
  sol: R`(2) − (1): $y + 2z = 4$. (3) − (2): $(\lambda - 3)z = \mu - 10$. If $\lambda = 3$ and $\mu \ne 10$ this reads $0 = \text{non-zero}$ → no solution → **(A)**. ($\lambda = 3, \mu = 10$ gives infinitely many; $\lambda \ne 3$ a unique solution.)` },

{ id: 'p27-cs-40', qno: 40, papers: P, subject: 'em', topic: 'Calculus: maxima on an interval', type: 'MSQ', marks: 2, ...M,
  q: R`Let $f(x) = x^3 - 6x^2 + 9x + 1$ on the interval $[0, 4]$. Which of the following is/are TRUE?`,
  options: [R`The maximum value of f on $[0, 4]$ is 5.`, R`The minimum value of f on $[0, 4]$ is 0.`, R`f has a local minimum at $x = 3$.`, R`f is increasing on $(1, 3)$.`],
  answer: ['A', 'C'],
  hints: [R`$f'(x) = 3(x - 1)(x - 3)$.`, 'Compare the values at the critical points and at the endpoints.'],
  sol: R`$f(0) = 1$, $f(1) = 5$, $f(3) = 1$, $f(4) = 5$. Max 5 (A true); min 1 (B false). $f'' (3) = 6 > 0$ → local min (C true). $f' < 0$ on $(1, 3)$, so f decreases there (D false) → **A, C**.` },

{ id: 'p27-cs-41', qno: 41, papers: P, subject: 'dl', topic: 'Sequential circuits: Johnson counter', type: 'MCQ', marks: 2, ...M,
  q: R`A 3-bit register $Q_2Q_1Q_0$ is clocked with next-state equations $Q_2^+ = Q_1$, $Q_1^+ = Q_0$, $Q_0^+ = \overline{Q_2}$. Starting from 000, the state after 4 clock pulses is`,
  options: ['110', '111', '100', '011'],
  answer: 'A',
  hints: ['Apply the equations one clock at a time.', 'Write the state as $Q_2Q_1Q_0$ after each pulse.'],
  sol: R`000 → 001 → 011 → 111 → 110. After 4 pulses: **110** → **(A)**. (This is a 3-bit Johnson counter with 6 states.)` },

{ id: 'p27-cs-42', qno: 42, papers: P, subject: 'dl', topic: 'Floating Point: IEEE-754 decoding', type: 'NAT', marks: 2, ...M,
  q: R`The 32-bit IEEE-754 single-precision pattern C1A00000 (hexadecimal) represents the decimal value ________.`,
  answer: [-20, -20],
  hints: ['Split into sign (1 bit), exponent (8 bits, bias 127) and fraction (23 bits).', 'C1A00000 = 1100 0001 1010 0000 …'],
  sol: R`Sign 1. Exponent $1000\,0011 = 131$ → $2^{131 - 127} = 2^4$. Fraction $.01$ → $1.01_2 = 1.25$. Value $-1.25 \times 16 = \mathbf{-20}$.` },

{ id: 'p27-cs-43', qno: 43, papers: P, subject: 'coa', topic: 'Cache: tag bits', type: 'NAT', marks: 2, ...M,
  q: R`A 2-way set-associative cache has a capacity of 16 KB and a block size of 32 bytes. The processor uses 32-bit byte addresses. The number of tag bits is ________.`,
  answer: [19, 19],
  hints: ['Lines = capacity ÷ block size; sets = lines ÷ ways.', 'Tag = 32 − index − offset.'],
  sol: R`Lines $= 2^{14}/2^5 = 512$, sets $= 256$ → index 8 bits; offset 5 bits. Tag $= 32 - 8 - 5 = \mathbf{19}$.` },

{ id: 'p27-cs-44', qno: 44, papers: P, subject: 'coa', topic: 'Pipelining: execution time', type: 'NAT', marks: 2, ...M,
  q: R`A 5-stage pipeline has stage delays 150, 120, 160, 140 and 130 picoseconds, and each pipeline register adds 10 ps. Ignoring hazards, the time to execute 100 instructions is ________ nanoseconds (rounded off to two decimal places).`,
  answer: [17.68, 17.68],
  hints: ['The clock period is set by the slowest stage plus the register delay.', '$n$ instructions on $k$ stages take $k + n - 1$ cycles.'],
  sol: R`Clock $= 160 + 10 = 170$ ps. Cycles $= 5 + 100 - 1 = 104$. Time $= 104 \times 170 = 17680$ ps $= \mathbf{17.68}$ ns.` },

{ id: 'p27-cs-45', qno: 45, papers: P, subject: 'coa', topic: 'Control unit: hardwired vs microprogrammed', type: 'MSQ', marks: 2, ...M,
  q: R`Which of the following statements about control-unit design is/are TRUE?`,
  options: ['A microprogrammed control unit is easier to modify than a hardwired one.', 'A hardwired control unit is generally faster than a microprogrammed one.', 'Horizontal microinstructions need more decoding logic than vertical microinstructions.', 'In vertical microprogramming, control signals are encoded into fields that must be decoded.'],
  answer: ['A', 'B', 'D'],
  hints: ['Horizontal: one bit per signal, wide words, no decoding. Vertical: encoded, narrow words.', 'Changing a microprogram means changing memory contents, not wiring.'],
  sol: R`(A) True: edit the control memory. (B) True: no control-memory fetch. (C) False: it is **vertical** microcode that needs decoders. (D) True → **A, B, D**.` },

{ id: 'p27-cs-46', qno: 46, papers: P, subject: 'pds', topic: 'Recursion: return value', type: 'MCQ', marks: 2, ...M,
  q: R`Consider the C function below. The value returned by f(6) is
~~~
int f(int n) {
    if (n <= 1) return 1;
    return f(n - 1) + f(n - 2) + 1;
}
~~~`,
  options: ['13', '21', '41', '25'],
  answer: 'D',
  hints: ['Compute bottom-up: f(0) = f(1) = 1.', 'f(2) = f(1) + f(0) + 1.'],
  sol: R`f(0) = 1, f(1) = 1, f(2) = 3, f(3) = 5, f(4) = 9, f(5) = 15, f(6) = 15 + 9 + 1 = **25**. → **(D)**` },

{ id: 'p27-cs-47', qno: 47, papers: P, subject: 'pds', topic: 'C Programming: call by value with pointers', type: 'MCQ', marks: 2, ...M,
  q: R`What does the following program print?
~~~
#include <stdio.h>
void g(int *x, int y) { *x = *x + y; y = *x; }
int main() {
    int a = 3, b = 4;
    g(&a, b);
    g(&b, a);
    printf("%d %d", a, b);
    return 0;
}
~~~`,
  options: ['7 11', '7 4', '3 11', '7 18'],
  answer: 'A',
  hints: ['Only changes made through the pointer survive the call.', 'The second call uses the **new** value of a.'],
  sol: R`g(&a, 4): a = 3 + 4 = 7 (changing y has no effect outside). g(&b, 7): b = 4 + 7 = 11. Output **7 11** → **(A)**.` },

{ id: 'p27-cs-48', qno: 48, papers: P, subject: 'pds', topic: 'BST: height after insertions', type: 'MCQ', marks: 2, ...M,
  q: R`The keys 40, 20, 60, 10, 30, 50, 70, 25, 35 are inserted in this order into an initially empty binary search tree. The height of the tree (number of edges on the longest root-to-leaf path) is`,
  options: ['3', '2', '4', '5'],
  answer: 'A',
  hints: ['Draw the tree level by level.', '25 and 35 become children of 30.'],
  sol: R`40 → (20, 60); 20 → (10, 30); 60 → (50, 70); 30 → (25, 35). Longest path 40–20–30–25 has **3** edges. → **(A)**` },

{ id: 'p27-cs-49', qno: 49, papers: P, subject: 'algo', topic: 'Dynamic Programming: LCS', type: 'MSQ', marks: 2, ...M,
  q: R`Consider the strings X = ABCBDAB and Y = BDCABA. Which of the following is/are TRUE?`,
  options: ['The length of a longest common subsequence of X and Y is 3.', 'BCBA is a longest common subsequence of X and Y.', 'X and Y have exactly one longest common subsequence.', 'The standard dynamic-programming algorithm computes the LCS length in O(mn) time for strings of lengths m and n.'],
  answer: ['B', 'D'],
  hints: ['Fill the LCS table: match → diagonal + 1, otherwise max(up, left).', 'Try to find two different common subsequences of the maximum length.'],
  sol: R`The table gives length 4 (A false). BCBA is common to both (B true), and so is BDAB, so the LCS is not unique (C false). The table has mn cells, each O(1) (D true) → **B, D**.` },

{ id: 'p27-cs-50', qno: 50, papers: P, subject: 'algo', topic: 'Shortest paths: properties', type: 'MSQ', marks: 2, ...M,
  q: R`Which of the following statements is/are TRUE for single-source shortest paths in a directed graph?`,
  options: ["Dijkstra's algorithm gives correct distances when all edge weights are non-negative.", 'Bellman–Ford can detect a negative-weight cycle reachable from the source.', 'Adding the same positive constant to every edge weight does not change which paths are shortest.', 'Multiplying every edge weight by the same positive constant does not change which paths are shortest.'],
  answer: ['A', 'B', 'D'],
  hints: ['Adding a constant penalises paths with more edges.', 'Scaling by a positive constant keeps the order of path lengths.'],
  sol: R`(A) True. (B) True (an improvement in the $V$-th round). (C) False: a path with $k$ edges grows by $kc$, so the shortest path can change. (D) True → **A, B, D**.` },

{ id: 'p27-cs-51', qno: 51, papers: P, subject: 'algo', topic: 'Asymptotic analysis: loop counting', type: 'MSQ', marks: 2, ...M,
  q: R`Consider the code below, where n is a power of 2. Which of the following is/are TRUE?
~~~
count = 0;
for (i = 1; i <= n; i = i * 2)
    for (j = 1; j <= i; j++)
        count++;
~~~`,
  options: ['For n = 1024, the final value of count is 2047.', 'For n = 1024, the outer loop runs 10 times.', R`The running time is $\Theta(n)$.`, R`The running time is $\Theta(n \log n)$.`],
  answer: ['A', 'C'],
  hints: ['The outer loop runs for i = 1, 2, 4, …, n.', 'The inner loop adds i each time: a geometric series.'],
  sol: R`i takes 11 values $2^0, \dots, 2^{10}$ (B false). count $= 1 + 2 + \dots + 1024 = 2047$ (A true). In general the sum is $2n - 1 = \Theta(n)$ (C true, D false) → **A, C**.` },

{ id: 'p27-cs-52', qno: 52, papers: P, subject: 'toc', topic: 'Closure properties', type: 'MSQ', marks: 2, ...M,
  q: R`Let $L_1$ be a regular language and $L_2$ a context-free language that is not regular. Which of the following is/are always context-free?`,
  options: [R`$L_1 \cap L_2$`, R`$\overline{L_2}$`, R`$L_1 \cup L_2$`, R`$L_2 - L_1$`],
  answer: ['A', 'C', 'D'],
  hints: ['CFLs are closed under union and under intersection with a regular language.', 'CFLs are not closed under complement.'],
  sol: R`(A) CFL ∩ regular = CFL ✓. (B) Not always ✗. (C) Union ✓. (D) $L_2 \cap \overline{L_1}$, and $\overline{L_1}$ is regular ✓ → **A, C, D**.` },

{ id: 'p27-cs-53', qno: 53, papers: P, subject: 'toc', topic: 'Decidability', type: 'MCQ', marks: 2, ...M,
  q: R`Which one of the following problems is decidable?`,
  options: ['Whether a given Turing machine halts on the empty input', 'Whether a given context-free grammar generates all strings over its alphabet', 'Whether a given DFA accepts infinitely many strings', 'Whether two given context-free grammars generate the same language'],
  answer: 'C',
  hints: ['Almost every question about DFAs is decidable.', 'Equivalence and universality of CFGs are classic undecidable problems.'],
  sol: R`A DFA accepts infinitely many strings iff some cycle is reachable from the start and can reach an accepting state — a graph check → **(C)**. (A) is the halting problem; (B) and (D) are undecidable for CFGs.` },

{ id: 'p27-cs-54', qno: 54, papers: P, subject: 'toc', topic: 'CFG: Chomsky normal form derivations', type: 'MSQ', marks: 2, ...M,
  q: R`G is a context-free grammar in Chomsky normal form that does not generate $\varepsilon$. Let w be a string of length 7 in $L(G)$. Which of the following is/are TRUE?`,
  options: [R`Every derivation of w uses exactly 7 rules of the form $A \to BC$.`, 'Every derivation of w has exactly 13 steps.', 'If G is ambiguous, some derivation of w may have fewer steps.', 'Every parse tree of w has exactly 7 leaves.'],
  answer: ['B', 'D'],
  hints: [R`Rules are $A \to BC$ or $A \to a$.`, R`Each $A \to BC$ step adds one variable; each $A \to a$ step turns one variable into a terminal.`],
  sol: R`To reach 7 variables from 1 takes 6 steps $A \to BC$ (A false), then 7 terminal steps: $2n - 1 = 13$ for every derivation, ambiguous or not (B true, C false). The leaves of a parse tree spell w, so there are 7 (D true) → **B, D**.` },

{ id: 'p27-cs-55', qno: 55, papers: P, subject: 'cd', topic: 'LR(0) items: number of states', type: 'MSQ', marks: 2, ...M,
  q: R`Consider the grammar $S \to (S) \mid a$, augmented with $S' \to S$. Which of the following is/are TRUE?`,
  options: ['The canonical collection of LR(0) items has 6 states.', 'The grammar is ambiguous.', 'The grammar is LR(0).', 'The grammar is LL(1).'],
  answer: ['A', 'C', 'D'],
  hints: [R`Start with closure of $S' \to \cdot S$ and follow every symbol. Reading "(" from two different states leads to the same item set.`, 'A state with a complete item and any other item would be a conflict.'],
  sol: R`$I_0$: $S'\to\cdot S$, $S\to\cdot(S)$, $S\to\cdot a$; $I_1$: $S'\to S\cdot$; $I_2$: $S\to(\cdot S)$ + closure; $I_3$: $S\to a\cdot$; $I_4$: $S\to(S\cdot)$; $I_5$: $S\to(S)\cdot$ → 6 states (A). Every completed item is alone in its state, so no conflicts → LR(0) (C). Each string has one parse tree (B false). The two alternatives start with "(" and "a", so LL(1) (D) → **A, C, D**.` },

{ id: 'p27-cs-56', qno: 56, papers: P, subject: 'cd', topic: 'Liveness analysis', type: 'MSQ', marks: 2, ...M,
  q: R`Consider the basic block below. Only the variable a is live at the exit of the block.
~~~
a = b + c
d = a - e
a = d + f
~~~
Which of the following variables are live at the **entry** of the block?`,
  options: ['b', 'a', 'e', 'f'],
  answer: ['A', 'C', 'D'],
  hints: ['Liveness flows backwards: live-in = used ∪ (live-out − defined).', 'Start from {a} at the exit and go up one statement at a time.'],
  sol: R`Before line 3: $\{d, f\}$. Before line 2: $\{a, e, f\}$. Before line 1: $\{b, c, e, f\}$ (a is redefined here, so it is not live at entry) → **b, e, f** → **A, C, D**.` },

{ id: 'p27-cs-57', qno: 57, papers: P, subject: 'os', topic: 'CPU scheduling: round robin', type: 'NAT', marks: 2, ...M,
  q: R`Processes P1, P2 and P3 arrive at times 0, 1 and 2 with CPU bursts 5, 3 and 1 respectively. They are scheduled with round robin, time quantum 2. A process arriving at the same moment that another's quantum ends is placed in the ready queue first. The average waiting time is ________ (rounded off to two decimal places).`,
  answer: [3.33, 3.34],
  hints: ['Draw the Gantt chart, keeping the ready queue in a column beside it.', 'Waiting time = completion − arrival − burst.'],
  sol: R`P1 0–2 (P2, P3 arrive; queue P2 P3 P1); P2 2–4; P3 4–5 (done); P1 5–7; P2 7–8 (done); P1 8–9 (done). Waits: P1 $9 - 0 - 5 = 4$, P2 $8 - 1 - 3 = 4$, P3 $5 - 2 - 1 = 2$. Average $\frac{10}{3} = \mathbf{3.33}$.` },

{ id: 'p27-cs-58', qno: 58, papers: P, subject: 'os', topic: 'Deadlock: minimum resources', type: 'MCQ', marks: 2, ...M,
  q: R`Five processes share a resource type. Each process may need up to 3 instances of it at the same time. The minimum number of instances that guarantees deadlock can never occur is`,
  options: ['10', '15', '16', '11'],
  answer: 'D',
  hints: ['Worst case: every process holds one less than it needs.', 'Then one extra instance lets some process finish.'],
  sol: R`$5 \times (3 - 1) + 1 = \mathbf{11}$. → **(D)**` },

{ id: 'p27-cs-59', qno: 59, papers: P, subject: 'os', topic: 'Page replacement: LRU', type: 'NAT', marks: 2, ...M,
  q: R`A process has 3 page frames, initially empty. For the reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, the number of page faults under LRU replacement is ________.`,
  answer: [9, 9],
  hints: ['Mark F for each fault; on a fault with full frames, evict the page used longest ago.', 'Update recency on every reference, hits included.'],
  sol: R`Faults at 7, 0, 1, 2, 3 (evicts 1), 4 (evicts 2), 2 (evicts 3), 3 (evicts 0), 0 (evicts 4); hits at 0, 0, 3, 2. Total **9**. (Optimal would give 7.)` },

{ id: 'p27-cs-60', qno: 60, papers: P, subject: 'db', topic: 'Normal forms: highest normal form', type: 'MCQ', marks: 2, ...M,
  q: R`Relation $R(A, B, C, D, E)$ has the functional dependencies $A \to B$, $BC \to D$, $D \to E$ (the same as in Q.33). The highest normal form that R satisfies is`,
  options: ['1NF', '2NF', '3NF', 'BCNF'],
  answer: 'A',
  hints: ['The only candidate key is AC.', '2NF forbids a non-prime attribute depending on part of a key.'],
  sol: R`$A \to B$: B is non-prime and depends on A, a proper part of the key AC. That is a partial dependency, so R is not in 2NF → **(A) 1NF**.` },

{ id: 'p27-cs-61', qno: 61, papers: P, subject: 'db', topic: 'Transactions: conflict serializability', type: 'MCQ', marks: 2, ...M,
  q: R`Consider the schedule $S$: $r_1(X)$, $r_2(Y)$, $w_2(X)$, $r_1(Y)$, $w_1(Y)$. Which one of the following is TRUE?`,
  options: [R`S is conflict serializable and equivalent to $T_1 T_2$.`, R`S is conflict serializable and equivalent to $T_2 T_1$.`, 'S is not conflict serializable.', 'S is a serial schedule.'],
  answer: 'C',
  hints: ['List conflicting pairs: same item, different transactions, at least one write.', 'Draw the precedence graph.'],
  sol: R`$r_1(X) \to w_2(X)$ gives $T_1 \to T_2$. $r_2(Y) \to w_1(Y)$ gives $T_2 \to T_1$. Cycle → **not conflict serializable** → **(C)**.` },

{ id: 'p27-cs-62', qno: 62, papers: P, subject: 'db', topic: 'B+ Trees: order of an internal node', type: 'NAT', marks: 2, ...M,
  q: R`In a B+ tree, the block size is 512 bytes, a search key is 8 bytes and a block pointer is 6 bytes. The maximum number of block pointers in an internal node (its order) is ________.`,
  answer: [37, 37],
  hints: ['An internal node with p pointers holds p − 1 keys.', R`$6p + 8(p - 1) \le 512$.`],
  sol: R`$14p - 8 \le 512$ → $p \le 37.1$ → $p = \mathbf{37}$.` },

{ id: 'p27-cs-63', qno: 63, papers: P, subject: 'cn', topic: 'Sliding window: window for full utilisation', type: 'NAT', marks: 2, ...M,
  q: R`A 10 Mbps link has a one-way propagation delay of 20 ms. Frames are 1000 bytes long and acknowledgements are negligibly small. The minimum sender window size (in frames) needed for 100% link utilisation is ________.`,
  answer: [51, 51],
  hints: [R`Transmission time $T_t = \frac{\text{frame size}}{\text{bandwidth}}$.`, 'Window ≥ $1 + 2a$ with $a = T_p / T_t$.'],
  sol: R`$T_t = \frac{8000}{10^7} = 0.8$ ms. $a = \frac{20}{0.8} = 25$. Window $= 1 + 2 \times 25 = \mathbf{51}$.` },

{ id: 'p27-cs-64', qno: 64, papers: P, subject: 'cn', topic: 'Ethernet: CSMA/CD minimum frame size', type: 'MSQ', marks: 2, ...M,
  q: R`A CSMA/CD network runs at 100 Mbps over a 1 km cable in which signals travel at $2 \times 10^8$ m/s. Which of the following is/are TRUE?`,
  options: ['If the bandwidth is doubled (all else unchanged), the minimum frame size doubles.', 'The minimum frame size for reliable collision detection is 125 bytes.', 'If the cable length is doubled (all else unchanged), the minimum frame size halves.', 'The transmission time of a minimum-size frame equals the one-way propagation delay.'],
  answer: ['A', 'B'],
  hints: [R`A sender must still be transmitting when news of a collision returns: $T_t \ge 2T_p$.`, R`Minimum frame $= 2T_p \times B$.`],
  sol: R`$T_p = \frac{1000}{2 \times 10^8} = 5\ \mu s$. Minimum frame $= 2T_p B = 10^{-5} \times 10^8 = 1000$ bits = 125 bytes (B). It grows with both B (A true) and length (C false). The condition uses the round trip, $2T_p$ (D false) → **A, B**.` },

{ id: 'p27-cs-65', qno: 65, papers: P, subject: 'cn', topic: 'IP fragmentation: offsets', type: 'NAT', marks: 2, ...M,
  q: R`An IPv4 datagram of total length 2400 bytes (with a 20-byte header and no options) must cross a link with MTU 1000 bytes. The value of the fragment-offset field in the **last** fragment is ________.`,
  answer: [244, 244],
  hints: ['Payload per fragment = (MTU − 20), rounded down to a multiple of 8.', 'The offset field counts in units of 8 bytes.'],
  sol: R`Payload 2380 bytes; each fragment carries at most $\lfloor 980/8 \rfloor \times 8 = 976$. Fragments: 976, 976, 428. The last starts at byte $1952$ → offset $\frac{1952}{8} = \mathbf{244}$.` }

]; })());
