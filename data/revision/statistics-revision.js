window.CCEE_REVISION = window.CCEE_REVISION || {};
window.CCEE_REVISION.stat = [
  {
    "front": "Central tendency robust to outliers?",
    "back": "Median (and IQR for spread)."
  },
  {
    "front": "NumPy vs Pandas variance default ddof?",
    "back": "NumPy defaults to ddof=0 (population); Pandas defaults to ddof=1 (sample)."
  },
  {
    "front": "Unequal variances t-test in SciPy?",
    "back": "scipy.stats.ttest_ind(a, b, equal_var=False) -> Welch's t-test."
  },
  {
    "front": "df.loc vs df.iloc?",
    "back": "loc = labels (inclusive stop); iloc = integer positions (exclusive stop)."
  },
  {
    "front": "Power BI Desktop file extension?",
    "back": ".pbix"
  }
];
