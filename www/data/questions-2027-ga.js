/* GATE 2027 predicted paper — General Aptitude (Q1–10), shared by the CS and DA predicted papers.
   Original questions written for GateMentor in the style of recent papers; not official questions. */
window.GM = window.GM || {};
(GM.questions = GM.questions || []).push(...(() => { const R = String.raw; const P = ['CS', 'DA']; const M = { source: 'practice', mock: 'gate2027' }; return [

{ id: 'p27-ga-01', qno: 1, papers: P, subject: 'ga', topic: 'Verbal Aptitude: articles', type: 'MCQ', marks: 1, ...M,
  q: R`She is ____ honest officer and ____ asset to ____ department.`,
  options: ['a, an, the', 'an, an, the', 'an, a, the', 'a, a, a'],
  answer: 'B',
  hints: ['"an" goes before a vowel **sound**, not a vowel letter.', '"honest" starts with a silent h; "asset" starts with a vowel sound; the department is a specific one.'],
  sol: R`"honest" is pronounced "onest" → **an** honest officer. "asset" begins with a vowel sound → **an** asset. A particular department → **the** department → **(B)**.` },

{ id: 'p27-ga-02', qno: 2, papers: P, subject: 'ga', topic: 'Verbal Aptitude: analogy', type: 'MCQ', marks: 1, ...M,
  q: R`Pen : Writer :: Scalpel : ____`,
  options: ['Patient', 'Surgeon', 'Hospital', 'Blade'],
  answer: 'B',
  hints: ['Make a bridge sentence for the first pair.', '"A pen is the tool used by a writer."'],
  sol: R`Bridge: "a pen is the tool of a writer". A scalpel is the tool of a **surgeon** → **(B)**. Blade is a part of a scalpel, not its user.` },

{ id: 'p27-ga-03', qno: 3, papers: P, subject: 'ga', topic: 'Quantitative Aptitude: percentages', type: 'MCQ', marks: 1, ...M,
  q: R`A shop raises the price of an item by 20% and later offers a 20% discount on the raised price. Compared with the original price, the final price is`,
  options: ['the same', '4% less', '4% more', '2% less'],
  answer: 'B',
  hints: ['Successive changes multiply.', 'Multiply 1.2 by 0.8.'],
  sol: R`$1.2 \times 0.8 = 0.96$, so the final price is **4% less** → **(B)**. (Shortcut: $20 - 20 - \frac{20 \times 20}{100} = -4$.)` },

{ id: 'p27-ga-04', qno: 4, papers: P, subject: 'ga', topic: 'Quantitative Aptitude: number series', type: 'NAT', marks: 1, ...M,
  q: R`The next term of the series 3, 7, 15, 31, 63, ____ is ________.`,
  answer: [127, 127],
  hints: ['Look at how each term relates to the one before it.', 'Try "double it and add something".'],
  sol: R`Each term is $2 \times (\text{previous}) + 1$: $63 \times 2 + 1 = \mathbf{127}$. (The terms are $2^n - 1$.)` },

{ id: 'p27-ga-05', qno: 5, papers: P, subject: 'ga', topic: 'Spatial Aptitude: counting squares', type: 'NAT', marks: 1, ...M,
  q: R`A $4 \times 4$ grid is made of 16 unit squares. The total number of squares of all sizes in the grid is ________.`,
  answer: [30, 30],
  hints: [R`Count $1 \times 1$, $2 \times 2$, $3 \times 3$ and $4 \times 4$ squares separately.`, R`A $k \times k$ square can be placed in $(5 - k)^2$ positions.`],
  sol: R`$4^2 + 3^2 + 2^2 + 1^2 = 16 + 9 + 4 + 1 = \mathbf{30}$.` },

{ id: 'p27-ga-06', qno: 6, papers: P, subject: 'ga', topic: 'Quantitative Aptitude: probability', type: 'MCQ', marks: 2, ...M,
  q: R`Two fair dice are thrown. The probability that the sum of the numbers shown is a prime number is`,
  options: [R`$\frac{5}{12}$`, R`$\frac{1}{3}$`, R`$\frac{7}{18}$`, R`$\frac{1}{2}$`],
  answer: 'A',
  hints: ['The possible prime sums are 2, 3, 5, 7 and 11.', 'Sum $s$ can be made in $6 - |s - 7|$ ways.'],
  sol: R`Ways: sum 2 → 1, 3 → 2, 5 → 4, 7 → 6, 11 → 2. Total $15$ of $36$, so $\frac{15}{36} = \frac{5}{12}$ → **(A)**.` },

{ id: 'p27-ga-07', qno: 7, papers: P, subject: 'ga', topic: 'Quantitative Aptitude: work and time', type: 'NAT', marks: 2, ...M,
  q: R`A and B together can finish a job in 12 days, B and C together in 15 days, and A and C together in 20 days. Working together, A, B and C can finish the job in ________ days.`,
  answer: [10, 10],
  hints: ['Convert each statement to a work rate per day and add all three.', 'Each person is counted twice in the sum.'],
  sol: R`$\frac{1}{12} + \frac{1}{15} + \frac{1}{20} = \frac{5 + 4 + 3}{60} = \frac{1}{5}$. This is $2(a + b + c)$, so $a + b + c = \frac{1}{10}$ → **10 days**.` },

{ id: 'p27-ga-08', qno: 8, papers: P, subject: 'ga', topic: 'Verbal Aptitude: inference', type: 'MCQ', marks: 2, ...M,
  q: R`"Solar panels generate electricity only when sunlight falls on them, while the demand for electricity in many cities peaks in the evening. Without storage, a grid that depends heavily on solar power must therefore draw on other sources after sunset."

Which one of the following can be inferred from the passage?`,
  options: ['Solar power is cheaper than other sources of electricity.', 'A grid that relies only on solar panels, with no storage, cannot meet evening demand from solar power alone.', 'Electricity demand in cities is lowest at noon.', 'Storage technology is too expensive to be practical.'],
  answer: 'B',
  hints: ['An inference must follow from the passage alone. Reject options that bring in new facts.', 'Which option just combines "no sunlight in the evening" with "no storage"?'],
  sol: R`The passage says solar output stops after sunset and, without storage, other sources are needed then. So solar alone (no storage) cannot meet evening demand → **(B)**. Cost (A, D) and the time of lowest demand (C) are never discussed.` },

{ id: 'p27-ga-09', qno: 9, papers: P, subject: 'ga', topic: 'Analytical Aptitude: seating arrangement', type: 'MCQ', marks: 2, ...M,
  q: R`Five people P, Q, R, S and T sit in a row facing north. R sits in the middle seat. P sits immediately to the left of R. Q sits at one of the two ends. S sits immediately to the left of T.

Who sits second from the right end?`,
  options: ['P', 'S', 'T', 'Q'],
  answer: 'B',
  hints: ['Number the seats 1 to 5 from left to right and place R and P first.', 'S and T must be a block "S T" in the remaining seats.'],
  sol: R`R is in seat 3 and P in seat 2. Seats 1, 4, 5 remain. "S T" must be adjacent, so S = 4, T = 5, and Q = 1 (an end ✓). Order: Q P R S T. Second from the right is **S** → **(B)**.` },

{ id: 'p27-ga-10', qno: 10, papers: P, subject: 'ga', topic: 'Data Interpretation: tables', type: 'MCQ', marks: 2, ...M,
  q: R`Annual sales of a company (in ₹ crore) were: 2022: 80, 2023: 100, 2024: 130, 2025: 156.

In which year was the percentage growth over the previous year the highest?`,
  options: ['2023', '2024', '2025', 'The growth was the same in all three years'],
  answer: 'B',
  hints: ['Percentage growth = (new − old) ÷ old × 100.', 'Always divide by the earlier year\'s value.'],
  sol: R`2023: $\frac{20}{80} = 25\%$. 2024: $\frac{30}{100} = 30\%$. 2025: $\frac{26}{130} = 20\%$. Highest in **2024** → **(B)**.` }

]; })());
