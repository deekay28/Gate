/* General Aptitude — common to CS and DA.
   Format: type MCQ (answer 'A'..'D'), MSQ (answer ['A','C']), NAT (answer [low, high]).
   source: 'practice' = original GATE-style question; 'pyq' = previous-year question (add year + paper). */
window.GM = window.GM || {};
(GM.questions = GM.questions || []).push(...(() => { const R = String.raw; return [
{ id: 'ga-001', papers: ['CS','DA'], subject: 'ga', topic: 'Verbal Aptitude', type: 'MCQ', marks: 1, source: 'practice',
  q: R`The committee's report was so ________ that not even its harshest critics could point out a single flaw.`,
  options: ['impeccable', 'impeachable', 'implacable', 'impregnable'], answer: 'A',
  hints: ['The blank must mean "without flaw".', 'Implacable = cannot be pacified; impregnable = cannot be captured; impeachable = can be accused.'],
  sol: R`**impeccable** means faultless — exactly what "not a single flaw" describes. The other words are look-alikes with unrelated meanings.` },

{ id: 'ga-002', papers: ['CS','DA'], subject: 'ga', topic: 'Quantitative Aptitude', type: 'NAT', marks: 1, source: 'practice',
  q: R`A train 150 m long passes a pole in 15 seconds. How many seconds will it take to completely pass a platform 250 m long?`,
  answer: [40, 40],
  hints: ['First find the speed of the train from the pole crossing.', 'To clear a platform the train covers its own length + platform length.'],
  sol: R`Speed $= 150/15 = 10$ m/s. Distance to clear the platform $= 150 + 250 = 400$ m. Time $= 400/10 = \mathbf{40}$ s.` },

{ id: 'ga-003', papers: ['CS','DA'], subject: 'ga', topic: 'Analytical Aptitude', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Statements: All pens are books. Some books are tables.
Conclusions: (I) Some pens are tables. (II) Some tables are books.
Which conclusion(s) logically follow?`,
  options: ['Only I', 'Only II', 'Both I and II', 'Neither I nor II'], answer: 'B',
  hints: ['Draw a Venn diagram where the "books" that are tables need not overlap the pens.', '"Some A are B" always implies "Some B are A".'],
  sol: R`The tables that are books could be entirely outside the pen region, so (I) is not certain. "Some books are tables" converts to "Some tables are books", so (II) follows. Answer: **Only II**.` },

{ id: 'ga-004', papers: ['CS','DA'], subject: 'ga', topic: 'Quantitative Aptitude', type: 'NAT', marks: 1, source: 'practice',
  q: R`The average of five consecutive odd numbers is 27. What is the largest of these numbers?`,
  answer: [31, 31],
  hints: ['For consecutive numbers with equal gaps, the average is the middle number.', 'The middle one is 27; step by 2 twice.'],
  sol: R`Numbers are $23, 25, 27, 29, 31$. The largest is **31**.` },

{ id: 'ga-005', papers: ['CS','DA'], subject: 'ga', topic: 'Quantitative Aptitude', type: 'MCQ', marks: 1, source: 'practice',
  q: R`If $A : B = 2 : 3$ and $B : C = 4 : 5$, then $A : C$ is`,
  options: ['8 : 15', '2 : 5', '6 : 5', '10 : 12'], answer: 'A',
  hints: ['Make the B terms equal in both ratios.', 'Use LCM(3, 4) = 12 for B.'],
  sol: R`$A:B = 8:12$ and $B:C = 12:15$, so $A:C = \mathbf{8:15}$.` },

{ id: 'ga-006', papers: ['CS','DA'], subject: 'ga', topic: 'Quantitative Aptitude', type: 'NAT', marks: 2, source: 'practice',
  q: R`A can finish a job in 12 days and B can finish it in 18 days. Working together, in how many days will they finish it? (answer up to one decimal place)`,
  answer: [7.2, 7.2],
  hints: ['Add the work rates (job per day).', '1/12 + 1/18 = ?'],
  sol: R`Rate $= \frac{1}{12} + \frac{1}{18} = \frac{3+2}{36} = \frac{5}{36}$ job/day. Time $= 36/5 = \mathbf{7.2}$ days.` },

{ id: 'ga-007', papers: ['CS','DA'], subject: 'ga', topic: 'Quantitative Aptitude', type: 'NAT', marks: 2, source: 'practice',
  q: R`The price of sugar increases by 25%. By what percentage must a family reduce its consumption so that its expenditure on sugar stays the same?`,
  answer: [20, 20],
  hints: ['Expenditure = price × quantity must be constant.', 'New quantity = 1 / 1.25 of the old one.'],
  sol: R`Quantity must become $\frac{1}{1.25} = 0.8$ of the original, i.e. a reduction of **20%**. (Shortcut: $\frac{r}{100 + r} \times 100 = \frac{25}{125}\times 100$.)` },

{ id: 'ga-008', papers: ['CS','DA'], subject: 'ga', topic: 'Quantitative Aptitude', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Two fair dice are thrown. The probability that the sum of the numbers shown is 8 is`,
  options: ['1/6', '5/36', '1/9', '7/36'], answer: 'B',
  hints: ['There are 36 equally likely outcomes.', 'List pairs (a, b) with a + b = 8.'],
  sol: R`Pairs: (2,6), (3,5), (4,4), (5,3), (6,2) — 5 outcomes. Probability $= \mathbf{5/36}$.` },

{ id: 'ga-009', papers: ['CS','DA'], subject: 'ga', topic: 'Spatial Aptitude', type: 'NAT', marks: 2, source: 'practice',
  q: R`A cube painted on all six faces is cut into 27 identical smaller cubes. How many of the small cubes have paint on exactly two faces?`,
  answer: [12, 12],
  hints: ['Cubes with exactly two painted faces lie on the edges of the big cube, but not at corners.', 'A cube has 12 edges; each edge has (n − 2) such cubes for an n×n×n cut.'],
  sol: R`Here $n = 3$, so each of the 12 edges has $3 - 2 = 1$ such cube: **12** cubes.` },

{ id: 'ga-010', papers: ['CS','DA'], subject: 'ga', topic: 'Analytical Aptitude', type: 'NAT', marks: 1, source: 'practice',
  q: R`Find the next term: 2, 6, 12, 20, 30, ___`,
  answer: [42, 42],
  hints: ['Look at the differences between consecutive terms.', 'The terms are n(n + 1).'],
  sol: R`Differences are 4, 6, 8, 10, so the next difference is 12 and the next term is $30 + 12 = \mathbf{42}$ $(= 6 \times 7)$.` },

{ id: 'ga-011', papers: ['CS','DA'], subject: 'ga', topic: 'Quantitative Aptitude', type: 'NAT', marks: 2, source: 'practice',
  q: R`What is the smaller angle (in degrees) between the hour hand and the minute hand of a clock at 3:40?`,
  answer: [130, 130],
  hints: ['Hour hand moves 0.5° per minute; minute hand moves 6° per minute.', 'Angle = |30H − 5.5M|.'],
  sol: R`$|30 \times 3 - 5.5 \times 40| = |90 - 220| = \mathbf{130^\circ}$ (less than 180°, so it is the smaller angle).` },

{ id: 'ga-012', papers: ['CS','DA'], subject: 'ga', topic: 'Verbal Aptitude', type: 'MCQ', marks: 1, source: 'practice',
  q: R`Choose the grammatically correct sentence.`,
  options: ['Neither the manager nor the employees was present.', 'Neither the manager nor the employees were present.', 'Neither the manager or the employees were present.', 'Neither the manager nor the employees is present.'],
  answer: 'B',
  hints: ['"Neither" pairs with "nor".', 'With neither…nor, the verb agrees with the nearer subject.'],
  sol: R`The nearer subject "employees" is plural, so the verb is "were": **Neither the manager nor the employees were present.**` }
]; })());
