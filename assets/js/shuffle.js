window.shuffleArray = function(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};
window.OPT_LABELS = ['A', 'B', 'C', 'D', 'E'];
window.getAllQuestions = function() {
  const bag = window.CCEE_QUESTIONS || {};
  return Object.values(bag).flat();
};
