window.CCEE_STORAGE_KEY = 'cdac_acc_hpc_ai_ccee_2027_v1';
window.CCEEStorage = {
  defaults() {
    return {
      version: 1,
      theme: 'light',
      attempts: {},      // qid -> { count, lastSelectedId, lastCorrect, history: [] }
      totalAttempts: 0,
      correctAttempts: 0,
      bookmarks: [],     // [qid]
      completedModules: [],
      mockHistory: [],
      activeMock: null,
      activePractice: null,
      dailyTarget: 20,
      flashcardsUnderstood: []
    };
  },
  load() {
    try {
      const raw = localStorage.getItem(window.CCEE_STORAGE_KEY);
      if (!raw) return this.defaults();
      const parsed = JSON.parse(raw);
      return Object.assign(this.defaults(), parsed);
    } catch (e) {
      return this.defaults();
    }
  },
  save(state) {
    try { localStorage.setItem(window.CCEE_STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  },
  recordAttempt(qid, selectedOptionId, isCorrect) {
    const s = this.load();
    s.totalAttempts += 1;
    if (isCorrect) s.correctAttempts += 1;
    if (!s.attempts[qid]) s.attempts[qid] = { count: 0, lastSelectedId: null, lastCorrect: false, history: [] };
    s.attempts[qid].count += 1;
    s.attempts[qid].lastSelectedId = selectedOptionId;
    s.attempts[qid].lastCorrect = !!isCorrect;
    s.attempts[qid].history.push({ t: Date.now(), ok: !!isCorrect });
    this.save(s);
    return s;
  },
  toggleBookmark(qid) {
    const s = this.load();
    const idx = s.bookmarks.indexOf(qid);
    if (idx >= 0) s.bookmarks.splice(idx, 1); else s.bookmarks.push(qid);
    this.save(s);
    return s.bookmarks.includes(qid);
  },
  exportJSON() {
    const blob = new Blob([JSON.stringify(this.load(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ccee-2027-progress.json';
    a.click();
  },
  importJSON(file, cb) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const obj = JSON.parse(r.result);
        if (!obj || typeof obj !== 'object' || !('attempts' in obj)) return cb(false, 'Invalid progress schema.');
        this.save(Object.assign(this.defaults(), obj));
        cb(true, 'Progress imported successfully.');
      } catch (e) { cb(false, 'Failed to parse JSON file.'); }
    };
    r.readAsText(file);
  },
  reset() {
    localStorage.removeItem(window.CCEE_STORAGE_KEY);
  }
};
