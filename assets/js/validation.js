window.runClientValidation = function() {
  const all = window.getAllQuestions();
  const ids = new Set();
  let dup = 0, badOpt = 0, badKey = 0;
  all.forEach(q => {
    if (ids.has(q.id)) dup++; else ids.add(q.id);
    if (!Array.isArray(q.options) || q.options.length !== 5) badOpt++;
    if (!q.options.some(o => o.id === q.correctOptionId)) badKey++;
  });
  return { total: all.length, duplicates: dup, badOptions: badOpt, badKeys: badKey };
};
