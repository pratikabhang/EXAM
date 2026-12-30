window.CCEE_STUDY = window.CCEE_STUDY || {};
window.CCEE_STUDY.stat = [
  {
    "moduleId": "stat-m1",
    "title": "Descriptive Statistics",
    "summary": "Summarizes central tendency and dispersion of datasets.",
    "points": [
      "Mean is sensitive to outliers; Median & IQR are robust",
      "IQR = Q3 - Q1 (middle 50% spread)",
      "CV = (SD / Mean) * 100%",
      "Sample variance uses n - 1 (Bessel's correction); Pandas ddof=1, NumPy ddof=0"
    ]
  },
  {
    "moduleId": "stat-m2",
    "title": "Probability & Distributions",
    "summary": "Models uncertainty and connects theoretical distributions to sample means.",
    "points": [
      "CLT: sampling distribution of sample mean approaches Normal as n grows",
      "CDF F(x) = P(X <= x); integral of PDF f(x)",
      "Continuous RV: P(X = exact point) = 0",
      "scipy.stats.shapiro() tests normality (H0 = normal)"
    ]
  },
  {
    "moduleId": "stat-m3",
    "title": "Inferential Statistics",
    "summary": "Draws conclusions about populations from samples.",
    "points": [
      "p < alpha -> reject H0; never 'accept H0' with 100% certainty",
      "Type I error (alpha) = reject true H0; Type II (beta) = fail to reject false H0",
      "Unequal variances two-sample test: ttest_ind(..., equal_var=False) (Welch's t-test)"
    ]
  },
  {
    "moduleId": "stat-m4",
    "title": "EDA with NumPy & Pandas",
    "summary": "Fast vectorized arrays and labeled tabular wrangling.",
    "points": [
      "Z-score normalization: (arr - mean) / std",
      "Boolean masking: arr[arr > 50] = -1",
      "Broadcasting aligns shapes from the RIGHT (equal or 1)",
      "df.loc = labels (inclusive stop); df.iloc = integer positions (exclusive stop)",
      "pd.merge(df1, df2, on='key') performs SQL-style joins"
    ]
  },
  {
    "moduleId": "stat-m5",
    "title": "Multi-Modal Data & Web Scraping",
    "summary": "Handles HTML, text, tabular, image, audio, and video inputs.",
    "points": [
      "BeautifulSoup: find() = first match; find_all() = all matches",
      "Images: PIL / OpenCV (grayscale, resize)",
      "Audio: Librosa / PyDub",
      "Video: cv2.VideoCapture() reads frames from .mp4"
    ]
  },
  {
    "moduleId": "stat-m6",
    "title": "Power BI Visualization",
    "summary": "Interactive business intelligence dashboards and reporting.",
    "points": [
      "Import CSV/Excel/SQL/Web and build table relationships",
      "Slicers = interactive on-canvas filters",
      "Drill-through navigates to detailed product/category views",
      "Power BI Desktop file format = .pbix"
    ]
  }
];
