window.CCEEApp = {
  init(rootPrefix, activeKey) {
    const st = window.CCEEStorage.load();
    document.documentElement.setAttribute('data-theme', st.theme || 'light');
    window.CCEENav.buildSidebar(rootPrefix, activeKey);
    const mb = document.getElementById('menu-btn');
    if (mb) mb.addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
  },
  toggleTheme() {
    const s = window.CCEEStorage.load();
    s.theme = s.theme === 'dark' ? 'light' : 'dark';
    window.CCEEStorage.save(s);
    document.documentElement.setAttribute('data-theme', s.theme);
  },
  esc(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }
};
