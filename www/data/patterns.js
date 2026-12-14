/* Recurring question patterns in GATE CS (2007–2026) and DA (2024–2026).
   A question is tagged with the first pattern (in list order, among patterns whose `from` includes the
   question's subject) whose `re` matches the topic's heading (text before ':'); failing that, the whole topic.
   The trick for each pattern lives in data/tricks.js (GM.tricks[id]). */
window.GM = window.GM || {};
GM.patterns = [
  /* ---------- General Aptitude (CS and DA) ---------- */
  { id: 'ga-grammar', subject: 'ga', name: 'Grammar: articles, prepositions, tenses, agreement', re: 'article|preposition|tense|grammar|conditional|gerund|determiner|relative pronoun|error|agreement|word order|comparison|besides|usage|phrasal|instructions' },
  { id: 'ga-vocab', subject: 'ga', name: 'Vocabulary: word meaning, synonyms, idioms, homophones', re: 'vocab|synonym|antonym(?! analogy)|idiom|homophone|meaning|word choice|personal vs|figures of speech|spelling' },
  { id: 'ga-sentence', subject: 'ga', name: 'Sentence completion and contrast words', re: 'sentence completion|contrast|fill' },
  { id: 'ga-analogy', subject: 'ga', name: 'Word analogies and odd one out', re: 'analog|odd one' },
  { id: 'ga-rc', subject: 'ga', name: 'Passages: inference, assumption, author\'s view', re: 'inference|passage|reading|assumption|author|tone|critical|summary|courses of action|logical statements' },
  { id: 'ga-order', subject: 'ga', name: 'Sentence ordering (narrative sequencing)', re: 'sentence ordering|narrative|sequenc(?!es)' },
  { id: 'ga-di', subject: 'ga', name: 'Data interpretation: tables, bar, pie, contour', re: 'data interpretation|bar|pie|chart|table|contour|bubble|graph' },
  { id: 'ga-percent', subject: 'ga', name: 'Percentages, profit, ratio and proportion', re: 'percent|profit|discount|ratio|proportion|exchange|return|sharing cost|taxes|revenue' },
  { id: 'ga-prob', subject: 'ga', name: 'Probability (coins, dice, balls)', re: 'probab|bayes|binomial' },
  { id: 'ga-count', subject: 'ga', name: 'Counting: permutations and combinations', re: 'permutation|combination|counting|digits|tournament|handshake' },
  { id: 'ga-series', subject: 'ga', name: 'Number series, AP/GP and sums', re: 'series|progression|sequence|telescop|number pattern|letter' },
  { id: 'ga-numbers', subject: 'ga', name: 'Number properties: divisibility, primes, LCM, bases', re: 'prime|lcm|divis|base|octal|perfect|number puzzle|cubes|remainder|arithmetic$' },
  { id: 'ga-algebra', subject: 'ga', name: 'Algebra, logs, exponents and functions', re: 'logarithm|expon|algebra|equation|root|function|modulus|absolute|radical|factor theorem|linear|identit|decay|constraints$|maxim|minimi' },
  { id: 'ga-speed', subject: 'ga', name: 'Speed, time & work, clocks', re: 'speed|work|clock|time|replacement' },
  { id: 'ga-avg', subject: 'ga', name: 'Averages, mean/median/mode and sets', re: 'average|mean|median|mode|statistic|sets|venn' },
  { id: 'ga-geo', subject: 'ga', name: 'Geometry and mensuration', re: 'geometr|mensuration|area|angle|circle|triangle|coordinate|surface|volume|step function' },
  { id: 'ga-arrange', subject: 'ga', name: 'Seating, ordering and arrangement puzzles', re: 'seating|arrang|order|position|floor plan|grid|constraint puzzle|logical puzzle|puzzle' },
  { id: 'ga-deduce', subject: 'ga', name: 'Logic: syllogism, truth-tellers, deduction', re: 'syllogism|truth|deduc|logic|mislabel|data sufficiency|blood|coding|direction|weigh|connectivity|hamilton|cheapest|defined|monoton' },
  { id: 'ga-spatial', subject: 'ga', name: 'Spatial: paper folding, cubes, mirror and rotation', re: 'fold|cube|dice|mirror|rotat|transform|symmetr|jigsaw|piece|tiling|shape|cross-section|orthographic|rectangl|polygon|plane|map colour|figure|overlapping|plot|cutting' },
  { id: 'ga-se', subject: 'ga', papers: ['CS'], name: 'Software engineering & testing (older CS papers)', re: 'software|cocomo|cyclomatic|srs|coupling|cohesion|testing|coverage|equivalence|function point|life-cycle|process model|requirement|review|seeding|data flow diagram|modular|cost comparison|flaw|terminology' },

  /* ---------- CS: Engineering Mathematics (also discrete maths tagged under Digital Logic in older papers) ---------- */
  { id: 'em-prop', subject: 'em', from: ['em', 'dl'], papers: ['CS'], name: 'Propositional logic: tautology, equivalence, implication', re: 'proposition|tautolog|logic(al)? equivalen|^logic\\b|cnf|implication' },
  { id: 'em-fol', subject: 'em', from: ['em', 'dl'], papers: ['CS'], name: 'First-order (predicate) logic: translating English', re: 'first[- ]order|predicate|quantif' },
  { id: 'em-sets', subject: 'em', from: ['em', 'dl'], papers: ['CS'], name: 'Sets, relations and functions: counting and properties', re: 'set theory|^sets|relation|(?<!boolean |generating )function(?!al dep)|equivalence class|countab|pigeon|inclusion' },
  { id: 'em-poset', subject: 'em', from: ['em', 'dl'], papers: ['CS'], name: 'Partial orders, lattices and Hasse diagrams', re: 'poset|partial order|lattice|hasse' },
  { id: 'em-group', subject: 'em', from: ['em', 'dl'], papers: ['CS'], name: 'Groups, monoids and modular arithmetic', re: 'group|monoid|semigroup|modular|algebraic struct|operator|algebraic prop' },
  { id: 'em-graph', subject: 'em', from: ['em', 'dl'], papers: ['CS'], name: 'Graph theory: degrees, planarity, colouring, matching', re: 'graph theory|graph colou?r|chromatic|planar|euler|matching|clique|independent set|vertex cover|^graphs?\\b|connectivity|degree|isomorph|tree count|spanning tree count|cut|colou?ring|hamilton|handshak|^trees' },
  { id: 'em-comb', subject: 'em', from: ['em', 'dl'], papers: ['CS'], name: 'Combinatorics: counting, recurrences, generating functions', re: 'combinator|counting|recurrence|generating|catalan|derangement|binomial coeff|permutation|stars|summation|series|telescop' },
  { id: 'em-eigen', subject: 'em', papers: ['CS'], name: 'Eigenvalues and eigenvectors', re: 'eigen' },
  { id: 'em-matrix', subject: 'em', papers: ['CS'], name: 'Matrices: rank, determinant, systems of equations', re: 'rank|determinant|linear system|system of|matri|linear equation|gaussian|lu decomp|inverse|linear algebra(?!.*eigen)|subspace|basis|independen|null|orthogonal|vector' },
  { id: 'em-limit', subject: 'em', papers: ['CS'], name: 'Limits, continuity and differentiability', re: 'limit|continu|differentiab|hospital|asymptotic' },
  { id: 'em-maxmin', subject: 'em', papers: ['CS'], name: 'Maxima, minima and mean value theorem', re: 'maxim|minim|mean value|rolle|extrem|tangent|derivative|monoton|polynomial' },
  { id: 'em-integral', subject: 'em', papers: ['CS'], name: 'Integration (definite integrals, areas)', re: 'integra|area|calculus' },
  { id: 'em-numerical', subject: 'em', papers: ['CS'], name: 'Numerical methods (older papers)', re: 'numerical|newton|bisection|simpson|trapez|secant|iteration' },
  { id: 'em-prob', subject: 'em', papers: ['CS'], name: 'Probability: conditional, Bayes, counting outcomes', re: 'probab|bayes|conditional|independen|dice|coin|ball|urn' },
  { id: 'em-rv', subject: 'em', papers: ['CS'], name: 'Random variables: expectation, variance, distributions', re: 'random variable|expect|variance|distribution|poisson|binomial|uniform|normal|exponential|geometric|mean|median|mode|statistic|standard deviation' },

  /* ---------- CS: Digital Logic ---------- */
  { id: 'dl-kmap', subject: 'dl', papers: ['CS'], name: 'Boolean algebra & K-map minimisation', re: 'boolean|k-?map|karnaugh|minimi[sz]|prime implicant|sop|pos|minterm|switching function|self-dual|functionally complete|logic expression|xor|xnor' },
  { id: 'dl-seq', subject: 'dl', papers: ['CS'], name: 'Sequential circuits: flip-flops and counters', re: 'sequential|flip|counter|latch|register|state|synchronous|ring|johnson|clock|mealy' },
  { id: 'dl-comb', subject: 'dl', papers: ['CS'], name: 'Combinational circuits: MUX, decoder, adders', re: 'mux|multiplexer|decoder|encoder|adder|combinational|comparator|logic gate|gates|logic circuit|circuit|look-ahead|carry|nand|rom' },
  { id: 'dl-number', subject: 'dl', from: ['dl', 'coa'], papers: ['CS'], name: 'Number systems, 2\'s complement and overflow', re: 'number|complement|radix|base|overflow|signed|binary|hex|octal|bcd|gray|fixed point|arithmetic|representation' },
  { id: 'dl-float', subject: 'dl', from: ['dl', 'coa'], papers: ['CS'], name: 'IEEE 754 floating point', re: 'ieee|float' },

  /* ---------- CS: Computer Organisation ---------- */
  { id: 'coa-disk', subject: 'coa', papers: ['CS'], name: 'Disk capacity and access time', re: 'disk|sector|track|rotation|seek' },
  { id: 'coa-pipe', subject: 'coa', papers: ['CS'], name: 'Pipelining: speedup, stalls and hazards', re: 'pipelin|hazard|stall|forwarding|branch penalty|speedup|cpi|throughput' },
  { id: 'coa-cache', subject: 'coa', papers: ['CS'], name: 'Cache: address split, hit ratio, misses', re: 'cache|hit|miss|tag|direct[- ]mapped|set[- ]assoc|associativ|write[- ]?(back|through)|amat|locality' },
  { id: 'coa-memory', subject: 'coa', papers: ['CS'], name: 'Memory hierarchy, interleaving and memory interfacing', re: 'memory|ram|rom|chip|interleav|hierarchy|effective access|access time|virtual' },
  { id: 'coa-isa', subject: 'coa', papers: ['CS'], name: 'Instruction formats, opcodes and addressing modes', re: 'instruction|opcode|addressing|isa|machine|program counter|register|word|byte|endian|alignment|stack|subroutine|risc|cisc|pc-relative|branch' },
  { id: 'coa-io', subject: 'coa', papers: ['CS'], name: 'I/O: interrupts, DMA and polling', re: 'dma|interrupt|i/?o|polling|bus|handshak|peripheral' },
  { id: 'coa-alu', subject: 'coa', papers: ['CS'], name: 'ALU, datapath and control unit (hardwired / microprogrammed)', re: 'alu|datapath|data path|control|micro|hardwired|multipl|booth|division|arithmetic|performance|clock|execution time|amdahl' },

  /* ---------- CS: Programming & Data Structures ---------- */
  { id: 'pds-c', subject: 'pds', papers: ['CS'], name: 'C program tracing: pointers, arrays, strings, static', re: '^c\\b|c program|programming|pointer|array|string|static|scope|parameter|macro|struct|union|switch|loop|printf|storage|operator|precedence|call by|function|binary search|correctness|postcondition' },
  { id: 'pds-recur', subject: 'pds', papers: ['CS'], name: 'Recursion tracing and output', re: 'recurs' },
  { id: 'pds-stack', subject: 'pds', papers: ['CS'], name: 'Stacks and queues: postfix, push/pop sequences', re: 'stack|queue|postfix|prefix|infix|deque' },
  { id: 'pds-list', subject: 'pds', papers: ['CS'], name: 'Linked lists', re: 'linked' },
  { id: 'pds-tree', subject: 'pds', papers: ['CS'], name: 'Binary trees: traversals, counts, height', re: 'binary tree|tree|travers|expression tree|avl|b-tree' },
  { id: 'pds-bst', subject: 'pds', papers: ['CS'], name: 'Binary search trees', re: 'bst|binary search tree' },
  { id: 'pds-heap', subject: 'pds', papers: ['CS'], name: 'Heaps: insert, delete, build-heap, k-th element', re: 'heap|priority|young|tableau' },
  { id: 'pds-hash', subject: 'pds', papers: ['CS'], name: 'Hashing: probing and chaining', re: 'hash' },
  { id: 'pds-graph', subject: 'pds', papers: ['CS'], name: 'Graph representation and traversal', re: 'graph|bfs|dfs|adjacen' },

  /* ---------- CS: Algorithms ---------- */
  { id: 'algo-np', subject: 'algo', papers: ['CS'], name: 'P, NP and reductions', re: 'np\\b|np-|reduction|tractab|complexity class|p vs' },
  { id: 'algo-recur', subject: 'algo', papers: ['CS'], name: 'Recurrences and the master theorem', re: 'recurrence|master|recursion tree' },
  { id: 'algo-asym', subject: 'algo', papers: ['CS'], name: 'Asymptotic growth and loop counting', re: 'asymptot|complexity|growth|loop|counting (op|print)|big-?o|order of|time complex|running time|analysis|logarithm|gcd|euclid|modular|number theory' },
  { id: 'algo-sort', subject: 'algo', papers: ['CS'], name: 'Sorting and searching: comparisons, best/worst case', re: 'sort|search|merge|quick|insertion|selection|bubble|inversion|median|select|partition|comparison|min and max|minimum and maximum|two-pointer|sliding window' },
  { id: 'algo-hash', subject: 'algo', papers: ['CS'], name: 'Hashing (algorithms)', re: 'hash' },
  { id: 'algo-heap', subject: 'algo', papers: ['CS'], name: 'Heaps and priority queues', re: 'heap|priority' },
  { id: 'algo-mst', subject: 'algo', papers: ['CS'], name: 'Minimum spanning trees (Kruskal, Prim)', re: 'mst|spanning|kruskal|prim' },
  { id: 'algo-sp', subject: 'algo', papers: ['CS'], name: 'Shortest paths (Dijkstra, Bellman-Ford, Floyd)', re: 'shortest|dijkstra|bellman|floyd|warshall|path' },
  { id: 'algo-trav', subject: 'algo', papers: ['CS'], name: 'BFS, DFS, topological sort and connectivity', re: 'bfs|dfs|travers|topolog|connected|component|articulation|bridge|strongly|graph|cycle|bipartite' },
  { id: 'algo-dp', subject: 'algo', papers: ['CS'], name: 'Dynamic programming (LCS, knapsack, matrix chain)', re: 'dynamic|dp\\b|lcs|subsequence|knapsack|matrix chain|edit distance|subset sum|matrix-chain|rod cutting|subarray' },
  { id: 'algo-greedy', subject: 'algo', papers: ['CS'], name: 'Greedy and divide-and-conquer (Huffman, scheduling)', re: 'greedy|huffman|divide|scheduling|activity|fractional|design|optimal merge|strassen|karatsuba|algorithm' },
  { id: 'algo-ds', subject: 'algo', papers: ['CS'], name: 'Cost of data-structure operations (BST, lists, trees)', re: 'bst|tree|linked|adjacen|young' },

  /* ---------- CS: Theory of Computation ---------- */
  { id: 'toc-dfa', subject: 'toc', papers: ['CS'], name: 'DFA/NFA construction and minimum states', re: 'dfa|nfa|automat|minim|state|mealy|moore|counting accepted|divisib|subset construction|lexical' },
  { id: 'toc-regex', subject: 'toc', papers: ['CS'], name: 'Regular expressions and their languages', re: 'regular expression|regex|regular expr|kleene' },
  { id: 'toc-identify', subject: 'toc', papers: ['CS'], name: 'Identify the class: regular, CFL, or neither?', re: 'language class|regular lang|context-free lang|cfl|which.*regular|pumping|non-regular|classif|regular and|language' },
  { id: 'toc-closure', subject: 'toc', papers: ['CS'], name: 'Closure properties', re: 'closure|closed' },
  { id: 'toc-cfg', subject: 'toc', papers: ['CS'], name: 'CFGs and PDAs: derivations, ambiguity', re: 'cfg|grammar|pda|pushdown|push-down|derivation|ambigu|chomsky|greibach|context-free' },
  { id: 'toc-decide', subject: 'toc', papers: ['CS'], name: 'Decidability, Rice\'s theorem, RE/recursive', re: 'decid|turing|recursive|enumerab|rice|halting|reduc|countab|complexity|re\\b|undecid|computab' },

  /* ---------- CS: Compiler Design ---------- */
  { id: 'cd-parse', subject: 'cd', papers: ['CS'], name: 'Parsing: FIRST/FOLLOW, LL(1), LR items and conflicts', re: 'pars|first|follow|ll\\(|lr|lalr|slr|item|handle|shift|reduce|conflict|grammar|precedence|left recursion' },
  { id: 'cd-sdt', subject: 'cd', papers: ['CS'], name: 'Syntax-directed translation and attributes', re: 'syntax[- ]directed|sdt|sdd|attribut|translation' },
  { id: 'cd-lex', subject: 'cd', papers: ['CS'], name: 'Lexical analysis: tokens and phases', re: 'lex|token|phase|compiler|error type' },
  { id: 'cd-icg', subject: 'cd', papers: ['CS'], name: 'Intermediate code: three-address code, SSA, DAG', re: 'intermediate|three[- ]address|ssa|dag|quadruple|basic block|control flow|cfg|single assignment' },
  { id: 'cd-opt', subject: 'cd', papers: ['CS'], name: 'Data-flow analysis and optimisation (liveness, CSE)', re: 'live|data[- ]flow|optimi|constant|common sub|dead|reaching|register alloc|interference|code gen' },
  { id: 'cd-runtime', subject: 'cd', papers: ['CS'], name: 'Runtime environments: activation records, scoping', re: 'runtime|run-time|activation|scope|stack|heap|parameter|binding' },

  /* ---------- CS: Operating Systems ---------- */
  { id: 'os-deadlock', subject: 'os', papers: ['CS'], name: 'Deadlock: banker\'s algorithm, minimum resources', re: 'deadlock|banker|resource' },
  { id: 'os-sched', subject: 'os', papers: ['CS'], name: 'CPU scheduling: waiting / turnaround time', re: 'schedul(?!.*disk)|fcfs|sjf|srtf|round[- ]robin|rr\\b|priority|turnaround|waiting' },
  { id: 'os-sync', subject: 'os', papers: ['CS'], name: 'Semaphores, mutual exclusion, critical sections', re: 'semaphore|mutual|critical|synchroni|monitor|producer|consumer|race|concurren|peterson|\\block\\b|spinlock|mutex|test-and-set|barrier|ipc' },
  { id: 'os-paging', subject: 'os', papers: ['CS'], name: 'Paging, TLB and page-table size', re: 'pag(?!e replace)|tlb|page table|virtual|address translation|segment|memory management|frag|allocation|effective|fit|free|cache' },
  { id: 'os-replace', subject: 'os', papers: ['CS'], name: 'Page replacement: FIFO, LRU, optimal, Belady', re: 'replacement|belady|lru|fifo|optimal|working set|thrash' },
  { id: 'os-disk', subject: 'os', papers: ['CS'], name: 'Disk scheduling and file systems (inodes)', re: 'disk|file|inode|directory|seek|i/o' },
  { id: 'os-proc', subject: 'os', papers: ['CS'], name: 'Processes, threads, fork() and system calls', re: 'process|thread|fork|system call|context switch|kernel|user|state|interrupt' },

  /* ---------- CS: Databases ---------- */
  { id: 'db-sql', subject: 'db', papers: ['CS'], name: 'SQL queries: joins, GROUP BY, nested, NULL', re: 'sql|query|join|group|aggregate|null|nested|view' },
  { id: 'db-ra', subject: 'db', papers: ['CS'], name: 'Relational algebra and tuple calculus', re: 'relational algebra|relational calculus|tuple|trc|drc|division|algebra' },
  { id: 'db-norm', subject: 'db', papers: ['CS'], name: 'Functional dependencies, keys and normal forms', re: 'normal|bcnf|3nf|2nf|functional dep|closure|key|decompos|lossless|dependency|minimal cover|canonical|armstrong' },
  { id: 'db-txn', subject: 'db', papers: ['CS'], name: 'Transactions: serializability, recoverability, locking', re: 'transaction|serializ|schedule|recoverab|cascad|lock|2pl|timestamp|concurrency|acid|conflict|recovery|undo|redo' },
  { id: 'db-index', subject: 'db', papers: ['CS'], name: 'Indexing and B/B+ trees: order, levels, blocks', re: 'index|b\\+|b-tree|b tree|file|block|record|organi|selectivity' },
  { id: 'db-er', subject: 'db', papers: ['CS'], name: 'ER model and integrity constraints', re: 'er\\b|er-|entity|relationship|integrity|referential|foreign|cardinality|weak|relational model|schema' },

  /* ---------- CS: Computer Networks ---------- */
  { id: 'cn-ip', subject: 'cn', papers: ['CS'], name: 'IPv4 addressing, subnetting and CIDR', re: 'subnet|cidr|ip address|ipv4|address|netmask|supernet|nat|header|ttl|prefix match' },
  { id: 'cn-frag', subject: 'cn', papers: ['CS'], name: 'IP fragmentation', re: 'fragment' },
  { id: 'cn-tcp', subject: 'cn', papers: ['CS'], name: 'TCP: congestion window, handshake, sequence numbers', re: 'tcp|congestion|slow start|handshake|sequence number|segment|transport|udp|port|socket' },
  { id: 'cn-window', subject: 'cn', papers: ['CS'], name: 'Sliding window: stop-and-wait, GBN, SR efficiency', re: 'sliding|stop-and-wait|stop and wait|go-back|gbn|selective|window|arq|efficien|utili[sz]|sequence-number|wrap' },
  { id: 'cn-error', subject: 'cn', papers: ['CS'], name: 'Error detection: CRC, checksum, Hamming', re: 'crc|checksum|hamming|parity|error' },
  { id: 'cn-mac', subject: 'cn', papers: ['CS'], name: 'MAC: CSMA/CD, Ethernet, ALOHA, token ring', re: 'csma|ethernet|aloha|token|mac|collision|backoff|medium access|lan|bridge|switch|framing|stuffing|802' },
  { id: 'cn-routing', subject: 'cn', papers: ['CS'], name: 'Routing: distance vector, link state', re: 'routing|distance vector|link state|dijkstra|bellman|count-to-infinity|ospf|rip|bgp|router' },
  { id: 'cn-delay', subject: 'cn', papers: ['CS'], name: 'Delays and throughput: transmission, propagation', re: 'delay|throughput|bandwidth|propagation|transmission|store-and-forward|switching|circuit|packet|latency|rtt|performance' },
  { id: 'cn-app', subject: 'cn', papers: ['CS'], name: 'Application layer: DNS, HTTP, email; layering', re: 'dns|http|smtp|ftp|email|web|application|layer|osi|protocol|arp|dhcp|icmp|html|url' },
  { id: 'cn-security', subject: 'cn', papers: ['CS'], name: 'Security: RSA, digital signatures (older papers)', re: 'rsa|signature|secur|crypt|key|firewall|diffie|hash' },

  /* ---------- DA ---------- */
  { id: 'ps-prob', subject: 'ps', papers: ['DA'], name: 'Probability, conditional probability and Bayes', re: 'probab|bayes|conditional prob|independ|complement|sample|event|counting|stars|involution|subsets|overlapping|sums' },
  { id: 'ps-rv', subject: 'ps', papers: ['DA'], name: 'Random variables: expectation, variance, covariance', re: 'expect|variance|covariance|correlat|random variable|mean|moment|descriptive|median|mode' },
  { id: 'ps-dist', subject: 'ps', papers: ['DA'], name: 'Distributions: binomial, Poisson, exponential, normal', re: 'distribution|binomial|poisson|exponential|normal|uniform|geometric|memoryless|cdf|pdf|chi|cauchy|waiting' },
  { id: 'ps-infer', subject: 'ps', papers: ['DA'], name: 'CLT, confidence intervals and hypothesis tests', re: 'clt|central limit|confidence|test|estimat|hypothes|t-dist|z-|sampling' },
  { id: 'la-eigen', subject: 'la', papers: ['DA'], name: 'Eigenvalues, SVD and quadratic forms', re: 'eigen|singular|svd|quadratic|rayleigh|diagonal|spectral|definite' },
  { id: 'la-proj', subject: 'la', papers: ['DA'], name: 'Projections, orthogonal and idempotent matrices', re: 'projection|orthogon|orthonormal|idempotent|centering|rotation|norm-preserving|a³|gram' },
  { id: 'la-space', subject: 'la', papers: ['DA'], name: 'Rank, null space, subspaces and linear systems', re: 'rank|null|subspace|span|basis|independ|linear system|gaussian|elimination|determinant|lu|inverse|geometry|rank-one|vector space|matri' },
  { id: 'calc-limit', subject: 'calc', papers: ['DA'], name: 'Limits, continuity, differentiability, series', re: 'limit|continu|differentiab|series|taylor|lipschitz|derivative' },
  { id: 'calc-opt', subject: 'calc', papers: ['DA'], name: 'Maxima, minima, convexity and optimisation', re: 'max|min|extrem|optimi|convex|root|sigmoid' },
  { id: 'pdsa-python', subject: 'pdsa', papers: ['DA'], name: 'Python tracing: lists, sets, closures, recursion', re: 'python|list|set|closure|tracing|pseudocode|recurs|code' },
  { id: 'pdsa-sort', subject: 'pdsa', papers: ['DA'], name: 'Searching and sorting: passes, swaps, comparisons', re: 'sort|search|bubble|insertion|selection|quick|merge|inversion|binary search' },
  { id: 'pdsa-ds', subject: 'pdsa', papers: ['DA'], name: 'Stacks, queues, trees and hash tables', re: 'stack|queue|deque|tree|hash|linked|heap|data structure' },
  { id: 'pdsa-graph', subject: 'pdsa', papers: ['DA'], name: 'Graph algorithms: BFS/DFS, shortest paths, topological sort', re: 'graph|bfs|dfs|shortest|topolog|reachab|dijkstra|path' },
  { id: 'dbw-sql', subject: 'dbw', papers: ['DA'], name: 'SQL and relational algebra', re: 'sql|relational|tuple|division|join|query|null' },
  { id: 'dbw-design', subject: 'dbw', papers: ['DA'], name: 'Keys, FDs, normal forms, ER and indexing', re: 'key|functional|normal|bcnf|er\\b|er to|entity|b\\+|index|foreign' },
  { id: 'dbw-wh', subject: 'dbw', papers: ['DA'], name: 'Data warehousing: OLAP, cubes, preprocessing', re: 'olap|cube|warehouse|schema|preprocess|discret|normaliz|concept hierarch|roll|drill' },
  { id: 'ml-reg', subject: 'ml', papers: ['DA'], name: 'Regression: least squares, ridge, logistic', re: 'regression|least squares|ridge|lasso|logistic|bias|variance|gradient' },
  { id: 'ml-class', subject: 'ml', papers: ['DA'], name: 'Classifiers: k-NN, naive Bayes, LDA, SVM, trees', re: 'knn|k-nearest|nearest|naive|naïve|bayes|lda|discriminant|svm|margin|decision tree|entropy|gini|classif|separab|perceptron|confusion|metric|model type|matching task' },
  { id: 'ml-nn', subject: 'ml', papers: ['DA'], name: 'Neural networks: perceptron, MLP, backprop, ReLU', re: 'neural|backprop|relu|activation|mlp|layer|sigmoid' },
  { id: 'ml-unsup', subject: 'ml', papers: ['DA'], name: 'Clustering and PCA', re: 'cluster|k-means|kmeans|medoid|linkage|hierarch|pca|principal|dimension' },
  { id: 'ml-cv', subject: 'ml', papers: ['DA'], name: 'Cross-validation and the bias-variance trade-off', re: 'cross-valid|validation|loo|k-fold|overfit|bias-variance' },
  { id: 'ai-search', subject: 'ai', papers: ['DA'], name: 'Search: BFS/UCS, A*, minimax and alpha-beta', re: 'search|a\\*|minimax|alpha|adversarial|heuristic|ucs|game' },
  { id: 'ai-logic', subject: 'ai', papers: ['DA'], name: 'Logic: entailment, validity, resolution', re: 'logic|entail|valid|resolution|propositional|first-order|predicate' },
  { id: 'ai-bayes', subject: 'ai', papers: ['DA'], name: 'Bayesian networks and inference', re: 'bayes|network|inference|independen|sampling|variable elimination' }
];

