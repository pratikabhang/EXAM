window.runGlobalSearch = function(query) {
  const out = document.getElementById('search-results');
  if (!out) return;
  const q = (query || '').trim().toLowerCase();
  if (!q) { out.innerHTML = ''; return; }
  const hits = window.getAllQuestions().filter(item =>
    (item.question + ' ' + item.topic + ' ' + item.id + ' ' + item.explanation).toLowerCase().includes(q)
  ).slice(0, 15);
  if (!hits.length) {
    out.innerHTML = '<div class="card">No matching questions found.</div>';
    return;
  }
  out.innerHTML = `<div class="card"><strong>${hits.length} matching result(s):</strong><ul style="margin:8px 0 0 18px">` +
    hits.map(h => `<li><span class="badge">${h.id}</span> <strong>${window.CCEEApp.esc(h.topic)}:</strong> ${window.CCEEApp.esc(h.question.slice(0,120))}... <a href="practice.html?subject=${h.subjectId}">Practice</a></li>`).join('') +
    `</ul></div>`;
};
