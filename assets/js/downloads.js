window.renderDownloads = function() {
  const el = document.getElementById('downloads-grid');
  if (!el) return;
  const files = [
    ['Study_Guide.pdf', 'Complete Study Guide'],
    ['MCQ_Question_Bank.pdf', 'MCQ Question Bank (5 Options)'],
    ['Quick_Revision.pdf', 'Quick Revision Guide'],
    ['Mock_Examinations.pdf', 'Mock Examination Papers']
  ];
  el.innerHTML = (window.CCEE_SUBJECTS || []).map(s => `
    <div class="card">
      <h3 style="margin:0 0 8px">${window.CCEEApp.esc(s.name)}</h3>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${files.map(([fn, lbl]) => `<a class="btn btn-sm" style="justify-content:space-between" href="pdfs/${s.folder}/${fn}" download><span>${lbl}</span><span class="badge">PDF</span></a>`).join('')}
      </div>
    </div>
  `).join('');
};
