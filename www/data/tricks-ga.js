/* Shortcut tricks for recurring General Aptitude patterns (common to CS and DA).
   spot = how to recognise the pattern; trick = the method; ex = a worked example; trap = the usual mistake. */
window.GM = window.GM || {};
GM.tricks = GM.tricks || {};
Object.assign(GM.tricks, (() => { const R = String.raw; return {

'ga-grammar': {
  spot: 'One blank in a sentence, options are small words (a/an/the, in/on/at, has/have, would/will) or "choose the grammatically correct sentence".',
  trick: [
    'Read the whole sentence first and find the subject of the verb. Ignore phrases between commas or after "of" / "along with" / "as well as". "The list of items **is** long", "The teacher, along with the students, **is** here".',
    'Articles: use "an" before a vowel **sound** (an hour, an MBA, a university, a one-day match). Use "the" for something already identified or unique.',
    'Tense clues: "since/for" → present perfect ("has been"). "By the time X happened" → past perfect for the earlier action ("had left"). "If I were…, I would…" for imaginary situations. "If + past perfect, would have + V3" for the past.',
    'Fixed prepositions to memorise: congratulate **on**, insist **on**, comply **with**, abide **by**, prefer X **to** Y, different **from**, superior **to**, accused **of**, charged **with**.',
    '"One of the + plural noun + singular verb": "One of the boys **is**…". "Each/every/either/neither" → singular verb.'
  ],
  ex: { q: R`"Neither the manager nor the employees ____ aware of the change." (is / are / was / has been)`, a: R`With "neither…nor", the verb agrees with the **nearer** subject, "employees" (plural) → **are**.` },
  trap: 'Choosing the option that "sounds right" from spoken English. Check agreement and the time clue word explicitly.'
},
'ga-vocab': {
  spot: '"Select the word closest in meaning", "opposite", idiom meaning, or two similar-looking words (homophones).',
  trick: [
    'Split the word into root + prefix: bene- (good), mal- (bad), -cide (kill), omni- (all), -phile (lover), circum- (around), equi- (equal). Most GATE words decode this way.',
    'Substitute each option into the sentence. The right word keeps the **tone** (positive/negative) and the **intensity** of the original.',
    'Idioms: think of the literal picture, then the figurative meaning: "to bell the cat" = take on a dangerous task; "a red herring" = a distraction; "to pass the buck" = shift the blame.',
    'Homophone pairs that GATE has used: principal/principle, complement/compliment, personal/personnel, affect (verb)/effect (noun), stationary/stationery, besides (in addition)/beside (next to).'
  ],
  ex: { q: R`Closest in meaning to "ephemeral": (A) eternal (B) short-lived (C) ethereal (D) essential`, a: R`ephemeral = lasting a very short time → **(B)**. "Ethereal" (heavenly, delicate) is the look-alike trap.` },
  trap: 'Picking a word that looks or sounds similar (ephemeral vs ethereal) instead of one that means the same.'
},
'ga-sentence': {
  spot: 'One or two blanks with a connector: but, although, despite, because, so, however, therefore.',
  trick: [
    'Find the **signal word**. Contrast words (but, although, despite, however, yet) mean the blank goes the **opposite** way from the other half. Continuation words (and, because, so, moreover) mean the **same** way.',
    'Predict a word of your own (positive or negative) before you look at the options, then match.',
    'For two blanks, solve the easier blank first and eliminate options using it.'
  ],
  ex: { q: R`"Although the test was ____, most students scored well." (tough / easy / short / boring)`, a: R`"Although" signals contrast with "scored well" (positive), so the blank is negative-for-scoring: **tough**.` },
  trap: 'Ignoring "not" or a double negative in the sentence, which flips the required direction.'
},
'ga-analogy': {
  spot: '"A : B :: C : ?", or "which pair has the same relationship", or the odd one out.',
  trick: [
    'Make a **bridge sentence** for the first pair: "A is a kind of B", "A is used to make B", "A is the young of B", "A is an extreme degree of B".',
    'Apply the same sentence word-for-word to each option. Only one fits exactly. If two fit, make the sentence more specific.',
    'Common GATE relations: part–whole, worker–tool, degree (warm : hot), synonym/antonym, cause–effect, individual–group (fish : school).',
    'Watch the **order**: "puppy : dog" is young : adult, so "cow : calf" (reversed) is wrong.'
  ],
  ex: { q: R`Bird : Flock :: Fish : ? (A) Water (B) School (C) Fin (D) Pond`, a: R`Bridge: "a group of birds is a flock". Apply it: a group of fish is a **school** → **(B)**. Water/pond are where fish live (wrong relation), fin is a part.` },
  trap: 'Matching only the topic (fish and water go together) rather than the relationship.'
},
'ga-rc': {
  spot: 'A short passage followed by "which can be inferred", "which is the main idea", "which assumption", "best summary".',
  trick: [
    'Read the **question first**, then the passage. Mark the conclusion word (therefore, hence, so) and the claim.',
    '"Inferred" means it **must** be true from the passage alone. Reject options that add new facts, use extreme words (always, never, all, only) or reverse cause and effect.',
    '"Assumption" = an unstated link the argument needs. Negate the option: if the argument collapses, it is the assumption.',
    '"Main idea / summary" covers the whole passage, not one detail. Pick the broadest option that is still fully supported.'
  ],
  ex: { q: R`"Many students who sleep 8 hours score better." Which can be inferred? (A) Sleep causes good scores (B) Some students who sleep 8 hours score better (C) All good scorers sleep 8 hours (D) Less sleep lowers IQ`, a: R`Only (B) restates what is given. (A) claims causation, (C) reverses the statement, (D) is new → **(B)**.` },
  trap: 'Choosing what is true in real life or what you agree with. Only the passage counts.'
},
'ga-order': {
  spot: 'Four or five jumbled sentences; arrange them into a coherent paragraph.',
  trick: [
    'Find the **opener**: a sentence that introduces a topic and does not start with a pronoun (it, this, they, however, also).',
    'Find **mandatory pairs**: a pronoun or "this idea" must follow the sentence that names it; "however" follows the claim it contradicts; an example follows the general statement.',
    'Use the options: once you fix the first sentence and one pair, usually only one option survives.'
  ],
  ex: { q: R`P: This led to its ban. Q: DDT was once widely used. R: Later it was found to harm birds. S: It killed insects effectively.`, a: R`Opener Q (introduces DDT). S (what it did) → R (later discovery) → P ("this led to the ban") → **QSRP**.` },
  trap: 'Starting with a sentence that begins with "This" or "However". It can never be first.'
},
'ga-di': {
  spot: 'A table, bar chart, pie chart, line graph or contour map, followed by a ratio, percentage change or average question.',
  trick: [
    'Read the **units and the base** first: thousands or lakhs, percent of what, which year is the base year.',
    'Percentage change $= \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100$. Always divide by the **old** value.',
    'Pie chart: a sector of $x\\%$ has angle $3.6x°$. Compare sectors as ratios of percentages, so the total cancels.',
    'Approximate: round numbers to 2 significant figures and compare options. They are usually far enough apart.',
    'Contour maps: closer contour lines mean a steeper slope. Water flows from higher to lower contours, at right angles to them.'
  ],
  ex: { q: R`Sales rose from 240 to 300 units. Percentage increase?`, a: R`$\frac{300 - 240}{240} \times 100 = \frac{60}{240} \times 100 = \mathbf{25\%}$ (not $\frac{60}{300} = 20\%$).` },
  trap: 'Dividing by the new value, or mixing percentages of different totals.'
},
'ga-percent': {
  spot: 'Profit/loss, discount, successive changes, ratio of shares, mixtures, exchange rates.',
  trick: [
    '**Successive change** of $a\\%$ then $b\\%$: net $= a + b + \\frac{ab}{100}$ (use negatives for decreases). +20% then −20% gives $-4\\%$.',
    '**Multiplying factors**: increase by 25% = ×1.25 = ×5/4. Decrease by 20% = ×0.8 = ×4/5. Chain them instead of computing step by step.',
    'Profit % is on **cost price**; discount % is on **marked price**. If $SP = 1.2\\,CP$ and $SP = 0.9\\,MP$, then $MP = \\frac{4}{3}CP$.',
    'Ratios: if $A : B = 2 : 3$ and $B : C = 4 : 5$, scale B to the LCM: $8 : 12 : 15$.',
    'Mixture/alligation: mean price $m$ from prices $c_1 < m < c_2$ → quantities in ratio $(c_2 - m) : (m - c_1)$.'
  ],
  ex: { q: R`A price is raised by 25% and then reduced by 20%. Net change?`, a: R`$1.25 \times 0.8 = 1.00$ → **no change**. Check: $25 - 20 - \frac{25 \cdot 20}{100} = 0$.` },
  trap: 'Adding percentages directly (+25 − 20 = +5%). Successive changes multiply.'
},
'ga-prob': {
  spot: 'Coins, dice, cards, balls from a bag, "at least one", conditional probability.',
  trick: [
    '"At least one" → $1 - P(\\text{none})$. For $n$ independent tries with success $p$: $1 - (1-p)^n$.',
    'Two dice: 36 outcomes. Sum $s$ has $6 - |s - 7|$ ways (sum 7 → 6 ways, sum 2 or 12 → 1 way).',
    'Without replacement, multiply step by step: $P(\\text{2 red from 5R, 3B}) = \\frac{5}{8} \\cdot \\frac{4}{7} = \\frac{5}{14}$, or use $\\frac{\\binom{5}{2}}{\\binom{8}{2}}$.',
    'Binomial: $P(X = k) = \\binom{n}{k}p^k(1-p)^{n-k}$. Exactly 2 heads in 4 tosses $= \\frac{6}{16} = \\frac38$.',
    'Bayes: draw a **tree** with numbers out of 1000 people instead of the formula.'
  ],
  ex: { q: R`A fair coin is tossed 5 times. P(at least one head)?`, a: R`$1 - \left(\frac12\right)^5 = 1 - \frac{1}{32} = \mathbf{\frac{31}{32}}$.` },
  trap: 'Adding probabilities of overlapping events, or treating "without replacement" draws as independent.'
},
'ga-count': {
  spot: '"In how many ways", digits with conditions, arrangements of letters, selections, tournaments.',
  trick: [
    'Order matters → permutation $^nP_r = \\frac{n!}{(n-r)!}$. Order does not matter → combination $\\binom{n}{r}$.',
    'Letters with repeats: $\\frac{n!}{a!\\,b!\\cdots}$. "BANANA" $= \\frac{6!}{3!\\,2!} = 60$.',
    'Fill **restricted places first** (first digit non-zero, last digit even), then the rest.',
    '"Together" → glue them into one block, then multiply by the internal arrangements. "Not together" = total − together.',
    'Knock-out tournament with $n$ players needs $n - 1$ matches (each match eliminates one). Round robin needs $\\binom{n}{2}$.',
    'Circular arrangements of $n$ people: $(n-1)!$.'
  ],
  ex: { q: R`How many 3-digit even numbers have all digits distinct?`, a: R`Last digit 0: $9 \times 8 = 72$. Last digit 2/4/6/8: first digit has 8 choices (not 0, not the last), middle 8 → $4 \times 8 \times 8 = 256$. Total $\mathbf{328}$.` },
  trap: 'Forgetting that 0 cannot be the leading digit, which is why the "last digit 0" case is split off.'
},
'ga-series': {
  spot: '"Find the next term", missing number, letter series, or a sum of an AP/GP.',
  trick: [
    'Take **differences**. Constant → AP. Differences in an AP → quadratic. Constant **ratio** → GP.',
    'If differences grow fast, check squares/cubes ($n^2 \\pm 1$, $n^3$), primes, or ×2 + 1 type rules.',
    'Alternating series: split odd and even positions into two separate series.',
    'Letters: convert to numbers (A=1 … Z=26). EJOTY = 5, 10, 15, 20, 25.',
    'Sums: AP $S = \\frac{n}{2}(\\text{first} + \\text{last})$. GP $S = a\\frac{r^n - 1}{r - 1}$. Telescoping: write $\\frac{1}{k(k+1)} = \\frac1k - \\frac{1}{k+1}$.'
  ],
  ex: { q: R`2, 6, 12, 20, 30, ?`, a: R`Differences 4, 6, 8, 10 → next difference 12 → **42**. (It is $n(n+1)$.)` },
  trap: 'Stopping at the first rule that fits two terms. Check it on every term.'
},
'ga-numbers': {
  spot: 'Divisibility, primes, LCM/HCF, remainders, number bases, digits.',
  trick: [
    'Divisibility: 3 or 9 → digit sum; 4 → last two digits; 8 → last three; 11 → alternating digit sum.',
    'LCM × HCF = product (for two numbers). "Bells ring together again" → LCM. "Largest equal pieces" → HCF.',
    'Remainders: work with remainders only. $2^{10} = 1024 \\equiv 1 \\pmod{11}$, so $2^{100} \\equiv 1$.',
    'Number of divisors of $p^a q^b$ is $(a+1)(b+1)$.',
    'Base $b$ to decimal: $\\sum d_i b^i$. A number $N$ has $\\lfloor \\log_{10} N \\rfloor + 1$ digits.'
  ],
  ex: { q: R`How many divisors does 72 have?`, a: R`$72 = 2^3 \cdot 3^2$ → $(3+1)(2+1) = \mathbf{12}$.` },
  trap: 'Forgetting 1 and the number itself when counting divisors.'
},
'ga-algebra': {
  spot: 'Logs, exponents, equations, |x|, functions, max/min of an expression.',
  trick: [
    'Logs: $\\log(ab) = \\log a + \\log b$, $\\log a^n = n\\log a$, $\\log_a b = \\frac{\\log b}{\\log a}$, $a^{\\log_a x} = x$.',
    'Exponents: write everything as powers of one base. $8^x = 4^{x+1}$ → $3x = 2x + 2$ → $x = 2$.',
    '**Plug in the options**: in an MCQ, testing each option is often faster than solving.',
    '$|x - a| + |x - b|$ is smallest ($= |a - b|$) for any $x$ between $a$ and $b$. The sum of distances to several points is smallest at their **median**.',
    'AM ≥ GM: for positive numbers with a fixed sum, the product is largest when they are equal. $x + \\frac1x \\ge 2$.'
  ],
  ex: { q: R`If $\log_2 x + \log_2 (x - 2) = 3$, find $x$.`, a: R`$x(x-2) = 8$ → $x^2 - 2x - 8 = 0$ → $x = 4$ or $-2$. Logs need $x > 2$ → $\mathbf{x = 4}$.` },
  trap: 'Keeping a root that makes a log argument negative or zero.'
},
'ga-speed': {
  spot: 'Trains, boats, average speed, pipes and cisterns, work done by several people, clock angles.',
  trick: [
    'Average speed for equal **distances** at $u$ and $v$: $\\frac{2uv}{u + v}$ (harmonic mean), not $\\frac{u+v}{2}$.',
    'Relative speed: same direction subtract, opposite directions add. Crossing a train adds both lengths.',
    'Work: convert to **rates**. A does it in $a$ days → $\\frac1a$ per day. Together: $\\frac1a + \\frac1b$. Or use LCM total units.',
    'Clock angle: $|30H - 5.5M|$ degrees. Hands coincide every $\\frac{720}{11}$ minutes.'
  ],
  ex: { q: R`A can finish a job in 10 days and B in 15. Together?`, a: R`Rates $\frac{1}{10} + \frac{1}{15} = \frac{5}{30} = \frac16$ → **6 days**. (LCM trick: 30 units; A does 3, B does 2 per day, so 5 per day → 6 days.)` },
  trap: 'Averaging speeds arithmetically when equal distances (not equal times) are covered.'
},
'ga-avg': {
  spot: 'Mean/median/mode, a value added or removed from a group, Venn diagrams.',
  trick: [
    'Work with **totals**: sum = average × count. New average after adding $x$: $\\frac{\\text{sum} + x}{n + 1}$.',
    'Median: sort first. For even $n$, average the two middle values.',
    'Two sets: $|A \\cup B| = |A| + |B| - |A \\cap B|$. Three sets: add pairwise overlaps back via inclusion–exclusion, or fill a Venn diagram from the centre outwards.',
    'Weighted average lies between the group averages, closer to the larger group.'
  ],
  ex: { q: R`The average of 5 numbers is 20. One number is removed and the average becomes 18. The removed number?`, a: R`Totals: $100 - 4 \times 18 = 100 - 72 = \mathbf{28}$.` },
  trap: 'Forgetting to sort the data before taking the median.'
},
'ga-geo': {
  spot: 'Areas, perimeters, angles, circles, triangles, coordinates, cubes and spheres.',
  trick: [
    'Similar figures: lengths scale by $k$ → areas by $k^2$, volumes by $k^3$.',
    'Triangle: area $= \\frac12 ab \\sin C$. Right triangles to remember: 3-4-5, 5-12-13, 8-15-17.',
    'Circle: an angle in a semicircle is $90°$. Chord at distance $d$ from the centre: half-length $\\sqrt{r^2 - d^2}$.',
    'Cube of side $a$: face diagonal $a\\sqrt2$, space diagonal $a\\sqrt3$. Sphere: $V = \\frac43\\pi r^3$, surface $4\\pi r^2$.',
    'Draw the figure to scale and estimate. Options are often far apart.'
  ],
  ex: { q: R`Each side of a square is increased by 10%. Area increases by?`, a: R`$1.1^2 = 1.21$ → **21%**.` },
  trap: 'Scaling area linearly with length.'
},
'ga-arrange': {
  spot: 'People in a row or round a table, floors of a building, days of the week, ordered by height or age.',
  trick: [
    'Draw the slots first (a line, or a circle with numbered seats). Fill **definite** clues first (X is at the end, Y is third).',
    'For "next to" clues, write the pair as a block; for "not next to", cross out positions.',
    'When stuck, branch into two cases and kill one with the remaining clues.',
    'Round tables: fix one person to remove rotations. "Left of" depends on facing the centre or facing out — read carefully.'
  ],
  ex: { q: R`A, B, C, D sit in a row. B is to the immediate right of A. C is at the left end. D is not next to C. Order from left?`, a: R`Block AB, and C in seat 1. The remaining seats 2–4 hold AB and D: either D A B (D next to C ✗) or A B D ✓ → **C A B D**.` },
  trap: 'Confusing left/right when people face the centre of a round table.'
},
'ga-deduce': {
  spot: 'Syllogisms (all/some/no), truth-tellers and liars, blood relations, coding–decoding, directions, mislabelled boxes, data sufficiency.',
  trick: [
    'Syllogisms: draw the **smallest** Venn diagram that satisfies the statements. A conclusion follows only if it holds in **every** possible diagram.',
    '"All A are B" does not give "All B are A". "Some A are B" ⇔ "Some B are A". "No A is B" ⇔ "No B is A".',
    'Truth/liar: assume one person is truthful and follow the consequences; a contradiction kills that case.',
    'Blood relations: draw a family tree with + (male) and − (female) signs and generation levels.',
    'Directions: sketch on axes; the shortest distance is Pythagoras on the net east-west and north-south displacements.'
  ],
  ex: { q: R`All pens are books. Some books are bags. Does "Some pens are bags" follow?`, a: R`No: the bag part of "books" can lie outside the pen region. It is possible, not certain → **does not follow**.` },
  trap: 'Using common sense ("pens are not bags") instead of what the statements force.'
},
'ga-spatial': {
  spot: 'Paper folding and punching, cube nets and dice, mirror images, rotations, counting rectangles/triangles, pieces that form a shape.',
  trick: [
    'Paper folding: **unfold in reverse order**. Each unfold mirrors the holes across that fold line, doubling them.',
    'Cube nets: in a net, faces separated by exactly one face in a straight line are **opposite**. Opposite faces never touch.',
    'Dice: if two views share one face, the faces in the same rotational order are adjacent; the remaining pair is opposite.',
    'Mirror image: left–right flips, top–bottom stays. Water image: top–bottom flips.',
    'Count rectangles in an $m \\times n$ grid: $\\binom{m+1}{2}\\binom{n+1}{2}$. Squares in $n \\times n$: $\\sum k^2$.',
    'Rotation: track one distinctive corner or mark, not the whole shape.'
  ],
  ex: { q: R`How many rectangles are in a $2 \times 3$ grid of unit squares?`, a: R`Choose 2 of 3 horizontal lines and 2 of 4 vertical lines: $\binom32\binom42 = 3 \times 6 = \mathbf{18}$.` },
  trap: 'Unfolding in the forward order, or forgetting the holes double at every fold.'
},
'ga-se': {
  spot: 'Older CS papers (before 2016): cyclomatic complexity, COCOMO, coupling/cohesion, testing coverage. Software engineering is **not** in the current syllabus.',
  trick: [
    'Cyclomatic complexity $= E - N + 2P$ = (number of decision points) + 1.',
    'Best design: **high cohesion, low coupling**. Coupling from worst to best: content, common, control, stamp, data.',
    'Basic COCOMO: effort $= a \\cdot (\\text{KLOC})^b$; time $= c \\cdot (\\text{effort})^d$.'
  ],
  ex: { q: R`A function has 3 if-statements and 1 while loop. Cyclomatic complexity?`, a: R`4 decisions + 1 = **5**.` },
  trap: 'Spending revision time here: skip unless you have covered everything else.'
}

}; })());
