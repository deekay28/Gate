/* GATE syllabus for CS (Computer Science & IT) and DA (Data Science & AI).
   Based on the official GATE 2027 syllabus published by IIT Madras (gate2027.iitm.ac.in, revised for 2027).
   Topics that are new or reworded in 2027 are marked "(new in 2027)".
   "weight" = approximate marks in recent papers (trend only, not official). */
window.GM = window.GM || {};

GM.exam = {
  pattern: [
    'Duration: 3 hours, 65 questions, 100 marks.',
    'General Aptitude (GA): 10 questions, 15 marks (5 × 1 mark + 5 × 2 marks). Common to all papers.',
    'Subject + Engineering Mathematics: 55 questions, 85 marks.',
    'Question types: MCQ (one correct option), MSQ (one or more correct options), NAT (numerical answer typed in).',
    'Negative marking only for MCQ: −1/3 for a 1-mark question, −2/3 for a 2-mark question. No negative marks for MSQ or NAT.',
    'MSQ: full marks only if you pick exactly all correct options — no partial credit.',
    'Score is valid for 3 years for M.Tech/MS/PhD admissions (IITs, NITs, IIITs) and PSU recruitment.',
    'GATE 2027 is organised by IIT Madras. CS is held in three sessions (CS1, CS2 on 6 Feb 2027; CS3 on 7 Feb 2027) and DA in two (DA1, DA2 on 14 Feb 2027) — tentative schedule.',
    'The syllabus has been revised for 2027: see the Syllabus tab, where new topics are marked.'
  ]
};

const GA = {
  id: 'ga', name: 'General Aptitude', weight: 15, topics: [
    'Verbal Aptitude: grammar, vocabulary, reading comprehension, narrative sequencing',
    'Quantitative Aptitude: data interpretation (graphs, tables), ratios, percentages, powers, exponents, logarithms, permutations & combinations, series, mensuration',
    'Analytical Aptitude: logic (deduction & induction), analogy, numerical relations and reasoning',
    'Spatial Aptitude: transformation of shapes (translation, rotation, scaling, mirroring), assembling and grouping, paper folding, cutting and patterns in 2D and 3D'
  ]
};

