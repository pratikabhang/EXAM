window.renderAnalytics = function() {
  const st = window.CCEEStorage.load();
  const subjs = window.CCEE_SUBJECTS || [];
  const box = document.getElementById('analytics-body');
  if (!box) return;
  let rows = subjs.map(s => {
    const qs = (window.CCEE_QUESTIONS && window.CCEE_QUESTIONS[s.id]) || [];
    const done = qs.filter(q => st.attempts[q.id]).length;
    const ok = qs.filter(q => st.attempts[q.id] && st.attempts[q.id].lastCorrect).length;
    const acc = done ? Math.round((ok / done) * 100) : 0;
    return `<tr><td><strong>${window.CCEEApp.esc(s.name)}</strong></td><td>${qs.length}</td><td>${done}</td><td>${ok}</td><td>${acc}%</td></tr>`;
  }).join('');
  box.innerHTML = `<div class="table-wrap"><table><thead><tr><th>Subject</th><th>Bank Size</th><th>Unique Attempted</th><th>Last Correct</th><th>Accuracy</th></tr></thead><tbody>${rows}</tbody></table></div>`;
};
