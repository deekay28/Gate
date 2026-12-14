/* Shortcut tricks for recurring GATE CS core-subject patterns. */
window.GM = window.GM || {};
GM.tricks = GM.tricks || {};
Object.assign(GM.tricks, (() => { const R = String.raw; return {

/* ---------- Digital Logic ---------- */
'dl-kmap': {
  spot: 'Minimise a function, count prime/essential prime implicants, is it self-dual or functionally complete, XOR identities.',
  trick: [
    'Write minterms in **Gray-code order** (00, 01, 11, 10) on the K-map. Group in powers of 2, wrapping around edges and corners.',
    'Essential prime implicant = a prime implicant that alone covers some minterm. Count them before writing the final answer.',
    'Self-dual: $f^d = f$ ⇔ $f(\\bar x) = \\overline{f(x)}$; such functions have exactly $2^{n-1}$ minterms, one from each complementary pair. Number of self-dual functions: $2^{2^{n-1}}$.',
    'Functionally complete alone: NAND, NOR. A set is complete iff it is not entirely inside one of Post\'s 5 classes (preserves 0, preserves 1, self-dual, monotone, linear).',
    'XOR: $a \\oplus a = 0$, $a \\oplus 1 = \\bar a$, associative. XNOR of an even number of equal terms = 1.'
  ],
  ex: { q: R`$f(w,x,y,z) = \sum(1,3,4,6,9,11,12,14)$ depends on which variables?`, a: R`In every minterm $x \ne z$ (0001, 0011, 0100, …) → $f = x \oplus z$, independent of $w$ and $y$.` },
  trap: 'Forgetting corner wrap-around groups, or the don\'t-cares that can enlarge a group.'
},
'dl-seq': {
  spot: 'Flip-flop next-state tables, counter sequences, MOD-N counters, ripple delay, state minimisation.',
  trick: [
    'Characteristic equations: D: $Q^+ = D$. T: $Q^+ = T \\oplus Q$. JK: $Q^+ = J\\bar Q + \\bar K Q$. SR: $Q^+ = S + \\bar R Q$ ($SR = 0$).',
    'Counter question: make a table of present state → flip-flop inputs → next state, starting from the given state, until a state repeats.',
    'Ring counter with $n$ flip-flops: $n$ states. Johnson (twisted ring): $2n$ states. Ripple counter: worst delay $= n \\times t_{pd}$.',
    'Asynchronous clear with feedback (AND of outputs → CLEAR): the clearing state appears only momentarily, so it is **not** counted.'
  ],
  ex: { q: R`A 3-bit Johnson counter cycles through how many states?`, a: R`$2n = \mathbf{6}$: 000, 100, 110, 111, 011, 001.` },
  trap: 'Counting the momentary clear state as part of the sequence.'
},
'dl-comb': {
  spot: 'Function implemented by a MUX, decoders needed, adder delays, carry look-ahead gate counts.',
  trick: [
    'MUX: output $= \\sum (\\text{select minterm}) \\cdot (\\text{data input})$. Write the 4 or 8 rows and read off the function.',
    'Any $n$-variable function fits a $2^{n-1}$:1 MUX (one variable and its complement on the data lines).',
    'Building a $k$-to-$2^k$ decoder from smaller ones: count the leaves and the tree of enable decoders.',
    'Ripple-carry adder delay grows with $n$; carry look-ahead: $C_{i+1} = G_i + P_iC_i$, two-level → constant delay; AND gates for $C_1..C_n$: $1 + 2 + \\dots + n$.'
  ],
  ex: { q: R`A 4:1 MUX has selects $AB$ and inputs $I_0 = C, I_1 = \bar C, I_2 = \bar C, I_3 = C$. Output?`, a: R`$\bar A\bar B C + \bar A B \bar C + A \bar B \bar C + ABC = A \oplus B \oplus C$.` },
  trap: 'Mixing up which select line is the MSB.'
},
'dl-number': {
  spot: 'Range of $n$-bit 2\'s complement, overflow, base conversion, signed arithmetic, bit patterns.',
  trick: [
    '$n$-bit 2\'s complement range: $-2^{n-1}$ to $2^{n-1} - 1$. 1\'s complement and sign-magnitude: $\\pm(2^{n-1} - 1)$, with two zeros.',
    'Overflow in addition iff the carry **into** the MSB ≠ carry **out of** the MSB (or: two same-sign operands give a different-sign result).',
    'Sign extension: copy the MSB. To negate: invert and add 1, or copy bits up to the first 1 from the right and invert the rest.',
    'Base $b$ conversion: group 3 bits ↔ octal, 4 bits ↔ hex. For "$(\\cdot)_b = (\\cdot)_{10}$" puzzles, write the polynomial in $b$ and solve.'
  ],
  ex: { q: R`8-bit 2's complement: $(-128) + (-1)$?`, a: R`$10000000 + 11111111 = 1\,01111111$ → result 127 with both inputs negative → **overflow**.` },
  trap: 'Using the 1\'s complement range for 2\'s complement questions.'
},
'dl-float': {
  spot: 'Encode/decode IEEE-754 single precision, smallest/largest value, special patterns.',
  trick: [
    'Single precision: 1 sign, 8 exponent (bias 127), 23 fraction. Value $= (-1)^s \\times 1.f \\times 2^{e - 127}$.',
    'Write the number as $1.xxx \\times 2^k$; the exponent field is $k + 127$. Example: $-6.5 = -1.101_2 \\times 2^2$ → $s = 1$, $e = 129 = 10000001$.',
    'Special: $e = 0$, $f = 0$ → ±0; $e = 255$, $f = 0$ → ±∞; $e = 255$, $f \\ne 0$ → NaN; $e = 0$, $f \\ne 0$ → denormal ($0.f \\times 2^{-126}$).',
    'Double precision: 11-bit exponent, bias 1023, 52-bit fraction.'
  ],
  ex: { q: R`Hex of $0.5$ in IEEE-754 single precision?`, a: R`$0.5 = 1.0 \times 2^{-1}$ → $e = 126 = 01111110$, $f = 0$ → $0\,01111110\,0\ldots0$ = **3F000000**.` },
  trap: 'Forgetting the bias, or the hidden leading 1.'
},

/* ---------- Computer Organisation ---------- */
'coa-disk': {
  spot: 'Disk capacity, bits for a sector address, average access time, transfer rate.',
  trick: [
    'Capacity = surfaces × tracks/surface × sectors/track × bytes/sector. Work in powers of 2.',
    'Average rotational latency = half a rotation $= \\frac{1}{2} \\cdot \\frac{60}{\\text{RPM}}$ s.',
    'Access time = seek + rotational latency + transfer time (+ controller overhead).'
  ],
  ex: { q: R`7200 RPM disk: average rotational latency?`, a: R`One rotation $= \frac{60}{7200}$ s $= 8.33$ ms → half → **4.17 ms**.` },
  trap: 'Using a full rotation instead of half for the average latency.'
},
'coa-pipe': {
  spot: 'Speedup of a $k$-stage pipeline, cycles for $n$ instructions, stalls from hazards, branch penalty, CPI.',
  trick: [
    'Ideal: $n$ instructions on $k$ stages take $(k + n - 1)$ cycles. Speedup $= \\frac{nk}{k + n - 1} \\to k$.',
    'Unequal stages: the clock = slowest stage + latch delay. Non-pipelined time = sum of the stages.',
    'Effective CPI $= 1 + $ (stall cycles per instruction). Branch: CPI $= 1 + f_{\\text{branch}} \\times \\text{penalty}$.',
    'Draw the **space–time chart** for dependency questions: with forwarding, an ALU result is usable in the next instruction\'s EX; a load result needs one stall.'
  ],
  ex: { q: R`5-stage pipeline, 100 instructions, no stalls. Cycles?`, a: R`$k + n - 1 = 5 + 100 - 1 = \mathbf{104}$.` },
  trap: 'Forgetting the latch (buffer) delay when computing the pipelined clock period.'
},
'coa-cache': {
  spot: 'Tag/index/offset bits, hit ratio, average memory access time, number of misses for an array loop.',
  trick: [
    '**Offset** $= \\log_2(\\text{block size})$. **Index** $= \\log_2(\\text{number of sets})$, sets = lines ÷ associativity. **Tag** = address bits − index − offset. Fully associative: index = 0.',
    'Tag memory size = lines × (tag + valid + dirty + …) bits.',
    'AMAT $= h \\cdot t_c + (1 - h)(t_c + t_m)$ (hierarchical) or $h t_c + (1-h) t_m$ (simultaneous). Read which one the question means.',
    'Misses in an array loop: count distinct **blocks** touched. Row-major traversal of a row-major array → one miss per block; column-wise → one miss per element if the rows do not fit.',
    'Direct-mapped conflicts: block $b$ goes to line $b \\bmod L$.'
  ],
  ex: { q: R`32-bit address, 64 KB cache, 64 B blocks, 4-way set associative. Tag bits?`, a: R`Lines $= 2^{16}/2^6 = 2^{10}$; sets $= 2^{8}$; offset 6, index 8 → tag $= 32 - 8 - 6 = \mathbf{18}$.` },
  trap: 'Using the number of lines instead of the number of sets for the index.'
},
'coa-memory': {
  spot: 'Memory chips needed, address lines, interleaving, effective access time across levels.',
  trick: [
    'Chips needed $= \\frac{\\text{total size}}{\\text{chip size}}$; arrange as (rows for depth) × (columns for word width). Address lines = $\\log_2(\\text{words})$.',
    'Low-order interleaving across $m$ modules: consecutive words go to different modules, so a block of $m$ words is fetched in one module access time.',
    'Effective access time for multiple levels: weight each level by the fraction of accesses that reach it.'
  ],
  ex: { q: R`Build $64\text{K} \times 16$ memory from $16\text{K} \times 8$ chips. How many chips?`, a: R`Depth $\frac{64}{16} = 4$, width $\frac{16}{8} = 2$ → **8 chips**, 2-to-4 decoder on the top 2 address bits.` },
  trap: 'Mixing bits and bytes in chip sizes.'
},
'coa-isa': {
  spot: 'Instruction format bit fields, expanding opcodes, addressing modes, effective address, PC-relative branches.',
  trick: [
    'Expanding opcode: each unused opcode of the longer field gives $2^{(\\text{freed bits})}$ instructions of the next type. Total encodings must not exceed $2^{\\text{instruction length}}$.',
    'Number of instructions possible $= 2^{\\text{bits}} -$ (codes used as prefixes for other formats).',
    'Addressing modes: immediate (operand in instruction), direct (EA = address field), indirect (EA = M[address]), register indirect, indexed (EA = base + index), PC-relative (EA = PC of **next** instruction + offset).',
    'Memory references per instruction = fetch words + operand reads + writes.'
  ],
  ex: { q: R`16-bit instructions, 4-bit opcode for 2-address instructions with 6-bit addresses. 14 two-address instructions exist. How many 1-address (6-bit address) instructions are possible?`, a: R`2 opcodes are free; each leaves 6 bits to extend: $2 \times 2^6 = \mathbf{128}$.` },
  trap: 'Using the address of the current instruction instead of PC (next instruction) in PC-relative mode.'
},
'coa-io': {
  spot: 'Interrupt vs polling overhead, DMA cycle stealing, percentage of CPU time used for I/O.',
  trick: [
    'Fraction of CPU time = (overhead per transfer × transfers per second).',
    'DMA burst mode: CPU is blocked for the whole block; cycle stealing: one bus cycle per word. % time $= \\frac{\\text{time stolen}}{\\text{time to prepare one block}}$.',
    'Interrupt-driven: CPU cost per word = interrupt service time. Polling: CPU cost per poll × polls per second, even when no data arrives.'
  ],
  ex: { q: R`A device transfers 4-byte words at 1 MB/s by interrupts; each interrupt takes 2 µs of CPU. % CPU busy?`, a: R`$250{,}000$ interrupts/s × 2 µs = 0.5 s per second → **50%**.` },
  trap: 'Using bits per second where the question gives bytes per second.'
},
'coa-alu': {
  spot: 'Control unit design (hardwired vs microprogrammed), control word size, Booth multiplication, execution time / Amdahl.',
  trick: [
    '**New in the 2027 syllabus: hardwired vs microprogrammed control.** Horizontal microcode: one bit per control signal (wide, fast, parallel). Vertical: encoded fields (narrow, needs decoding).',
    'Control word = control-signal field + condition/branch field + next-address field ($\\log_2$ of control-memory words).',
    'Booth recoding: look at bit pairs $(Q_0, Q_{-1})$: 10 → subtract, 01 → add, 00/11 → shift only. Number of additions/subtractions = number of 01/10 transitions.',
    'Execution time = instructions × CPI × clock period. Amdahl: speedup $= \\frac{1}{(1 - f) + f/s}$.'
  ],
  ex: { q: R`40% of a program can be sped up 4×. Overall speedup?`, a: R`$\frac{1}{0.6 + 0.4/4} = \frac{1}{0.7} \approx \mathbf{1.43}$.` },
  trap: 'Multiplying the speedup factor by the fraction instead of using Amdahl\'s formula.'
},

/* ---------- Programming & Data Structures ---------- */
'pds-c': {
  spot: 'What does this C program print? Pointers, arrays, strings, static variables, call by value, operators.',
  trick: [
    '**Trace with a table**: one column per variable, one row per statement. Do not do it in your head.',
    '`a[i]` ≡ `*(a + i)`; `&a[0]` ≡ `a`; for `int a[3][4]`, `a + 1` jumps one row (4 ints). `sizeof` of an array parameter is the pointer size.',
    '`static` locals keep their value between calls and are initialised **once**. Globals and statics start at 0.',
    'C passes everything **by value**: a function can change `*p`, not `p` itself. Swapping two pointers inside a function does nothing outside.',
    '`i++` returns the old value; `++i` the new. `&&`/`||` short-circuit, so the right side may not run.',
    'Strings: `char *s = "abc"` points to read-only memory; `char s[] = "abc"` is a 4-byte copy (with `\\0`). `strlen` stops at the first `\\0`.'
  ],
  ex: { q: R`~~~
int f(int n) { static int r = 0; if (n <= 0) return 1; r = r + n; int t = f(n-2); return t + r; }
~~~
f(4)?`, a: R`f(4): r = 4, then t = f(2). Inside f(2): r = 6, t = f(0) = 1, returns 1 + 6 = 7. Back in f(4): 7 + r, and r is now **6** → **13**.` },
  trap: 'Using the value a static had when the call began, instead of its value at the moment it is read.'
},
'pds-recur': {
  spot: 'Output or return value of a recursive function, number of calls, what a recursive function computes.',
  trick: [
    'Draw the **recursion tree** for a small input; write each call\'s return value as you come back up.',
    'Count calls with a recurrence: $C(n) = 1 + C(n-1) + C(n-2)$ etc. For Fibonacci-like code, $C(n) = 2F(n+1) - 1$.',
    'Print before the recursive call → pre-order (top-down) output; print after → reversed (bottom-up) output.',
    'Guess the closed form from $n = 0, 1, 2, 3$ and test it against the options.'
  ],
  ex: { q: R`~~~
void p(int n) { if (n == 0) return; p(n/2); printf("%d", n % 2); }
~~~
p(6) prints?`, a: R`Print happens after the call, so bits come out MSB first: 6 → **110** (binary of 6).` },
  trap: 'Printing in call order when the print statement comes after the recursive call.'
},
'pds-stack': {
  spot: 'Evaluate postfix/prefix, convert infix to postfix, valid push/pop orders, queues from stacks.',
  trick: [
    'Postfix evaluation: push operands; on an operator pop **two** (the first popped is the right operand), push the result.',
    'Infix → postfix: operands go out directly; pop operators of higher or equal precedence (except right-associative `^`) before pushing.',
    'A pop sequence from pushing 1..n is valid iff it has no pattern "… c … a … b …" with $a < b < c$ (231-avoiding). Number of valid sequences = Catalan $C_n$.',
    'Queue with two stacks: enqueue $O(1)$, dequeue amortised $O(1)$.'
  ],
  ex: { q: R`Evaluate postfix: 6 2 3 + − 3 8 2 / + *`, a: R`2+3 = 5 → 6−5 = 1; 8/2 = 4 → 3+4 = 7; 1 × 7 = **7**.` },
  trap: 'Reversing operand order for − and / (it is second-popped OP first-popped).'
},
'pds-list': {
  spot: 'What does this linked-list function do, cost of operations, reversing, finding the middle.',
  trick: [
    'Draw 3–4 boxes with arrows and execute the code on paper, updating arrows one statement at a time.',
    'Singly linked list: insert at head $O(1)$, delete a given node needs its predecessor ($O(n)$ to find), unless you copy the next node\'s data.',
    'Fast/slow pointers: middle node, cycle detection.'
  ],
  ex: { q: R`Cost of deleting the last node of a singly linked list with head and tail pointers?`, a: R`$\Theta(n)$: you still need the second-last node to update the tail.` },
  trap: 'Assuming a tail pointer makes deleting the last node $O(1)$.'
},
'pds-tree': {
  spot: 'Build a tree from traversals, number of nodes/leaves/height, full/complete tree counts.',
  trick: [
    'Preorder/postorder gives the root; **inorder splits** left and right subtrees. Pre + post alone does not fix a binary tree (unless it is full).',
    'Binary tree: leaves = nodes with 2 children + 1. Full $k$-ary tree with $I$ internal nodes: $L = (k - 1)I + 1$.',
    'Height $h$ (edges): at most $2^{h+1} - 1$ nodes; at least $h + 1$.',
    'Number of binary tree shapes with $n$ nodes = Catalan $\\frac{1}{n+1}\\binom{2n}{n}$: 1, 2, 5, 14, 42.'
  ],
  ex: { q: R`A binary tree has 20 leaves. How many nodes have two children?`, a: R`$n_2 = L - 1 = \mathbf{19}$.` },
  trap: 'Mixing height in edges with height in levels.'
},
'pds-bst': {
  spot: 'Insert sequence into a BST, inorder output, number of BSTs, valid search paths, k-th smallest.',
  trick: [
    'Inorder of a BST is the **sorted** order — use it to rebuild the tree from a preorder.',
    'Valid search path for key $k$: after each comparison, the remaining keys must lie in the shrinking interval. A violation shows the path is impossible.',
    'Number of BSTs on $n$ distinct keys = Catalan $C_n$.',
    'Height of a BST from inserting sorted data = $n - 1$ (a chain) → search is $O(n)$ worst case.'
  ],
  ex: { q: R`Insert 50, 30, 70, 20, 40, 60, 80. Postorder?`, a: R`**20 40 30 60 80 70 50**.` },
  trap: 'Forgetting duplicates or the order of insertion matters for shape.'
},
'pds-heap': {
  spot: 'Array after inserts/deletes, build-heap, position of the k-th largest, number of heaps.',
  trick: [
    'Array heap (1-indexed): children of $i$ are $2i$, $2i + 1$; parent $\\lfloor i/2 \\rfloor$.',
    'Insert: put at the end and **bubble up**. Delete-max: move the last element to the root and **sift down** (swap with the larger child).',
    'Build-heap (bottom-up) is $O(n)$; inserting one by one is $O(n \\log n)$ and can give a **different** array.',
    'In a max-heap the smallest element is a leaf (positions $\\lfloor n/2 \\rfloor + 1$ to $n$); the 2nd largest is a child of the root.'
  ],
  ex: { q: R`Max-heap [10, 8, 5, 3, 2]. Insert 9. Array?`, a: R`Append at index 6 (parent 3 holds 5) → swap → [10, 8, 9, 3, 2, 5]; 9 < 10, stop.` },
  trap: 'Swapping with the smaller child during sift-down in a max-heap.'
},
'pds-hash': {
  spot: 'Final table after linear/quadratic probing or chaining, expected probes, collisions.',
  trick: [
    'Linear probing: on collision try $h + 1, h + 2, \\dots$ (wrap around). Quadratic: $h + 1^2, h + 2^2, \\dots$. Double hashing: $h_1 + i\\,h_2$.',
    'Write the table as a row of slots and fill one key at a time — it takes 30 seconds.',
    'Chaining with load factor $\\alpha$: expected unsuccessful search $\\approx 1 + \\alpha$. Open addressing: $\\frac{1}{1 - \\alpha}$.',
    'Probability all $k$ keys go to distinct slots of $m$: $\\frac{m(m-1)\\cdots(m-k+1)}{m^k}$.'
  ],
  ex: { q: R`$h(k) = k \bmod 7$, linear probing. Insert 10, 17, 24.`, a: R`10 → 3; 17 → 3 taken → 4; 24 → 3, 4 taken → 5.` },
  trap: 'Forgetting to wrap around from the last slot to 0.'
},
'pds-graph': {
  spot: 'Adjacency matrix/list size, degree sums, BFS/DFS order on a given representation.',
  trick: [
    'Adjacency matrix $\\Theta(V^2)$ space; list $\\Theta(V + E)$. BFS/DFS cost follows the representation.',
    'When two neighbours tie, follow the order in the adjacency list exactly as given.'
  ],
  ex: { q: R`Space of an adjacency list for an undirected graph with $V$ vertices and $E$ edges?`, a: R`$\Theta(V + 2E) = \Theta(V + E)$ (each edge appears twice).` },
  trap: 'Counting each undirected edge once in the adjacency list.'
},

/* ---------- Algorithms ---------- */
'algo-np': {
  spot: 'Statements about P, NP, NP-complete, reductions.',
  trick: [
    'If $A \\le_p B$ (A reduces to B): B easy ⇒ A easy; A hard ⇒ B hard. Never the other direction.',
    'NP-complete examples: SAT, 3-SAT, vertex cover, clique, Hamiltonian cycle, subset sum, TSP (decision). In P: 2-SAT, shortest path, MST, bipartite matching.',
    'Pseudo-polynomial ($O(nW)$ knapsack) is not polynomial in the input size.'
  ],
  ex: { q: R`If 3-SAT $\le_p$ X, what follows?`, a: R`X is **NP-hard** (not necessarily in NP).` },
  trap: 'Reversing the direction of a reduction.'
},
'algo-recur': {
  spot: 'Solve $T(n) = aT(n/b) + f(n)$, $T(n) = T(n-1) + f(n)$, $T(n) = T(\\sqrt n) + 1$.',
  trick: [
    '**Master theorem**: compare $f(n)$ with $n^{\\log_b a}$. Smaller → $\\Theta(n^{\\log_b a})$; equal (× $\\log^k n$) → multiply by one more $\\log n$; larger (and regular) → $\\Theta(f(n))$.',
    '$T(n) = T(n-1) + n$ → $\\Theta(n^2)$; $T(n) = 2T(n-1) + 1$ → $\\Theta(2^n)$; $T(n) = T(n/2) + 1$ → $\\Theta(\\log n)$.',
    '$T(n) = T(\\sqrt n) + 1$: put $n = 2^m$ → $S(m) = S(m/2) + 1$ → $\\Theta(\\log \\log n)$.',
    'Uneven splits $T(n) = T(n/3) + T(2n/3) + n$ → $\\Theta(n \\log n)$ (each level costs $n$, depth $\\log_{3/2} n$).'
  ],
  ex: { q: R`$T(n) = 4T(n/2) + n^2$`, a: R`$n^{\log_2 4} = n^2 = f(n)$ → equal case → $\mathbf{\Theta(n^2 \log n)}$.` },
  trap: 'Applying the master theorem to $T(n) = 2T(n/2) + n/\\log n$ (the gap is not polynomial; answer $\\Theta(n \\log\\log n)$).'
},
'algo-asym': {
  spot: 'Order functions by growth, count loop iterations, true/false about O/Θ/Ω.',
  trick: [
    'Growth ladder: $1 < \\log\\log n < \\log n < (\\log n)^k < n^\\epsilon < n < n\\log n < n^2 < n^{\\log n} < 2^n < n! < n^n$.',
    'Compare two functions by taking **logs** of both: $n^{\\log n}$ vs $2^n$ → $\\log^2 n$ vs $n$.',
    'Loops: `for(i=1;i<n;i*=2)` → $\\log n$; nested with `j<i` → $\\sum i = n^2/2$; `j+=i` inside `i` loop → harmonic $n\\log n$.',
    'Plug in a large value like $n = 2^{16}$ to compare tricky functions numerically.'
  ],
  ex: { q: R`Order: $n^{\log n}$, $2^{\sqrt n}$, $n^3$`, a: R`Logs: $\log^2 n$, $\sqrt n$, $3\log n$ → $n^3 < n^{\log n} < 2^{\sqrt n}$.` },
  trap: 'Ignoring that $2^{2n} \\ne O(2^n)$ (constants in the exponent matter).'
},
'algo-sort': {
  spot: 'Best/worst case comparisons, which sort is stable/in-place, passes of bubble/insertion, quicksort pivots, finding min and max.',
  trick: [
    'Worst case: merge/heap $n\\log n$; quick/insertion/bubble/selection $n^2$. Best: insertion and (flagged) bubble $n$ on sorted input.',
    'Insertion sort time = $n$ + number of **inversions**. Selection sort always does $\\frac{n(n-1)}{2}$ comparisons but at most $n - 1$ swaps.',
    'Stable: insertion, merge, bubble, counting. Not stable: quick, heap, selection.',
    'Quicksort worst case comes from bad pivots (sorted input with first/last pivot). A split of 1:9 at every level is still $\\Theta(n \\log n)$.',
    'Min and max together: $\\lceil 3n/2 \\rceil - 2$ comparisons. Second largest: $n + \\lceil \\log_2 n \\rceil - 2$. Comparison sort lower bound: $\\lceil \\log_2 n! \\rceil$.'
  ],
  ex: { q: R`Insertion sort on [3, 1, 2]: number of swaps?`, a: R`Inversions: (3,1), (3,2) → **2**.` },
  trap: 'Calling quicksort $O(n \\log n)$ in the worst case.'
},
'algo-hash': {
  spot: 'Hash table contents, expected collisions, universal hashing (algorithms section).',
  trick: [
    'Expected number of colliding pairs with $n$ keys, $m$ slots: $\\binom{n}{2}\\frac1m$.',
    'Expected empty slots after $n$ insertions: $m(1 - \\frac1m)^n$.'
  ],
  ex: { q: R`10 keys into 20 slots uniformly. Expected colliding pairs?`, a: R`$\binom{10}{2} \cdot \frac{1}{20} = \frac{45}{20} = \mathbf{2.25}$.` },
  trap: 'Counting collisions per key instead of per pair.'
},
'algo-heap': {
  spot: 'Heap operation costs, number of distinct heaps, k-th smallest from a heap.',
  trick: [
    'Find k-th smallest in a min-heap: $O(k \\log k)$ with an auxiliary heap. Merging two heaps: $O(n)$ rebuild.',
    'Number of max-heaps on $n$ distinct keys: $T(n) = \\binom{n-1}{L}T(L)T(R)$ where $L, R$ are the subtree sizes. $T(5) = 8$, $T(7) = 80$.'
  ],
  ex: { q: R`How many max-heaps on {1..5}?`, a: R`Root 5; left subtree size 3, right 1: $\binom{4}{3} \times T(3) \times T(1) = 4 \times 2 \times 1 = \mathbf{8}$.` },
  trap: 'Using the wrong subtree sizes for a complete tree.'
},
'algo-mst': {
  spot: 'Weight of the MST, which edge is in every MST, number of MSTs, Kruskal/Prim order.',
  trick: [
    '**Cut property**: the lightest edge across any cut is in some MST (in every MST if it is unique). **Cycle property**: the heaviest edge on a cycle is in no MST (if unique).',
    'Distinct weights → unique MST. To count MSTs with ties, group equal-weight edges and count the valid choices per group.',
    'Kruskal picks globally smallest edges avoiding cycles; Prim grows one tree from a start vertex. Both give the same weight.',
    'Adding a constant to every weight does not change the MST; squaring positive weights does not either.'
  ],
  ex: { q: R`A graph has a unique heaviest edge $e$ that lies on a cycle. Is $e$ in any MST?`, a: R`No — cycle property: removing it and keeping the rest of the cycle is cheaper.` },
  trap: 'Assuming MST paths are shortest paths (they are not).'
},
'algo-sp': {
  spot: 'Dijkstra order/distances, negative edges, Bellman-Ford iterations, Floyd-Warshall.',
  trick: [
    'Dijkstra: keep a table of tentative distances; each step finalises the smallest unvisited one. Fails with negative edges.',
    'Bellman-Ford: $V - 1$ rounds; an improvement in round $V$ means a negative cycle. $O(VE)$.',
    'Floyd-Warshall $O(V^3)$; unweighted graphs → BFS $O(V + E)$.',
    'Adding a constant to every edge **changes** shortest paths (it penalises paths with more edges); multiplying by a positive constant does not.'
  ],
  ex: { q: R`Best algorithm for single-source shortest paths in an unweighted graph?`, a: R`**BFS**, $O(V + E)$.` },
  trap: 'Thinking adding the same constant to all edges preserves shortest paths.'
},
'algo-trav': {
  spot: 'BFS/DFS orders, DFS tree edge types, topological sorts, connected components, articulation points.',
  trick: [
    'DFS edge types: tree, back (to an ancestor → cycle), forward, cross. An undirected DFS has only tree and back edges.',
    'A directed graph is a DAG iff DFS finds no back edge. Topological order = vertices in **decreasing finish time**.',
    'Count topological orders by repeatedly choosing among current sources (multiply/branch).',
    'BFS tree gives shortest hop counts; in BFS the levels of an edge\'s endpoints differ by at most 1.'
  ],
  ex: { q: R`Edges a→b, a→c, b→d, c→d. How many topological orders?`, a: R`a first, d last, b and c in either order → **2**.` },
  trap: 'Treating a valid DFS order as unique when ties can be broken differently.'
},
'algo-dp': {
  spot: 'LCS/edit distance tables, 0/1 knapsack, matrix-chain multiplication, longest increasing subsequence, rod cutting.',
  trick: [
    'Write the **recurrence first**, then fill the table in the order its dependencies need.',
    'LCS: match → diagonal + 1; else max(up, left). Time $O(mn)$.',
    'Matrix chain: $m[i][j] = \\min_k (m[i][k] + m[k+1][j] + p_{i-1}p_kp_j)$. For 3 matrices just try both parenthesisations.',
    '0/1 knapsack $O(nW)$ is pseudo-polynomial. Fractional knapsack is greedy (by value/weight).'
  ],
  ex: { q: R`Minimum scalar multiplications for $A_{10\times20}B_{20\times5}C_{5\times30}$?`, a: R`$(AB)C = 1000 + 1500 = 2500$; $A(BC) = 3000 + 6000 = 9000$ → **2500**.` },
  trap: 'Filling a DP table in an order that reads cells not yet computed.'
},
'algo-greedy': {
  spot: 'Huffman codes and average length, activity selection, job scheduling with deadlines, optimal merge.',
  trick: [
    'Huffman: repeatedly merge the **two smallest** weights. Average length = $\\sum p_i \\ell_i$ = sum of all internal-node weights (when probabilities sum to 1).',
    'Activity selection: sort by **finish time**, take each compatible one.',
    'Optimal merge of files = Huffman on file sizes; cost = sum of internal nodes.',
    'Divide and conquer cost: write the recurrence, then use the master theorem.'
  ],
  ex: { q: R`Huffman with frequencies 5, 9, 12, 13, 16, 45. Cost (sum of internal nodes)?`, a: R`Merges: 14, 25, 30, 55, 100 → **224**.` },
  trap: 'Re-sorting incorrectly after each merge.'
},
'algo-ds': {
  spot: 'Cost of an operation on a given data structure (BST search, list deletion, matrix of pointers).',
  trick: [
    'State the worst case shape explicitly (a BST can be a chain; a list must be walked).',
    'Balanced trees (AVL, red-black): height $O(\\log n)$; AVL minimum nodes for height $h$: $N(h) = N(h-1) + N(h-2) + 1$.'
  ],
  ex: { q: R`Minimum nodes in an AVL tree of height 3 (root at height 0)?`, a: R`$N(0) = 1, N(1) = 2, N(2) = 4, N(3) = 7$ → **7**.` },
  trap: 'Mixing height conventions (edges vs levels).'
},

/* ---------- Theory of Computation ---------- */
'toc-dfa': {
  spot: 'Minimum DFA states for a language, strings accepted, NFA → DFA states, mod-counting machines.',
  trick: [
    'Mod counting: "number of a\'s ≡ r (mod m)" needs $m$ states; two independent counts mod $m$ and $n$ → $mn$ states.',
    '"Binary numbers divisible by $k$": $k$ states (track the remainder; reading bit $b$: $r \\to 2r + b \\bmod k$).',
    'Strings containing a substring of length $k$: $k + 1$ states. Ending with a substring of length $k$: $k + 1$ states. $k$-th symbol from the end is 1: NFA $k + 1$, DFA $2^k$.',
    'Minimise: split states into accepting/non-accepting, then refine by where each input sends them (Myhill–Nerode). Remove unreachable states first.',
    'Add a dead state when the question asks for a **complete** DFA.'
  ],
  ex: { q: R`Minimum DFA states for binary strings whose value is divisible by 5?`, a: R`Remainders 0–4 → **5** states.` },
  trap: 'Forgetting the dead (trap) state in a complete DFA.'
},
'toc-regex': {
  spot: 'Which strings match, which two expressions are equivalent, shortest string not in the language.',
  trick: [
    'Test each option with short strings: $\\epsilon$, a, b, ab, ba, aa, bb. Most options die within 3 strings.',
    'Identities: $(a + b)^* = (a^*b^*)^* = (a^* + b^*)^*$; $(ab)^*a = a(ba)^*$; $a^*a^* = a^*$; $(a^*)^* = a^*$.',
    '"No two consecutive a\'s": $(b + ab)^*(\\epsilon + a)$. "Even number of a\'s": $(b^*ab^*a)^*b^*$.'
  ],
  ex: { q: R`Are $(a + b)^*$ and $(a^*b^*)^*$ equal?`, a: R`Yes — any string is a concatenation of single letters, each of the form $a^*b^*$.` },
  trap: 'Believing $(ab)^* = a^*b^*$ — "aab" is in the second only.'
},
'toc-identify': {
  spot: '"Which of these languages is regular / context-free / neither?" — the most frequent TOC question.',
  trick: [
    '**Finite memory → regular.** One unbounded counter compared with one thing → CFL ($a^nb^n$). Two independent comparisons → not CFL ($a^nb^nc^n$, $ww$).',
    '$\\{ww^R\\}$ CFL (not DCFL); $\\{ww\\}$ not CFL; $\\{wxw^R \\mid x, w \\text{ non-empty}\\}$ is **regular** (take $|w| = 1$).',
    '$a^n b^m$ with $n \\ne m$ → CFL; with $n \\le m$ → CFL; $n = m^2$ or $n$ prime → not CFL. Unary languages are CFL only if regular.',
    'Conditions with bounded constants ($n \\bmod 3 = 0$, $n \\le 100$) stay regular.',
    'Intersection with a regular language preserves CFL — use it to reduce to a known non-CFL.'
  ],
  ex: { q: R`Is $\{a^m b^n \mid m + n \text{ even}\}$ regular?`, a: R`Yes — only the parity of the total length matters: 2 states for the a-part × parity.` },
  trap: 'Calling $a^nb^n$-like languages regular because "n is bounded" when it is not.'
},
'toc-closure': {
  spot: 'Is class X closed under union/intersection/complement/reverse/homomorphism?',
  trick: [
    'Regular: closed under everything common (∪, ∩, complement, concatenation, *, reverse, homomorphism, inverse homomorphism, difference).',
    'CFL: closed under ∪, concatenation, *, reverse, homomorphism; **not** ∩ or complement. CFL ∩ regular = CFL.',
    'DCFL: closed under complement; not under ∪ or ∩.',
    'Recursive: closed under ∪, ∩, complement. RE: ∪ and ∩ but not complement (RE + co-RE = recursive).'
  ],
  ex: { q: R`$L_1$ CFL, $L_2$ regular. Is $L_1 - L_2$ a CFL?`, a: R`$L_1 \cap \overline{L_2}$, and $\overline{L_2}$ is regular → **yes**.` },
  trap: 'Assuming a subset of a regular language is regular.'
},
'toc-cfg': {
  spot: 'Language generated by a grammar, number of parse trees (ambiguity), PDA acceptance, CNF derivation length.',
  trick: [
    'Generate the shortest strings (2–3 derivation steps) and guess the language; check the options against them.',
    'S → aSb | ε gives $a^nb^n$; S → aSa | bSb | a | b | ε gives palindromes.',
    'CNF: a string of length $n$ needs exactly $2n - 1$ derivation steps.',
    'Ambiguity: find a string with two leftmost derivations — usually from "E → E + E" or if-then-else rules.'
  ],
  ex: { q: R`S → aB | bA, A → a | aS | bAA, B → b | bS | aBB. Language?`, a: R`Non-empty strings with **equal numbers of a and b**.` },
  trap: 'Assuming an ambiguous grammar means an inherently ambiguous language.'
},
'toc-decide': {
  spot: 'Is this problem decidable? Rice\'s theorem, RE vs recursive, halting reductions.',
  trick: [
    '**Rice\'s theorem**: any non-trivial property of the **language** of a TM is undecidable ("is L(M) empty/finite/regular?").',
    'Properties of the machine itself (number of states, "does M halt within 100 steps") can be decidable.',
    'Decidable for regular languages: almost everything. For CFGs: membership, emptiness, finiteness — but **not** equivalence, ambiguity, or "= Σ*".',
    'RE but not recursive: halting problem, "L(M) non-empty". Not even RE: complement of halting, "L(M) = ∅".'
  ],
  ex: { q: R`Is "does TM M accept some palindrome?" decidable?`, a: R`Non-trivial property of L(M) → **undecidable** (but it is RE).` },
  trap: 'Applying Rice\'s theorem to properties of the machine rather than its language.'
},

/* ---------- Compiler Design ---------- */
'cd-parse': {
  spot: 'FIRST/FOLLOW sets, LL(1) table conflicts, LR(0)/SLR/LALR/CLR item sets and conflicts, handles.',
  trick: [
    'FIRST($\\alpha$): first terminals derivable; include ε only if the whole string can vanish. FOLLOW(A): what can appear right after A; ＄ is in FOLLOW(start).',
    'LL(1) needs: no left recursion, no common prefixes, and for A → α | β: FIRST(α) ∩ FIRST(β) = ∅; if β ⇒ ε, FIRST(α) ∩ FOLLOW(A) = ∅. Ambiguous ⇒ not LL(1) and not LR(k).',
    'Power: LR(0) < SLR < LALR < CLR(1). LALR merges CLR states with the same core — can introduce **reduce-reduce** conflicts, never new shift-reduce ones.',
    'SLR reduces A → α· on FOLLOW(A); CLR on the item\'s lookahead only.',
    'Count LR(0) states by building the canonical collection carefully — GATE has asked this several times.'
  ],
  ex: { q: R`S → aSb | ε. FOLLOW(S)?`, a: R`S is the start → ＄, and S is followed by b in aSb → **{b, ＄}**.` },
  trap: 'Forgetting to add FOLLOW of the left side when the rest of a production can derive ε.'
},
'cd-sdt': {
  spot: 'Evaluate an SDT for an input, S- vs L-attributed, what is printed by embedded actions.',
  trick: [
    'Draw the **parse tree** and evaluate attributes bottom-up (synthesised) or top-down/left-to-right (inherited).',
    'Actions print when their position in the production is reached in a left-to-right, depth-first walk.',
    'S-attributed ⊂ L-attributed. L-attributed: inherited attributes depend only on the parent and siblings to the **left**.'
  ],
  ex: { q: R`E → E + T {print '+'} | T, T → num {print num}. Input 1+2+3 prints?`, a: R`Postfix: **1 2 + 3 +**.` },
  trap: 'Evaluating with the wrong associativity of the grammar.'
},
'cd-lex': {
  spot: 'Count tokens in a C fragment, which phase detects an error, phases of a compiler.',
  trick: [
    'Tokens: keywords, identifiers, constants, operators (`++`, `<=` are single tokens — longest match), punctuators. Comments and whitespace are not tokens; a string literal is one token.',
    'Lexical errors: illegal characters. Syntax: missing `;`. Semantic: type mismatch, undeclared variable.',
    'Lexer = DFA built from regular expressions; parser = PDA.'
  ],
  ex: { q: R`Tokens in: printf("i = %d", i);`, a: R`printf ( "i = %d" , i ) ; → **7**.` },
  trap: 'Splitting a string literal or `>=` into several tokens.'
},
'cd-icg': {
  spot: 'Three-address code, number of temporaries, SSA form, DAG nodes, basic blocks and leaders.',
  trick: [
    'Leaders: the first statement, every jump **target**, and every statement right **after** a jump. Each leader starts a basic block.',
    'DAG: share nodes for common subexpressions; the number of nodes is what remains after merging.',
    'SSA: each assignment gets a new name ($x_1, x_2, …$); use φ-functions where control paths merge. Count variables = number of assignments.'
  ],
  ex: { q: R`a = b + c; d = b + c; e = a - d. DAG nodes (leaves + interior)?`, a: R`Leaves b, c; one + node (shared); one − node → **4**.` },
  trap: 'Forgetting the statement after a conditional jump is a leader.'
},
'cd-opt': {
  spot: 'Live variables, constant propagation, common subexpressions, register allocation (interference graph colouring).',
  trick: [
    'Liveness flows **backwards**: $IN = USE \\cup (OUT - DEF)$. A variable is live if it may be read before being written again.',
    'Minimum registers = chromatic number of the interference graph (variables live at the same time interfere). For straight-line code: max number simultaneously live.',
    'Constant propagation flows forward; a variable is constant at a point only if every path gives the same constant.'
  ],
  ex: { q: R`a = 1; b = a + 2; c = b * a; return c. Minimum registers?`, a: R`At most 2 values live at any time (a, b then b, a) → **2**.` },
  trap: 'Counting a variable as live after its last use.'
},
'cd-runtime': {
  spot: 'Activation records, static vs dynamic scoping output, parameter passing modes.',
  trick: [
    'Static (lexical) scoping: a free variable refers to the declaration in the enclosing **text**. Dynamic: the most recent **caller** binding.',
    'Call by reference/value-result/name differ when the same variable is passed twice or a global is modified — trace carefully.',
    'Recursion needs a stack (activation records); static allocation cannot support it.'
  ],
  ex: { q: R`x = 1; f() { print x }; g() { x = 2 local; f() }. g() prints under static / dynamic scoping?`, a: R`Static → **1** (global x). Dynamic → **2** (g's x).` },
  trap: 'Using the caller\'s variable under static scoping.'
},

/* ---------- Operating Systems ---------- */
'os-deadlock': {
  spot: 'Banker\'s algorithm safe sequence, minimum resources to avoid deadlock, which process finishes last.',
  trick: [
    '**Minimum resources** so $n$ processes each needing at most $k$ can never deadlock: $n(k - 1) + 1$.',
    'Banker\'s: Need = Max − Allocation; Available = Total − ΣAllocation. Repeatedly run any process with Need ≤ Available and add its allocation back.',
    'Deadlock needs all four: mutual exclusion, hold and wait, no preemption, circular wait. Resource ordering breaks circular wait.'
  ],
  ex: { q: R`3 processes each need up to 4 units. Minimum units to guarantee no deadlock?`, a: R`$3 \times 3 + 1 = \mathbf{10}$.` },
  trap: 'Using Max instead of Need when checking whether a process can run.'
},
'os-sched': {
  spot: 'Average waiting/turnaround time under FCFS, SJF, SRTF, RR, priority; context switches.',
  trick: [
    'Always draw the **Gantt chart**. Turnaround = completion − arrival; waiting = turnaround − burst; response = first run − arrival.',
    'SRTF: re-decide only at **arrivals** and completions. RR: a process arriving at the same time a quantum expires usually goes into the queue first (state the convention used).',
    'SJF/SRTF minimise average waiting time; RR with a huge quantum = FCFS.',
    'Check: sum of waiting times = sum of (completion − arrival − burst).'
  ],
  ex: { q: R`P1 (0, 8), P2 (1, 4), P3 (2, 2) under SRTF. Average waiting time?`, a: R`P1 0–1, P2 1–2, P3 2–4, P2 4–7, P1 7–14. Waits: P1 6, P2 2, P3 0 → **8/3 ≈ 2.67**.` },
  trap: 'Forgetting to subtract arrival time from completion time.'
},
'os-sync': {
  spot: 'Semaphore values after operations, which interleaving is possible, does a protocol give mutual exclusion / progress / bounded waiting.',
  trick: [
    'Counting semaphore: final value = initial − (#P) + (#V); a P on 0 blocks. Track the value in a table.',
    'For a protocol: try to break **mutual exclusion** (both enter), **progress** (both blocked though the CS is free), **bounded waiting** (one starves). A strict-alternation protocol fails progress; flag-only protocols can deadlock.',
    'For "possible outputs", list the orders the semaphores **force**, then count interleavings of the rest.',
    'x++ is load–add–store: two concurrent increments can lose an update. Range of a shared variable after concurrent updates: find the most and least lost updates.'
  ],
  ex: { q: R`Semaphore S = 7. 20 P operations and 15 V operations. Final value?`, a: R`$7 - 20 + 15 = \mathbf{2}$.` },
  trap: 'Assuming high-level statements like x = x + 1 are atomic.'
},
'os-paging': {
  spot: 'Page-table size, number of levels, TLB effective access time, address bits, internal fragmentation.',
  trick: [
    'Offset bits $= \\log_2(\\text{page size})$; page number bits = VA bits − offset. Page-table size = (number of pages) × (entry size).',
    'Multi-level: choose levels so that each level\'s table fits in one page: entries per page $= \\frac{\\text{page size}}{\\text{PTE size}}$.',
    'EAT with TLB: $h(t + m) + (1 - h)(t + (k + 1)m)$ for $k$ page-table levels (memory accesses $m$, TLB time $t$).',
    'Average internal fragmentation ≈ half a page per process.'
  ],
  ex: { q: R`32-bit VA, 4 KB pages, 4-byte PTEs. Single-level page-table size?`, a: R`$2^{20}$ entries × 4 B = **4 MB**.` },
  trap: 'Using the physical address size to count virtual pages.'
},
'os-replace': {
  spot: 'Page faults for a reference string under FIFO, LRU, optimal; Belady\'s anomaly.',
  trick: [
    'Write the frames as columns and mark **F** for faults. With $k$ frames, the first $k$ distinct pages always fault.',
    'Optimal: evict the page used **farthest** in the future (or never). LRU: evict the one used **longest ago**.',
    'Belady\'s anomaly happens with FIFO only — LRU and Optimal are stack algorithms.',
    'Faults ≥ number of distinct pages (compulsory misses).'
  ],
  ex: { q: R`String 1 2 3 4 1 2 5 1 2 3 4 5, FIFO with 3 and 4 frames?`, a: R`3 frames → **9** faults; 4 frames → **10** faults (Belady's anomaly).` },
  trap: 'Updating LRU recency only on faults instead of on every reference.'
},
'os-disk': {
  spot: 'Head movement for FCFS/SSTF/SCAN/C-SCAN/LOOK, inode max file size, FAT/indexed allocation.',
  trick: [
    'Draw the cylinders on a number line. SCAN goes to the end before turning; LOOK turns at the last request. C-SCAN jumps back (count the jump only if the question says so).',
    'Max file size with an inode: (direct + $\\frac{B}{p}$ + $(\\frac{B}{p})^2$ + $(\\frac{B}{p})^3$) × B, where $B$ = block size and $p$ = pointer size.',
    'Contiguous allocation: fast access, external fragmentation; linked: no random access; indexed: overhead of index blocks.'
  ],
  ex: { q: R`Block 1 KB, 4-byte pointers, 10 direct + 1 single indirect. Max file size?`, a: R`$(10 + 256) \times 1\text{ KB} = \mathbf{266\text{ KB}}$.` },
  trap: 'Mixing SCAN (goes to the disk end) and LOOK (stops at the last request).'
},
'os-proc': {
  spot: 'Number of processes from fork() in loops, process state transitions, user vs kernel threads, system calls.',
  trick: [
    '$n$ sequential `fork()` calls → $2^n$ processes ($2^n - 1$ children). `fork()` in a loop of $n$ iterations → $2^n$ total.',
    'Short-circuit: `fork() && fork() || fork()` — evaluate in the parent (returns >0) and child (returns 0) branches separately.',
    'User-level threads: fast switch, but one blocking call blocks all; kernel threads: can run on multiple CPUs.',
    'A process moves Running → Waiting on I/O, Running → Ready on preemption/interrupt; never Waiting → Running directly.'
  ],
  ex: { q: R`for (i = 0; i < 3; i++) fork(); — how many processes print a message after the loop?`, a: R`$2^3 = \mathbf{8}$.` },
  trap: 'Counting only children ($2^n - 1$) when the question asks for all processes.'
},

/* ---------- Databases ---------- */
'db-sql': {
  spot: 'Output of a query (count of rows), GROUP BY/HAVING, nested queries with ALL/ANY/EXISTS, NULL behaviour.',
  trick: [
    'Execution order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. HAVING filters groups; WHERE filters rows.',
    '`> ALL (subquery)` = greater than the maximum; `> ANY` = greater than the minimum. `> ALL` over an **empty** set is true.',
    'NULL: any comparison with NULL is unknown (not true). `COUNT(*)` counts rows; `COUNT(col)` skips NULLs. `NOT IN` with a NULL in the list returns nothing.',
    'Join counts: natural join matches equal common attributes; outer joins keep unmatched rows padded with NULL.',
    'Make a tiny table (2–3 rows) to test what a query means.'
  ],
  ex: { q: R`Employees in dept 5 earn 10, 20, 30. Who satisfies salary > ALL (dept-5 salaries)?`, a: R`Only salaries **above 30**. With > ANY, anything above 10.` },
  trap: 'Treating `> ANY` as "greater than all".'
},
'db-ra': {
  spot: 'What does this relational algebra / tuple calculus expression return? Division, number of tuples.',
  trick: [
    'Division $R \\div S$: tuples of R related to **every** tuple of S. Standard form: $\\pi_A(R) - \\pi_A((\\pi_A(R) \\times S) - R)$.',
    'Join sizes: $|R \\bowtie S| \\le |R| \\times |S|$; natural join on a key of S: at most $|R|$.',
    'Tuple calculus "for all x (¬P ∨ Q)" reads "whenever P, then Q".',
    'Projection removes duplicates (set semantics), unlike SQL SELECT.'
  ],
  ex: { q: R`$\pi_{\text{sid}}(\text{Enroll}) - \pi_{\text{sid}}(\sigma_{\text{grade}=F}(\text{Enroll}))$ returns?`, a: R`Students who have **never** received an F.` },
  trap: 'Forgetting that projection removes duplicates in relational algebra.'
},
'db-norm': {
  spot: 'Candidate keys from FDs, highest normal form, lossless/dependency-preserving decomposition, minimal cover.',
  trick: [
    'Candidate keys: attributes **never on the right** of any FD must be in every key. Start with them and add attributes until the closure is everything.',
    'BCNF: every non-trivial FD has a superkey on the left. 3NF: or the right side is a prime attribute. 2NF: no non-prime attribute depends on part of a key.',
    'Lossless binary decomposition iff the common attributes are a key of one of the parts.',
    'Dependency preserving: the union of the FDs restricted to the parts implies the original set.',
    'A relation with two attributes is always in BCNF.'
  ],
  ex: { q: R`R(A,B,C,D), FDs A→B, B→C, C→A. Candidate keys?`, a: R`D is never on the right, so every key contains D: **AD, BD, CD**.` },
  trap: 'Missing candidate keys by stopping after the first one.'
},
'db-txn': {
  spot: 'Conflict/view serializability, recoverable/cascadeless/strict schedules, 2PL, timestamp ordering.',
  trick: [
    '**Precedence graph**: edge $T_i \\to T_j$ for each conflicting pair (same item, at least one write, $T_i$ first). No cycle ⇔ conflict serializable; topological orders = equivalent serial orders.',
    'Recoverable: a transaction commits only after every transaction it read from has committed. Cascadeless: reads only committed data. Strict: also no overwriting uncommitted writes.',
    'View serializable but not conflict serializable ⇒ there is a **blind write**.',
    '2PL ⇒ conflict serializable (can deadlock). Strict 2PL ⇒ also strict schedules. Timestamp ordering: no deadlock.'
  ],
  ex: { q: R`r1(A) w2(A) w1(A). Conflict serializable?`, a: R`r1(A)→w2(A): T1→T2; w2(A)→w1(A): T2→T1. Cycle → **not** conflict serializable. (Not view serializable either: T1 reads the initial A, yet T1's write is the final one.)` },
  trap: 'Adding edges for two reads (reads never conflict).'
},
'db-index': {
  spot: 'B/B+ tree order from block size, number of levels, block accesses, index size.',
  trick: [
    'B+ internal node of order $p$: $p \\cdot P + (p - 1) \\cdot K \\le B$ (P = block pointer, K = key). Leaf: $p\\,(K + R) + P \\le B$ (R = record pointer).',
    'Levels for $N$ keys: grow the fan-out level by level ($p, p^2, …$) until it covers $N$; for minimum fill use $\\lceil p/2 \\rceil$.',
    'Block accesses with an index = index levels + 1 (data block). Primary index on a sorted file: one entry per data **block**; secondary dense: one per record.'
  ],
  ex: { q: R`Block 1024 B, key 9 B, block pointer 6 B. Order of a B+ internal node?`, a: R`$6p + 9(p - 1) \le 1024$ → $15p \le 1033$ → $p = \mathbf{68}$.` },
  trap: 'Using the leaf formula for internal nodes (or vice versa).'
},
'db-er': {
  spot: 'Minimum tables from an ER diagram, weak entities, cardinality constraints, foreign keys and cascades.',
  trick: [
    'Strong entity → table. M:N relationship → its own table. 1:N → foreign key on the N side (no extra table). 1:1 with total participation → merge.',
    'Weak entity → table whose key includes the owner\'s key. Multi-valued attribute → separate table.',
    'ON DELETE CASCADE: follow the chain of foreign keys to count deleted tuples.'
  ],
  ex: { q: R`Entities A and B with an M:N relationship R. Minimum tables?`, a: R`**3** (A, B, R).` },
  trap: 'Adding a table for 1:N relationships.'
},

/* ---------- Computer Networks ---------- */
'cn-ip': {
  spot: 'Subnet masks, number of hosts, network/broadcast address, CIDR aggregation, longest-prefix match, NAT.',
  trick: [
    'Hosts per subnet $= 2^{h} - 2$ ($h$ host bits). Subnets with $s$ borrowed bits: $2^s$.',
    'Find the network address by ANDing with the mask; the **block size** in the interesting octet is $256 - \\text{mask octet}$.',
    'Longest-prefix match: compare the destination against each prefix; choose the **longest** matching one.',
    'CIDR aggregation: contiguous blocks that align on a power-of-2 boundary combine into one shorter prefix.'
  ],
  ex: { q: R`Host 200.10.5.77/27. Network and broadcast addresses?`, a: R`Block 32: 77 is in 64–95 → network **200.10.5.64**, broadcast **200.10.5.95**.` },
  trap: 'Forgetting to subtract 2 (network and broadcast) for usable hosts.'
},
'cn-frag': {
  spot: 'Number of IP fragments, offsets, MF flag, total bytes on a link.',
  trick: [
    'Data per fragment = (MTU − header) rounded **down to a multiple of 8**. Offset is in 8-byte units.',
    'Every fragment carries its own 20-byte header; MF = 1 on all but the last.',
    'Reassembly happens only at the destination.'
  ],
  ex: { q: R`4000-byte datagram (20 B header), MTU 1500. Fragments and last offset?`, a: R`Data 3980; per fragment 1480 → 1480, 1480, 1020 → **3 fragments**, offsets 0, 185, 370.` },
  trap: 'Not rounding the payload down to a multiple of 8.'
},
'cn-tcp': {
  spot: 'Congestion window after timeouts, slow-start threshold, sequence/ack numbers, handshake, port/socket API.',
  trick: [
    'Slow start: cwnd doubles each RTT until ssthresh; then +1 MSS per RTT. On timeout: ssthresh = cwnd/2, cwnd = 1 MSS. On 3 duplicate ACKs (Reno): cwnd = ssthresh = cwnd/2.',
    'Make a table RTT → cwnd. Watch whether the question counts "the first RTT" as cwnd = 1.',
    'SYN and FIN each consume one sequence number. ACK number = next byte expected.',
    'Socket API: server socket → bind → listen → accept; client socket → connect. `accept` returns a new socket.'
  ],
  ex: { q: R`ssthresh 16, cwnd starts at 1. cwnd after 6 RTTs (no loss)?`, a: R`1, 2, 4, 8, 16, 17, 18 → **18** at the start of the 7th RTT.` },
  trap: 'Continuing to double past ssthresh.'
},
'cn-window': {
  spot: 'Efficiency of stop-and-wait / GBN / SR, window size for full utilisation, sequence-number bits.',
  trick: [
    '$a = \\frac{T_p}{T_t}$. Stop-and-wait efficiency $= \\frac{1}{1 + 2a}$. Window $W$: efficiency $= \\min(1, \\frac{W}{1 + 2a})$.',
    'Window for 100% utilisation: $W \\ge 1 + 2a$. Bits: GBN $\\lceil \\log_2(W + 1) \\rceil$; SR needs $W \\le 2^{k-1}$ (sender and receiver windows equal).',
    'Throughput = efficiency × bandwidth.'
  ],
  ex: { q: R`Frame 1000 bits, 1 Mbps, one-way propagation 4 ms. Stop-and-wait efficiency?`, a: R`$T_t = 1$ ms, $a = 4$ → $\frac{1}{9} \approx \mathbf{11\%}$.` },
  trap: 'Using one-way instead of round-trip propagation.'
},
'cn-error': {
  spot: 'CRC remainder / transmitted frame, checksum, Hamming distance and correction capability.',
  trick: [
    'CRC: append (degree of generator) zeros, divide by **XOR** (no borrows), append the remainder.',
    'Detect $d$ errors needs Hamming distance $d + 1$; correct $t$ needs $2t + 1$.',
    'Hamming code: parity bits at positions $1, 2, 4, …$; need $2^r \\ge m + r + 1$.',
    'A CRC with generator having a factor $(x + 1)$ detects all odd numbers of errors.'
  ],
  ex: { q: R`Data 1101, generator $x^3 + 1$ (1001). Transmitted frame?`, a: R`Divide 1101**000** by 1001 with XOR: 1101 ⊕ 1001 = 0100; bring down → 1000 ⊕ 1001 = 0001; bring down → remainder **100**. Frame = **1101100**.` },
  trap: 'Appending the wrong number of zeros (it is the generator degree, not its bit length).'
},
'cn-mac': {
  spot: 'CSMA/CD minimum frame size, ALOHA throughput, token ring, Ethernet backoff, bit stuffing.',
  trick: [
    'CSMA/CD: $T_t \\ge 2T_p$ → minimum frame $= 2 \\times \\text{bandwidth} \\times T_p$.',
    'Pure ALOHA max throughput $\\frac{1}{2e} \\approx 18.4\\%$ at $G = 0.5$; slotted $\\frac1e \\approx 36.8\\%$ at $G = 1$. P(exactly one of $n$ sends) $= np(1-p)^{n-1}$.',
    'Binary exponential backoff after the $k$-th collision: wait $0..2^k - 1$ slots.',
    'Bit stuffing (HDLC): after five consecutive 1s insert a 0.'
  ],
  ex: { q: R`10 Mbps, 2 km, 200 m/µs. Minimum frame for CSMA/CD?`, a: R`$T_p = 10$ µs → $2 \times 10^7 \times 10^{-5} = \mathbf{200}$ bits.` },
  trap: 'Using one-way propagation for the minimum frame size.'
},
'cn-routing': {
  spot: 'Distance-vector tables after one exchange, count-to-infinity, link-state (Dijkstra) at a router.',
  trick: [
    'DV update: $D_x(y) = \\min_v (c(x, v) + D_v(y))$ using the neighbours\' **old** vectors (synchronous round).',
    'Count-to-infinity happens on bad news (link failure) in DV; split horizon / poison reverse reduce it.',
    'Link state: each router runs Dijkstra on the full topology; DV routers only know neighbours\' vectors.'
  ],
  ex: { q: R`A–B cost 1, B–C cost 2. After one DV exchange, A's distance to C?`, a: R`$1 + 2 = \mathbf{3}$ via B.` },
  trap: 'Using updated neighbour vectors within the same round.'
},
'cn-delay': {
  spot: 'Transmission vs propagation delay, store-and-forward over hops, packet switching vs circuit switching, throughput.',
  trick: [
    'Transmission $= \\frac{L}{R}$; propagation $= \\frac{d}{v}$. Bandwidth–delay product = bits "in flight".',
    'Store-and-forward, file split into $n$ packets over $k$ links: total $= (k + n - 1) \\times \\frac{L_{\\text{packet}}}{R}$ (+ propagation per link).',
    'Circuit switching: setup time + $\\frac{L}{R}$ + propagation (no per-hop retransmission).'
  ],
  ex: { q: R`One 1000-bit packet, 3 links of 1 Mbps, negligible propagation. Delay?`, a: R`$3 \times 1$ ms = **3 ms**.` },
  trap: 'Forgetting the per-hop transmission delay in store-and-forward.'
},
'cn-app': {
  spot: 'DNS resolution steps, HTTP persistent vs non-persistent RTTs, which protocol uses TCP/UDP, layering.',
  trick: [
    'Non-persistent HTTP: 2 RTT per object (+ transmission). Persistent with pipelining: about 1 RTT for all referenced objects after the base page.',
    'UDP: DNS (mostly), DHCP, SNMP, RIP. TCP: HTTP, SMTP, FTP, Telnet, SSH, BGP.',
    'Iterative DNS: the local server queries root → TLD → authoritative itself. Recursive: each server asks the next.',
    'Layers (TCP/IP): application, transport (segment), network (datagram), link (frame), physical (bits).'
  ],
  ex: { q: R`A page with 10 small images, non-persistent HTTP, no parallel connections. RTTs?`, a: R`$11 \times 2 = \mathbf{22}$ RTTs (plus DNS if needed).` },
  trap: 'Counting one RTT per object for non-persistent HTTP (it needs a new TCP handshake each time).'
},
'cn-security': {
  spot: 'RSA key computation, digital signatures, which key encrypts what (older papers).',
  trick: [
    'RSA: $n = pq$, $\\varphi = (p-1)(q-1)$, $ed \\equiv 1 \\pmod{\\varphi}$. Encrypt $c = m^e \\bmod n$.',
    'Signature: sign with the sender\'s **private** key, verify with the public key. Confidentiality: encrypt with the receiver\'s **public** key.'
  ],
  ex: { q: R`p = 3, q = 11, e = 7. Private d?`, a: R`$\varphi = 20$, $7d \equiv 1 \pmod{20}$ → $d = \mathbf{3}$.` },
  trap: 'Signing with the receiver\'s key.'
}

}; })());
