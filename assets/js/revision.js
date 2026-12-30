window.renderFlashcards = function(subjId) {
  const el = document.getElementById('flashcard-stage');
  if (!el) return;
  const bag = window.CCEE_REVISION || {};
  const cards = (subjId && subjId !== 'all') ? (bag[subjId] || []) : Object.values(bag).flat();
  el.innerHTML = cards.map((c, i) => `
    <div class="card flashcard" onclick="this.querySelector('.fc-b').style.display = this.querySelector('.fc-b').style.display==='none'?'block':'none'">
      <div style="font-weight:700">${window.CCEEApp.esc(c.front)}</div>
      <div class="fc-b" style="display:none;margin-top:10px;color:var(--primary);font-size:0.92rem">${window.CCEEApp.esc(c.back)}</div>
      <div style="margin-top:8px;font-size:0.75rem;color:var(--muted)">Click to flip</div>
    </div>
  `).join('');
};
