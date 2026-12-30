window.PracticeEngine = {
  session: null,
  start(opts) {
    const all = window.getAllQuestions();
    const st = window.CCEEStorage.load();
    let pool = all.filter(q => {
      if (opts.subject && opts.subject !== 'all' && q.subjectId !== opts.subject) return false;
      if (opts.difficulty && opts.difficulty !== 'all' && q.difficulty !== opts.difficulty) return false;
      if (opts.mode === 'incorrect') return st.attempts[q.id] && !st.attempts[q.id].lastCorrect;
      if (opts.mode === 'bookmarked') return st.bookmarks.includes(q.id);
      if (opts.mode === 'unattempted') return !st.attempts[q.id];
      return true;
    });
    if (!pool.length) {
      document.getElementById('practice-stage').innerHTML = '<div class="card">No questions match this filter. Try another selection.</div>';
      return;
    }
    if (opts.order === 'random') pool = window.shuffleArray(pool);
    else if (opts.order === 'easy-hard') {
      const rank = { Easy: 1, Medium: 2, Hard: 3 };
      pool = [...pool].sort((a,b) => (rank[a.difficulty]||2) - (rank[b.difficulty]||2));
    } else if (opts.order === 'hard-easy') {
      const rank = { Easy: 1, Medium: 2, Hard: 3 };
      pool = [...pool].sort((a,b) => (rank[b.difficulty]||2) - (rank[a.difficulty]||2));
    }
    const count = opts.count === 'all' ? pool.length : Math.min(pool.length, parseInt(opts.count, 10) || pool.length);
    pool = pool.slice(0, count);

    this.session = {
      items: pool.map(q => ({
        qid: q.id,
        q,
        options: opts.shuffleOpts ? window.shuffleArray(q.options) : [...q.options],
        selectedId: null,
        checked: false
      })),
      idx: 0,
      immediate: opts.immediate !== false
    };
    this.render();
  },
  pick(optId) {
    const it = this.session.items[this.session.idx];
    if (it.checked) return;
    it.selectedId = optId;
    if (this.session.immediate) {
      it.checked = true;
      const isOk = optId === it.q.correctOptionId;
      window.CCEEStorage.recordAttempt(it.q.id, optId, isOk);
    }
    this.render();
  },
  check() {
    const it = this.session.items[this.session.idx];
    if (!it.selectedId || it.checked) return;
    it.checked = true;
    const isOk = it.selectedId === it.q.correctOptionId;
    window.CCEEStorage.recordAttempt(it.q.id, it.selectedId, isOk);
    this.render();
  },
  retryCurrent() {
    const it = this.session.items[this.session.idx];
    it.selectedId = null;
    it.checked = false;
    this.render();
  },
  go(delta) {
    const n = this.session.idx + delta;
    if (n >= 0 && n < this.session.items.length) {
      this.session.idx = n;
      this.render();
    }
  },
  bookmark() {
    const it = this.session.items[this.session.idx];
    window.CCEEStorage.toggleBookmark(it.q.id);
    this.render();
  },
  render() {
    const stage = document.getElementById('practice-stage');
    if (!stage || !this.session) return;
    const s = this.session;
    const it = s.items[s.idx];
    const q = it.q;
    const st = window.CCEEStorage.load();
    const isBm = st.bookmarks.includes(q.id);
    const doneCount = s.items.filter(x => x.checked).length;
    const okCount = s.items.filter(x => x.checked && x.selectedId === x.q.correctOptionId).length;
    const diffClass = 'badge-' + q.difficulty.toLowerCase();

    let optsHtml = '';
    let selectedLabel = '', selectedText = '', correctLabel = '', correctText = '';
    it.options.forEach((opt, i) => {
      const lbl = window.OPT_LABELS[i];
      if (opt.id === it.selectedId) { selectedLabel = lbl; selectedText = opt.text; }
      if (opt.id === q.correctOptionId) { correctLabel = lbl; correctText = opt.text; }
      let cls = 'opt-btn';
      if (it.checked) {
        if (opt.id === q.correctOptionId) cls += ' correct';
        else if (opt.id === it.selectedId) cls += ' wrong';
      } else if (opt.id === it.selectedId) cls += ' selected';
      optsHtml += `<button class="${cls}" ${it.checked?'disabled':''} onclick="window.PracticeEngine.pick('${opt.id}')">
        <span class="opt-lbl">${lbl}</span><span>${window.CCEEApp.esc(opt.text)}</span></button>`;
    });

    let expHtml = '';
    if (it.checked) {
      const isOk = it.selectedId === q.correctOptionId;
      expHtml = `<div class="exp-box ${isOk?'is-ok':'is-bad'}">
        <h4 style="margin:0 0 8px;color:${isOk?'var(--success)':'var(--danger)'}">${isOk ? 'Correct Answer!' : 'Incorrect Answer'}</h4>
        <p style="margin:4px 0"><strong>Your Answer:</strong> ${selectedLabel} &mdash; ${window.CCEEApp.esc(selectedText)}</p>
        <p style="margin:4px 0"><strong>Correct Answer:</strong> ${correctLabel} &mdash; <strong>${window.CCEEApp.esc(correctText)}</strong></p>
        <p style="margin:10px 0 6px"><strong>Detailed Explanation:</strong> ${window.CCEEApp.esc(q.explanation)}</p>
        <div style="margin:8px 0"><strong>Option-wise Explanation:</strong><ul style="margin:4px 0 0 18px">
          ${it.options.map((o,i) => `<li><strong>${window.OPT_LABELS[i]} (${window.CCEEApp.esc(o.text)}):</strong> ${window.CCEEApp.esc(o.explanation)}</li>`).join('')}
        </ul></div>
        <p style="margin:6px 0"><strong>Example:</strong> ${window.CCEEApp.esc(q.example)}</p>
        <p style="margin:6px 0"><strong>Exam Trap:</strong> ${window.CCEEApp.esc(q.examTrap)}</p>
        <p style="margin:6px 0"><strong>Key Takeaway:</strong> ${window.CCEEApp.esc(q.keyTakeaway)}</p>
        <p style="margin:6px 0;font-size:0.8rem;color:var(--muted)">Source: ${window.CCEEApp.esc((q.sourceReferences||[]).join(', '))}</p>
      </div>`;
    }

    stage.innerHTML = `<div class="card">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px">
        <div><strong>Question ${s.idx + 1} of ${s.items.length}</strong> &nbsp;<span class="badge">${q.id}</span> <span class="badge ${diffClass}">${q.difficulty}</span> <span class="badge">${window.CCEEApp.esc(q.topic)}</span></div>
        <div style="font-size:0.85rem;color:var(--muted)">Checked: ${doneCount}/${s.items.length} &bull; Correct: ${okCount}</div>
      </div>
      <h3 style="margin:8px 0 14px;font-size:1.1rem">${window.CCEEApp.esc(q.question)}</h3>
      ${optsHtml}
      <div class="controls-row" style="margin-top:14px">
        <button class="btn" onclick="window.PracticeEngine.go(-1)" ${s.idx===0?'disabled':''}>Previous</button>
        ${(!s.immediate && !it.checked) ? `<button class="btn btn-primary" onclick="window.PracticeEngine.check()" ${!it.selectedId?'disabled':''}>Check Answer</button>` : ''}
        ${it.checked ? `<button class="btn" onclick="window.PracticeEngine.retryCurrent()">Retry</button>` : ''}
        <button class="btn btn-primary" onclick="window.PracticeEngine.go(1)" ${s.idx===s.items.length-1?'disabled':''}>Next Question</button>
        <button class="btn" onclick="window.PracticeEngine.bookmark()">${isBm ? 'Bookmarked' : 'Bookmark'}</button>
      </div>
      ${expHtml}
    </div>`;
  }
};
