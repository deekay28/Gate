// Validates every question / flashcard: ids, subjects, types, answers, hints. Run: npm run validate
import { loadGM } from './load-data.mjs';
const GM = loadGM();
const errs = [];
const subjects = {};
for (const [code, p] of Object.entries(GM.papers)) for (const s of p.subjects) (subjects[s.id] ||= new Set()).add(code);
const ids = new Set();
const L = ['A', 'B', 'C', 'D'];
for (const q of GM.questions) {
  const e = (m) => errs.push(`${q.id}: ${m}`);
  if (ids.has(q.id)) e('duplicate id'); ids.add(q.id);
  if (!subjects[q.subject]) e(`unknown subject ${q.subject}`);
  for (const p of q.papers || []) if (!subjects[q.subject]?.has(p)) e(`subject ${q.subject} not in paper ${p}`);
  if (![1, 2].includes(q.marks)) e('marks must be 1 or 2');
  if (!['practice', 'pyq'].includes(q.source)) e('source must be practice|pyq');
  if (q.source === 'pyq' && !(q.year >= 2000)) e('pyq needs year');
  if (!q.q && !(q.imgs && q.imgs.length)) e('missing question text');
  if (!q.sol) e('missing solution');
  if (!Array.isArray(q.hints) || q.hints.length < 1) e('needs at least one hint');
  if (q.answer === 'MTA') { if (q.type !== 'NAT' && q.options?.length !== 4) e('MTA MCQ needs 4 options'); }
  else if (q.type === 'MCQ') { if (q.options?.length !== 4 || !L.includes(q.answer)) e('MCQ needs 4 options and answer A-D'); }
  else if (q.type === 'MSQ') { if (q.options?.length !== 4 || !Array.isArray(q.answer) || !q.answer.length || q.answer.some((a) => !L.includes(a))) e('MSQ needs 4 options and answer array'); }
  else if (q.type === 'NAT') { if (!Array.isArray(q.answer) || q.answer.length !== 2 || !(q.answer[0] <= q.answer[1])) e('NAT answer must be [low, high]'); }
  else e(`bad type ${q.type}`);
  if (q.answerAlt && (!Array.isArray(q.answerAlt) || q.answerAlt.some((a) => q.type === 'NAT' ? !(Array.isArray(a) && a.length === 2) : q.type === 'MSQ' ? !Array.isArray(a) : !L.includes(a)))) e('bad answerAlt');
}
for (const c of GM.flashcards || []) { if (!subjects[c.subject]) errs.push(`card ${c.id}: unknown subject`); if (ids.has(c.id)) errs.push(`dup id ${c.id}`); ids.add(c.id); }
const count = {};
for (const q of GM.questions) for (const p of q.papers) { count[p] ||= { total: 0, pyq: 0 }; count[p].total++; if (q.source === 'pyq') count[p].pyq++; }
console.log('Questions per paper:', JSON.stringify(count), '| flashcards:', (GM.flashcards || []).length);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('All data valid ✔');
