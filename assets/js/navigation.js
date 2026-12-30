window.CCEENav = {
  buildSidebar(rootPrefix, activeKey) {
    const el = document.getElementById('sidebar');
    if (!el) return;
    const links = [
      ['home', 'index.html', 'Dashboard'],
      ['practice', 'practice.html', 'Practice Mode'],
      ['mock', 'mock-exam.html', 'Mock Exams'],
      ['revision', 'revision.html', 'Smart Revision'],
      ['analytics', 'analytics.html', 'Analytics'],
      ['plan', 'study-plan.html', 'Study Plan'],
      ['coverage', 'syllabus-coverage.html', 'Syllabus Coverage'],
      ['downloads', 'downloads.html', 'PDF Downloads']
    ];
    const subjs = window.CCEE_SUBJECTS || [];
    let html = `<div class="brand"><div>CCEE 2027 Portal<small>C-DAC ACC-HPC-AI</small></div></div>`;
    html += `<div class="nav-group">Platform</div>`;
    links.forEach(([k, href, lbl]) => {
      html += `<a class="nav-link ${activeKey===k?'active':''}" href="${rootPrefix}${href}">${lbl}</a>`;
    });
    html += `<div class="nav-group">6 Subjects</div>`;
    subjs.forEach(s => {
      html += `<a class="nav-link ${activeKey===s.id?'active':''}" href="${rootPrefix}${s.page}">${s.shortName}</a>`;
    });
    html += `<div class="nav-group">Tools</div>`;
    html += `<button class="btn btn-sm" style="width:100%;margin-top:4px" onclick="window.CCEEApp.toggleTheme()">Toggle Light / Dark</button>`;
    el.innerHTML = html;
  }
};
