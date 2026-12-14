/* GateMentor — single-page app (no framework). All progress is kept in localStorage on the device. */
(() => {
  'use strict';

  /* ================= state ================= */
  const KEY = 'gatementor.v1';
  const defaults = () => ({
    paper: 'CS',
    attempts: {},        // qid -> { ok: bool, n: tries, ts }
    bookmarks: [],
    syl: {},             // `${paper}:${subject}:${idx}` -> true
    flash: {},           // cardId -> box (0..4)
    study: { sessions: [], running: null },  // sessions: { p, s, start, end }
    tests: [],           // finished test results
    activeTest: null
  });
  let S;
  try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = defaults(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn('could not save progress', e); } };

  /* ================= helpers ================= */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const view = $('#view');
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const inline = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const fmt = (t) => String(t ?? '').split(/~~~\n?/).map((p, i) => (i % 2 ? `<pre class="code">${esc(p.replace(/\n$/, ''))}</pre>` : inline(p))).join('');
  const math = (el = view) => {
    if (window.renderMathInElement) {
      try { renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) { console.warn(e); }
    }
  };
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const L = ['A', 'B', 'C', 'D'];
  const fmtDur = (ms) => { const m = Math.round(ms / 60000); return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${m % 60}m`; };
  const clock = (sec) => { sec = Math.max(0, Math.floor(sec)); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); };
  const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const ask = (msg, okText = 'OK') => new Promise((res) => {
    const d = document.createElement('div'); d.className = 'modal';
    d.innerHTML = `<div class="dlg" role="dialog" aria-modal="true"><p>${esc(msg)}</p><div class="row" style="justify-content:flex-end"><button class="btn" data-a="0">Cancel</button><button class="btn primary" data-a="1">${esc(okText)}</button></div></div>`;
    d.addEventListener('click', (e) => { const a = e.target.dataset?.a; if (a != null || e.target === d) { d.remove(); res(a === '1'); } });
    document.body.appendChild(d); d.querySelector('[data-a="1"]').focus();
  });
  const toast = (msg) => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); };
  const icon = (name) => ({
    bulb: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3z"/></svg>',
    test: '<svg viewBox="0 0 24 24"><path d="M9 4h6v3H9zM7 5H5v16h14V5h-2M8.5 13l2.5 2.5 4.5-5"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    cards: '<svg viewBox="0 0 24 24"><path d="M8 8h12v12H8zM4 16V4h12"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><path d="M12 7v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    archive: '<svg viewBox="0 0 24 24"><path d="M3 5h18v4H3zM5 9v11h14V9M10 13h4"/></svg>',
    bolt: '<svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    print: '<svg viewBox="0 0 24 24"><path d="M7 9V3h10v6M7 18H4v-8h16v8h-3M7 14h10v7H7z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>'
  }[name] || '');

  /* ================= data access ================= */
  const paper = () => GM.papers[S.paper];
  const subjects = () => paper().subjects;
  const subjName = (id) => { for (const p of Object.values(GM.papers)) { const s = p.subjects.find((x) => x.id === id); if (s) return s.name; } return id; };
  const allQ = () => GM.questions.filter((q) => q.papers.includes(S.paper));
  const qById = (id) => GM.questions.find((q) => q.id === id);
  const cards = () => (GM.flashcards || []).filter((c) => c.papers.includes(S.paper));

  const matches = (q, ans, resp) => {
    if (q.type === 'MCQ') return resp === ans;
    if (q.type === 'MSQ') return [...resp].sort().join() === [...ans].sort().join();
    const v = parseFloat(resp); if (Number.isNaN(v)) return false;
    return v >= ans[0] - 1e-9 && v <= ans[1] + 1e-9;
  };
  const isCorrect = (q, resp) => {
    if (resp == null || resp === '' || (Array.isArray(resp) && !resp.length)) return null;
    if (q.answer === 'MTA') return true; // official key: marks to all
    return [q.answer, ...(q.answerAlt || [])].some((a) => matches(q, a, resp)); // some official keys accept more than one answer
  };
  const oneAnswer = (q, a) => q.type === 'NAT' ? (a[0] === a[1] ? `${a[0]}` : `${a[0]} to ${a[1]}`) : (Array.isArray(a) ? a.join(', ') : a);
  const answerText = (q) => q.answer === 'MTA' ? 'Marks to all (question dropped in the official key)' : [q.answer, ...(q.answerAlt || [])].map((a) => oneAnswer(q, a)).join('  or  ');
  const respText = (q, r) => r == null || r === '' || (Array.isArray(r) && !r.length) ? '—' : Array.isArray(r) ? [...r].sort().join(', ') : String(r);
  const scoreOf = (q, resp) => { const ok = isCorrect(q, resp); if (ok === null) return 0; if (ok) return q.marks; return q.type === 'MCQ' ? -q.marks / 3 : 0; };

  /* ================= router ================= */
  const routes = {};
  let cleanup = null;
  function go() {
    if (cleanup) { cleanup(); cleanup = null; }
    const raw = location.hash.slice(1) || '/';
    const [path, qs] = raw.split('?');
    const parts = path.split('/').filter(Boolean);
    const params = Object.fromEntries(new URLSearchParams(qs || ''));
    const name = parts[0] || 'home';
    (routes[name] || routes.home)(parts.slice(1), params);
    document.body.classList.toggle('in-test', name === 'test' && !!S.activeTest);
    const tab = { home: 'home', practice: 'practice', q: 'practice', tests: 'tests', test: 'tests', result: 'tests', pyq: 'tests', syllabus: 'syllabus', cards: 'cards', timer: 'home', progress: 'home', patterns: 'patterns', print: 'home' }[name] || 'home';
    $$('.tabbar a').forEach((a) => a.classList.toggle('on', a.dataset.tab === tab));
    $$('.paper-switch button').forEach((b) => b.classList.toggle('on', b.dataset.paper === S.paper));
    math();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', go);
  $$('.paper-switch button').forEach((b) => b.addEventListener('click', () => { S.paper = b.dataset.paper; save(); go(); }));

  /* ================= HOME ================= */
  routes.home = () => {
    const qs = allQ();
    const att = qs.filter((q) => S.attempts[q.id]);
    const ok = att.filter((q) => S.attempts[q.id].ok).length;
    const sylPct = syllabusPct();
    const today = studyTotals(dayKey(Date.now())).total;
    const lastTest = S.tests.filter((t) => t.paper === S.paper).slice(-1)[0];
    view.innerHTML = `
      <section class="hero">
        <div class="row" style="margin-bottom:10px"><span class="chip navy">GATE ${S.paper}</span><span class="chip saffron">${esc(paper().name)}</span></div>
        <h1>Crack GATE,<span class="accent">one hint at a time.</span></h1>
        <p class="tag">M.Tech entrance prep made for how you actually learn</p>
      </section>
      <a class="hint-cta" href="#/practice">
        <span class="ico">${icon('bulb')}</span>
        <span><small>Stuck on a question?</small><strong>Hint first. Solution follows.</strong></span>
      </a>
      <div class="grid stats" style="margin-bottom:16px">
        <div class="stat"><b>${qs.length}</b><span>questions in ${S.paper}</span></div>
        <div class="stat"><b>${att.length ? Math.round((ok / att.length) * 100) + '%' : '—'}</b><span>your accuracy (${att.length} tried)</span></div>
        <div class="stat"><b>${sylPct}%</b><span>syllabus covered</span></div>
        <div class="stat"><b>${fmtDur(today)}</b><span>studied today</span></div>
      </div>
      <div class="features">
        ${feature('#/tests', 'test', 'Need exam practice?', 'Take timed GATE-pattern mock tests', lastTest ? `Last: ${lastTest.score.toFixed(2)}/${lastTest.max}` : '')}
        ${feature('#/tests', 'star', 'What could GATE 2027 ask?', `${predSets().length} predicted papers in IIT Madras style`, 'New')}
        ${feature('#/patterns', 'bolt', 'Which questions keep repeating?', 'Patterns & shortcut tricks from every past paper')}
        ${feature('#/pyq', 'archive', 'Want past papers?', 'Previous-year questions by year')}
        ${feature('#/syllabus', 'list', 'Lost in the syllabus?', 'Track every topic, with weightage')}
        ${feature('#/cards', 'cards', 'Forgetting formulas?', 'Quiz yourself with flashcards')}
        ${feature('#/timer', 'clock', 'Lost track of your time?', 'See study time by subject')}
        ${feature('#/progress', 'chart', 'How am I doing?', 'Accuracy by subject and test history')}
      </div>
      <div class="card">
        <h3>GATE exam pattern</h3>
        <ul class="small" style="padding-left:18px;margin:0">${GM.exam.pattern.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
      <p class="muted small" style="text-align:center">Free · works offline · your progress stays on this device</p>`;
  };
  const feature = (href, ic, q, a, extra = '') => `<a class="feature" href="${href}"><span class="ico">${icon(ic)}</span><span><small>${esc(q)}</small><strong>${esc(a)}</strong>${extra ? `<span class="chip ok" style="margin-top:4px">${esc(extra)}</span>` : ''}</span><span class="arrow">›</span></a>`;

  /* ================= PRACTICE LIST ================= */
  let practiceList = [];
  const FILTER_KEYS = ['subject', 'type', 'source', 'status', 'topic', 'paperset', 'pattern', 'mock'];
  function filterQs(f) {
    let qs = allQ();
    if (f.subject) qs = qs.filter((q) => q.subject === f.subject);
    if (f.topic) qs = qs.filter((q) => q.topic === f.topic);
    if (f.pattern) qs = qs.filter((q) => GM.patternOf(q) === f.pattern);
    if (f.type) qs = qs.filter((q) => q.type === f.type);
    if (f.paperset) qs = qs.filter((q) => q.source === 'pyq' && `${q.year}-${q.set || 1}` === f.paperset).sort((a, b) => a.qno - b.qno);
    if (f.mock) qs = qs.filter((q) => q.mock === 'gate2027' && String(q.set || 1) === String(f.mock)).sort((a, b) => a.qno - b.qno);
    if (f.source) qs = qs.filter((q) => q.source === f.source);
    if (f.status === 'new') qs = qs.filter((q) => !S.attempts[q.id]);
    if (f.status === 'wrong') qs = qs.filter((q) => S.attempts[q.id] && !S.attempts[q.id].ok);
    if (f.status === 'starred') qs = qs.filter((q) => S.bookmarks.includes(q.id));
    return qs;
  }
  const qsOf = (f) => new URLSearchParams(Object.entries(f).filter(([, v]) => v)).toString();
  routes.practice = (_, p) => {
    const f = Object.fromEntries(FILTER_KEYS.map((k) => [k, p[k] || '']));
    const qs = filterQs(f);
    practiceList = qs.map((q) => q.id);
    const topics = f.subject ? [...new Set(allQ().filter((q) => q.subject === f.subject).map((q) => q.topic))] : [];
    const sel = (name, opts, cur) => `<select data-f="${name}">${opts.map(([v, t]) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
    view.innerHTML = `
      <h2>Practice — GATE ${S.paper}</h2>
      <p class="muted small">Each question gives you Hint 1, then Hint 2, then the full solution. Try before you peek!</p>
      ${f.pattern && patternById(f.pattern) ? `<div class="trickbox row"><span><b>Pattern:</b> ${esc(patternById(f.pattern).name)}</span><span class="spacer"></span><a class="btn sm" href="#/patterns?open=${f.pattern}">See the trick</a><a class="btn sm ghost" href="#/practice?${new URLSearchParams(Object.entries({ ...f, pattern: '' }).filter(([, v]) => v))}">Clear</a></div>` : ''}
      <div class="filters">
        ${sel('subject', [['', 'All subjects'], ...subjects().map((s) => [s.id, s.name])], f.subject)}
        ${topics.length ? sel('topic', [['', 'All topics'], ...topics.map((t) => [t, t])], f.topic) : ''}
        ${sel('type', [['', 'All types'], ['MCQ', 'MCQ'], ['MSQ', 'MSQ'], ['NAT', 'NAT']], f.type)}
        ${sel('source', [['', 'Practice + PYQ'], ['practice', 'GATE-style practice'], ['pyq', 'Previous-year (PYQ)']], f.source)}
        ${sel('status', [['', 'Any status'], ['new', 'Not attempted'], ['wrong', 'Got wrong'], ['starred', 'Bookmarked ★']], f.status)}
      </div>
      <div class="row" style="margin-bottom:12px">
        <span class="muted small">${qs.length} question${qs.length === 1 ? '' : 's'}</span><span class="spacer"></span>
        ${qs.length ? `<a class="btn sm" href="#/print?${qsOf(f)}">${icon('print')} Print</a><a class="btn sm accent" href="#/q/${shuffle(practiceList)[0]}">Random question</a><a class="btn sm primary" href="#/q/${practiceList[0]}">Start</a>` : ''}
      </div>
      <div class="qlist">${qs.map((q) => {
        const a = S.attempts[q.id];
        return `<a class="qitem" href="#/q/${q.id}"><span class="dot ${a ? (a.ok ? 'ok' : 'bad') : ''}"></span>
          <span class="t"><span class="small muted">${esc(subjName(q.subject))} · ${esc(q.topic)}</span><br>${esc(qPlain(q))}</span>
          <span class="chip">${q.type}</span><span class="chip">${q.marks}m</span>${q.source === 'pyq' ? `<span class="chip saffron">${q.year}·S${q.set || 1}·${q.label ? q.label.replace(' Q.', ' Q') : 'Q' + q.qno}</span>` : ''}</a>`;
      }).join('') || '<div class="empty">No questions match these filters.</div>'}</div>`;
    $$('select[data-f]').forEach((s) => s.addEventListener('change', () => {
      const n = { ...f, [s.dataset.f]: s.value }; if (s.dataset.f === 'subject') { n.topic = ''; n.pattern = ''; }
      location.hash = '#/practice?' + new URLSearchParams(Object.entries(n).filter(([, v]) => v)).toString();
    }));
  };
  const plain = (t) => String(t).split('~~~')[0].replace(/\$([^$]*)\$/g, '$1').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '').replace(/\*\*/g, '').slice(0, 140);

  /* ================= SINGLE QUESTION (hint ladder) ================= */
  routes.q = ([id]) => {
    const q = qById(id);
    if (!q) { view.innerHTML = '<div class="empty">Question not found.</div>'; return; }
    if (!practiceList.includes(id)) practiceList = allQ().map((x) => x.id);
    const idx = practiceList.indexOf(id);
    const st = { resp: q.type === 'MSQ' ? [] : '', hint: 0, checked: false, showSol: false, trick: false };
    const pid = GM.patternOf ? GM.patternOf(q) : null;
    const hasTrick = !!(pid && GM.tricks && GM.tricks[pid]);
    const render = () => {
      const ok = st.checked ? isCorrect(q, st.resp) : null;
      view.innerHTML = `
        <div class="row" style="margin-bottom:8px"><a class="btn sm ghost" href="#/practice?subject=${q.subject}">‹ ${esc(subjName(q.subject))}</a><span class="spacer"></span>
          <span class="muted small">${idx + 1} / ${practiceList.length}</span>
          <a class="btn sm ghost iconbtn" href="#/print?ids=${q.id}" title="Print this question">${icon('print')}</a>
          <button class="star ${S.bookmarks.includes(q.id) ? 'on' : ''}" id="star" title="Bookmark">★</button></div>
        <div class="card">
          ${questionMeta(q)}
          ${qBody(q)}
          ${answerInput(q, st.resp, st.checked)}
          ${q.hints.slice(0, st.hint).map((h, i) => `<div class="hintbox"><b>Hint ${i + 1}.</b> ${fmt(h)}</div>`).join('')}
          ${st.checked ? `<div class="verdict ${ok ? 'ok' : 'bad'}">${ok ? '✓ Correct!' : ok === null ? 'No answer given.' : '✗ Not quite.'} ${ok ? '' : `Correct answer: ${esc(answerText(q))}`}</div>` : ''}
          ${st.trick ? `<div class="trickbox"><b>⚡ Trick — ${esc(patternById(pid).name)}</b>${trickHtml(pid, true)}<a class="small" href="#/patterns?open=${pid}">All past questions of this pattern ›</a></div>` : ''}
          ${st.showSol ? `<div class="solbox"><b>Solution.</b> ${fmt(q.sol)}</div>` : ''}
          <div class="qactions">
            ${!st.checked ? `<button class="btn primary" id="check">Check answer</button>` : ''}
            ${st.hint < q.hints.length && !st.showSol ? `<button class="btn accent" id="hint">${icon('bulb').replace('<svg', '<svg width="18" height="18" style="fill:none;stroke:currentColor;stroke-width:2"')} Hint ${st.hint + 1}</button>` : ''}
            ${hasTrick && !st.trick ? `<button class="btn ghost" id="trick">⚡ Trick</button>` : ''}
            ${!st.showSol && (st.hint >= q.hints.length || st.checked) ? `<button class="btn" id="sol">Show solution</button>` : ''}
            ${st.checked ? `<button class="btn ghost" id="retry">Try again</button>` : ''}
          </div>
        </div>
        <div class="qnav">
          <a class="btn" ${idx > 0 ? `href="#/q/${practiceList[idx - 1]}"` : 'aria-disabled="true" style="opacity:.4"'}>‹ Previous</a>
          <a class="btn primary" ${idx < practiceList.length - 1 ? `href="#/q/${practiceList[idx + 1]}"` : 'href="#/practice"'}>${idx < practiceList.length - 1 ? 'Next ›' : 'Done'}</a>
        </div>`;
      bindAnswer(q, st, render, !st.checked);
      $('#check')?.addEventListener('click', () => {
        st.checked = true;
        const r = isCorrect(q, st.resp);
        if (r !== null) { const a = S.attempts[q.id] || { n: 0 }; S.attempts[q.id] = { ok: r, n: a.n + 1, ts: Date.now() }; save(); }
        render();
      });
      $('#hint')?.addEventListener('click', () => { st.hint++; render(); });
      $('#trick')?.addEventListener('click', () => { st.trick = true; render(); });
      $('#sol')?.addEventListener('click', () => { st.showSol = true; st.hint = q.hints.length; render(); });
      $('#retry')?.addEventListener('click', () => { st.checked = false; st.showSol = false; st.resp = q.type === 'MSQ' ? [] : ''; render(); });
      $('#star').addEventListener('click', () => { toggleBookmark(q.id); render(); });
      math();
    };
    render();
  };
  const qPlain = (q) => q.q ? plain(q.q) : `${q.topic} — GATE ${q.year} ${q.label || 'Q' + q.qno} (shown as image)`;
  const qBody = (q) => q.imgs && q.imgs.length
    ? `<div class="qimgs" title="Tap to zoom">${q.imgs.map((src) => `<img src="${esc(src)}" alt="GATE ${q.year} set ${q.set} question ${q.qno}" loading="lazy">`).join('')}</div>
       ${q.q ? `<details class="qalt"><summary>Show as text</summary><div class="qtext">${fmt(q.q)}</div></details>` : ''}`
    : `<div class="qtext">${fmt(q.q)}</div>`;
  view.addEventListener('click', (e) => { const box = e.target.closest('.qimgs'); if (box) box.classList.toggle('zoom'); });
  const toggleBookmark = (id) => { const i = S.bookmarks.indexOf(id); i >= 0 ? S.bookmarks.splice(i, 1) : S.bookmarks.push(id); save(); };
  const predLabel = (set, paper = S.paper) => `${paper}${set}`;
  const predSets = () => [...new Set(allQ().filter((q) => q.mock === 'gate2027' && q.subject !== 'ga').map((q) => q.set || 1))].sort();
  const PRED_DATES = { CS: { 1: '6 Feb 2027 (forenoon)', 2: '6 Feb 2027 (afternoon)', 3: '7 Feb 2027' }, DA: { 1: '14 Feb 2027 (forenoon)', 2: '14 Feb 2027 (afternoon)' } };
  const questionMeta = (q) => `<div class="qmeta"><span class="chip navy">${esc(subjName(q.subject))}</span><span class="chip">${esc(q.topic)}</span>
    <span class="chip">${q.type}${q.type === 'MSQ' ? ' · one or more' : q.type === 'NAT' ? ' · type the value' : ''}</span><span class="chip">${q.marks} mark${q.marks > 1 ? 's' : ''}</span>
    ${q.source === 'pyq' ? `<span class="chip saffron">GATE ${q.year}${q.set ? ' · set ' + q.set : ''}${q.label ? ' · ' + q.label : q.qno ? ' · Q' + q.qno : ''} · ${q.keySource === 'worked' ? 'worked-out answer (no official key)' : 'official key'}</span>` : q.mock === 'gate2027' ? `<span class="chip saffron">GATE 2027 predicted · ${predLabel(q.set || 1)} · Q${q.qno} (IIT Madras style, not official)</span>` : '<span class="chip saffron">GATE-style practice</span>'}</div>`;

  function answerInput(q, resp, locked, reveal = locked) {
    if (q.type === 'NAT') {
      return `<div class="nat"><input inputmode="decimal" type="text" id="nat" placeholder="Your answer" value="${esc(resp)}" ${locked ? 'disabled' : ''} autocomplete="off">
        ${reveal ? `<span class="chip ok">Answer: ${esc(answerText(q))}</span>` : ''}</div>`;
    }
    const correct = Array.isArray(q.answer) ? q.answer : [q.answer];
    const compact = !!(q.imgs && q.imgs.length);
    return `<div class="options${compact ? ' compact' : ''}">${q.options.map((o, i) => {
      const k = L[i]; const sel = Array.isArray(resp) ? resp.includes(k) : resp === k;
      let cls = sel ? 'sel' : '';
      if (reveal) cls = correct.includes(k) ? 'right' : sel ? 'wrong' : '';
      return `<button class="opt ${q.type === 'MSQ' ? 'msq' : ''} ${cls}" data-k="${k}" ${locked ? 'disabled' : ''}><span class="key">${k}</span>${compact ? '' : `<span>${fmt(o)}</span>`}</button>`;
    }).join('')}</div>`;
  }
  function bindAnswer(q, st, rerender, active) {
    if (!active) return;
    if (q.type === 'NAT') { const i = $('#nat'); i.addEventListener('input', () => { st.resp = i.value.trim(); }); return; }
    $$('.opt').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.k;
      if (q.type === 'MCQ') st.resp = st.resp === k ? '' : k;
      else st.resp = st.resp.includes(k) ? st.resp.filter((x) => x !== k) : [...st.resp, k];
      rerender();
    }));
  }

  /* ================= TESTS ================= */
  routes.tests = () => {
    if (S.activeTest) { location.hash = '#/test'; return; }
    const qs = allQ();
    const hist = S.tests.map((t, i) => ({ ...t, i })).filter((t) => t.paper === S.paper).reverse();
    const subjCount = (id) => qs.filter((q) => q.subject === id).length;
    view.innerHTML = `
      <h2>Mock tests — GATE ${S.paper}</h2>
      <p class="muted small">GATE rules: MCQ wrong answers cost 1/3 (1-mark) or 2/3 (2-mark); no negative marks for MSQ and NAT. The timer runs, and the test submits itself when time is up.</p>
      <div class="card predicted"><h3>${icon('star')} GATE 2027 predicted paper (${S.paper})</h3>
        <p class="small muted">${predSets().length} full papers (65 questions each) written for GATE 2027, which IIT Madras is organising, one for each ${S.paper} session. Same pattern as the real paper (GA 15 marks + ${S.paper === 'CS' ? 'Engineering Maths and CS 85 marks' : 'DA 85 marks'}; ${(() => { const t = {}; allQ().filter((q) => q.mock === 'gate2027' && (q.set || 1) === 1).forEach((q) => { t[q.type] = (t[q.type] || 0) + 1; }); return Object.entries(t).map(([k, v]) => v + ' ' + k).join(', ') + ' per paper'; })()}), built on the patterns that repeat most and ${S.paper === 'CS' ? 'on topics new to the 2027 syllabus (control-unit design, memory interfacing, tabular minimisation)' : 'on the unchanged DA syllabus'}. 3 hours. These are not official questions.</p>
        <table class="simple predsets">${predSets().map((st) => `<tr><td><b>${predLabel(st)}</b><br><span class="small muted">like the ${esc(PRED_DATES[S.paper]?.[st] || '')} session</span></td>
          <td style="white-space:nowrap;text-align:right"><button class="btn sm primary" data-pred="${st}">Start</button> <a class="btn sm" href="#/practice?mock=${st}">Practise</a> <a class="btn sm" href="#/print?mock=${st}">${icon('print')} Print</a></td></tr>`).join('')}</table></div>
      <div class="grid two">
        <div class="card"><h3>Full-length mock</h3><p class="small muted">GA + subject questions in GATE proportion. Time is scaled to the number of questions (GATE gives 180 min for 65).</p>
          <button class="btn primary" data-start="full">Start full mock</button></div>
        <div class="card"><h3>Quick 10</h3><p class="small muted">10 random questions across the syllabus · 25 minutes.</p>
          <button class="btn accent" data-start="quick">Start quick test</button></div>
      </div>
      <div class="card"><h3>Subject-wise test</h3><p class="small muted">Up to 15 questions from one subject · 3 min per question.</p>
        <div class="row"><select id="subjSel">${subjects().filter((s) => subjCount(s.id)).map((s) => `<option value="${s.id}">${esc(s.name)} (${subjCount(s.id)})</option>`).join('')}</select>
        <button class="btn primary" data-start="subject">Start</button></div></div>
      <a class="card feature" href="#/pyq" style="padding:16px"><span class="ico">${icon('archive')}</span><span><small>Previous-year papers</small><strong>Year-wise PYQ tests (${(() => { const ys = GM.questions.filter((q) => q.source === 'pyq' && q.papers.includes(S.paper)).map((q) => q.year); return ys.length ? Math.min(...ys) + ' – ' + Math.max(...ys) : 'coming soon'; })()})</strong></span><span class="arrow">›</span></a>
      <h3 style="margin-top:20px">Your attempts</h3>
      ${hist.length ? `<div class="card" style="padding:6px 12px"><table class="simple"><tr><th>Test</th><th>Date</th><th>Score</th><th></th></tr>
        ${hist.map((t) => `<tr><td>${esc(t.title)}</td><td>${new Date(t.finishedAt).toLocaleDateString()}</td><td><b>${t.score.toFixed(2)}</b> / ${t.max}</td><td><a href="#/result/${t.i}">Review</a></td></tr>`).join('')}</table></div>`
        : '<div class="empty card">No tests taken yet. Start one above!</div>'}`;
    $$('[data-start]').forEach((b) => b.addEventListener('click', () => startTest(b.dataset.start, $('#subjSel')?.value)));
    $$('[data-pred]').forEach((b) => b.addEventListener('click', () => startTest('predicted', null, null, +b.dataset.pred)));
  };

  function pickFull() {
    const qs = allQ();
    const ga = shuffle(qs.filter((q) => q.subject === 'ga' && !q.mock));
    const ga1 = ga.filter((q) => q.marks === 1).slice(0, 5), ga2 = ga.filter((q) => q.marks === 2).slice(0, 5);
    const gaPick = [...ga1, ...ga2]; for (const q of ga) if (gaPick.length < 10 && !gaPick.includes(q)) gaPick.push(q);
    const subj = shuffle(qs.filter((q) => q.subject !== 'ga' && !q.mock)).slice(0, 55);
    return [...gaPick, ...subj];
  }
  function startTest(kind, subject, year, set) {
    let qs, title, dur;
    if (kind === 'full') { qs = pickFull(); title = `Full mock (${S.paper})`; dur = Math.round((180 * 60 * qs.length) / 65); }
    else if (kind === 'quick') { qs = shuffle(allQ()).slice(0, 10); title = `Quick 10 (${S.paper})`; dur = 25 * 60; }
    else if (kind === 'subject') { qs = shuffle(allQ().filter((q) => q.subject === subject)).slice(0, 15); title = `${subjName(subject)} test`; dur = qs.length * 180; }
    else if (kind === 'predicted') { qs = filterQs({ mock: set || 1 }); title = `GATE 2027 predicted paper ${predLabel(set || 1)}`; dur = 180 * 60; }
    else if (kind === 'pyq') { qs = allQ().filter((q) => q.source === 'pyq' && q.year === year && (q.set || 1) === set).sort((a, b) => a.qno - b.qno); title = `GATE ${S.paper} ${year}${set > 1 || allQ().some((q) => q.source === 'pyq' && q.year === year && (q.set || 1) !== set) ? ` · Set ${set}` : ''}`; dur = 180 * 60; } // every GATE paper, whatever its length (60, 65 or 85 questions), ran for 3 hours
    if (!qs || !qs.length) { toast('No questions available for this test yet.'); return; }
    S.activeTest = { paper: S.paper, title, qids: qs.map((q) => q.id), dur, startedAt: Date.now(), resp: {}, marked: {}, seen: { 0: true }, cur: 0 };
    save(); location.hash = '#/test';
  }

  routes.test = () => {
    const T = S.activeTest;
    if (!T) { location.hash = '#/tests'; return; }
    document.body.classList.add('in-test');
    const qs = T.qids.map(qById).filter(Boolean);
    let draft;
    const left = () => T.dur - (Date.now() - T.startedAt) / 1000;
    const render = () => {
      const q = qs[T.cur];
      draft = T.resp[q.id] ?? (q.type === 'MSQ' ? [] : '');
      if (Array.isArray(draft)) draft = [...draft];
      const status = (i) => { const id = qs[i].id; const r = T.resp[id]; const ans = r != null && r !== '' && !(Array.isArray(r) && !r.length); return [ans ? 'ans' : T.seen[i] ? 'seen' : '', T.marked[id] ? 'mark' : '', i === T.cur ? 'cur' : ''].join(' '); };
      view.innerHTML = `
        <div class="testbar"><b style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(T.title)}</b><span class="clock" id="clk">${clock(left())}</span><button class="btn sm danger" id="submit">Submit</button></div>
        <div class="test-layout">
          <div>
            <div class="card">
              <div class="row" style="margin-bottom:8px"><b>Q${T.cur + 1}</b><span class="muted small">of ${qs.length}</span><span class="spacer"></span>
                <span class="chip">${q.type}</span><span class="chip">${q.marks} mark${q.marks > 1 ? 's' : ''}</span>${q.type === 'MCQ' ? `<span class="chip bad">−${q.marks === 1 ? '1/3' : '2/3'}</span>` : '<span class="chip ok">no negative</span>'}</div>
              <div class="small muted" style="margin-bottom:8px">${esc(subjName(q.subject))}</div>
              ${qBody(q)}
              ${answerInput(q, draft, false, false)}
            </div>
            <div class="row" style="flex-wrap:nowrap;margin-bottom:8px">
              <button class="btn" id="mark" style="flex:1">${T.marked[q.id] ? 'Unmark' : 'Mark for review'} & next</button>
              <button class="btn ghost" id="clear">Clear</button>
            </div>
            <div class="row" style="flex-wrap:nowrap;margin-bottom:14px">
              <button class="btn" id="prev" ${T.cur === 0 ? 'disabled' : ''}>‹ Prev</button>
              <button class="btn primary" id="next" style="flex:1">Save & next ›</button>
            </div>
          </div>
          <aside class="card"><h3>Questions</h3>
            <div class="palette">${qs.map((_, i) => `<button class="${status(i)}" data-i="${i}">${i + 1}</button>`).join('')}</div>
            <div class="legend"><span><i style="background:var(--ok)"></i>Answered</span><span><i style="background:var(--bad-soft)"></i>Not answered</span><span><i style="background:var(--review)"></i>Marked</span><span><i></i>Not visited</span></div>
          </aside>
        </div>`;
      bindAnswer(q, { get resp() { return draft; }, set resp(v) { draft = v; } }, () => { T.resp[q.id] = draft; save(); render(); }, true);
      if (q.type === 'NAT') $('#nat').addEventListener('input', (e) => { draft = e.target.value.trim(); T.resp[q.id] = draft; save(); });
      const goto = (i) => { T.cur = Math.max(0, Math.min(qs.length - 1, i)); T.seen[T.cur] = true; save(); render(); };
      $('#next').onclick = () => { T.resp[q.id] = draft; goto(T.cur + 1); };
      $('#prev').onclick = () => goto(T.cur - 1);
      $('#clear').onclick = () => { delete T.resp[q.id]; save(); render(); };
      $('#mark').onclick = () => { T.resp[q.id] = draft; T.marked[q.id] = !T.marked[q.id]; goto(T.cur + 1); };
      $$('.palette button').forEach((b) => (b.onclick = () => goto(+b.dataset.i)));
      $('#submit').onclick = () => { const n = qs.filter((x) => isCorrect(x, T.resp[x.id]) !== null).length; ask(`Submit the test? You have answered ${n} of ${qs.length} questions.`, 'Submit').then((y) => y && finish()); };

      math();
    };
    const finish = () => {
      clearInterval(tick);
      let score = 0, max = 0; const per = {};
      for (const q of qs) {
        const s = scoreOf(q, T.resp[q.id]); score += s; max += q.marks;
        const p = (per[q.subject] ||= { score: 0, max: 0, right: 0, wrong: 0, skip: 0 });
        p.score += s; p.max += q.marks; const ok = isCorrect(q, T.resp[q.id]); ok === null ? p.skip++ : ok ? p.right++ : p.wrong++;
        if (ok !== null) { const a = S.attempts[q.id] || { n: 0 }; S.attempts[q.id] = { ok, n: a.n + 1, ts: Date.now() }; }
      }
      S.tests.push({ paper: T.paper, title: T.title, qids: T.qids, resp: T.resp, score: Math.round(score * 100) / 100, max, per, startedAt: T.startedAt, finishedAt: Date.now(), took: Math.min(T.dur, (Date.now() - T.startedAt) / 1000) });
      S.activeTest = null; save();
      document.body.classList.remove('in-test');
      location.hash = `#/result/${S.tests.length - 1}`;
    };
    const tick = setInterval(() => {
      const l = left(); const c = $('#clk');
      if (c) { c.textContent = clock(l); c.classList.toggle('low', l < 300); }
      if (l <= 0) { toast("Time's up — submitting"); finish(); }
    }, 1000);
    cleanup = () => clearInterval(tick);
    if (left() <= 0) { finish(); return; }
    render();
  };

  routes.result = ([i]) => {
    const t = S.tests[+i];
    if (!t) { location.hash = '#/tests'; return; }
    const qs = t.qids.map(qById).filter(Boolean);
    const counts = { right: 0, wrong: 0, skip: 0 };
    qs.forEach((q) => { const ok = isCorrect(q, t.resp[q.id]); ok === null ? counts.skip++ : ok ? counts.right++ : counts.wrong++; });
    view.innerHTML = `
      <h2>${esc(t.title)} — result</h2>
      <div class="grid stats" style="margin-bottom:14px">
        <div class="stat"><b>${t.score.toFixed(2)}<span class="muted" style="font-size:1rem"> / ${t.max}</span></b><span>score</span></div>
        <div class="stat"><b style="color:var(--ok)">${counts.right}</b><span>correct</span></div>
        <div class="stat"><b style="color:var(--bad)">${counts.wrong}</b><span>wrong</span></div>
        <div class="stat"><b>${counts.skip}</b><span>not attempted</span></div>
        <div class="stat"><b>${clock(t.took)}</b><span>time taken</span></div>
      </div>
      <div class="card"><h3>By subject</h3><table class="simple"><tr><th>Subject</th><th>✓</th><th>✗</th><th>–</th><th>Marks</th></tr>
        ${Object.entries(t.per).map(([s, p]) => `<tr><td>${esc(subjName(s))}</td><td>${p.right}</td><td>${p.wrong}</td><td>${p.skip}</td><td>${(Math.round(p.score * 100) / 100)} / ${p.max}</td></tr>`).join('')}</table></div>
      <div class="row" style="margin-bottom:10px"><h3 style="margin:0">Review answers</h3><span class="spacer"></span><a class="btn sm" href="#/print?test=${i}">${icon('print')} Print</a><a class="btn sm" href="#/tests">Back to tests</a></div>
      ${qs.map((q, n) => {
        const r = t.resp[q.id]; const ok = isCorrect(q, r); const s = scoreOf(q, r);
        return `<details class="subject"><summary><span class="chip ${ok === null ? '' : ok ? 'ok' : 'bad'}">${ok === null ? '–' : ok ? '✓' : '✗'}</span><span class="name">Q${n + 1}. ${esc(qPlain(q).slice(0, 70))}…</span><span class="chip">${s > 0 ? '+' : ''}${Math.round(s * 100) / 100}</span></summary>
          <div class="body">${questionMeta(q)}${qBody(q)}${answerInput(q, r ?? '', true, true)}
          <p class="small">Your answer: <b>${esc(respText(q, r))}</b> · Correct: <b>${esc(answerText(q))}</b></p>
          ${q.hints.map((h, k) => `<div class="hintbox"><b>Hint ${k + 1}.</b> ${fmt(h)}</div>`).join('')}
          <div class="solbox"><b>Solution.</b> ${fmt(q.sol)}</div></div></details>`;
      }).join('')}`;
  };

  /* ================= PYQ ================= */
  routes.pyq = () => {
    const pyqs = allQ().filter((q) => q.source === 'pyq');
    const papersAdded = [...new Set(pyqs.map((q) => `${q.year}-${q.set || 1}`))].sort().reverse();
    const yearsAll = []; for (let y = 2026; y >= (S.paper === 'DA' ? 2024 : 2007); y--) yearsAll.push(y);
    const missing = yearsAll.filter((y) => !pyqs.some((q) => q.year === y));
    view.innerHTML = `
      <h2>Previous-year papers — GATE ${S.paper}</h2>
      <p class="muted small">Official questions with the official answer key (where one was published), plus hints and step-by-step solutions. Each paper runs as a 3-hour timed test with GATE marking, or you can practise it question by question.</p>
      ${papersAdded.length ? `<div class="card" style="padding:6px 12px"><table class="simple"><tr><th>Paper</th><th>Qs</th><th></th></tr>
      ${papersAdded.map((k) => { const [y, st] = k.split('-').map(Number); const n = pyqs.filter((q) => q.year === y && (q.set || 1) === st).length;
        const multi = st > 1 || papersAdded.some((o) => o !== k && o.startsWith(y + '-')); const worked = pyqs.some((q) => q.year === y && (q.set || 1) === st && q.keySource === 'worked');
        return `<tr><td><b>GATE ${y}</b>${multi ? ` · Set ${st}` : ''}${worked ? ' <span class="chip">worked answers</span>' : ''}</td><td>${n}</td><td style="white-space:nowrap"><button class="btn sm primary" data-y="${y}" data-s="${st}">Test</button> <a class="btn sm" href="#/practice?source=pyq&paperset=${k}">Practise</a> <a class="btn sm" href="#/print?paperset=${k}" title="Print with answers">${icon('print')}</a></td></tr>`; }).join('')}
      </table></div>` : '<div class="card empty">No previous-year papers added yet.</div>'}
      ${missing.length ? `<p class="small muted">Coming next: ${missing.join(', ')}.</p>` : ''}`;
    $$('[data-y]').forEach((b) => b.addEventListener('click', () => startTest('pyq', null, +b.dataset.y, +b.dataset.s)));
  };

  /* ================= PATTERNS & TRICKS ================= */
  const patternById = (id) => (GM.patterns || []).find((p) => p.id === id);
  const fmtT = (t) => fmt(t).replace(/`([^`<]+)`/g, '<code>$1</code>');
  function trickHtml(id, compact) {
    const t = GM.tricks && GM.tricks[id];
    if (!t) return '';
    return `<div class="trick"><p><b>Spot it:</b> ${fmtT(t.spot)}</p>
      <ul>${t.trick.map((b) => `<li>${fmtT(b)}</li>`).join('')}</ul>
      ${compact ? '' : `<div class="ex"><b>Example.</b> ${fmtT(t.ex.q)}<details><summary>Show the answer</summary><div>${fmtT(t.ex.a)}</div></details></div>`}
      <p class="trap"><b>Trap:</b> ${fmtT(t.trap)}</p></div>`;
  }
  function patternStats(code = S.paper) {
    const qs = GM.questions.filter((q) => q.source === 'pyq' && q.papers.includes(code));
    const years = [...new Set(qs.map((q) => q.year))].sort((a, b) => a - b);
    const last = years.slice(-4);
    const by = {};
    for (const q of qs) { const id = GM.patternOf(q); if (id) (by[id] ||= []).push(q); }
    const pats = (GM.patterns || []).filter((p) => !p.papers || p.papers.includes(code)).map((p) => {
      const v = by[p.id] || [];
      const ys = new Set(v.map((q) => q.year));
      return { p, qs: v, ys, marks: v.reduce((a, q) => a + q.marks, 0), recent: last.filter((y) => ys.has(y)).length, lastYear: v.length ? Math.max(...ys) : 0 };
    }).filter((x) => x.qs.length);
    return { years, last, pats, total: qs.length };
  }
  routes.patterns = (_, prm) => {
    const { years, last, pats, total } = patternStats();
    const subject = prm.subject || '', sort = prm.sort || 'freq';
    const list = pats.filter((x) => !subject || x.p.subject === subject)
      .sort(sort === 'recent' ? (a, b) => b.recent - a.recent || b.qs.length - a.qs.length : sort === 'marks' ? (a, b) => b.marks - a.marks : (a, b) => b.qs.length - a.qs.length);
    const practiceN = (id) => allQ().filter((q) => q.source !== 'pyq' && GM.patternOf(q) === id).length;
    const hot = (x) => x.recent >= Math.min(3, last.length);
    const sel = (name, opts, cur) => `<select data-p="${name}">${opts.map(([v, t]) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
    view.innerHTML = `
      <h2>Patterns & tricks — GATE ${S.paper}</h2>
      <p class="muted small">All ${total} previous-year questions (${years[0]}–${years[years.length - 1]}) are grouped into ${pats.length} recurring patterns. Each pattern has a shortcut trick, a worked example, the usual trap, and a button to practise every past question of that pattern. <b>🔥 Hot</b> = asked in at least ${Math.min(3, last.length)} of the last ${last.length} years.</p>
      <div class="filters">
        ${sel('subject', [['', 'All subjects'], ...subjects().filter((s) => pats.some((x) => x.p.subject === s.id)).map((s) => [s.id, s.name])], subject)}
        ${sel('sort', [['freq', 'Most questions first'], ['marks', 'Most marks first'], ['recent', 'Most recent first']], sort)}
        <a class="btn sm" href="#/print?what=tricks${subject ? '&subject=' + subject : ''}">${icon('print')} Print tricks</a>
      </div>
      ${list.map((x) => {
        const n = practiceN(x.p.id);
        return `<details class="subject pattern" id="pt-${x.p.id}" ${prm.open === x.p.id ? 'open' : ''}>
        <summary><span class="name">${esc(x.p.name)}<br><span class="small muted" style="font-weight:500">${esc(subjName(x.p.subject))} · ${x.ys.size} of ${years.length} years · ${x.marks} marks</span></span>
          ${hot(x) ? '<span class="chip bad">🔥 Hot</span>' : ''}<span class="chip saffron">${x.qs.length} Qs</span></summary>
        <div class="body">
          <div class="years" aria-label="Years asked">${years.map((y) => `<i class="${x.ys.has(y) ? 'on' : ''}" title="${y}${x.ys.has(y) ? ': asked' : ''}"></i>`).join('')}</div>
          <div class="years-lbl small muted"><span>${years[0]}</span><span>last asked ${x.lastYear}</span><span>${years[years.length - 1]}</span></div>
          ${trickHtml(x.p.id)}
          <div class="row" style="margin-top:10px"><a class="btn sm primary" href="#/practice?source=pyq&pattern=${x.p.id}">Practise ${x.qs.length} past questions</a>
          ${n ? `<a class="btn sm" href="#/practice?source=practice&pattern=${x.p.id}">${n} GATE-style questions</a>` : ''}
          <a class="btn sm" href="#/print?source=pyq&pattern=${x.p.id}">${icon('print')} Print</a></div>
        </div></details>`;
      }).join('') || '<div class="empty">No patterns for this subject.</div>'}`;
    $$('select[data-p]').forEach((s) => s.addEventListener('change', () => {
      const n = { subject, sort, [s.dataset.p]: s.value };
      location.hash = '#/patterns?' + new URLSearchParams(Object.entries(n).filter(([, v]) => v)).toString();
    }));
    if (prm.open) setTimeout(() => document.getElementById('pt-' + prm.open)?.scrollIntoView({ block: 'start' }), 50);
  };

  /* ================= PRINT / SAVE AS PDF ================= */
  const LIVE_URL = 'https://deekay28.github.io/Gate/';
  const isNative = () => !!(window.Capacitor && (typeof Capacitor.isNativePlatform === 'function' ? Capacitor.isNativePlatform() : Capacitor.platform && Capacitor.platform !== 'web'));
  function printTrick(id) {
    const t = GM.tricks && GM.tricks[id];
    if (!t) return '';
    return `<div class="trick"><p><b>Spot it:</b> ${fmtT(t.spot)}</p><ul>${t.trick.map((b) => `<li>${fmtT(b)}</li>`).join('')}</ul>
      <div class="ex"><b>Example.</b> ${fmtT(t.ex.q)}<p><b>Answer.</b> ${fmtT(t.ex.a)}</p></div><p class="trap"><b>Trap:</b> ${fmtT(t.trap)}</p></div>`;
  }
  function printQuestions(p) {
    let qs, title, test = null;
    const f = Object.fromEntries(FILTER_KEYS.map((k) => [k, p[k] || '']));
    if (p.test != null && p.test !== '') {
      test = S.tests[+p.test];
      if (!test) return { title: 'Test not found', qs: [] };
      qs = test.qids.map(qById).filter(Boolean); title = `${test.title} — with your answers (score ${test.score.toFixed(2)} / ${test.max})`;
    } else if (p.ids) {
      qs = p.ids.split(',').map(qById).filter(Boolean);
      title = qs.length === 1 ? `${qs[0].source === 'pyq' ? `GATE ${qs[0].year}${qs[0].set ? ' · Set ' + qs[0].set : ''} · Q${qs[0].qno}` : qs[0].mock ? `GATE 2027 predicted ${predLabel(qs[0].set || 1)} · Q${qs[0].qno}` : 'Practice question'} — ${qs[0].topic}` : `${qs.length} questions`;
    } else {
      qs = filterQs(f);
      if (f.paperset) { const [y, st] = f.paperset.split('-'); title = `GATE ${S.paper} ${y} · Set ${st} — previous-year paper`; }
      else if (f.mock) title = `GATE 2027 predicted paper ${predLabel(f.mock)} (IIT Madras style, not official)`;
      else {
        const bits = [f.pattern && patternById(f.pattern) ? 'Pattern: ' + patternById(f.pattern).name : '', f.subject ? subjName(f.subject) : '', f.topic, f.type,
          f.source === 'pyq' ? 'previous-year questions' : f.source === 'practice' ? 'GATE-style practice' : '', { new: 'not attempted', wrong: 'got wrong', starred: 'bookmarked' }[f.status] || ''].filter(Boolean);
        title = `Question bank — GATE ${S.paper}${bits.length ? ' · ' + bits.join(' · ') : ' · all questions'}`;
      }
    }
    return { qs, title, test };
  }
  routes.print = (_, p) => {
    if (p.paper && GM.papers[p.paper] && p.paper !== S.paper) { S.paper = p.paper; save(); }
    const what = p.what || 'questions';
    const ans = p.ans || 'below', showHints = p.hints !== '0', showSol = p.sol !== '0';
    let title = '', body = '', count = 0, marks = 0, imgs = false;
    if (what === 'tricks') {
      const { years, pats } = patternStats();
      const list = pats.filter((x) => !p.subject || x.p.subject === p.subject).sort((a, b) => b.qs.length - a.qs.length);
      count = list.length; title = `Patterns & tricks — GATE ${S.paper}${p.subject ? ' · ' + subjName(p.subject) : ''}`;
      body = list.map((x, i) => `<article class="pq"><div class="pq-h"><b>${i + 1}. ${esc(x.p.name)}</b><span class="pq-meta">${esc(subjName(x.p.subject))} · asked in ${x.ys.size} of ${years.length} years (${years[0]}–${years[years.length - 1]}) · ${x.qs.length} questions · ${x.marks} marks · last asked ${x.lastYear}</span></div>${printTrick(x.p.id)}</article>`).join('');
    } else if (what === 'cards') {
      const list = cards().filter((c) => !p.subject || c.subject === p.subject);
      count = list.length; title = `Formula flashcards — GATE ${S.paper}${p.subject ? ' · ' + subjName(p.subject) : ''}`;
      body = `<table class="pcards"><tr><th>#</th><th>Question / prompt</th><th>Answer</th></tr>${list.map((c, i) => `<tr><td>${i + 1}</td><td>${fmt(c.front)}<div class="small muted">${esc(subjName(c.subject))}</div></td><td>${fmt(c.back)}</td></tr>`).join('')}</table>`;
    } else if (what === 'syllabus') {
      title = `Syllabus — GATE ${S.paper} (${esc(paper().name)})`; count = subjects().length;
      body = subjects().map((sb) => `<article class="pq"><div class="pq-h"><b>${esc(sb.name)}</b><span class="pq-meta">~${sb.weight} marks</span></div>${sb.note ? `<p class="small">${esc(sb.note)}</p>` : ''}
        <ul class="psyl">${sb.topics.map((t, i) => `<li class="${S.syl[`${S.paper}:${sb.id}:${i}`] ? 'done' : ''}">${esc(t)}</li>`).join('')}</ul></article>`).join('');
    } else {
      const r = printQuestions(p); title = r.title; count = r.qs.length; marks = r.qs.reduce((a, q) => a + q.marks, 0);
      const ansBlock = (q, n) => {
        const r2 = r.test ? r.test.resp[q.id] : undefined;
        return `<div class="pa"><p><b>Answer${n ? ' to Q.' + n : ''}:</b> ${esc(answerText(q))}${r.test ? ` &nbsp;·&nbsp; <b>Your answer:</b> ${esc(respText(q, r2))} ${(() => { const ok = isCorrect(q, r2); return ok === null ? '(not attempted)' : ok ? '✓' : '✗'; })()}` : ''}${q.source === 'pyq' && q.keySource === 'worked' ? ' <span class="small">(worked answer — no official key)</span>' : ''}</p>
          ${showHints ? q.hints.map((h, k) => `<p class="ph"><b>Hint ${k + 1}.</b> ${fmt(h)}</p>`).join('') : ''}
          ${showSol ? `<div class="ps"><b>Solution.</b> ${fmt(q.sol)}</div>` : ''}</div>`;
      };
      body = r.qs.map((q, i) => {
        const n = i + 1; if (q.imgs && q.imgs.length) imgs = true;
        const src = q.source === 'pyq' ? `GATE ${q.year}${q.set ? ' set ' + q.set : ''} ${q.label || 'Q' + q.qno}` : q.mock ? `2027 predicted ${predLabel(q.set || 1)} Q${q.qno}` : 'practice';
        return `<article class="pq"><div class="pq-h"><b>Q.${n}</b><span class="pq-meta">${esc(subjName(q.subject))} · ${esc(q.topic)} · ${q.type} · ${q.marks} mark${q.marks > 1 ? 's' : ''} · ${esc(src)}</span></div>
          ${q.imgs && q.imgs.length ? q.imgs.map((u) => `<img class="pq-img" src="${esc(u)}" alt="question ${n}">`).join('') : `<div class="qtext">${fmt(q.q)}</div>`}
          ${q.options && !(q.imgs && q.imgs.length) ? `<ol class="pq-opts">${q.options.map((o, k) => `<li><b>(${L[k]})</b> ${fmt(o)}</li>`).join('')}</ol>` : ''}
          ${q.type === 'MSQ' ? '<p class="small muted">One or more options may be correct.</p>' : q.type === 'NAT' && !(q.imgs && q.imgs.length) ? '<p class="small muted">Answer: ____________</p>' : ''}
          ${ans === 'below' ? ansBlock(q) : ''}</article>`;
      }).join('');
      if (ans === 'end' && r.qs.length) {
        body += `<h2 class="pbreak">Answer key</h2><table class="pkey">${r.qs.map((q, i) => `<tr><td>Q.${i + 1}</td><td>${esc(answerText(q))}</td></tr>`).join('')}</table>`;
        if (showHints || showSol) body += `<h2>Hints and solutions</h2>` + r.qs.map((q, i) => `<article class="pq">${ansBlock(q, i + 1)}</article>`).join('');
      }
    }
    const isQ = what === 'questions';
    const opt = (k, v) => `#/print?${qsOf({ ...p, [k]: v })}`;
    const native = isNative();
    view.innerHTML = `
      <div class="no-print card printbar">
        <div class="row"><b>${icon('print')} Print / save as PDF</b><span class="spacer"></span><a class="btn sm ghost" href="javascript:history.back()">‹ Back</a></div>
        ${isQ ? `<div class="row" style="margin-top:8px">
          <select id="pAns"><option value="below"${ans === 'below' ? ' selected' : ''}>Answer below each question</option><option value="end"${ans === 'end' ? ' selected' : ''}>Answer key at the end</option><option value="none"${ans === 'none' ? ' selected' : ''}>Questions only (no answers)</option></select>
          <label class="small"><input type="checkbox" id="pHints" ${showHints ? 'checked' : ''} ${ans === 'none' ? 'disabled' : ''}> Hints</label>
          <label class="small"><input type="checkbox" id="pSol" ${showSol ? 'checked' : ''} ${ans === 'none' ? 'disabled' : ''}> Solutions</label></div>` : ''}
        <div class="row" style="margin-top:10px"><button class="btn primary" id="doPrint">${native ? 'Open in browser to print / save PDF' : 'Print / Save as PDF'}</button>
          <span class="small muted">${native ? 'Opens this page in your phone\'s browser, where Print → Save as PDF works.' : 'In the print dialog, choose <b>Save as PDF</b> as the printer to download a PDF.'}${count > 300 ? ` This is a long document (${count} items), so it can take a while to prepare.` : ''}</span></div>
      </div>
      <div class="printdoc">
        <header class="phead"><div class="small muted">GateMentor · GATE ${S.paper} · ${new Date().toLocaleDateString()}</div><h1>${esc(title)}</h1>
          <div class="small muted">${count} ${what === 'tricks' ? 'patterns' : what === 'cards' ? 'cards' : what === 'syllabus' ? 'subjects' : 'question' + (count === 1 ? '' : 's')}${isQ && count ? ` · ${marks} marks` : ''}</div></header>
        ${body || '<div class="empty">Nothing to print for this selection.</div>'}
      </div>`;
    $('#pAns')?.addEventListener('change', (e) => { location.hash = opt('ans', e.target.value); });
    $('#pHints')?.addEventListener('change', (e) => { location.hash = opt('hints', e.target.checked ? '' : '0'); });
    $('#pSol')?.addEventListener('change', (e) => { location.hash = opt('sol', e.target.checked ? '' : '0'); });
    $('#doPrint').addEventListener('click', async () => {
      if (native) {
        let q2 = { ...p, paper: S.paper };
        if (what === 'questions' && (p.test != null || p.status)) { // progress lives on the phone: send the exact question list instead
          q2 = { paper: S.paper, ans: p.ans, hints: p.hints, sol: p.sol, ids: printQuestions(p).qs.map((q) => q.id).join(',') };
          if (p.test != null) toast('Your own answers stay in the app; the browser copy shows the questions and correct answers.');
        }
        location.href = LIVE_URL + '#/print?' + qsOf(q2);
        return;
      }
      const pend = $$('.printdoc img').filter((im) => !im.complete);
      if (pend.length) { toast(`Loading ${pend.length} images…`); await Promise.all(pend.map((im) => new Promise((res) => { im.onload = im.onerror = res; }))); }
      window.print();
    });
  };

  /* ================= SYLLABUS ================= */
  function syllabusPct(code = S.paper) {
    let total = 0, done = 0;
    for (const s of GM.papers[code].subjects) s.topics.forEach((_, i) => { total++; if (S.syl[`${code}:${s.id}:${i}`]) done++; });
    return total ? Math.round((done / total) * 100) : 0;
  }
  routes.syllabus = () => {
    const subjQ = (id) => allQ().filter((q) => q.subject === id).length;
    view.innerHTML = `
      <h2>Syllabus — GATE ${S.paper}</h2>
      <div class="row"><p class="muted small" style="margin:0">${esc(paper().name)}. Tick topics as you finish them. "~marks" is the approximate weightage in recent papers.</p><span class="spacer"></span><a class="btn sm" href="#/print?what=syllabus">${icon('print')} Print</a></div>
      <div class="card"><div class="row"><b>Overall</b><span class="spacer"></span><b>${syllabusPct()}%</b></div><div class="progress" style="margin-top:8px"><i style="width:${syllabusPct()}%"></i></div></div>
      ${subjects().map((s) => {
        const done = s.topics.filter((_, i) => S.syl[`${S.paper}:${s.id}:${i}`]).length;
        const pct = Math.round((done / s.topics.length) * 100);
        return `<details class="subject"><summary><span class="name">${esc(s.name)}</span><span class="chip saffron">~${s.weight} marks</span><span class="chip">${done}/${s.topics.length}</span></summary>
          <div class="body"><div class="progress" style="margin-bottom:8px"><i style="width:${pct}%"></i></div>
          ${s.note ? `<p class="small muted" style="margin:0 0 8px">${esc(s.note)}</p>` : ''}
          ${s.topics.map((t, i) => { const k = `${S.paper}:${s.id}:${i}`; return `<label class="topic ${S.syl[k] ? 'done' : ''}"><input type="checkbox" data-k="${k}" ${S.syl[k] ? 'checked' : ''}><span>${esc(t)}</span></label>`; }).join('')}
          <div class="row" style="margin-top:10px">${subjQ(s.id) ? `<a class="btn sm primary" href="#/practice?subject=${s.id}">Practice ${subjQ(s.id)} questions</a>` : ''}
          ${cards().some((c) => c.subject === s.id) ? `<a class="btn sm" href="#/cards?subject=${s.id}">Flashcards</a>` : ''}</div></div></details>`;
      }).join('')}`;
    $$('input[data-k]').forEach((c) => c.addEventListener('change', () => {
      if (c.checked) S.syl[c.dataset.k] = true; else delete S.syl[c.dataset.k];
      save(); const open = $$('details.subject').map((d) => d.open); routes.syllabus(); $$('details.subject').forEach((d, i) => (d.open = open[i])); math();
    }));
  };

  /* ================= FLASHCARDS (Leitner boxes 0..4) ================= */
  routes.cards = (_, p) => {
    const subject = p.subject || '';
    const pool = cards().filter((c) => !subject || c.subject === subject);
    const queue = shuffle(pool).sort((a, b) => (S.flash[a.id] || 0) - (S.flash[b.id] || 0));
    let i = 0, flipped = false;
    const mastered = pool.filter((c) => (S.flash[c.id] || 0) >= 3).length;
    const subjOpts = subjects().filter((s) => cards().some((c) => c.subject === s.id));
    const render = () => {
      const c = queue[i];
      view.innerHTML = `
        <h2>Flashcards — GATE ${S.paper}</h2>
        <div class="row" style="margin-bottom:6px"><select id="fsub"><option value="">All subjects (${cards().length})</option>${subjOpts.map((s) => `<option value="${s.id}" ${s.id === subject ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
          <span class="spacer"></span><a class="btn sm" href="#/print?what=cards${subject ? '&subject=' + subject : ''}">${icon('print')} Print</a><span class="chip ok">${mastered}/${pool.length} mastered</span></div>
        ${c ? `
        <div class="flash ${flipped ? 'flipped' : ''}" id="flash"><div class="inner">
          <div class="face front"><div>${fmt(c.front)}</div><small>${esc(subjName(c.subject))} · tap to flip</small></div>
          <div class="face back"><div>${fmt(c.back)}</div><small>Did you remember it?</small></div>
        </div></div>
        <div class="row"><span class="muted small">Card ${i + 1} of ${queue.length}</span><span class="spacer"></span>
          ${flipped ? '<button class="btn danger" id="again">Again</button><button class="btn primary" id="got">Got it ✓</button>' : '<button class="btn accent" id="flip">Show answer</button>'}</div>`
        : `<div class="card empty">🎉 You've gone through every card in this set.<br><br><button class="btn primary" id="restart">Go again</button></div>`}`;
      $('#fsub').onchange = (e) => (location.hash = '#/cards' + (e.target.value ? '?subject=' + e.target.value : ''));
      const flip = () => { flipped = !flipped; $('#flash').classList.toggle('flipped', flipped); setTimeout(render, 460); };
      $('#flash')?.addEventListener('click', flip);
      $('#flip')?.addEventListener('click', flip);
      const grade = (good) => { const b = S.flash[c.id] || 0; S.flash[c.id] = good ? Math.min(4, b + 1) : 0; save(); if (!good) queue.push(c); i++; flipped = false; render(); };
      $('#got')?.addEventListener('click', () => grade(true));
      $('#again')?.addEventListener('click', () => grade(false));
      $('#restart')?.addEventListener('click', () => routes.cards(_, p));
      math();
    };
    render();
  };

  /* ================= STUDY TIMER ================= */
  function studyTotals(day) {
    const by = {}; let total = 0;
    const all = [...S.study.sessions, ...(S.study.running ? [{ ...S.study.running, end: Date.now() }] : [])];
    for (const s of all) { if (s.p !== S.paper) continue; if (day && dayKey(s.start) !== day) continue; const d = s.end - s.start; by[s.s] = (by[s.s] || 0) + d; total += d; }
    return { by, total };
  }
  routes.timer = () => {
    const render = () => {
      const R = S.study.running;
      const today = studyTotals(dayKey(Date.now())), all = studyTotals();
      const maxAll = Math.max(1, ...Object.values(all.by));
      const days = [...Array(7)].map((_, k) => { const t = Date.now() - (6 - k) * 864e5; return { label: new Date(t).toLocaleDateString(undefined, { weekday: 'short' }), ms: studyTotals(dayKey(t)).total }; });
      const maxDay = Math.max(1, ...days.map((d) => d.ms));
      view.innerHTML = `
        <h2>Study timer — GATE ${S.paper}</h2>
        <div class="card">
          <select id="tsub" style="width:100%" ${R ? 'disabled' : ''}>${subjects().map((s) => `<option value="${s.id}" ${R?.s === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
          <div class="bigclock" id="big">${clock(R ? (Date.now() - R.start) / 1000 : 0)}</div>
          <div class="row" style="justify-content:center">${R ? `<button class="btn danger" id="stop">Stop & save</button>` : `<button class="btn primary" id="start">Start studying</button>`}</div>
          ${R ? `<p class="small muted" style="text-align:center;margin-top:8px">Studying ${esc(subjName(R.s))} — the timer keeps running even if you close the app.</p>` : ''}
        </div>
        <div class="grid two">
          <div class="card"><h3>Today · ${fmtDur(today.total)}</h3>${barsHTML(today.by, Math.max(1, ...Object.values(today.by)))}</div>
          <div class="card"><h3>Last 7 days</h3><div class="days">${days.map((d) => `<div class="d" title="${fmtDur(d.ms)}"><span>${d.ms ? fmtDur(d.ms) : ''}</span><i style="height:${(d.ms / maxDay) * 100}%"></i>${d.label}</div>`).join('')}</div></div>
        </div>
        <div class="card"><h3>All time by subject · ${fmtDur(all.total)}</h3>${barsHTML(all.by, maxAll)}</div>
        <div class="card"><h3>Add time manually</h3><div class="row"><select id="msub">${subjects().map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select>
          <input type="number" id="mmin" min="1" max="600" placeholder="minutes" style="width:120px"><button class="btn" id="madd">Add</button></div></div>`;
      $('#start')?.addEventListener('click', () => { S.study.running = { p: S.paper, s: $('#tsub').value, start: Date.now() }; save(); render(); });
      $('#stop')?.addEventListener('click', () => { const r = S.study.running; if (Date.now() - r.start > 30000) S.study.sessions.push({ ...r, end: Date.now() }); S.study.running = null; save(); render(); });
      $('#madd').addEventListener('click', () => { const m = +$('#mmin').value; if (!(m > 0)) return; const end = Date.now(); S.study.sessions.push({ p: S.paper, s: $('#msub').value, start: end - m * 60000, end }); save(); toast(`Added ${m} min`); render(); });
    };
    render();
    const t = setInterval(() => { const R = S.study.running; const b = $('#big'); if (R && b) b.textContent = clock((Date.now() - R.start) / 1000); }, 1000);
    cleanup = () => clearInterval(t);
  };
  const barsHTML = (by, max) => {
    const rows = Object.entries(by).sort((a, b) => b[1] - a[1]);
    return rows.length ? `<div class="bars">${rows.map(([s, ms]) => `<div class="bar"><span>${esc(subjName(s))}</span><span class="track"><i style="width:${(ms / max) * 100}%"></i></span><b>${fmtDur(ms)}</b></div>`).join('')}</div>` : '<p class="muted small">No study time recorded yet.</p>';
  };

  /* ================= PROGRESS ================= */
  routes.progress = () => {
    const qs = allQ();
    const rows = subjects().map((s) => {
      const sq = qs.filter((q) => q.subject === s.id); const a = sq.filter((q) => S.attempts[q.id]); const ok = a.filter((q) => S.attempts[q.id].ok).length;
      return { s, total: sq.length, tried: a.length, ok };
    });
    const tests = S.tests.filter((t) => t.paper === S.paper);
    view.innerHTML = `
      <h2>Your progress — GATE ${S.paper}</h2>
      <div class="card"><table class="simple"><tr><th>Subject</th><th>Tried</th><th>Accuracy</th><th></th></tr>
        ${rows.map((r) => `<tr><td>${esc(r.s.name)}</td><td>${r.tried}/${r.total}</td><td>${r.tried ? Math.round((r.ok / r.tried) * 100) + '%' : '—'}</td><td>${r.tried > r.ok ? `<a href="#/practice?subject=${r.s.id}&status=wrong">Redo wrong</a>` : ''}</td></tr>`).join('')}</table></div>
      <div class="grid stats">
        <div class="stat"><b>${syllabusPct()}%</b><span>syllabus ticked</span></div>
        <div class="stat"><b>${tests.length}</b><span>tests taken</span></div>
        <div class="stat"><b>${tests.length ? Math.max(...tests.map((t) => (t.score / t.max) * 100)).toFixed(0) + '%' : '—'}</b><span>best test score</span></div>
        <div class="stat"><b>${S.bookmarks.filter((id) => qById(id)?.papers.includes(S.paper)).length}</b><span>bookmarked</span></div>
      </div>
      <div class="card" style="margin-top:14px"><h3>Your data</h3><p class="small muted">Everything is stored only on this device. Export a backup file, or import one on another phone or browser.</p>
        <div class="row"><button class="btn" id="exp">Export backup</button><label class="btn">Import backup<input type="file" id="imp" accept="application/json" hidden></label><span class="spacer"></span><button class="btn danger" id="reset">Reset all</button></div></div>`;
    $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'gatementor-backup.json'; a.click(); };
    $('#imp').onchange = async (e) => { try { const d = JSON.parse(await e.target.files[0].text()); S = Object.assign(defaults(), d); save(); toast('Backup restored'); go(); } catch { toast('That file is not a valid backup'); } };
    $('#reset').onclick = async () => { if (await ask('Delete all your progress on this device? This cannot be undone.', 'Delete')) { S = defaults(); save(); go(); } };
  };

  /* ================= boot ================= */
  if (S.activeTest && !location.hash.startsWith('#/test')) toast('You have a test in progress — open Tests to continue');
  go();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.Capacitor && !/^(localhost|127\.)/.test(location.hostname)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