/* Shared classifier (used by the app and by tools/patterns-report.mjs). */
GM.patternOf = (() => {
  const GENERIC = /^(linear algebra|calculus|probability|discrete mathematics|engineering mathematics|algorithms?|c|programming|c programming|programming in c|quantitative aptitude|verbal aptitude|analytical aptitude|spatial aptitude|logical reasoning|data structures)$/i;
  const cache = new Map();
  let compiled;
  return (q) => {
    if (cache.has(q.id)) return cache.get(q.id);
    compiled ||= GM.patterns.map((p) => ({ p, rx: new RegExp(p.re, 'i') }));
    const cands = compiled.filter(({ p }) => (p.from || [p.subject]).includes(q.subject) && (!p.papers || q.papers.some((x) => p.papers.includes(x))));
    const [head, ...rest] = String(q.topic || '').split(':');
    const tail = rest.join(':');
    // Generic headings ("Linear Algebra: …", "Quantitative Aptitude: …") say little: decide on the part after the colon.
    const first = tail && GENERIC.test(head.trim()) ? tail : head;
    const hit = cands.find(({ rx }) => rx.test(first)) || cands.find(({ rx }) => rx.test(q.topic || ''));
    const id = hit ? hit.p.id : null;
    cache.set(q.id, id);
    return id;
  };
})();
