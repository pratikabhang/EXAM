window.MockEngine = {
  timer: null,
  start(subjId, durationMin, posMark, negMark) {
    let pool = (subjId && subjId !== 'all') ? ((window.CCEE_QUESTIONS||{})[subjId]||[]) : window.getAllQuestions();
    pool = window.shuffleArray(pool);
    const mock = {
      id: 'mock-' + Date.now(),
      subjectId: subjId,
      posMark: parseFloat(posMark) || 1,
      negMark: parseFloat(negMark) || 0,
      endTs: Date.now() + (parseInt(durationMin,10)||60) * 60 * 1000,
      idx: 0,
      submitted: false,
      items: pool.map(q => ({
        q,
        options: window.shuffleArray(q.options),
        selectedId: null,
        review: false
      }))
    };
    const st = window.CCEEStorage.load();
    st.activeMock = mock;
    window.CCEEStorage.save(st);
    this.resume();
  },
  resume() {
    const st = window.CCEEStorage.load();
    if (!st.activeMock) return;
    if (this.timer) clearInterval(this.timer);
    if (!st.activeMock.submitted && Date.now() >= st.activeMock.endTs) {
      this.submit();
      return;
    }
    this.render();
    if (!st.activeMock.submitted) {
      this.timer = setInterval(() => {
        const s = window.CCEEStorage.load();
        if (!s.activeMock || s.activeMock.submitted) { clearInterval(this.timer); return; }
        const left = s.activeMock.endTs - Date.now();
        const tEl = document.getElementById('mock-timer');
        if (left <= 0) { clearInterval(this.timer); this.submit(); return; }
        if (tEl) {
          const mm = Math.floor(left / 60000);
          const ss = Math.floor((left % 60000) / 1000);
          tEl.textContent = `${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
        }
      }, 500);
    }
  },
  pick(optId) {
    const st = window.CCEEStorage.load();
    if (!st.activeMock || st.activeMock.submitted) return;
    st.activeMock.items[st.activeMock.idx].selectedId = optId;
    window.CCEEStorage.save(st);
    this.render();
  },
  toggleReview() {
    const st = window.CCEEStorage.load();
    if (!st.activeMock || st.activeMock.submitted) return;
    const it = st.activeMock.items[st.activeMock.idx];
    it.review = !it.review;
    window.CCEEStorage.save(st);
    this.render();
  },
  clearResp() {
    const st = window.CCEEStorage.load();
    if (!st.activeMock || st.activeMock.submitted) return;
    st.activeMock.items[st.activeMock.idx].selectedId = null;
    window.CCEEStorage.save(st);
    this.render();
  },
  go(i) {
    const st = window.CCEEStorage.load();
    if (!st.activeMock) return;
    if (i >= 0 && i < st.activeMock.items.length) {
      st.activeMock.idx = i;
      window.CCEEStorage.save(st);
      this.render();
    }
  },
  submit() {
    const st = window.CCEEStorage.load();
    if (!st.activeMock || st.activeMock.submitted) return;
    const m = st.activeMock;
    m.submitted = true;
    let ok = 0, bad = 0, skip = 0;
    m.items.forEach(it => {
      if (!it.selectedId) { skip++; return; }
      const isOk = it.selectedId === it.q.correctOptionId;
      if (isOk) ok++; else bad++;
      st.totalAttempts += 1;
      if (isOk) st.correctAttempts += 1;
      if (!st.attempts[it.q.id]) st.attempts[it.q.id] = { count: 0, lastSelectedId: null, lastCorrect: false, history: [] };
      st.attempts[it.q.id].count += 1;
      st.attempts[it.q.id].lastSelectedId = it.selectedId;
      st.attempts[it.q.id].lastCorrect = isOk;
    });
    const score = (ok * m.posMark) - (bad * m.negMark);
    const maxScore = m.items.length * m.posMark;
    m.result = { ok, bad, skip, score, maxScore, pct: maxScore ? Math.round((score / maxScore) * 100) : 0 };
    st.mockHistory.push({ date: new Date().toISOString().slice(0,10), subject: m.subjectId, ok, bad, skip, score, maxScore });
    window.CCEEStorage.save(st);
    this.render();
  },
  render() {
    const stage = document.getElementById('mock-stage');
    const st = window.CCEEStorage.load();
    if (!stage || !st.activeMock) return;
    const m = st.activeMock;
    if (m.submitted) {
      const r = m.result;
      stage.innerHTML = `<div class="card">
        <h2 style="margin-top:0">Mock Examination Summary</h2>
        <div class="grid grid-4" style="margin:12px 0">
          <div class="card kpi"><div class="label">Score</div><div class="val">${r.score.toFixed(2)} / ${r.maxScore}</div></div>
          <div class="card kpi"><div class="label">Correct</div><div class="val" style="color:var(--success)">${r.ok}</div></div>
          <div class="card kpi"><div class="label">Incorrect</div><div class="val" style="color:var(--danger)">${r.bad}</div></div>
          <div class="card kpi"><div class="label">Unattempted</div><div class="val">${r.skip}</div></div>
        </div>
        <h3>Detailed Solutions</h3>
        ${m.items.map((it, idx) => {
          const isOk = it.selectedId === it.q.correctOptionId;
          const corOpt = it.options.find(o => o.id === it.q.correctOptionId);
          const corLbl = window.OPT_LABELS[it.options.indexOf(corOpt)];
          return `<div class="exp-box ${it.selectedId ? (isOk?'is-ok':'is-bad') : ''}">
            <strong>Q${idx+1} (${it.q.id}):</strong> ${window.CCEEApp.esc(it.q.question)}<br>
            <strong>Correct Answer:</strong> ${corLbl} &mdash; ${window.CCEEApp.esc(corOpt.text)}<br>
            <span>${window.CCEEApp.esc(it.q.explanation)}</span>
          </div>`;
        }).join('')}
      </div>`;
      return;
    }
    const it = m.items[m.idx];
    const pal = m.items.map((x, i) => {
      let c = 'pal-btn';
      if (x.review) c += ' rev';
      else if (x.selectedId) c += ' ans';
      if (i === m.idx) c += ' cur';
      return `<button class="${c}" onclick="window.MockEngine.go(${i})">${i+1}</button>`;
    }).join('');
    stage.innerHTML = `<div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <div><strong>Question ${m.idx+1} of ${m.items.length}</strong> &nbsp;<span class="badge">${it.q.id}</span></div>
        <div style="font-weight:800;font-size:1.1rem;color:var(--primary)">Time Left: <span id="mock-timer">--:--</span></div>
      </div>
      <div class="palette">${pal}</div>
      <h3 style="margin:12px 0">${window.CCEEApp.esc(it.q.question)}</h3>
      ${it.options.map((opt, i) => `<button class="opt-btn ${it.selectedId===opt.id?'selected':''}" onclick="window.MockEngine.pick('${opt.id}')">
        <span class="opt-lbl">${window.OPT_LABELS[i]}</span><span>${window.CCEEApp.esc(opt.text)}</span></button>`).join('')}
      <div class="controls-row" style="margin-top:14px">
        <button class="btn" onclick="window.MockEngine.go(${m.idx-1})" ${m.idx===0?'disabled':''}>Previous</button>
        <button class="btn" onclick="window.MockEngine.clearResp()">Clear Response</button>
        <button class="btn" onclick="window.MockEngine.toggleReview()">${it.review?'Unmark Review':'Mark for Review'}</button>
        <button class="btn btn-primary" onclick="window.MockEngine.go(${m.idx+1})" ${m.idx===m.items.length-1?'disabled':''}>Next</button>
        <button class="btn btn-danger" onclick="if(confirm('Submit mock exam now?')) window.MockEngine.submit()">Submit Exam</button>
      </div>
    </div>`;
  }
};
