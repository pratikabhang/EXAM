window.renderDashboard = function() {
  const st = window.CCEEStorage.load();
  const allQ = window.getAllQuestions();
  const uniqueAttempted = Object.keys(st.attempts).filter(id => allQ.some(q => q.id === id)).length;
  const remaining = Math.max(0, allQ.length - uniqueAttempted);
  const acc = st.totalAttempts > 0 ? Math.round((st.correctAttempts / st.totalAttempts) * 100) : 0;

  const kpi = document.getElementById('dash-kpis');
  if (kpi) {
    kpi.innerHTML = `
      <div class="card kpi"><div class="label">Total Available MCQs</div><div class="val">${allQ.length}</div><div class="badge">5 options (A–E) each</div></div>
      <div class="card kpi"><div class="label">Unique Attempted</div><div class="val">${uniqueAttempted}</div><div class="badge">${remaining} remaining</div></div>
      <div class="card kpi"><div class="label">Overall Accuracy</div><div class="val">${acc}%</div><div class="badge">${st.correctAttempts} / ${st.totalAttempts} attempts</div></div>
      <div class="card kpi"><div class="label">Bookmarks</div><div class="val">${st.bookmarks.length}</div><div class="badge">Mock runs: ${st.mockHistory.length}</div></div>
    `;
  }

  const cd = document.getElementById('exam-countdown');
  if (cd) {
    const target = new Date('2027-01-13T11:30:00+05:30').getTime();
    const diff = target - Date.now();
    if (diff > 0) {
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      cd.textContent = `${d}d ${h}h ${m}m until first confirmed CCEE exam (13 Jan 2027, 11:30 AM IST)`;
    } else {
      cd.textContent = 'CCEE January 2027 exam window reached (Asia/Kolkata).';
    }
  }

  const grid = document.getElementById('subject-cards');
  if (grid) {
    grid.innerHTML = (window.CCEE_SUBJECTS || []).map(s => {
      const qs = (window.CCEE_QUESTIONS && window.CCEE_QUESTIONS[s.id]) || [];
      const done = qs.filter(q => st.attempts[q.id]).length;
      const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
      const mods = (window.CCEE_SYLLABUS && window.CCEE_SYLLABUS[s.id]) || [];
      return `
        <div class="card" style="border-top:4px solid ${s.accent}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <h3 style="margin:0;font-size:1.05rem">${window.CCEEApp.esc(s.name)}</h3>
            <span class="badge">${s.examConfirmed ? s.marks + ' Marks' : 'Supp.'}</span>
          </div>
          <p style="font-size:0.83rem;color:var(--muted);margin:6px 0">${window.CCEEApp.esc(s.examDateDisplay)}</p>
          <p style="font-size:0.86rem;margin:6px 0">${mods.length} modules &bull; <strong>${qs.length}</strong> MCQs (${done} attempted)</p>
          <div class="progress"><span style="width:${pct}%;background:${s.accent}"></span></div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
            <a class="btn btn-sm btn-primary" href="${s.page}">Study</a>
            <a class="btn btn-sm" href="practice.html?subject=${s.id}">Practice</a>
            <a class="btn btn-sm" href="mock-exam.html?subject=${s.id}">Mock</a>
            <a class="btn btn-sm" href="pdfs/${s.folder}/Study_Guide.pdf" download>PDF</a>
          </div>
        </div>
      `;
    }).join('');
  }
};