GM.papers = {
  CS: {
    code: 'CS', name: 'Computer Science & Information Technology',
    subjects: [
      GA,
      { id: 'em', name: 'Engineering Mathematics', weight: 14, topics: [
        'Discrete Mathematics: propositional and first-order logic',
        'Sets, relations, functions, partial orders and lattices',
        'Monoids and groups',
        'Graphs: connectivity, matching, colouring',
        'Combinatorics: counting, recurrence relations, generating functions',
        'Linear Algebra: matrices, determinants, systems of linear equations',
        'Eigenvalues and eigenvectors, LU decomposition',
        'Calculus: limits, continuity, differentiability, maxima and minima, mean value theorem, integration',
        'Probability & Statistics: random variables; uniform, normal, exponential, Poisson and binomial distributions',
        'Mean, median, mode, standard deviation; conditional probability and Bayes theorem'
      ]},
      { id: 'dl', name: 'Digital Logic', weight: 6, topics: [
        'Boolean algebra',
        'Design of combinational and sequential circuits',
        'Minimization: algebraic technique, Karnaugh map, tabular (Quine–McCluskey) method (tabular method new in 2027)',
        'Number representation and arithmetic (fixed and floating point)'
      ]},
      { id: 'coa', name: 'Computer Organization & Architecture', weight: 9, topics: [
        'Instruction set and addressing modes',
        'Design of the arithmetic and logic unit (ALU)',
        'Instruction pipelining, pipeline hazards',
        'Memory interfacing and hierarchy: performance, cache memory mapping (memory interfacing new in 2027)',
        'I/O interface (interrupt and DMA)',
        'Design of the control unit: hardwired and microprogrammed (new in 2027)'
      ]},
      { id: 'pds', name: 'Programming & Data Structures', weight: 10, topics: [
        'Programming in C',
        'Recursion',
        'Arrays, stacks, queues, linked lists',
        'Trees, binary search trees, binary heaps',
        'Graphs'
      ]},
      { id: 'algo', name: 'Algorithms', weight: 8, topics: [
        'Searching, sorting, hashing',
        'Asymptotic worst-case time and space complexity',
        'Algorithm design: greedy, dynamic programming, divide-and-conquer',
        'Graph traversals, minimum spanning trees, shortest paths'
      ]},
      { id: 'toc', name: 'Theory of Computation', weight: 8, topics: [
        'Regular expressions and finite automata',
        'Context-free grammars and push-down automata',
        'Regular and context-free languages, pumping lemma',
        'Turing machines and undecidability'
      ]},
      { id: 'cd', name: 'Compiler Design', weight: 5, topics: [
        'Lexical analysis, parsing, syntax-directed translation',
        'Runtime environments',
        'Intermediate code generation',
        'Local optimisation',
        'Data-flow analyses: constant propagation, liveness analysis, common subexpression elimination'
      ]},
      { id: 'os', name: 'Operating System', weight: 9, topics: [
        'System calls, processes, threads',
        'Inter-process communication, concurrency and synchronization',
        'Deadlock',
        'CPU and I/O scheduling',
        'Memory management and virtual memory',
        'File systems'
      ]},
      { id: 'db', name: 'Databases', weight: 8, topics: [
        'ER-model',
        'Relational model: relational algebra, tuple calculus, SQL',
        'Integrity constraints, normal forms',
        'File organization, indexing (B and B+ trees)',
        'Transactions and concurrency control'
      ]},
      { id: 'cn', name: 'Computer Networks', weight: 8, topics: [
        'Principles of layering',
        'Basics of switching (circuit, packet, virtual circuit) and performance metrics (performance metrics new in 2027)',
        'Data link layer: error detection, medium access control, Ethernet',
        'Routing: distance vector and link state',
        'IPv4: fragmentation, CIDR notation, network address translation (NAT)',
        'TCP: flow control, congestion control, socket API',
        'DNS and HTTP'
      ], note: 'No longer listed in the 2027 syllabus (lower priority now): OSI model details, framing, bridging, flooding, ARP/DHCP/ICMP, UDP, SMTP/FTP/email.' }
    ]
  },
  DA: {
    code: 'DA', name: 'Data Science & Artificial Intelligence',
    subjects: [
      GA,
      { id: 'ps', name: 'Probability & Statistics', weight: 17, topics: [
        'Counting (permutations and combinations), probability axioms, sample space, events',
        'Independent and mutually exclusive events; marginal, conditional and joint probability; Bayes theorem',
        'Conditional expectation and variance; mean, median, mode, standard deviation; correlation and covariance',
        'Discrete random variables and PMF: uniform, Bernoulli, binomial',
        'Continuous random variables and PDF: uniform, exponential, Poisson, normal, standard normal, t, chi-squared; CDF, conditional PDF',
        'Central limit theorem, confidence intervals',
        'Hypothesis tests: z-test, t-test, chi-squared test'
      ]},
      { id: 'la', name: 'Linear Algebra', weight: 12, topics: [
        'Vector spaces, subspaces, linear dependence and independence',
        'Matrices: projection, orthogonal, idempotent, partitioned matrices and their properties',
        'Quadratic forms',
        'Systems of linear equations, Gaussian elimination',
        'Eigenvalues and eigenvectors, determinant, rank, nullity, projections',
        'LU decomposition, singular value decomposition (SVD)'
      ]},
      { id: 'calc', name: 'Calculus & Optimization', weight: 6, topics: [
        'Functions of a single variable: limit, continuity, differentiability',
        'Taylor series',
        'Maxima and minima; optimization involving a single variable'
      ]},
      { id: 'pdsa', name: 'Programming, DS & Algorithms', weight: 15, topics: [
        'Programming in Python',
        'Stacks, queues, linked lists, trees, hash tables',
        'Linear search and binary search',
        'Selection, bubble and insertion sort',
        'Divide and conquer: mergesort, quicksort',
        'Introduction to graph theory; graph traversals and shortest paths'
      ]},
      { id: 'dbw', name: 'Database Management & Warehousing', weight: 10, topics: [
        'ER-model; relational model: relational algebra, tuple calculus, SQL',
        'Integrity constraints, normal forms, file organization, indexing',
        'Data types; data transformation: normalization, discretization, sampling, compression',
        'Data warehouse modelling: schemas for multidimensional data models',
        'Concept hierarchies; measures: categorization and computation'
      ]},
      { id: 'ml', name: 'Machine Learning', weight: 17, topics: [
        'Regression & classification; simple, multiple and ridge regression; logistic regression',
        'k-nearest neighbour, naive Bayes, linear discriminant analysis (LDA), support vector machines',
        'Decision trees; bias-variance trade-off',
        'Cross-validation: leave-one-out (LOO), k-fold',
        'Multi-layer perceptron, feed-forward neural networks',
        'Clustering: k-means / k-medoid, hierarchical (top-down, bottom-up; single, complete linkage)',
        'Dimensionality reduction: principal component analysis (PCA)'
      ]},
      { id: 'ai', name: 'Artificial Intelligence', weight: 8, topics: [
        'Search: informed, uninformed, adversarial',
        'Logic: propositional and predicate',
        'Reasoning under uncertainty: conditional independence representation',
        'Exact inference through variable elimination; approximate inference through sampling'
      ]}
    ]
  }
};

/* Official sources for previous-year papers (question papers + answer keys are published by the organising IIT). */
GM.pyqSources = [
  { label: 'GATE 2027 official website (IIT Madras)', url: 'https://gate2027.iitm.ac.in/' },
  { label: 'Previous papers & answer keys are listed on each year\'s GATE site under "Previous Year Question Papers"', url: '' }
];
