window.CCEE_QUESTIONS = window.CCEE_QUESTIONS || {};
window.CCEE_QUESTIONS.stat = [
  {
    "id": "STAT-Q001",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-mean-vs-median"
    ],
    "topic": "Central Tendency",
    "subtopic": "Mean vs Median",
    "difficulty": "Easy",
    "questionType": "Conceptual",
    "question": "Which measure of central tendency is **most robust (least sensitive)** to extreme outliers in a skewed dataset?",
    "options": [
      {
        "id": "opt-01",
        "text": "Arithmetic Mean",
        "explanation": "Heavily pulled toward extreme high or low outliers."
      },
      {
        "id": "opt-02",
        "text": "Median",
        "explanation": "Correct. Depends only on middle rank position, ignoring outlier magnitude."
      },
      {
        "id": "opt-03",
        "text": "Range",
        "explanation": "Measure of dispersion calculated from max - min, extremely sensitive to outliers."
      },
      {
        "id": "opt-04",
        "text": "Standard Deviation",
        "explanation": "Measure of dispersion based on squared deviations from mean."
      },
      {
        "id": "opt-05",
        "text": "Variance",
        "explanation": "Squared deviation measure; highly inflated by outliers."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The median splits ordered data into two equal halves, making it unaffected by extreme tails.",
    "example": "Median income is preferred over mean income because billionaires distort the mean upward.",
    "examTrap": "Choosing mean for heavily skewed salary/housing data.",
    "keyTakeaway": "Skewed/outlier data -> prefer Median & IQR.",
    "sourceReferences": [
      "Statistical.pdf, Session 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q002",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-iqr"
    ],
    "topic": "Dispersion",
    "subtopic": "IQR",
    "difficulty": "Easy",
    "questionType": "Formula",
    "question": "How is the **Interquartile Range (IQR)** defined?",
    "options": [
      {
        "id": "opt-01",
        "text": "Q3 + Q1",
        "explanation": "Sum of quartiles, not spread."
      },
      {
        "id": "opt-02",
        "text": "Q3 - Q1",
        "explanation": "Correct. Measures the spread of the middle 50% of ordered data."
      },
      {
        "id": "opt-03",
        "text": "Max - Min",
        "explanation": "Definition of total Range."
      },
      {
        "id": "opt-04",
        "text": "(Q3 - Q1) / 2",
        "explanation": "Definition of semi-interquartile range (quartile deviation)."
      },
      {
        "id": "opt-05",
        "text": "Mean - Median",
        "explanation": "Not a measure of interquartile spread."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "IQR = Q3 (75th percentile) - Q1 (25th percentile), forming the basis for boxplot whiskers and outlier fences.",
    "example": "Points below Q1 - 1.5*IQR or above Q3 + 1.5*IQR are flagged as potential outliers.",
    "examTrap": "Confusing IQR with total Range (Max - Min).",
    "keyTakeaway": "IQR = Q3 - Q1 (middle 50% spread).",
    "sourceReferences": [
      "Statistical.pdf, Session 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q003",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-coefficient-of-var"
    ],
    "topic": "Dispersion",
    "subtopic": "Coefficient of Variation",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "Dataset A has mean 50 and standard deviation 10. What is its **Coefficient of Variation (CV)**?",
    "options": [
      {
        "id": "opt-01",
        "text": "5%",
        "explanation": "Incorrect; computes 50/10 divided by 100."
      },
      {
        "id": "opt-02",
        "text": "20%",
        "explanation": "Correct: (SD / Mean) x 100 = (10 / 50) x 100 = 20%."
      },
      {
        "id": "opt-03",
        "text": "25%",
        "explanation": "Incorrect arithmetic."
      },
      {
        "id": "opt-04",
        "text": "50%",
        "explanation": "Incorrect; confuses mean with CV."
      },
      {
        "id": "opt-05",
        "text": "500%",
        "explanation": "Incorrectly inverted: (Mean / SD) x 100."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "CV = (s / mean) x 100% is a unitless measure allowing comparison of relative variability across datasets with different scales.",
    "example": "Comparing stock volatility across low-price and high-price stocks.",
    "examTrap": "Inverting the ratio as Mean / SD.",
    "keyTakeaway": "CV = (SD / Mean) x 100%.",
    "sourceReferences": [
      "Statistical.pdf, Session 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q004",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-sample-vs-populati"
    ],
    "topic": "Variance",
    "subtopic": "Sample vs Population",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Why does the **sample variance** formula divide by $(n - 1)$ instead of $n$?",
    "options": [
      {
        "id": "opt-01",
        "text": "To make the number smaller",
        "explanation": "False; dividing by n - 1 makes variance larger."
      },
      {
        "id": "opt-02",
        "text": "Bessel's correction: corrects downward bias when estimating population variance from a sample mean",
        "explanation": "Correct."
      },
      {
        "id": "opt-03",
        "text": "Because Python arrays are 1-indexed",
        "explanation": "False; Python is 0-indexed."
      },
      {
        "id": "opt-04",
        "text": "To eliminate standard deviation units",
        "explanation": "False; variance still has squared units."
      },
      {
        "id": "opt-05",
        "text": "To ensure negative variance is possible",
        "explanation": "False; variance is always non-negative."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Using the sample mean instead of the true population mean consumes 1 degree of freedom; dividing by (n - 1) yields an unbiased estimator.",
    "example": "In NumPy `np.var(x, ddof=1)` gives sample variance (Pandas `.var()` defaults to `ddof=1`).",
    "examTrap": "Forgetting NumPy defaults to ddof=0 while Pandas defaults to ddof=1!",
    "keyTakeaway": "Sample variance uses n - 1 (Bessel's correction).",
    "sourceReferences": [
      "Statistical.pdf, Session 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q005",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-central-limit-theo"
    ],
    "topic": "Probability",
    "subtopic": "Central Limit Theorem",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "What does the **Central Limit Theorem (CLT)** state as sample size $n$ becomes sufficiently large (typically $n \\ge 30$)?",
    "options": [
      {
        "id": "opt-01",
        "text": "The population itself becomes normal",
        "explanation": "False; the underlying population shape does not change."
      },
      {
        "id": "opt-02",
        "text": "The sampling distribution of the sample mean approaches a normal distribution regardless of population shape",
        "explanation": "Correct."
      },
      {
        "id": "opt-03",
        "text": "The sample variance drops to zero for any sample",
        "explanation": "False; standard error shrinks as sigma / sqrt(n)."
      },
      {
        "id": "opt-04",
        "text": "All outliers automatically disappear",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "The median becomes equal to the range",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "CLT enables z-tests, t-tests, and confidence intervals on sample means even when raw data is non-normal.",
    "example": "Rolling 50 dice repeatedly yields sample averages that form a bell curve.",
    "examTrap": "Saying 'the data becomes normal' instead of 'the distribution of the sample mean becomes normal'.",
    "keyTakeaway": "CLT applies to the sampling distribution of the sample mean.",
    "sourceReferences": [
      "Statistical.pdf, Session 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q006",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-pdf-vs-cdf"
    ],
    "topic": "Distributions",
    "subtopic": "PDF vs CDF",
    "difficulty": "Medium",
    "questionType": "Comparison",
    "question": "For a continuous random variable $X$, what is the relationship between its **PDF $f(x)$** and **CDF $F(x)$**?",
    "options": [
      {
        "id": "opt-01",
        "text": "F(x) = P(X <= x), which is the integral of f(t) from -infinity to x",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "f(x) = P(X <= x) always lies between 0 and 1",
        "explanation": "False; PDF height can exceed 1 (only total area equals 1)."
      },
      {
        "id": "opt-03",
        "text": "F(x) always decreases as x increases",
        "explanation": "False; CDF is monotonically non-decreasing from 0 to 1."
      },
      {
        "id": "opt-04",
        "text": "P(X = c) equals f(c) > 0 for every point c",
        "explanation": "False; for continuous RVs, P(X = c) = 0."
      },
      {
        "id": "opt-05",
        "text": "PDF and CDF are always identical functions",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "CDF accumulates probability up to x; differentiating CDF recovers the PDF.",
    "example": "In SciPy: `scipy.stats.norm.pdf(x)` vs `scipy.stats.norm.cdf(x)`.",
    "examTrap": "Assuming a PDF value cannot exceed 1 (e.g., Uniform(0, 0.5) has pdf = 2).",
    "keyTakeaway": "CDF = P(X <= x) = integral of PDF; P(X = exact point) = 0 for continuous RVs.",
    "sourceReferences": [
      "Statistical.pdf, Session 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q007",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-normality-test"
    ],
    "topic": "SciPy Stats",
    "subtopic": "Normality Test",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "Which SciPy test is commonly used to check whether a small-to-medium sample follows a **normal distribution**?",
    "options": [
      {
        "id": "opt-01",
        "text": "scipy.stats.shapiro()",
        "explanation": "Correct. Shapiro-Wilk test for normality."
      },
      {
        "id": "opt-02",
        "text": "scipy.stats.linregress()",
        "explanation": "Performs simple linear regression."
      },
      {
        "id": "opt-03",
        "text": "scipy.stats.pearsonr()",
        "explanation": "Measures linear correlation between two variables."
      },
      {
        "id": "opt-04",
        "text": "scipy.stats.mode()",
        "explanation": "Finds the most frequent value."
      },
      {
        "id": "opt-05",
        "text": "scipy.stats.iqr()",
        "explanation": "Computes interquartile range."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In `shapiro(data)`, the null hypothesis is that data is normally distributed; p < 0.05 suggests rejecting normality.",
    "example": "`stat, p = stats.shapiro(sample)`",
    "examTrap": "Misinterpreting p > 0.05 as 'proving' normality rather than 'failing to reject normality'.",
    "keyTakeaway": "Shapiro-Wilk tests normality: H0 = data is normal.",
    "sourceReferences": [
      "Statistical.pdf, Session 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q008",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-p-value"
    ],
    "topic": "Hypothesis Testing",
    "subtopic": "p-value",
    "difficulty": "Easy",
    "questionType": "Fundamental",
    "question": "At significance level $\\alpha = 0.05$, if a hypothesis test yields **$p = 0.012$**, what is the standard decision?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fail to reject H0 because p < 0.05",
        "explanation": "Inverted decision rule."
      },
      {
        "id": "opt-02",
        "text": "Reject the null hypothesis H0 because p < alpha",
        "explanation": "Correct. 0.012 < 0.05 provides evidence against H0."
      },
      {
        "id": "opt-03",
        "text": "Accept H0 with 100% certainty",
        "explanation": "Statistical tests never prove H0 with 100% certainty."
      },
      {
        "id": "opt-04",
        "text": "Increase alpha to 0.001 to force rejection",
        "explanation": "Invalid post-hoc p-hacking."
      },
      {
        "id": "opt-05",
        "text": "Discard the dataset",
        "explanation": "Unjustified."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "When p-value <= alpha, the observed data is unlikely under H0, so we reject H0.",
    "example": "Comparing two teaching methods: p = 0.012 suggests a statistically significant score difference.",
    "examTrap": "Saying 'accept H0' instead of 'fail to reject H0'.",
    "keyTakeaway": "If p < alpha -> Reject H0 ('If p is low, the null must go').",
    "sourceReferences": [
      "Statistical.pdf, Session 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q009",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-type-i-error"
    ],
    "topic": "Hypothesis Testing",
    "subtopic": "Type I Error",
    "difficulty": "Medium",
    "questionType": "Definition",
    "question": "What is a **Type I error (false positive)** in hypothesis testing?",
    "options": [
      {
        "id": "opt-01",
        "text": "Rejecting the null hypothesis H0 when H0 is actually true",
        "explanation": "Correct. Probability equals significance level alpha."
      },
      {
        "id": "opt-02",
        "text": "Failing to reject H0 when H0 is actually false",
        "explanation": "That is a Type II error (beta)."
      },
      {
        "id": "opt-03",
        "text": "Calculating the median instead of the mean",
        "explanation": "Data analysis error, not Type I/II error."
      },
      {
        "id": "opt-04",
        "text": "Using a sample larger than 100",
        "explanation": "Larger samples generally improve statistical power."
      },
      {
        "id": "opt-05",
        "text": "Reporting a 95% confidence interval",
        "explanation": "Standard interval estimation practice."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Type I error (alpha) = false alarm; Type II error (beta) = missed detection.",
    "example": "Convicting an innocent person when H0 = 'innocent'.",
    "examTrap": "Swapping Type I (reject true H0) and Type II (fail to reject false H0).",
    "keyTakeaway": "Type I = alpha = false positive; Type II = beta = false negative.",
    "sourceReferences": [
      "Statistical.pdf, Session 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q010",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-two-sample-t-test"
    ],
    "topic": "Hypothesis Testing",
    "subtopic": "Two-Sample t-test",
    "difficulty": "Hard",
    "questionType": "Practical",
    "question": "In `scipy.stats.ttest_ind(batch1, batch2, equal_var=False)`, which test is performed when two batches have **unequal variances**?",
    "options": [
      {
        "id": "opt-01",
        "text": "Paired t-test",
        "explanation": "Used for dependent/before-after samples (`ttest_rel`)."
      },
      {
        "id": "opt-02",
        "text": "Welch's t-test",
        "explanation": "Correct. Adjusts degrees of freedom for unequal variances."
      },
      {
        "id": "opt-03",
        "text": "Chi-square goodness-of-fit",
        "explanation": "For categorical frequency counts."
      },
      {
        "id": "opt-04",
        "text": "One-sample z-test",
        "explanation": "Requires known population sigma and one sample."
      },
      {
        "id": "opt-05",
        "text": "ANOVA F-test",
        "explanation": "For comparing 3+ group means."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Setting `equal_var=False` runs Welch's t-test, which is safer than Student's t-test when group variances differ.",
    "example": "Check variance equality first (e.g., Levene's test) before choosing equal_var.",
    "examTrap": "Assuming `ttest_ind` defaults to Welch's test (its default is `equal_var=True`).",
    "keyTakeaway": "Unequal variances -> `equal_var=False` (Welch's t-test).",
    "sourceReferences": [
      "Statistical.pdf, Session 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q011",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-array-normalizatio"
    ],
    "topic": "NumPy",
    "subtopic": "Array Normalization",
    "difficulty": "Medium",
    "questionType": "Code Output",
    "question": "If `a = np.array([10, 20, 30])`, what does `(a - a.mean()) / a.std()` produce?",
    "options": [
      {
        "id": "opt-01",
        "text": "Array scaled to [0, 1]",
        "explanation": "That is min-max normalization."
      },
      {
        "id": "opt-02",
        "text": "Zero-mean, unit-variance standardized array (z-scores)",
        "explanation": "Correct. Subtracting mean centers at 0; dividing by std sets variance to 1."
      },
      {
        "id": "opt-03",
        "text": "Array of all zeros",
        "explanation": "False."
      },
      {
        "id": "opt-04",
        "text": "Sorted reverse array",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "Scalar float representing variance",
        "explanation": "False; broadcasting preserves shape (3,)."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Standardization transforms data to mean 0 and std 1: [-1.2247, 0.0, 1.2247].",
    "example": "Commonly required in the Session 4 NumPy lab task.",
    "examTrap": "Confusing z-score standardization with min-max scaling.",
    "keyTakeaway": "Z-score = (x - mean) / std.",
    "sourceReferences": [
      "Statistical.pdf, Session 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q012",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-boolean-masking"
    ],
    "topic": "NumPy",
    "subtopic": "Boolean Masking",
    "difficulty": "Medium",
    "questionType": "Code Output",
    "question": "What does `arr[arr > 50] = -1` do on a 2D NumPy array `arr`?",
    "options": [
      {
        "id": "opt-01",
        "text": "Raises a SyntaxError",
        "explanation": "Valid NumPy boolean indexing."
      },
      {
        "id": "opt-02",
        "text": "Replaces every element strictly greater than 50 with -1 in-place",
        "explanation": "Correct."
      },
      {
        "id": "opt-03",
        "text": "Deletes all rows containing values > 50",
        "explanation": "False; modifies matching entries in-place."
      },
      {
        "id": "opt-04",
        "text": "Replaces elements equal to 50 only",
        "explanation": "False; condition is strictly `>`."
      },
      {
        "id": "opt-05",
        "text": "Sorts the array in descending order",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Boolean masking modifies matching elements directly without writing explicit Python loops.",
    "example": "Directly from the Session 4 NumPy lab assignment.",
    "examTrap": "Using `>=` vs `>` boundary off-by-one error.",
    "keyTakeaway": "Boolean indexing enables fast vectorized conditional updates.",
    "sourceReferences": [
      "Statistical.pdf, Session 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q013",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-broadcasting"
    ],
    "topic": "NumPy",
    "subtopic": "Broadcasting",
    "difficulty": "Hard",
    "questionType": "Conceptual",
    "question": "Which pair of NumPy array shapes is **compatible for broadcasting**?",
    "options": [
      {
        "id": "opt-01",
        "text": "(5, 4) and (5, 3)",
        "explanation": "Trailing dimensions 4 and 3 differ and neither is 1."
      },
      {
        "id": "opt-02",
        "text": "(5, 4) and (4,)",
        "explanation": "Correct. (4,) aligns to (1, 4) and broadcasts across 5 rows."
      },
      {
        "id": "opt-03",
        "text": "(3, 2) and (2, 3)",
        "explanation": "Incompatible trailing dimensions 2 vs 3."
      },
      {
        "id": "opt-04",
        "text": "(4, 5, 6) and (5, 4)",
        "explanation": "Middle/trailing dimensions clash."
      },
      {
        "id": "opt-05",
        "text": "(2, 2) and (3,)",
        "explanation": "Incompatible dimensions 2 vs 3."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Broadcasting aligns shapes from the right: dimensions match if they are equal or one of them is 1.",
    "example": "Subtracting a column mean vector of shape (4,) from a (5, 4) matrix.",
    "examTrap": "Aligning shapes from the LEFT instead of the RIGHT.",
    "keyTakeaway": "NumPy broadcasts right-to-left: equal or 1.",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q014",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-loc-vs-iloc"
    ],
    "topic": "Pandas",
    "subtopic": "loc vs iloc",
    "difficulty": "Easy",
    "questionType": "Comparison",
    "question": "In Pandas, what is the key difference between `df.loc` and `df.iloc`?",
    "options": [
      {
        "id": "opt-01",
        "text": "loc is label-based indexing; iloc is integer-position-based indexing",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "loc only works on CSV files; iloc only works on JSON",
        "explanation": "False; both work on any DataFrame."
      },
      {
        "id": "opt-03",
        "text": "iloc includes the stop index in slicing; loc excludes it",
        "explanation": "Opposite! loc is inclusive on both ends; iloc excludes stop."
      },
      {
        "id": "opt-04",
        "text": "loc mutates data permanently on read",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "iloc accepts string column names",
        "explanation": "False; iloc requires integer positions."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "`df.loc[0:2, 'col']` uses labels (inclusive stop); `df.iloc[0:2, 0]` uses 0-based positions (exclusive stop).",
    "example": "Always prefer `.loc`/`.iloc` over chained indexing `df['a'][0]`.",
    "examTrap": "Forgetting `.loc` slices INCLUDE the end label.",
    "keyTakeaway": "loc = labels (inclusive); iloc = integer positions (exclusive stop).",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q015",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-merging"
    ],
    "topic": "Pandas",
    "subtopic": "Merging",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "Which Pandas function combines `students_df` and `attendance_df` side-by-side based on a common `student_id` column?",
    "options": [
      {
        "id": "opt-01",
        "text": "pd.merge(students_df, attendance_df, on='student_id')",
        "explanation": "Correct relational join."
      },
      {
        "id": "opt-02",
        "text": "df.dropna()",
        "explanation": "Removes missing values."
      },
      {
        "id": "opt-03",
        "text": "df.describe()",
        "explanation": "Generates summary statistics."
      },
      {
        "id": "opt-04",
        "text": "df.sort_values()",
        "explanation": "Reorders rows."
      },
      {
        "id": "opt-05",
        "text": "df.to_csv()",
        "explanation": "Exports DataFrame to CSV."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "`pd.merge()` supports inner, left, right, and outer SQL-style joins on common keys.",
    "example": "Matches Session 5 lab: merging grades and attendance on Student ID.",
    "examTrap": "Using `pd.concat` without a key when row orders differ.",
    "keyTakeaway": "Join tables on a key with `pd.merge(..., on='key')`.",
    "sourceReferences": [
      "Statistical.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q016",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-beautifulsoup"
    ],
    "topic": "Web Scraping",
    "subtopic": "BeautifulSoup",
    "difficulty": "Easy",
    "questionType": "Syntax",
    "question": "In BeautifulSoup, which method returns a **list of all** `<h2>` tags inside a parsed HTML document `soup`?",
    "options": [
      {
        "id": "opt-01",
        "text": "soup.find_all('h2')",
        "explanation": "Correct. Returns a ResultSet/list of every matching tag."
      },
      {
        "id": "opt-02",
        "text": "soup.find('h2')",
        "explanation": "Returns only the FIRST matching tag."
      },
      {
        "id": "opt-03",
        "text": "soup.delete('h2')",
        "explanation": "Not a BeautifulSoup search method."
      },
      {
        "id": "opt-04",
        "text": "soup.get_csv('h2')",
        "explanation": "Does not exist."
      },
      {
        "id": "opt-05",
        "text": "soup.rename('h2')",
        "explanation": "Does not extract tags."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "`soup.find_all(['h2', 'p'])` retrieves every `<h2>` and `<p>` element in order.",
    "example": "Used in Session 5 lab to extract announcements from `sample.html`.",
    "examTrap": "Using `find()` when you need ALL matching elements.",
    "keyTakeaway": "find() = first match; find_all() = all matches.",
    "sourceReferences": [
      "Statistical.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q017",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv-video"
    ],
    "topic": "Multi-Modal Data",
    "subtopic": "OpenCV Video",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "Which OpenCV class is used to open an `.mp4` video file and read frames in Python?",
    "options": [
      {
        "id": "opt-01",
        "text": "cv2.VideoCapture('event_clip.mp4')",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "cv2.imread('event_clip.mp4')",
        "explanation": "Reads static images only, not video streams."
      },
      {
        "id": "opt-03",
        "text": "pd.read_mp4('event_clip.mp4')",
        "explanation": "Does not exist in Pandas."
      },
      {
        "id": "opt-04",
        "text": "Image.open('event_clip.mp4')",
        "explanation": "PIL handles images, not MP4 video frames."
      },
      {
        "id": "opt-05",
        "text": "requests.get('event_clip.mp4')",
        "explanation": "HTTP client, not a video decoder."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "`cap = cv2.VideoCapture('event_clip.mp4'); ret, frame = cap.read()` extracts the first frame; save with `cv2.imwrite()`.",
    "example": "Directly from Session 5 Video lab task.",
    "examTrap": "Trying to pass a video path to `cv2.imread()`.",
    "keyTakeaway": "OpenCV reads videos with `cv2.VideoCapture()`.",
    "sourceReferences": [
      "Statistical.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q018",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-audio-&-image-libr"
    ],
    "topic": "Multi-Modal Data",
    "subtopic": "Audio & Image Libraries",
    "difficulty": "Easy",
    "questionType": "Tool Usage",
    "question": "Which pair of Python libraries is specified in the syllabus for **audio analysis** and **image manipulation** respectively?",
    "options": [
      {
        "id": "opt-01",
        "text": "Librosa/PyDub for audio; PIL/OpenCV for images",
        "explanation": "Correct syllabus pairing."
      },
      {
        "id": "opt-02",
        "text": "Flask for audio; Power BI for images",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-03",
        "text": "BeautifulSoup for audio; SciPy for video",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "Numba for audio; SQLite for images",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "GDB for audio; LIKWID for images",
        "explanation": "HPC C/C++ tools, not Python media libraries."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Session 5 covers Librosa/PyDub for `.wav`/audio, PIL/OpenCV for images, and OpenCV for video.",
    "example": "Resizing `student_photo.jpg` to 100x100 grayscale using PIL or OpenCV.",
    "examTrap": "Confusing web scraping libraries with multimedia libraries.",
    "keyTakeaway": "Audio = Librosa/PyDub; Images = PIL/OpenCV.",
    "sourceReferences": [
      "Statistical.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q019",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-interactivity"
    ],
    "topic": "Power BI",
    "subtopic": "Interactivity",
    "difficulty": "Easy",
    "questionType": "Feature",
    "question": "In Power BI, what is the purpose of a **slicer** visual?",
    "options": [
      {
        "id": "opt-01",
        "text": "An on-canvas interactive filter allowing report viewers to filter visuals by fields like Region or Category",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "A tool to permanently delete source Excel rows",
        "explanation": "False."
      },
      {
        "id": "opt-03",
        "text": "A Python compiler inside Power BI",
        "explanation": "False."
      },
      {
        "id": "opt-04",
        "text": "A database backup utility",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "A PDF compression plugin",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Slicers provide clickable buttons/dropdowns directly on the report canvas so users can dynamically slice metrics.",
    "example": "Adding Region and Product Category slicers in `Retail_Sales_Report.pbix`.",
    "examTrap": "Confusing slicers (on-canvas UI filters) with drill-through pages.",
    "keyTakeaway": "Slicer = interactive on-canvas filter.",
    "sourceReferences": [
      "Statistical.pdf, Session 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q020",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-file-format"
    ],
    "topic": "Power BI",
    "subtopic": "File Format",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "What file extension is used when saving a Power BI Desktop report file?",
    "options": [
      {
        "id": "opt-01",
        "text": ".pbix",
        "explanation": "Correct Power BI Desktop report/model file extension."
      },
      {
        "id": "opt-02",
        "text": ".pptx",
        "explanation": "PowerPoint presentation."
      },
      {
        "id": "opt-03",
        "text": ".xlsx",
        "explanation": "Excel workbook."
      },
      {
        "id": "opt-04",
        "text": ".ipynb",
        "explanation": "Jupyter Notebook."
      },
      {
        "id": "opt-05",
        "text": ".docx",
        "explanation": "Microsoft Word document."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Power BI Desktop saves data models, queries, visuals, and layouts together in a `.pbix` file.",
    "example": "Session 6 lab saves the retail dashboard as `Retail_Sales_Report.pbix`.",
    "examTrap": "Confusing `.xlsx` (data source) with `.pbix` (Power BI report).",
    "keyTakeaway": "Power BI Desktop file = `.pbix`.",
    "sourceReferences": [
      "Statistical.pdf, Session 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q021",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-central-tendency"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Central Tendency",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Arithmetic Mean** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-02",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-03",
        "text": "Bar compares categories; Line shows trends; Pie shows parts of whole",
        "explanation": "Incorrect. Refers to 'Bar vs Line vs Pie' (Power BI): Matches chart type to analytical question."
      },
      {
        "id": "opt-04",
        "text": "P(A and B) = P(A)P(B); knowing one does not alter the other",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-05",
        "text": "Sum of all numeric observations divided by count n",
        "explanation": "Correct definition of Arithmetic Mean."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Arithmetic Mean (Descriptive Statistics): Sum of all numeric observations divided by count n Practical use: Best center summary for symmetric data without outliers.",
    "example": "Best center summary for symmetric data without outliers",
    "examTrap": "Heavily distorted by extreme outliers",
    "keyTakeaway": "Arithmetic Mean: Sum of all numeric observations divided by count n",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q022",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-central-tendency"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Central Tendency",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Mode** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures linear strength and direction between two continuous vars (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Pearson Correlation (r)' (Inferential Statistics): r=0 means no LINEAR relation."
      },
      {
        "id": "opt-02",
        "text": "Computes matrix multiply or 1D dot product",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      },
      {
        "id": "opt-03",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-04",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Correct definition of Mode."
      },
      {
        "id": "opt-05",
        "text": "Cloud platform for publishing, refresh, and sharing .pbix reports",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Mode (Descriptive Statistics): Most frequently occurring value(s) in a dataset Practical use: Ideal for categorical features.",
    "example": "Ideal for categorical features",
    "examTrap": "Data can be unimodal, bimodal, or have no mode",
    "keyTakeaway": "Mode: Most frequently occurring value(s) in a dataset",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q023",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-position"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Position",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Quartiles (Q1, Q2, Q3)** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures tail heaviness and outlier propensity vs normal",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-02",
        "text": "Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
        "explanation": "Correct definition of Quartiles (Q1, Q2, Q3)."
      },
      {
        "id": "opt-03",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-04",
        "text": "Loads audio as 1D float waveform and sample rate sr",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-05",
        "text": "Heatmap shows correlations; boxplot shows quartiles/outliers",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Quartiles (Q1, Q2, Q3) (Descriptive Statistics): Divides sorted data into four equal quarters (25th/50th/75th percentiles) Practical use: Summarizes spread and constructs boxplots.",
    "example": "Summarizes spread and constructs boxplots",
    "examTrap": "Q2 is always equal to the median",
    "keyTakeaway": "Quartiles (Q1, Q2, Q3): Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q024",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-position"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Position",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Percentiles** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Resizes image to exact (width, height) pixels",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      },
      {
        "id": "opt-02",
        "text": "Measures linear strength and direction between two continuous vars (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Pearson Correlation (r)' (Inferential Statistics): r=0 means no LINEAR relation."
      },
      {
        "id": "opt-03",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-04",
        "text": "Loads CSV, Excel, and JSON into Pandas DataFrames",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-05",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Correct definition of Percentiles."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Percentiles (Descriptive Statistics): Value below which a given percentage of ordered data falls Practical use: Reports rankings and p95/p99 latencies.",
    "example": "Reports rankings and p95/p99 latencies",
    "examTrap": "95th percentile does not mean score of 95/100",
    "keyTakeaway": "Percentiles: Value below which a given percentage of ordered data falls",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q025",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Range** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-02",
        "text": "Counts rare events in a fixed interval at average rate lambda",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-03",
        "text": "apply() maps a function; pd.cut() bins continuous vars",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-04",
        "text": "Simple difference between max and min (Max - Min)",
        "explanation": "Correct definition of Range."
      },
      {
        "id": "opt-05",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Range (Descriptive Statistics): Simple difference between max and min (Max - Min) Practical use: Quick sanity check of numeric span.",
    "example": "Quick sanity check of numeric span",
    "examTrap": "Depends solely on the two most extreme points",
    "keyTakeaway": "Range: Simple difference between max and min (Max - Min)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q026",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Variance** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "info() shows dtypes/nulls; describe() shows summary stats",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-02",
        "text": "Average squared deviation from the mean",
        "explanation": "Correct definition of Variance."
      },
      {
        "id": "opt-03",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-04",
        "text": "Saves a NumPy image array frame to JPG/PNG",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-05",
        "text": "Loads audio as 1D float waveform and sample rate sr",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Variance (Descriptive Statistics): Average squared deviation from the mean Practical use: Core spread measure in statistics and ML.",
    "example": "Core spread measure in statistics and ML",
    "examTrap": "Units are squared original units",
    "keyTakeaway": "Variance: Average squared deviation from the mean",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q027",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Standard Deviation (SD)** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Loads audio as 1D float waveform and sample rate sr",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-02",
        "text": "Sends HTTP GET returning status_code and text",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-03",
        "text": "Positive square root of variance restoring original units",
        "explanation": "Correct definition of Standard Deviation (SD)."
      },
      {
        "id": "opt-04",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-05",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Standard Deviation (SD) (Descriptive Statistics): Positive square root of variance restoring original units Practical use: Measures typical distance from the mean.",
    "example": "Measures typical distance from the mean",
    "examTrap": "Always >= 0; equals 0 only if all values match",
    "keyTakeaway": "Standard Deviation (SD): Positive square root of variance restoring original units",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q028",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-shape"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Shape",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Skewness** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-02",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-03",
        "text": "Removes duplicate rows globally or by subset key",
        "explanation": "Incorrect. Refers to 'drop_duplicates()' (Pandas): Prevents double-counting in aggregations."
      },
      {
        "id": "opt-04",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-05",
        "text": "Measures asymmetry of a distribution around its mean",
        "explanation": "Correct definition of Skewness."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Skewness (Descriptive Statistics): Measures asymmetry of a distribution around its mean Practical use: Detects long right (positive) or left (negative) tails.",
    "example": "Detects long right (positive) or left (negative) tails",
    "examTrap": "Right-skewed typically has Mean > Median > Mode",
    "keyTakeaway": "Skewness: Measures asymmetry of a distribution around its mean",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q029",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-shape"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Shape",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Kurtosis** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-02",
        "text": "Compares means of two dependent/before-after samples",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-03",
        "text": "Measures tail heaviness and outlier propensity vs normal",
        "explanation": "Correct definition of Kurtosis."
      },
      {
        "id": "opt-04",
        "text": "Normal with mean 0, std 1 via Z = (x - mu) / sigma",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      },
      {
        "id": "opt-05",
        "text": "Claim that an effect or difference exists",
        "explanation": "Incorrect. Refers to 'Alternative Hypothesis (H1)' (Inferential Statistics): Can be one-tailed or two-tailed."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Kurtosis (Descriptive Statistics): Measures tail heaviness and outlier propensity vs normal Practical use: Flags fat-tailed financial or spike data.",
    "example": "Flags fat-tailed financial or spike data",
    "examTrap": "Excess kurtosis = 0 for a normal distribution",
    "keyTakeaway": "Kurtosis: Measures tail heaviness and outlier propensity vs normal",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q030",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-outliers"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Outliers",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **IQR Outlier Fence Rule** in Descriptive Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Positive square root of variance restoring original units",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      },
      {
        "id": "opt-02",
        "text": "Sum of all numeric observations divided by count n",
        "explanation": "Incorrect. Refers to 'Arithmetic Mean' (Descriptive Statistics): Best center summary for symmetric data without outliers."
      },
      {
        "id": "opt-03",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Correct definition of IQR Outlier Fence Rule."
      },
      {
        "id": "opt-04",
        "text": "Saves a NumPy image array frame to JPG/PNG",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-05",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "IQR Outlier Fence Rule (Descriptive Statistics): Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers Practical use: Standard boxplot whisker diagnostic in EDA.",
    "example": "Standard boxplot whisker diagnostic in EDA",
    "examTrap": "Do not blindly delete outliers without domain check",
    "keyTakeaway": "IQR Outlier Fence Rule: Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1 & 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q031",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-random-variables"
    ],
    "topic": "Probability",
    "subtopic": "Random Variables",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Discrete vs Continuous RV** in Probability?",
    "options": [
      {
        "id": "opt-01",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-02",
        "text": "Resizes image to exact (width, height) pixels",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      },
      {
        "id": "opt-03",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-04",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Correct definition of Discrete vs Continuous RV."
      },
      {
        "id": "opt-05",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Discrete vs Continuous RV (Probability): Discrete takes countable values; continuous takes uncountable interval values Practical use: Chooses PMF (sum) vs PDF (integral).",
    "example": "Chooses PMF (sum) vs PDF (integral)",
    "examTrap": "For continuous RVs, P(X = exact point) = 0",
    "keyTakeaway": "Discrete vs Continuous RV: Discrete takes countable values; continuous takes uncountable interval values",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q032",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Normal Distribution** in Probability?",
    "options": [
      {
        "id": "opt-01",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-02",
        "text": "Series = labeled 1D array; DataFrame = labeled 2D table",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-03",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Correct definition of Normal Distribution."
      },
      {
        "id": "opt-04",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-05",
        "text": "Simple difference between max and min (Max - Min)",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Normal Distribution (Probability): Symmetric bell curve parameterized by mean mu and std sigma Practical use: 68-95-99.7 rule models noise and sample means.",
    "example": "68-95-99.7 rule models noise and sample means",
    "examTrap": "Empirical rule holds accurately only for normal data",
    "keyTakeaway": "Normal Distribution: Symmetric bell curve parameterized by mean mu and std sigma",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q033",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Standard Normal (Z)** in Probability?",
    "options": [
      {
        "id": "opt-01",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-02",
        "text": "Series = labeled 1D array; DataFrame = labeled 2D table",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-03",
        "text": "Split-apply-combine aggregation by category",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      },
      {
        "id": "opt-04",
        "text": "Normal with mean 0, std 1 via Z = (x - mu) / sigma",
        "explanation": "Correct definition of Standard Normal (Z)."
      },
      {
        "id": "opt-05",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Standard Normal (Z) (Probability): Normal with mean 0, std 1 via Z = (x - mu) / sigma Practical use: Standardizes scores for z-tables and comparisons.",
    "example": "Standardizes scores for z-tables and comparisons",
    "examTrap": "Negative z-score simply means below the mean",
    "keyTakeaway": "Standard Normal (Z): Normal with mean 0, std 1 via Z = (x - mu) / sigma",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q034",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Binomial Distribution** in Probability?",
    "options": [
      {
        "id": "opt-01",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Correct definition of Binomial Distribution."
      },
      {
        "id": "opt-02",
        "text": "Measures linear strength and direction between two continuous vars (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Pearson Correlation (r)' (Inferential Statistics): r=0 means no LINEAR relation."
      },
      {
        "id": "opt-03",
        "text": "info() shows dtypes/nulls; describe() shows summary stats",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-04",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-05",
        "text": "Counts rare events in a fixed interval at average rate lambda",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Binomial Distribution (Probability): Counts successes in n independent Bernoulli trials with probability p Practical use: Models pass/fail counts or conversions.",
    "example": "Models pass/fail counts or conversions",
    "examTrap": "Requires fixed n and constant p",
    "keyTakeaway": "Binomial Distribution: Counts successes in n independent Bernoulli trials with probability p",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q035",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Poisson Distribution** in Probability?",
    "options": [
      {
        "id": "opt-01",
        "text": "Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-02",
        "text": "Failing to reject a false null hypothesis (false negative)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-03",
        "text": "Counts rare events in a fixed interval at average rate lambda",
        "explanation": "Correct definition of Poisson Distribution."
      },
      {
        "id": "opt-04",
        "text": "Converts 3-channel BGR OpenCV image to grayscale",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-05",
        "text": "Computes matrix multiply or 1D dot product",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Poisson Distribution (Probability): Counts rare events in a fixed interval at average rate lambda Practical use: Models server requests/sec or defect counts.",
    "example": "Models server requests/sec or defect counts",
    "examTrap": "For Poisson, Mean = Variance = lambda",
    "keyTakeaway": "Poisson Distribution: Counts rare events in a fixed interval at average rate lambda",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q036",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-rules"
    ],
    "topic": "Probability",
    "subtopic": "Rules",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Conditional Probability P(A|B)** in Probability?",
    "options": [
      {
        "id": "opt-01",
        "text": "Probability of A given B occurred: P(A and B) / P(B)",
        "explanation": "Correct definition of Conditional Probability P(A|B)."
      },
      {
        "id": "opt-02",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-03",
        "text": "Normal with mean 0, std 1 via Z = (x - mu) / sigma",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      },
      {
        "id": "opt-04",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-05",
        "text": "Simple difference between max and min (Max - Min)",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Conditional Probability P(A|B) (Probability): Probability of A given B occurred: P(A and B) / P(B) Practical use: Foundation of Bayes' theorem and Naive Bayes.",
    "example": "Foundation of Bayes' theorem and Naive Bayes",
    "examTrap": "Do not assume P(A|B) = P(B|A)",
    "keyTakeaway": "Conditional Probability P(A|B): Probability of A given B occurred: P(A and B) / P(B)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q037",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-rules"
    ],
    "topic": "Probability",
    "subtopic": "Rules",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Independent Events** in Probability?",
    "options": [
      {
        "id": "opt-01",
        "text": "P(A and B) = P(A)P(B); knowing one does not alter the other",
        "explanation": "Correct definition of Independent Events."
      },
      {
        "id": "opt-02",
        "text": "Sends HTTP GET returning status_code and text",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-03",
        "text": "Average squared deviation from the mean",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-04",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-05",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Independent Events (Probability): P(A and B) = P(A)P(B); knowing one does not alter the other Practical use: Simplifies joint probabilities across trials.",
    "example": "Simplifies joint probabilities across trials",
    "examTrap": "Mutually exclusive events (P>0) are NOT independent",
    "keyTakeaway": "Independent Events: P(A and B) = P(A)P(B); knowing one does not alter the other",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q038",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "SciPy Stats",
    "subtopic": "Distributions",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **scipy.stats.norm.ppf()** in SciPy Stats?",
    "options": [
      {
        "id": "opt-01",
        "text": "Probability of A given B occurred: P(A and B) / P(B)",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      },
      {
        "id": "opt-02",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Correct definition of scipy.stats.norm.ppf()."
      },
      {
        "id": "opt-03",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-04",
        "text": "Loads audio as 1D float waveform and sample rate sr",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-05",
        "text": "Failing to reject a false null hypothesis (false negative)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "scipy.stats.norm.ppf() (SciPy Stats): Inverse CDF returning critical z-value for cumulative probability Practical use: Computes z=1.96 via ppf(0.975) for 95% CI.",
    "example": "Computes z=1.96 via ppf(0.975) for 95% CI",
    "examTrap": "Two-tailed 95% CI uses 0.975, not 0.95",
    "keyTakeaway": "scipy.stats.norm.ppf(): Inverse CDF returning critical z-value for cumulative probability",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q039",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-estimation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Estimation",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Point vs Interval Estimate** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Correct definition of Point vs Interval Estimate."
      },
      {
        "id": "opt-02",
        "text": "Counts rare events in a fixed interval at average rate lambda",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-03",
        "text": "Failing to reject a false null hypothesis (false negative)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-04",
        "text": "apply() maps a function; pd.cut() bins continuous vars",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-05",
        "text": "P(A and B) = P(A)P(B); knowing one does not alter the other",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Point vs Interval Estimate (Inferential Statistics): Point = single value (mean); Interval = CI range with confidence level Practical use: Quantifies uncertainty around population parameters.",
    "example": "Quantifies uncertainty around population parameters",
    "examTrap": "95% CI is NOT 95% of raw observations",
    "keyTakeaway": "Point vs Interval Estimate: Point = single value (mean); Interval = CI range with confidence level",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q040",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-estimation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Estimation",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Standard Error (SEM)** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-02",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-03",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-04",
        "text": "Std of sample mean distribution: sigma / sqrt(n)",
        "explanation": "Correct definition of Standard Error (SEM)."
      },
      {
        "id": "opt-05",
        "text": "P(A and B) = P(A)P(B); knowing one does not alter the other",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Standard Error (SEM) (Inferential Statistics): Std of sample mean distribution: sigma / sqrt(n) Practical use: Shrinks as n grows, narrowing CIs.",
    "example": "Shrinks as n grows, narrowing CIs",
    "examTrap": "Halving SEM requires 4x sample size",
    "keyTakeaway": "Standard Error (SEM): Std of sample mean distribution: sigma / sqrt(n)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q041",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-testing"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Testing",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Null Hypothesis (H0)** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-02",
        "text": "Heatmap shows correlations; boxplot shows quartiles/outliers",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-03",
        "text": "P(A and B) = P(A)P(B); knowing one does not alter the other",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-04",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-05",
        "text": "Default claim of no effect or no difference",
        "explanation": "Correct definition of Null Hypothesis (H0)."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Null Hypothesis (H0) (Inferential Statistics): Default claim of no effect or no difference Practical use: Tested against sample evidence.",
    "example": "Tested against sample evidence",
    "examTrap": "Tests never prove H0 true with 100% certainty",
    "keyTakeaway": "Null Hypothesis (H0): Default claim of no effect or no difference",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q042",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-testing"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Testing",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Alternative Hypothesis (H1)** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Claim that an effect or difference exists",
        "explanation": "Correct definition of Alternative Hypothesis (H1)."
      },
      {
        "id": "opt-02",
        "text": "Std of sample mean distribution: sigma / sqrt(n)",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      },
      {
        "id": "opt-03",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-04",
        "text": "Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-05",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Alternative Hypothesis (H1) (Inferential Statistics): Claim that an effect or difference exists Practical use: Can be one-tailed or two-tailed.",
    "example": "Can be one-tailed or two-tailed",
    "examTrap": "Choose tailedness BEFORE inspecting p-value",
    "keyTakeaway": "Alternative Hypothesis (H1): Claim that an effect or difference exists",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q043",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-errors"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Errors",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Type II Error (Beta)** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Failing to reject a false null hypothesis (false negative)",
        "explanation": "Correct definition of Type II Error (Beta)."
      },
      {
        "id": "opt-02",
        "text": "Measures asymmetry of a distribution around its mean",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-03",
        "text": "Bar compares categories; Line shows trends; Pie shows parts of whole",
        "explanation": "Incorrect. Refers to 'Bar vs Line vs Pie' (Power BI): Matches chart type to analytical question."
      },
      {
        "id": "opt-04",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-05",
        "text": "Converts 3-channel BGR OpenCV image to grayscale",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Type II Error (Beta) (Inferential Statistics): Failing to reject a false null hypothesis (false negative) Practical use: Common when sample size is too small.",
    "example": "Common when sample size is too small",
    "examTrap": "Power equals 1 - beta",
    "keyTakeaway": "Type II Error (Beta): Failing to reject a false null hypothesis (false negative)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q044",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-errors"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Errors",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Statistical Power** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Probability of correctly rejecting a false H0 (1 - beta)",
        "explanation": "Correct definition of Statistical Power."
      },
      {
        "id": "opt-02",
        "text": "Saves a NumPy image array frame to JPG/PNG",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-03",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-04",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-05",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Statistical Power (Inferential Statistics): Probability of correctly rejecting a false H0 (1 - beta) Practical use: Raised by larger n, higher alpha, or bigger effect.",
    "example": "Raised by larger n, higher alpha, or bigger effect",
    "examTrap": "Standard target power is 80%",
    "keyTakeaway": "Statistical Power: Probability of correctly rejecting a false H0 (1 - beta)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q045",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **One-Sample t-test** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Compares single sample mean to hypothesized constant (unknown sigma)",
        "explanation": "Correct definition of One-Sample t-test."
      },
      {
        "id": "opt-02",
        "text": "Simple difference between max and min (Max - Min)",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-03",
        "text": "Probability of A given B occurred: P(A and B) / P(B)",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      },
      {
        "id": "opt-04",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-05",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "One-Sample t-test (Inferential Statistics): Compares single sample mean to hypothesized constant (unknown sigma) Practical use: Run via scipy.stats.ttest_1samp(data, popmean).",
    "example": "Run via scipy.stats.ttest_1samp(data, popmean)",
    "examTrap": "Use z-test only when population sigma is known",
    "keyTakeaway": "One-Sample t-test: Compares single sample mean to hypothesized constant (unknown sigma)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q046",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Paired t-test** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Counts rare events in a fixed interval at average rate lambda",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-02",
        "text": "Removes duplicate rows globally or by subset key",
        "explanation": "Incorrect. Refers to 'drop_duplicates()' (Pandas): Prevents double-counting in aggregations."
      },
      {
        "id": "opt-03",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-04",
        "text": "Compares means of two dependent/before-after samples",
        "explanation": "Correct definition of Paired t-test."
      },
      {
        "id": "opt-05",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Paired t-test (Inferential Statistics): Compares means of two dependent/before-after samples Practical use: Run via scipy.stats.ttest_rel(before, after).",
    "example": "Run via scipy.stats.ttest_rel(before, after)",
    "examTrap": "Do not use ttest_ind for paired samples",
    "keyTakeaway": "Paired t-test: Compares means of two dependent/before-after samples",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q047",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Levene's Test** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-02",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Correct definition of Levene's Test."
      },
      {
        "id": "opt-03",
        "text": "Std of sample mean distribution: sigma / sqrt(n)",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      },
      {
        "id": "opt-04",
        "text": "Compares means of two dependent/before-after samples",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-05",
        "text": "Measures tail heaviness and outlier propensity vs normal",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Levene's Test (Inferential Statistics): Tests equality of variances across two or more groups Practical use: Guides equal_var=True/False in ttest_ind.",
    "example": "Guides equal_var=True/False in ttest_ind",
    "examTrap": "Run via scipy.stats.levene(g1, g2)",
    "keyTakeaway": "Levene's Test: Tests equality of variances across two or more groups",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q048",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-correlation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Correlation",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Pearson Correlation (r)** in Inferential Statistics?",
    "options": [
      {
        "id": "opt-01",
        "text": "Loads audio as 1D float waveform and sample rate sr",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-02",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-03",
        "text": "Measures linear strength and direction between two continuous vars (-1 to +1)",
        "explanation": "Correct definition of Pearson Correlation (r)."
      },
      {
        "id": "opt-04",
        "text": "Converts 3-channel BGR OpenCV image to grayscale",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-05",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Pearson Correlation (r) (Inferential Statistics): Measures linear strength and direction between two continuous vars (-1 to +1) Practical use: r=0 means no LINEAR relation.",
    "example": "r=0 means no LINEAR relation",
    "examTrap": "Correlation does NOT imply causation",
    "keyTakeaway": "Pearson Correlation (r): Measures linear strength and direction between two continuous vars (-1 to +1)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q049",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-core"
    ],
    "topic": "NumPy",
    "subtopic": "Core",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **ndarray Attributes** in NumPy?",
    "options": [
      {
        "id": "opt-01",
        "text": "Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      },
      {
        "id": "opt-02",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Correct definition of ndarray Attributes."
      },
      {
        "id": "opt-03",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-04",
        "text": "Measures asymmetry of a distribution around its mean",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-05",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "ndarray Attributes (NumPy): Homogeneous N-D array exposing .ndim, .shape, .size, .dtype Practical use: Enables compact C-speed vectorized math.",
    "example": "Enables compact C-speed vectorized math",
    "examTrap": "Mixed types get upcast to a common dtype",
    "keyTakeaway": "ndarray Attributes: Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q050",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-memory"
    ],
    "topic": "NumPy",
    "subtopic": "Memory",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Copy vs View** in NumPy?",
    "options": [
      {
        "id": "opt-01",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-02",
        "text": "Measures asymmetry of a distribution around its mean",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-03",
        "text": "Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      },
      {
        "id": "opt-04",
        "text": "Slice view shares memory; copy allocates independent memory",
        "explanation": "Correct definition of Copy vs View."
      },
      {
        "id": "opt-05",
        "text": "Simple difference between max and min (Max - Min)",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Copy vs View (NumPy): Slice view shares memory; copy allocates independent memory Practical use: Modifying a view mutates original unless .copy() used.",
    "example": "Modifying a view mutates original unless .copy() used",
    "examTrap": "Fancy indexing returns a copy, basic slicing a view",
    "keyTakeaway": "Copy vs View: Slice view shares memory; copy allocates independent memory",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q051",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-operations"
    ],
    "topic": "NumPy",
    "subtopic": "Operations",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Universal Functions (ufuncs)** in NumPy?",
    "options": [
      {
        "id": "opt-01",
        "text": "Default claim of no effect or no difference",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-02",
        "text": "Sends HTTP GET returning status_code and text",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-03",
        "text": "Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
        "explanation": "Correct definition of Universal Functions (ufuncs)."
      },
      {
        "id": "opt-04",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-05",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Universal Functions (ufuncs) (NumPy): Vectorized element-wise C ops like np.sqrt, np.exp, np.log Practical use: Replaces slow Python loops with SIMD speed.",
    "example": "Replaces slow Python loops with SIMD speed",
    "examTrap": "Avoid explicit loops when a ufunc works",
    "keyTakeaway": "Universal Functions (ufuncs): Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q052",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-linear-algebra"
    ],
    "topic": "NumPy",
    "subtopic": "Linear Algebra",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **np.dot / @ Operator** in NumPy?",
    "options": [
      {
        "id": "opt-01",
        "text": "Sends HTTP GET returning status_code and text",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-02",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-03",
        "text": "Claim that an effect or difference exists",
        "explanation": "Incorrect. Refers to 'Alternative Hypothesis (H1)' (Inferential Statistics): Can be one-tailed or two-tailed."
      },
      {
        "id": "opt-04",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-05",
        "text": "Computes matrix multiply or 1D dot product",
        "explanation": "Correct definition of np.dot / @ Operator."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "np.dot / @ Operator (NumPy): Computes matrix multiply or 1D dot product Practical use: Core building block for regression and PCA.",
    "example": "Core building block for regression and PCA",
    "examTrap": "* is element-wise; @ is matrix multiply",
    "keyTakeaway": "np.dot / @ Operator: Computes matrix multiply or 1D dot product",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q053",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-shape"
    ],
    "topic": "NumPy",
    "subtopic": "Shape",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **reshape(-1, 1)** in NumPy?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures asymmetry of a distribution around its mean",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-02",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Correct definition of reshape(-1, 1)."
      },
      {
        "id": "opt-03",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-04",
        "text": "Default claim of no effect or no difference",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-05",
        "text": "Cloud platform for publishing, refresh, and sharing .pbix reports",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "reshape(-1, 1) (NumPy): Reshapes array automatically inferring dimension marked -1 Practical use: Turns 1D (n,) vector into 2D (n,1) for sklearn.",
    "example": "Turns 1D (n,) vector into 2D (n,1) for sklearn",
    "examTrap": "Total element count must stay identical",
    "keyTakeaway": "reshape(-1, 1): Reshapes array automatically inferring dimension marked -1",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q054",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-structures"
    ],
    "topic": "Pandas",
    "subtopic": "Structures",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Series vs DataFrame** in Pandas?",
    "options": [
      {
        "id": "opt-01",
        "text": "Series = labeled 1D array; DataFrame = labeled 2D table",
        "explanation": "Correct definition of Series vs DataFrame."
      },
      {
        "id": "opt-02",
        "text": "Average squared deviation from the mean",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-03",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-04",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-05",
        "text": "Positive square root of variance restoring original units",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Series vs DataFrame (Pandas): Series = labeled 1D array; DataFrame = labeled 2D table Practical use: Standard tabular EDA structure in Python.",
    "example": "Standard tabular EDA structure in Python",
    "examTrap": "df['a'] is Series; df[['a']] is DataFrame",
    "keyTakeaway": "Series vs DataFrame: Series = labeled 1D array; DataFrame = labeled 2D table",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q055",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-inspection"
    ],
    "topic": "Pandas",
    "subtopic": "Inspection",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **df.info() & df.describe()** in Pandas?",
    "options": [
      {
        "id": "opt-01",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-02",
        "text": "info() shows dtypes/nulls; describe() shows summary stats",
        "explanation": "Correct definition of df.info() & df.describe()."
      },
      {
        "id": "opt-03",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-04",
        "text": "Failing to reject a false null hypothesis (false negative)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-05",
        "text": "Cloud platform for publishing, refresh, and sharing .pbix reports",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "df.info() & df.describe() (Pandas): info() shows dtypes/nulls; describe() shows summary stats Practical use: First step of every EDA notebook.",
    "example": "First step of every EDA notebook",
    "examTrap": "describe() skips categoricals unless include='all'",
    "keyTakeaway": "df.info() & df.describe(): info() shows dtypes/nulls; describe() shows summary stats",
    "sourceReferences": [
      "Statistical.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q056",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-cleaning"
    ],
    "topic": "Pandas",
    "subtopic": "Cleaning",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **fillna() & dropna()** in Pandas?",
    "options": [
      {
        "id": "opt-01",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Correct definition of fillna() & dropna()."
      },
      {
        "id": "opt-02",
        "text": "Loads CSV, Excel, and JSON into Pandas DataFrames",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-03",
        "text": "Probability of correctly rejecting a false H0 (1 - beta)",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-04",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-05",
        "text": "Compares means of two dependent/before-after samples",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "fillna() & dropna() (Pandas): Imputes or drops missing NaN values Practical use: Prepares dirty real-world datasets for ML.",
    "example": "Prepares dirty real-world datasets for ML",
    "examTrap": "Use median for imputing skewed numeric cols",
    "keyTakeaway": "fillna() & dropna(): Imputes or drops missing NaN values",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q057",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-cleaning"
    ],
    "topic": "Pandas",
    "subtopic": "Cleaning",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **drop_duplicates()** in Pandas?",
    "options": [
      {
        "id": "opt-01",
        "text": "Removes duplicate rows globally or by subset key",
        "explanation": "Correct definition of drop_duplicates()."
      },
      {
        "id": "opt-02",
        "text": "Failing to reject a false null hypothesis (false negative)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-03",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-04",
        "text": "Slice view shares memory; copy allocates independent memory",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      },
      {
        "id": "opt-05",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "drop_duplicates() (Pandas): Removes duplicate rows globally or by subset key Practical use: Prevents double-counting in aggregations.",
    "example": "Prevents double-counting in aggregations",
    "examTrap": "Needs inplace=True or reassignment",
    "keyTakeaway": "drop_duplicates(): Removes duplicate rows globally or by subset key",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q058",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-aggregation"
    ],
    "topic": "Pandas",
    "subtopic": "Aggregation",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **groupby()** in Pandas?",
    "options": [
      {
        "id": "opt-01",
        "text": "Split-apply-combine aggregation by category",
        "explanation": "Correct definition of groupby()."
      },
      {
        "id": "opt-02",
        "text": "Compares single sample mean to hypothesized constant (unknown sigma)",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-03",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-04",
        "text": "Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-05",
        "text": "Removes duplicate rows globally or by subset key",
        "explanation": "Incorrect. Refers to 'drop_duplicates()' (Pandas): Prevents double-counting in aggregations."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "groupby() (Pandas): Split-apply-combine aggregation by category Practical use: Summarize sales by Region or scores by Batch.",
    "example": "Summarize sales by Region or scores by Batch",
    "examTrap": "Call reset_index() to flatten keys",
    "keyTakeaway": "groupby(): Split-apply-combine aggregation by category",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q059",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-transform"
    ],
    "topic": "Pandas",
    "subtopic": "Transform",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **df.apply() & pd.cut()** in Pandas?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures tail heaviness and outlier propensity vs normal",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-02",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-03",
        "text": "Sends HTTP GET returning status_code and text",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-04",
        "text": "apply() maps a function; pd.cut() bins continuous vars",
        "explanation": "Correct definition of df.apply() & pd.cut()."
      },
      {
        "id": "opt-05",
        "text": "Split-apply-combine aggregation by category",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "df.apply() & pd.cut() (Pandas): apply() maps a function; pd.cut() bins continuous vars Practical use: Discretize ages into categorical bins.",
    "example": "Discretize ages into categorical bins",
    "examTrap": "Prefer vectorized ops over apply() for speed",
    "keyTakeaway": "df.apply() & pd.cut(): apply() maps a function; pd.cut() bins continuous vars",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q060",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-seaborn"
    ],
    "topic": "Visualization",
    "subtopic": "Seaborn",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Heatmap & Boxplot** in Visualization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Resizes image to exact (width, height) pixels",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      },
      {
        "id": "opt-02",
        "text": "Sends HTTP GET returning status_code and text",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-03",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-04",
        "text": "Heatmap shows correlations; boxplot shows quartiles/outliers",
        "explanation": "Correct definition of Heatmap & Boxplot."
      },
      {
        "id": "opt-05",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Heatmap & Boxplot (Visualization): Heatmap shows correlations; boxplot shows quartiles/outliers Practical use: Core EDA visual diagnostics.",
    "example": "Core EDA visual diagnostics",
    "examTrap": "Correlation heatmap shows linear relation only",
    "keyTakeaway": "Heatmap & Boxplot: Heatmap shows correlations; boxplot shows quartiles/outliers",
    "sourceReferences": [
      "Python.pdf, p. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q061",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-readers"
    ],
    "topic": "Tabular I/O",
    "subtopic": "Readers",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **read_csv / read_excel / read_json** in Tabular I/O?",
    "options": [
      {
        "id": "opt-01",
        "text": "Loads CSV, Excel, and JSON into Pandas DataFrames",
        "explanation": "Correct definition of read_csv / read_excel / read_json."
      },
      {
        "id": "opt-02",
        "text": "Saves a NumPy image array frame to JPG/PNG",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-03",
        "text": "Positive square root of variance restoring original units",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      },
      {
        "id": "opt-04",
        "text": "Cloud platform for publishing, refresh, and sharing .pbix reports",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-05",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "read_csv / read_excel / read_json (Tabular I/O): Loads CSV, Excel, and JSON into Pandas DataFrames Practical use: Unifies multi-format inputs before merging.",
    "example": "Unifies multi-format inputs before merging",
    "examTrap": "Use openpyxl engine for modern .xlsx",
    "keyTakeaway": "read_csv / read_excel / read_json: Loads CSV, Excel, and JSON into Pandas DataFrames",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q062",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-http"
    ],
    "topic": "Web Scraping",
    "subtopic": "HTTP",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **requests.get()** in Web Scraping?",
    "options": [
      {
        "id": "opt-01",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-02",
        "text": "Average squared deviation from the mean",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-03",
        "text": "Simple difference between max and min (Max - Min)",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-04",
        "text": "Sends HTTP GET returning status_code and text",
        "explanation": "Correct definition of requests.get()."
      },
      {
        "id": "opt-05",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "requests.get() (Web Scraping): Sends HTTP GET returning status_code and text Practical use: Downloads raw HTML for BeautifulSoup parsing.",
    "example": "Downloads raw HTML for BeautifulSoup parsing",
    "examTrap": "Always check status_code == 200 first",
    "keyTakeaway": "requests.get(): Sends HTTP GET returning status_code and text",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q063",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-cleaning"
    ],
    "topic": "Web Scraping",
    "subtopic": "Cleaning",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Column Normalization** in Web Scraping?",
    "options": [
      {
        "id": "opt-01",
        "text": "Compares means of two dependent/before-after samples",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-02",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-03",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-04",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-05",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Correct definition of Column Normalization."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Column Normalization (Web Scraping): Lowercasing, trimming, replacing spaces in column names Practical use: Prevents KeyError during multi-file merges.",
    "example": "Prevents KeyError during multi-file merges",
    "examTrap": "Normalize columns BEFORE merging",
    "keyTakeaway": "Column Normalization: Lowercasing, trimming, replacing spaces in column names",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q064",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv"
    ],
    "topic": "Image Processing",
    "subtopic": "OpenCV",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **cv2.cvtColor BGR2GRAY** in Image Processing?",
    "options": [
      {
        "id": "opt-01",
        "text": "apply() maps a function; pd.cut() bins continuous vars",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-02",
        "text": "Converts 3-channel BGR OpenCV image to grayscale",
        "explanation": "Correct definition of cv2.cvtColor BGR2GRAY."
      },
      {
        "id": "opt-03",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-04",
        "text": "Simple difference between max and min (Max - Min)",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-05",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "cv2.cvtColor BGR2GRAY (Image Processing): Converts 3-channel BGR OpenCV image to grayscale Practical use: Cuts memory 3x for CV preprocessing.",
    "example": "Cuts memory 3x for CV preprocessing",
    "examTrap": "OpenCV uses BGR, while PIL/Matplotlib use RGB",
    "keyTakeaway": "cv2.cvtColor BGR2GRAY: Converts 3-channel BGR OpenCV image to grayscale",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q065",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv"
    ],
    "topic": "Image Processing",
    "subtopic": "OpenCV",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **cv2.resize(img, (100,100))** in Image Processing?",
    "options": [
      {
        "id": "opt-01",
        "text": "Compares single sample mean to hypothesized constant (unknown sigma)",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-02",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-03",
        "text": "Resizes image to exact (width, height) pixels",
        "explanation": "Correct definition of cv2.resize(img, (100,100))."
      },
      {
        "id": "opt-04",
        "text": "Slice view shares memory; copy allocates independent memory",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      },
      {
        "id": "opt-05",
        "text": "Default claim of no effect or no difference",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "cv2.resize(img, (100,100)) (Image Processing): Resizes image to exact (width, height) pixels Practical use: Standardizes dimensions before CNN inference.",
    "example": "Standardizes dimensions before CNN inference",
    "examTrap": "Takes (width, height), opposite to NumPy (h, w)",
    "keyTakeaway": "cv2.resize(img, (100,100)): Resizes image to exact (width, height) pixels",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q066",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-librosa"
    ],
    "topic": "Audio Processing",
    "subtopic": "Librosa",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **librosa.load()** in Audio Processing?",
    "options": [
      {
        "id": "opt-01",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-02",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-03",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-04",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-05",
        "text": "Loads audio as 1D float waveform and sample rate sr",
        "explanation": "Correct definition of librosa.load()."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "librosa.load() (Audio Processing): Loads audio as 1D float waveform and sample rate sr Practical use: Extracts spectrograms and MFCC features.",
    "example": "Extracts spectrograms and MFCC features",
    "examTrap": "Resamples to 22050 Hz unless sr=None",
    "keyTakeaway": "librosa.load(): Loads audio as 1D float waveform and sample rate sr",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q067",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv"
    ],
    "topic": "Video Processing",
    "subtopic": "OpenCV",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **cv2.imwrite()** in Video Processing?",
    "options": [
      {
        "id": "opt-01",
        "text": "Claim that an effect or difference exists",
        "explanation": "Incorrect. Refers to 'Alternative Hypothesis (H1)' (Inferential Statistics): Can be one-tailed or two-tailed."
      },
      {
        "id": "opt-02",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-03",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-04",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-05",
        "text": "Saves a NumPy image array frame to JPG/PNG",
        "explanation": "Correct definition of cv2.imwrite()."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "cv2.imwrite() (Video Processing): Saves a NumPy image array frame to JPG/PNG Practical use: Exports first_frame.jpg from event_clip.mp4.",
    "example": "Exports first_frame.jpg from event_clip.mp4",
    "examTrap": "Check ret from cap.read() before saving",
    "keyTakeaway": "cv2.imwrite(): Saves a NumPy image array frame to JPG/PNG",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q068",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-modeling"
    ],
    "topic": "Power BI",
    "subtopic": "Modeling",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **1-to-Many Relationships** in Power BI?",
    "options": [
      {
        "id": "opt-01",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-02",
        "text": "P(A and B) = P(A)P(B); knowing one does not alter the other",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-03",
        "text": "Computes matrix multiply or 1D dot product",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      },
      {
        "id": "opt-04",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Correct definition of 1-to-Many Relationships."
      },
      {
        "id": "opt-05",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "1-to-Many Relationships (Power BI): Links dimension tables to fact tables via keys Practical use: Enables cross-filtering across dashboard visuals.",
    "example": "Enables cross-filtering across dashboard visuals",
    "examTrap": "Prefer star-schema 1-to-many links",
    "keyTakeaway": "1-to-Many Relationships: Links dimension tables to fact tables via keys",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q069",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-visuals"
    ],
    "topic": "Power BI",
    "subtopic": "Visuals",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Bar vs Line vs Pie** in Power BI?",
    "options": [
      {
        "id": "opt-01",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-02",
        "text": "Bar compares categories; Line shows trends; Pie shows parts of whole",
        "explanation": "Correct definition of Bar vs Line vs Pie."
      },
      {
        "id": "opt-03",
        "text": "Measures linear strength and direction between two continuous vars (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Pearson Correlation (r)' (Inferential Statistics): r=0 means no LINEAR relation."
      },
      {
        "id": "opt-04",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-05",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Bar vs Line vs Pie (Power BI): Bar compares categories; Line shows trends; Pie shows parts of whole Practical use: Matches chart type to analytical question.",
    "example": "Matches chart type to analytical question",
    "examTrap": "Avoid Pie charts with too many slices",
    "keyTakeaway": "Bar vs Line vs Pie: Bar compares categories; Line shows trends; Pie shows parts of whole",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q070",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-interactivity"
    ],
    "topic": "Power BI",
    "subtopic": "Interactivity",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Drill-Through Page** in Power BI?",
    "options": [
      {
        "id": "opt-01",
        "text": "P(A and B) = P(A)P(B); knowing one does not alter the other",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-02",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Correct definition of Drill-Through Page."
      },
      {
        "id": "opt-03",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-04",
        "text": "Claim that an effect or difference exists",
        "explanation": "Incorrect. Refers to 'Alternative Hypothesis (H1)' (Inferential Statistics): Can be one-tailed or two-tailed."
      },
      {
        "id": "opt-05",
        "text": "Probability of A given B occurred: P(A and B) / P(B)",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Drill-Through Page (Power BI): Right-click a data point to jump to filtered detail page Practical use: Inspect individual products inside a category.",
    "example": "Inspect individual products inside a category",
    "examTrap": "Stays separate from same-page slicers",
    "keyTakeaway": "Drill-Through Page: Right-click a data point to jump to filtered detail page",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q071",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-kpis"
    ],
    "topic": "Power BI",
    "subtopic": "KPIs",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **KPI Visual** in Power BI?",
    "options": [
      {
        "id": "opt-01",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-02",
        "text": "Shows headline metric, target, and status indicator",
        "explanation": "Correct definition of KPI Visual."
      },
      {
        "id": "opt-03",
        "text": "Claim that an effect or difference exists",
        "explanation": "Incorrect. Refers to 'Alternative Hypothesis (H1)' (Inferential Statistics): Can be one-tailed or two-tailed."
      },
      {
        "id": "opt-04",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-05",
        "text": "Failing to reject a false null hypothesis (false negative)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "KPI Visual (Power BI): Shows headline metric, target, and status indicator Practical use: Tracks executive goals at a glance.",
    "example": "Tracks executive goals at a glance",
    "examTrap": "Ensure target and actual share granularity",
    "keyTakeaway": "KPI Visual: Shows headline metric, target, and status indicator",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q072",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-sharing"
    ],
    "topic": "Power BI",
    "subtopic": "Sharing",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Power BI Service** in Power BI?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cloud platform for publishing, refresh, and sharing .pbix reports",
        "explanation": "Correct definition of Power BI Service."
      },
      {
        "id": "opt-02",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-03",
        "text": "Std of sample mean distribution: sigma / sqrt(n)",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      },
      {
        "id": "opt-04",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-05",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Power BI Service (Power BI): Cloud platform for publishing, refresh, and sharing .pbix reports Practical use: Distributes interactive dashboards via web links.",
    "example": "Distributes interactive dashboards via web links",
    "examTrap": "Desktop builds; Service publishes/shares",
    "keyTakeaway": "Power BI Service: Cloud platform for publishing, refresh, and sharing .pbix reports",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q073",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-central-tendency"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Central Tendency",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Sum of all numeric observations divided by count n'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Standard Error (SEM)",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      },
      {
        "id": "opt-02",
        "text": "librosa.load()",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-03",
        "text": "Statistical Power",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-04",
        "text": "Arithmetic Mean",
        "explanation": "Correct. Arithmetic Mean matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Mode",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Arithmetic Mean: Sum of all numeric observations divided by count n.",
    "example": "Best center summary for symmetric data without outliers",
    "examTrap": "Heavily distorted by extreme outliers",
    "keyTakeaway": "Arithmetic Mean: Sum of all numeric observations divided by count n",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q074",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-central-tendency"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Central Tendency",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Most frequently occurring value(s) in a dataset'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Mode",
        "explanation": "Correct. Mode matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "librosa.load()",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-03",
        "text": "drop_duplicates()",
        "explanation": "Incorrect. Refers to 'drop_duplicates()' (Pandas): Prevents double-counting in aggregations."
      },
      {
        "id": "opt-04",
        "text": "Type II Error (Beta)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-05",
        "text": "Discrete vs Continuous RV",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Mode: Most frequently occurring value(s) in a dataset.",
    "example": "Ideal for categorical features",
    "examTrap": "Data can be unimodal, bimodal, or have no mode",
    "keyTakeaway": "Mode: Most frequently occurring value(s) in a dataset",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q075",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-position"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Position",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Divides sorted data into four equal quarters (25th/50th/75th percentiles)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Binomial Distribution",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-02",
        "text": "Poisson Distribution",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-03",
        "text": "Quartiles (Q1, Q2, Q3)",
        "explanation": "Correct. Quartiles (Q1, Q2, Q3) matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Series vs DataFrame",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-05",
        "text": "Standard Error (SEM)",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Quartiles (Q1, Q2, Q3): Divides sorted data into four equal quarters (25th/50th/75th percentiles).",
    "example": "Summarizes spread and constructs boxplots",
    "examTrap": "Q2 is always equal to the median",
    "keyTakeaway": "Quartiles (Q1, Q2, Q3): Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q076",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-position"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Position",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Value below which a given percentage of ordered data falls'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Normal Distribution",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-02",
        "text": "Heatmap & Boxplot",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-03",
        "text": "Statistical Power",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-04",
        "text": "cv2.cvtColor BGR2GRAY",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-05",
        "text": "Percentiles",
        "explanation": "Correct. Percentiles matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Percentiles: Value below which a given percentage of ordered data falls.",
    "example": "Reports rankings and p95/p99 latencies",
    "examTrap": "95th percentile does not mean score of 95/100",
    "keyTakeaway": "Percentiles: Value below which a given percentage of ordered data falls",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q077",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Simple difference between max and min (Max - Min)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "groupby()",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      },
      {
        "id": "opt-02",
        "text": "Skewness",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-03",
        "text": "One-Sample t-test",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-04",
        "text": "Range",
        "explanation": "Correct. Range matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Point vs Interval Estimate",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Range: Simple difference between max and min (Max - Min).",
    "example": "Quick sanity check of numeric span",
    "examTrap": "Depends solely on the two most extreme points",
    "keyTakeaway": "Range: Simple difference between max and min (Max - Min)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q078",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Average squared deviation from the mean'?",
    "options": [
      {
        "id": "opt-01",
        "text": "df.info() & df.describe()",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-02",
        "text": "Independent Events",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-03",
        "text": "Variance",
        "explanation": "Correct. Variance matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "cv2.imwrite()",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-05",
        "text": "read_csv / read_excel / read_json",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Variance: Average squared deviation from the mean.",
    "example": "Core spread measure in statistics and ML",
    "examTrap": "Units are squared original units",
    "keyTakeaway": "Variance: Average squared deviation from the mean",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q079",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Positive square root of variance restoring original units'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Column Normalization",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-02",
        "text": "Standard Deviation (SD)",
        "explanation": "Correct. Standard Deviation (SD) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Variance",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-04",
        "text": "librosa.load()",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-05",
        "text": "np.dot / @ Operator",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Standard Deviation (SD): Positive square root of variance restoring original units.",
    "example": "Measures typical distance from the mean",
    "examTrap": "Always >= 0; equals 0 only if all values match",
    "keyTakeaway": "Standard Deviation (SD): Positive square root of variance restoring original units",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q080",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-shape"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Shape",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Measures asymmetry of a distribution around its mean'?",
    "options": [
      {
        "id": "opt-01",
        "text": "df.info() & df.describe()",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-02",
        "text": "Skewness",
        "explanation": "Correct. Skewness matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Paired t-test",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-04",
        "text": "1-to-Many Relationships",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-05",
        "text": "Standard Error (SEM)",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Skewness: Measures asymmetry of a distribution around its mean.",
    "example": "Detects long right (positive) or left (negative) tails",
    "examTrap": "Right-skewed typically has Mean > Median > Mode",
    "keyTakeaway": "Skewness: Measures asymmetry of a distribution around its mean",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q081",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-shape"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Shape",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Measures tail heaviness and outlier propensity vs normal'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Null Hypothesis (H0)",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-02",
        "text": "One-Sample t-test",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-03",
        "text": "librosa.load()",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-04",
        "text": "Kurtosis",
        "explanation": "Correct. Kurtosis matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Heatmap & Boxplot",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Kurtosis: Measures tail heaviness and outlier propensity vs normal.",
    "example": "Flags fat-tailed financial or spike data",
    "examTrap": "Excess kurtosis = 0 for a normal distribution",
    "keyTakeaway": "Kurtosis: Measures tail heaviness and outlier propensity vs normal",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q082",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-outliers"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Outliers",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Standard Normal (Z)",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      },
      {
        "id": "opt-02",
        "text": "Standard Deviation (SD)",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      },
      {
        "id": "opt-03",
        "text": "IQR Outlier Fence Rule",
        "explanation": "Correct. IQR Outlier Fence Rule matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Variance",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-05",
        "text": "1-to-Many Relationships",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is IQR Outlier Fence Rule: Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers.",
    "example": "Standard boxplot whisker diagnostic in EDA",
    "examTrap": "Do not blindly delete outliers without domain check",
    "keyTakeaway": "IQR Outlier Fence Rule: Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1 & 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q083",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-random-variables"
    ],
    "topic": "Probability",
    "subtopic": "Random Variables",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Discrete takes countable values; continuous takes uncountable interval values'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Discrete vs Continuous RV",
        "explanation": "Correct. Discrete vs Continuous RV matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "1-to-Many Relationships",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-03",
        "text": "ndarray Attributes",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-04",
        "text": "Series vs DataFrame",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-05",
        "text": "Alternative Hypothesis (H1)",
        "explanation": "Incorrect. Refers to 'Alternative Hypothesis (H1)' (Inferential Statistics): Can be one-tailed or two-tailed."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Discrete vs Continuous RV: Discrete takes countable values; continuous takes uncountable interval values.",
    "example": "Chooses PMF (sum) vs PDF (integral)",
    "examTrap": "For continuous RVs, P(X = exact point) = 0",
    "keyTakeaway": "Discrete vs Continuous RV: Discrete takes countable values; continuous takes uncountable interval values",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q084",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Symmetric bell curve parameterized by mean mu and std sigma'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Heatmap & Boxplot",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-02",
        "text": "Normal Distribution",
        "explanation": "Correct. Normal Distribution matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Column Normalization",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-04",
        "text": "librosa.load()",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-05",
        "text": "KPI Visual",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Normal Distribution: Symmetric bell curve parameterized by mean mu and std sigma.",
    "example": "68-95-99.7 rule models noise and sample means",
    "examTrap": "Empirical rule holds accurately only for normal data",
    "keyTakeaway": "Normal Distribution: Symmetric bell curve parameterized by mean mu and std sigma",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q085",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Normal with mean 0, std 1 via Z = (x - mu) / sigma'?",
    "options": [
      {
        "id": "opt-01",
        "text": "df.info() & df.describe()",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-02",
        "text": "Null Hypothesis (H0)",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-03",
        "text": "Copy vs View",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      },
      {
        "id": "opt-04",
        "text": "Standard Normal (Z)",
        "explanation": "Correct. Standard Normal (Z) matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Skewness",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Standard Normal (Z): Normal with mean 0, std 1 via Z = (x - mu) / sigma.",
    "example": "Standardizes scores for z-tables and comparisons",
    "examTrap": "Negative z-score simply means below the mean",
    "keyTakeaway": "Standard Normal (Z): Normal with mean 0, std 1 via Z = (x - mu) / sigma",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q086",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Counts successes in n independent Bernoulli trials with probability p'?",
    "options": [
      {
        "id": "opt-01",
        "text": "scipy.stats.norm.ppf()",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-02",
        "text": "Binomial Distribution",
        "explanation": "Correct. Binomial Distribution matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "requests.get()",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-04",
        "text": "KPI Visual",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      },
      {
        "id": "opt-05",
        "text": "Independent Events",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Binomial Distribution: Counts successes in n independent Bernoulli trials with probability p.",
    "example": "Models pass/fail counts or conversions",
    "examTrap": "Requires fixed n and constant p",
    "keyTakeaway": "Binomial Distribution: Counts successes in n independent Bernoulli trials with probability p",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q087",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Counts rare events in a fixed interval at average rate lambda'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Poisson Distribution",
        "explanation": "Correct. Poisson Distribution matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Independent Events",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-03",
        "text": "Standard Error (SEM)",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      },
      {
        "id": "opt-04",
        "text": "Normal Distribution",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-05",
        "text": "read_csv / read_excel / read_json",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Poisson Distribution: Counts rare events in a fixed interval at average rate lambda.",
    "example": "Models server requests/sec or defect counts",
    "examTrap": "For Poisson, Mean = Variance = lambda",
    "keyTakeaway": "Poisson Distribution: Counts rare events in a fixed interval at average rate lambda",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q088",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-rules"
    ],
    "topic": "Probability",
    "subtopic": "Rules",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Probability of A given B occurred: P(A and B) / P(B)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Bar vs Line vs Pie",
        "explanation": "Incorrect. Refers to 'Bar vs Line vs Pie' (Power BI): Matches chart type to analytical question."
      },
      {
        "id": "opt-02",
        "text": "1-to-Many Relationships",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-03",
        "text": "read_csv / read_excel / read_json",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-04",
        "text": "Conditional Probability P(A|B)",
        "explanation": "Correct. Conditional Probability P(A|B) matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Standard Normal (Z)",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Conditional Probability P(A|B): Probability of A given B occurred: P(A and B) / P(B).",
    "example": "Foundation of Bayes' theorem and Naive Bayes",
    "examTrap": "Do not assume P(A|B) = P(B|A)",
    "keyTakeaway": "Conditional Probability P(A|B): Probability of A given B occurred: P(A and B) / P(B)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q089",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-rules"
    ],
    "topic": "Probability",
    "subtopic": "Rules",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'P(A and B) = P(A)P(B); knowing one does not alter the other'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Independent Events",
        "explanation": "Correct. Independent Events matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "1-to-Many Relationships",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-03",
        "text": "cv2.resize(img, (100,100))",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      },
      {
        "id": "opt-04",
        "text": "Normal Distribution",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-05",
        "text": "Point vs Interval Estimate",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Independent Events: P(A and B) = P(A)P(B); knowing one does not alter the other.",
    "example": "Simplifies joint probabilities across trials",
    "examTrap": "Mutually exclusive events (P>0) are NOT independent",
    "keyTakeaway": "Independent Events: P(A and B) = P(A)P(B); knowing one does not alter the other",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q090",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "SciPy Stats",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Inverse CDF returning critical z-value for cumulative probability'?",
    "options": [
      {
        "id": "opt-01",
        "text": "1-to-Many Relationships",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-02",
        "text": "librosa.load()",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-03",
        "text": "np.dot / @ Operator",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      },
      {
        "id": "opt-04",
        "text": "scipy.stats.norm.ppf()",
        "explanation": "Correct. scipy.stats.norm.ppf() matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Statistical Power",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is scipy.stats.norm.ppf(): Inverse CDF returning critical z-value for cumulative probability.",
    "example": "Computes z=1.96 via ppf(0.975) for 95% CI",
    "examTrap": "Two-tailed 95% CI uses 0.975, not 0.95",
    "keyTakeaway": "scipy.stats.norm.ppf(): Inverse CDF returning critical z-value for cumulative probability",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q091",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-estimation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Estimation",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Point = single value (mean); Interval = CI range with confidence level'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Point vs Interval Estimate",
        "explanation": "Correct. Point vs Interval Estimate matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Paired t-test",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-03",
        "text": "1-to-Many Relationships",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-04",
        "text": "IQR Outlier Fence Rule",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-05",
        "text": "Power BI Service",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Point vs Interval Estimate: Point = single value (mean); Interval = CI range with confidence level.",
    "example": "Quantifies uncertainty around population parameters",
    "examTrap": "95% CI is NOT 95% of raw observations",
    "keyTakeaway": "Point vs Interval Estimate: Point = single value (mean); Interval = CI range with confidence level",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q092",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-estimation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Estimation",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Std of sample mean distribution: sigma / sqrt(n)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "read_csv / read_excel / read_json",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-02",
        "text": "groupby()",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      },
      {
        "id": "opt-03",
        "text": "Standard Error (SEM)",
        "explanation": "Correct. Standard Error (SEM) matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Normal Distribution",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-05",
        "text": "Quartiles (Q1, Q2, Q3)",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Standard Error (SEM): Std of sample mean distribution: sigma / sqrt(n).",
    "example": "Shrinks as n grows, narrowing CIs",
    "examTrap": "Halving SEM requires 4x sample size",
    "keyTakeaway": "Standard Error (SEM): Std of sample mean distribution: sigma / sqrt(n)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q093",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-testing"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Testing",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Default claim of no effect or no difference'?",
    "options": [
      {
        "id": "opt-01",
        "text": "IQR Outlier Fence Rule",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-02",
        "text": "Null Hypothesis (H0)",
        "explanation": "Correct. Null Hypothesis (H0) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Conditional Probability P(A|B)",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      },
      {
        "id": "opt-04",
        "text": "Type II Error (Beta)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-05",
        "text": "df.info() & df.describe()",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Null Hypothesis (H0): Default claim of no effect or no difference.",
    "example": "Tested against sample evidence",
    "examTrap": "Tests never prove H0 true with 100% certainty",
    "keyTakeaway": "Null Hypothesis (H0): Default claim of no effect or no difference",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q094",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-testing"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Testing",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Claim that an effect or difference exists'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Drill-Through Page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-02",
        "text": "Poisson Distribution",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-03",
        "text": "Discrete vs Continuous RV",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-04",
        "text": "Alternative Hypothesis (H1)",
        "explanation": "Correct. Alternative Hypothesis (H1) matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Null Hypothesis (H0)",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Alternative Hypothesis (H1): Claim that an effect or difference exists.",
    "example": "Can be one-tailed or two-tailed",
    "examTrap": "Choose tailedness BEFORE inspecting p-value",
    "keyTakeaway": "Alternative Hypothesis (H1): Claim that an effect or difference exists",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q095",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-errors"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Errors",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Failing to reject a false null hypothesis (false negative)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "np.dot / @ Operator",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      },
      {
        "id": "opt-02",
        "text": "Type II Error (Beta)",
        "explanation": "Correct. Type II Error (Beta) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Discrete vs Continuous RV",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-04",
        "text": "Binomial Distribution",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-05",
        "text": "IQR Outlier Fence Rule",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Type II Error (Beta): Failing to reject a false null hypothesis (false negative).",
    "example": "Common when sample size is too small",
    "examTrap": "Power equals 1 - beta",
    "keyTakeaway": "Type II Error (Beta): Failing to reject a false null hypothesis (false negative)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q096",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-errors"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Errors",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Probability of correctly rejecting a false H0 (1 - beta)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Statistical Power",
        "explanation": "Correct. Statistical Power matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Null Hypothesis (H0)",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-03",
        "text": "Standard Error (SEM)",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      },
      {
        "id": "opt-04",
        "text": "Discrete vs Continuous RV",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-05",
        "text": "librosa.load()",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Statistical Power: Probability of correctly rejecting a false H0 (1 - beta).",
    "example": "Raised by larger n, higher alpha, or bigger effect",
    "examTrap": "Standard target power is 80%",
    "keyTakeaway": "Statistical Power: Probability of correctly rejecting a false H0 (1 - beta)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q097",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Compares single sample mean to hypothesized constant (unknown sigma)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Power BI Service",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-02",
        "text": "Poisson Distribution",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-03",
        "text": "One-Sample t-test",
        "explanation": "Correct. One-Sample t-test matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Point vs Interval Estimate",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-05",
        "text": "Normal Distribution",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is One-Sample t-test: Compares single sample mean to hypothesized constant (unknown sigma).",
    "example": "Run via scipy.stats.ttest_1samp(data, popmean)",
    "examTrap": "Use z-test only when population sigma is known",
    "keyTakeaway": "One-Sample t-test: Compares single sample mean to hypothesized constant (unknown sigma)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q098",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Compares means of two dependent/before-after samples'?",
    "options": [
      {
        "id": "opt-01",
        "text": "KPI Visual",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      },
      {
        "id": "opt-02",
        "text": "Paired t-test",
        "explanation": "Correct. Paired t-test matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "librosa.load()",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-04",
        "text": "Null Hypothesis (H0)",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-05",
        "text": "Binomial Distribution",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Paired t-test: Compares means of two dependent/before-after samples.",
    "example": "Run via scipy.stats.ttest_rel(before, after)",
    "examTrap": "Do not use ttest_ind for paired samples",
    "keyTakeaway": "Paired t-test: Compares means of two dependent/before-after samples",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q099",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Tests equality of variances across two or more groups'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Point vs Interval Estimate",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-02",
        "text": "Levene's Test",
        "explanation": "Correct. Levene's Test matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "requests.get()",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-04",
        "text": "Null Hypothesis (H0)",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-05",
        "text": "reshape(-1, 1)",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Levene's Test: Tests equality of variances across two or more groups.",
    "example": "Guides equal_var=True/False in ttest_ind",
    "examTrap": "Run via scipy.stats.levene(g1, g2)",
    "keyTakeaway": "Levene's Test: Tests equality of variances across two or more groups",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q100",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-correlation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Correlation",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Measures linear strength and direction between two continuous vars (-1 to +1)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Skewness",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-02",
        "text": "cv2.cvtColor BGR2GRAY",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-03",
        "text": "Type II Error (Beta)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-04",
        "text": "Statistical Power",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-05",
        "text": "Pearson Correlation (r)",
        "explanation": "Correct. Pearson Correlation (r) matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Pearson Correlation (r): Measures linear strength and direction between two continuous vars (-1 to +1).",
    "example": "r=0 means no LINEAR relation",
    "examTrap": "Correlation does NOT imply causation",
    "keyTakeaway": "Pearson Correlation (r): Measures linear strength and direction between two continuous vars (-1 to +1)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q101",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-core"
    ],
    "topic": "NumPy",
    "subtopic": "Core",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Homogeneous N-D array exposing .ndim, .shape, .size, .dtype'?",
    "options": [
      {
        "id": "opt-01",
        "text": "ndarray Attributes",
        "explanation": "Correct. ndarray Attributes matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Column Normalization",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-03",
        "text": "Drill-Through Page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-04",
        "text": "KPI Visual",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      },
      {
        "id": "opt-05",
        "text": "read_csv / read_excel / read_json",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is ndarray Attributes: Homogeneous N-D array exposing .ndim, .shape, .size, .dtype.",
    "example": "Enables compact C-speed vectorized math",
    "examTrap": "Mixed types get upcast to a common dtype",
    "keyTakeaway": "ndarray Attributes: Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q102",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-memory"
    ],
    "topic": "NumPy",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Slice view shares memory; copy allocates independent memory'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Normal Distribution",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-02",
        "text": "Statistical Power",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-03",
        "text": "Copy vs View",
        "explanation": "Correct. Copy vs View matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "cv2.resize(img, (100,100))",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      },
      {
        "id": "opt-05",
        "text": "Standard Deviation (SD)",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Copy vs View: Slice view shares memory; copy allocates independent memory.",
    "example": "Modifying a view mutates original unless .copy() used",
    "examTrap": "Fancy indexing returns a copy, basic slicing a view",
    "keyTakeaway": "Copy vs View: Slice view shares memory; copy allocates independent memory",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q103",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-operations"
    ],
    "topic": "NumPy",
    "subtopic": "Operations",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Vectorized element-wise C ops like np.sqrt, np.exp, np.log'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Universal Functions (ufuncs)",
        "explanation": "Correct. Universal Functions (ufuncs) matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Independent Events",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-03",
        "text": "One-Sample t-test",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-04",
        "text": "Poisson Distribution",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-05",
        "text": "Statistical Power",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Universal Functions (ufuncs): Vectorized element-wise C ops like np.sqrt, np.exp, np.log.",
    "example": "Replaces slow Python loops with SIMD speed",
    "examTrap": "Avoid explicit loops when a ufunc works",
    "keyTakeaway": "Universal Functions (ufuncs): Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q104",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-linear-algebra"
    ],
    "topic": "NumPy",
    "subtopic": "Linear Algebra",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Computes matrix multiply or 1D dot product'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Kurtosis",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-02",
        "text": "Pearson Correlation (r)",
        "explanation": "Incorrect. Refers to 'Pearson Correlation (r)' (Inferential Statistics): r=0 means no LINEAR relation."
      },
      {
        "id": "opt-03",
        "text": "Power BI Service",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-04",
        "text": "Variance",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-05",
        "text": "np.dot / @ Operator",
        "explanation": "Correct. np.dot / @ Operator matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is np.dot / @ Operator: Computes matrix multiply or 1D dot product.",
    "example": "Core building block for regression and PCA",
    "examTrap": "* is element-wise; @ is matrix multiply",
    "keyTakeaway": "np.dot / @ Operator: Computes matrix multiply or 1D dot product",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q105",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-shape"
    ],
    "topic": "NumPy",
    "subtopic": "Shape",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Reshapes array automatically inferring dimension marked -1'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Independent Events",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-02",
        "text": "Standard Deviation (SD)",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      },
      {
        "id": "opt-03",
        "text": "reshape(-1, 1)",
        "explanation": "Correct. reshape(-1, 1) matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Conditional Probability P(A|B)",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      },
      {
        "id": "opt-05",
        "text": "One-Sample t-test",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is reshape(-1, 1): Reshapes array automatically inferring dimension marked -1.",
    "example": "Turns 1D (n,) vector into 2D (n,1) for sklearn",
    "examTrap": "Total element count must stay identical",
    "keyTakeaway": "reshape(-1, 1): Reshapes array automatically inferring dimension marked -1",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q106",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-structures"
    ],
    "topic": "Pandas",
    "subtopic": "Structures",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Series = labeled 1D array; DataFrame = labeled 2D table'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Series vs DataFrame",
        "explanation": "Correct. Series vs DataFrame matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Skewness",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-03",
        "text": "Normal Distribution",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-04",
        "text": "read_csv / read_excel / read_json",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-05",
        "text": "cv2.imwrite()",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Series vs DataFrame: Series = labeled 1D array; DataFrame = labeled 2D table.",
    "example": "Standard tabular EDA structure in Python",
    "examTrap": "df['a'] is Series; df[['a']] is DataFrame",
    "keyTakeaway": "Series vs DataFrame: Series = labeled 1D array; DataFrame = labeled 2D table",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q107",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-inspection"
    ],
    "topic": "Pandas",
    "subtopic": "Inspection",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'info() shows dtypes/nulls; describe() shows summary stats'?",
    "options": [
      {
        "id": "opt-01",
        "text": "cv2.imwrite()",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-02",
        "text": "Column Normalization",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-03",
        "text": "df.info() & df.describe()",
        "explanation": "Correct. df.info() & df.describe() matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Heatmap & Boxplot",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-05",
        "text": "Drill-Through Page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is df.info() & df.describe(): info() shows dtypes/nulls; describe() shows summary stats.",
    "example": "First step of every EDA notebook",
    "examTrap": "describe() skips categoricals unless include='all'",
    "keyTakeaway": "df.info() & df.describe(): info() shows dtypes/nulls; describe() shows summary stats",
    "sourceReferences": [
      "Statistical.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q108",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-cleaning"
    ],
    "topic": "Pandas",
    "subtopic": "Cleaning",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Imputes or drops missing NaN values'?",
    "options": [
      {
        "id": "opt-01",
        "text": "KPI Visual",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      },
      {
        "id": "opt-02",
        "text": "One-Sample t-test",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-03",
        "text": "Paired t-test",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-04",
        "text": "groupby()",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      },
      {
        "id": "opt-05",
        "text": "fillna() & dropna()",
        "explanation": "Correct. fillna() & dropna() matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is fillna() & dropna(): Imputes or drops missing NaN values.",
    "example": "Prepares dirty real-world datasets for ML",
    "examTrap": "Use median for imputing skewed numeric cols",
    "keyTakeaway": "fillna() & dropna(): Imputes or drops missing NaN values",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q109",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-cleaning"
    ],
    "topic": "Pandas",
    "subtopic": "Cleaning",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Removes duplicate rows globally or by subset key'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Statistical Power",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-02",
        "text": "Heatmap & Boxplot",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-03",
        "text": "drop_duplicates()",
        "explanation": "Correct. drop_duplicates() matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Arithmetic Mean",
        "explanation": "Incorrect. Refers to 'Arithmetic Mean' (Descriptive Statistics): Best center summary for symmetric data without outliers."
      },
      {
        "id": "opt-05",
        "text": "cv2.resize(img, (100,100))",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is drop_duplicates(): Removes duplicate rows globally or by subset key.",
    "example": "Prevents double-counting in aggregations",
    "examTrap": "Needs inplace=True or reassignment",
    "keyTakeaway": "drop_duplicates(): Removes duplicate rows globally or by subset key",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q110",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-aggregation"
    ],
    "topic": "Pandas",
    "subtopic": "Aggregation",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Split-apply-combine aggregation by category'?",
    "options": [
      {
        "id": "opt-01",
        "text": "drop_duplicates()",
        "explanation": "Incorrect. Refers to 'drop_duplicates()' (Pandas): Prevents double-counting in aggregations."
      },
      {
        "id": "opt-02",
        "text": "Universal Functions (ufuncs)",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      },
      {
        "id": "opt-03",
        "text": "Quartiles (Q1, Q2, Q3)",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-04",
        "text": "groupby()",
        "explanation": "Correct. groupby() matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "df.info() & df.describe()",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is groupby(): Split-apply-combine aggregation by category.",
    "example": "Summarize sales by Region or scores by Batch",
    "examTrap": "Call reset_index() to flatten keys",
    "keyTakeaway": "groupby(): Split-apply-combine aggregation by category",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q111",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-transform"
    ],
    "topic": "Pandas",
    "subtopic": "Transform",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'apply() maps a function; pd.cut() bins continuous vars'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Statistical Power",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-02",
        "text": "df.info() & df.describe()",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-03",
        "text": "Discrete vs Continuous RV",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-04",
        "text": "df.apply() & pd.cut()",
        "explanation": "Correct. df.apply() & pd.cut() matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Percentiles",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is df.apply() & pd.cut(): apply() maps a function; pd.cut() bins continuous vars.",
    "example": "Discretize ages into categorical bins",
    "examTrap": "Prefer vectorized ops over apply() for speed",
    "keyTakeaway": "df.apply() & pd.cut(): apply() maps a function; pd.cut() bins continuous vars",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q112",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-seaborn"
    ],
    "topic": "Visualization",
    "subtopic": "Seaborn",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Heatmap shows correlations; boxplot shows quartiles/outliers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Heatmap & Boxplot",
        "explanation": "Correct. Heatmap & Boxplot matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Series vs DataFrame",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-03",
        "text": "read_csv / read_excel / read_json",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-04",
        "text": "Independent Events",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-05",
        "text": "groupby()",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Heatmap & Boxplot: Heatmap shows correlations; boxplot shows quartiles/outliers.",
    "example": "Core EDA visual diagnostics",
    "examTrap": "Correlation heatmap shows linear relation only",
    "keyTakeaway": "Heatmap & Boxplot: Heatmap shows correlations; boxplot shows quartiles/outliers",
    "sourceReferences": [
      "Python.pdf, p. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q113",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-readers"
    ],
    "topic": "Tabular I/O",
    "subtopic": "Readers",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Loads CSV, Excel, and JSON into Pandas DataFrames'?",
    "options": [
      {
        "id": "opt-01",
        "text": "read_csv / read_excel / read_json",
        "explanation": "Correct. read_csv / read_excel / read_json matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "reshape(-1, 1)",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-03",
        "text": "KPI Visual",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      },
      {
        "id": "opt-04",
        "text": "Drill-Through Page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-05",
        "text": "Variance",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is read_csv / read_excel / read_json: Loads CSV, Excel, and JSON into Pandas DataFrames.",
    "example": "Unifies multi-format inputs before merging",
    "examTrap": "Use openpyxl engine for modern .xlsx",
    "keyTakeaway": "read_csv / read_excel / read_json: Loads CSV, Excel, and JSON into Pandas DataFrames",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q114",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-http"
    ],
    "topic": "Web Scraping",
    "subtopic": "HTTP",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Sends HTTP GET returning status_code and text'?",
    "options": [
      {
        "id": "opt-01",
        "text": "requests.get()",
        "explanation": "Correct. requests.get() matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "ndarray Attributes",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-03",
        "text": "Power BI Service",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-04",
        "text": "groupby()",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      },
      {
        "id": "opt-05",
        "text": "np.dot / @ Operator",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is requests.get(): Sends HTTP GET returning status_code and text.",
    "example": "Downloads raw HTML for BeautifulSoup parsing",
    "examTrap": "Always check status_code == 200 first",
    "keyTakeaway": "requests.get(): Sends HTTP GET returning status_code and text",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q115",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-cleaning"
    ],
    "topic": "Web Scraping",
    "subtopic": "Cleaning",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Lowercasing, trimming, replacing spaces in column names'?",
    "options": [
      {
        "id": "opt-01",
        "text": "1-to-Many Relationships",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-02",
        "text": "Column Normalization",
        "explanation": "Correct. Column Normalization matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Normal Distribution",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-04",
        "text": "Drill-Through Page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-05",
        "text": "Independent Events",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Column Normalization: Lowercasing, trimming, replacing spaces in column names.",
    "example": "Prevents KeyError during multi-file merges",
    "examTrap": "Normalize columns BEFORE merging",
    "keyTakeaway": "Column Normalization: Lowercasing, trimming, replacing spaces in column names",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q116",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv"
    ],
    "topic": "Image Processing",
    "subtopic": "OpenCV",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Converts 3-channel BGR OpenCV image to grayscale'?",
    "options": [
      {
        "id": "opt-01",
        "text": "requests.get()",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-02",
        "text": "Paired t-test",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-03",
        "text": "cv2.cvtColor BGR2GRAY",
        "explanation": "Correct. cv2.cvtColor BGR2GRAY matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Heatmap & Boxplot",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-05",
        "text": "cv2.imwrite()",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is cv2.cvtColor BGR2GRAY: Converts 3-channel BGR OpenCV image to grayscale.",
    "example": "Cuts memory 3x for CV preprocessing",
    "examTrap": "OpenCV uses BGR, while PIL/Matplotlib use RGB",
    "keyTakeaway": "cv2.cvtColor BGR2GRAY: Converts 3-channel BGR OpenCV image to grayscale",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q117",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv"
    ],
    "topic": "Image Processing",
    "subtopic": "OpenCV",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Resizes image to exact (width, height) pixels'?",
    "options": [
      {
        "id": "opt-01",
        "text": "KPI Visual",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      },
      {
        "id": "opt-02",
        "text": "cv2.resize(img, (100,100))",
        "explanation": "Correct. cv2.resize(img, (100,100)) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "read_csv / read_excel / read_json",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-04",
        "text": "Universal Functions (ufuncs)",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      },
      {
        "id": "opt-05",
        "text": "Arithmetic Mean",
        "explanation": "Incorrect. Refers to 'Arithmetic Mean' (Descriptive Statistics): Best center summary for symmetric data without outliers."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is cv2.resize(img, (100,100)): Resizes image to exact (width, height) pixels.",
    "example": "Standardizes dimensions before CNN inference",
    "examTrap": "Takes (width, height), opposite to NumPy (h, w)",
    "keyTakeaway": "cv2.resize(img, (100,100)): Resizes image to exact (width, height) pixels",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q118",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-librosa"
    ],
    "topic": "Audio Processing",
    "subtopic": "Librosa",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Loads audio as 1D float waveform and sample rate sr'?",
    "options": [
      {
        "id": "opt-01",
        "text": "reshape(-1, 1)",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-02",
        "text": "Percentiles",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-03",
        "text": "Drill-Through Page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-04",
        "text": "Independent Events",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-05",
        "text": "librosa.load()",
        "explanation": "Correct. librosa.load() matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is librosa.load(): Loads audio as 1D float waveform and sample rate sr.",
    "example": "Extracts spectrograms and MFCC features",
    "examTrap": "Resamples to 22050 Hz unless sr=None",
    "keyTakeaway": "librosa.load(): Loads audio as 1D float waveform and sample rate sr",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q119",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv"
    ],
    "topic": "Video Processing",
    "subtopic": "OpenCV",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Saves a NumPy image array frame to JPG/PNG'?",
    "options": [
      {
        "id": "opt-01",
        "text": "KPI Visual",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      },
      {
        "id": "opt-02",
        "text": "cv2.imwrite()",
        "explanation": "Correct. cv2.imwrite() matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Drill-Through Page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-04",
        "text": "np.dot / @ Operator",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      },
      {
        "id": "opt-05",
        "text": "Mode",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is cv2.imwrite(): Saves a NumPy image array frame to JPG/PNG.",
    "example": "Exports first_frame.jpg from event_clip.mp4",
    "examTrap": "Check ret from cap.read() before saving",
    "keyTakeaway": "cv2.imwrite(): Saves a NumPy image array frame to JPG/PNG",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q120",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-modeling"
    ],
    "topic": "Power BI",
    "subtopic": "Modeling",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Links dimension tables to fact tables via keys'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Discrete vs Continuous RV",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-02",
        "text": "1-to-Many Relationships",
        "explanation": "Correct. 1-to-Many Relationships matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Null Hypothesis (H0)",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-04",
        "text": "Binomial Distribution",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-05",
        "text": "np.dot / @ Operator",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is 1-to-Many Relationships: Links dimension tables to fact tables via keys.",
    "example": "Enables cross-filtering across dashboard visuals",
    "examTrap": "Prefer star-schema 1-to-many links",
    "keyTakeaway": "1-to-Many Relationships: Links dimension tables to fact tables via keys",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q121",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-visuals"
    ],
    "topic": "Power BI",
    "subtopic": "Visuals",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Bar compares categories; Line shows trends; Pie shows parts of whole'?",
    "options": [
      {
        "id": "opt-01",
        "text": "ndarray Attributes",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-02",
        "text": "Range",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-03",
        "text": "Bar vs Line vs Pie",
        "explanation": "Correct. Bar vs Line vs Pie matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Conditional Probability P(A|B)",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      },
      {
        "id": "opt-05",
        "text": "Null Hypothesis (H0)",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Bar vs Line vs Pie: Bar compares categories; Line shows trends; Pie shows parts of whole.",
    "example": "Matches chart type to analytical question",
    "examTrap": "Avoid Pie charts with too many slices",
    "keyTakeaway": "Bar vs Line vs Pie: Bar compares categories; Line shows trends; Pie shows parts of whole",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q122",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-interactivity"
    ],
    "topic": "Power BI",
    "subtopic": "Interactivity",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Right-click a data point to jump to filtered detail page'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Universal Functions (ufuncs)",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      },
      {
        "id": "opt-02",
        "text": "Drill-Through Page",
        "explanation": "Correct. Drill-Through Page matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Percentiles",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-04",
        "text": "cv2.resize(img, (100,100))",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      },
      {
        "id": "opt-05",
        "text": "Series vs DataFrame",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Drill-Through Page: Right-click a data point to jump to filtered detail page.",
    "example": "Inspect individual products inside a category",
    "examTrap": "Stays separate from same-page slicers",
    "keyTakeaway": "Drill-Through Page: Right-click a data point to jump to filtered detail page",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q123",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-kpis"
    ],
    "topic": "Power BI",
    "subtopic": "KPIs",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Shows headline metric, target, and status indicator'?",
    "options": [
      {
        "id": "opt-01",
        "text": "KPI Visual",
        "explanation": "Correct. KPI Visual matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Discrete vs Continuous RV",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-03",
        "text": "cv2.resize(img, (100,100))",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      },
      {
        "id": "opt-04",
        "text": "Copy vs View",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      },
      {
        "id": "opt-05",
        "text": "Standard Deviation (SD)",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is KPI Visual: Shows headline metric, target, and status indicator.",
    "example": "Tracks executive goals at a glance",
    "examTrap": "Ensure target and actual share granularity",
    "keyTakeaway": "KPI Visual: Shows headline metric, target, and status indicator",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q124",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-sharing"
    ],
    "topic": "Power BI",
    "subtopic": "Sharing",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Cloud platform for publishing, refresh, and sharing .pbix reports'?",
    "options": [
      {
        "id": "opt-01",
        "text": "requests.get()",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-02",
        "text": "Percentiles",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-03",
        "text": "librosa.load()",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-04",
        "text": "Power BI Service",
        "explanation": "Correct. Power BI Service matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "fillna() & dropna()",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Power BI Service: Cloud platform for publishing, refresh, and sharing .pbix reports.",
    "example": "Distributes interactive dashboards via web links",
    "examTrap": "Desktop builds; Service publishes/shares",
    "keyTakeaway": "Power BI Service: Cloud platform for publishing, refresh, and sharing .pbix reports",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q125",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-central-tendency"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Central Tendency",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **Arithmetic Mean** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures typical distance from the mean",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      },
      {
        "id": "opt-02",
        "text": "Computes z=1.96 via ppf(0.975) for 95% CI",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-03",
        "text": "Prevents KeyError during multi-file merges",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-04",
        "text": "Common when sample size is too small",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-05",
        "text": "Best center summary for symmetric data without outliers",
        "explanation": "Correct practical application of Arithmetic Mean."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Arithmetic Mean is used for: Best center summary for symmetric data without outliers.",
    "example": "Best center summary for symmetric data without outliers",
    "examTrap": "Heavily distorted by extreme outliers",
    "keyTakeaway": "Arithmetic Mean: Sum of all numeric observations divided by count n",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q126",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-central-tendency"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Central Tendency",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **Mode** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Ideal for categorical features",
        "explanation": "Correct practical application of Mode."
      },
      {
        "id": "opt-02",
        "text": "First step of every EDA notebook",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-03",
        "text": "Standard boxplot whisker diagnostic in EDA",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-04",
        "text": "Detects long right (positive) or left (negative) tails",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-05",
        "text": "Modifying a view mutates original unless .copy() used",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Mode is used for: Ideal for categorical features.",
    "example": "Ideal for categorical features",
    "examTrap": "Data can be unimodal, bimodal, or have no mode",
    "keyTakeaway": "Mode: Most frequently occurring value(s) in a dataset",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q127",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-position"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Position",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **Quartiles (Q1, Q2, Q3)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Exports first_frame.jpg from event_clip.mp4",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-02",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Correct practical application of Quartiles (Q1, Q2, Q3)."
      },
      {
        "id": "opt-03",
        "text": "Distributes interactive dashboards via web links",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-04",
        "text": "Prepares dirty real-world datasets for ML",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-05",
        "text": "First step of every EDA notebook",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Quartiles (Q1, Q2, Q3) is used for: Summarizes spread and constructs boxplots.",
    "example": "Summarizes spread and constructs boxplots",
    "examTrap": "Q2 is always equal to the median",
    "keyTakeaway": "Quartiles (Q1, Q2, Q3): Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q128",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-position"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Position",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **Percentiles** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Quantifies uncertainty around population parameters",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-02",
        "text": "Distributes interactive dashboards via web links",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-03",
        "text": "Chooses PMF (sum) vs PDF (integral)",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-04",
        "text": "Models server requests/sec or defect counts",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-05",
        "text": "Reports rankings and p95/p99 latencies",
        "explanation": "Correct practical application of Percentiles."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Percentiles is used for: Reports rankings and p95/p99 latencies.",
    "example": "Reports rankings and p95/p99 latencies",
    "examTrap": "95th percentile does not mean score of 95/100",
    "keyTakeaway": "Percentiles: Value below which a given percentage of ordered data falls",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q129",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **Range** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Ideal for categorical features",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-02",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-03",
        "text": "Core spread measure in statistics and ML",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-04",
        "text": "Quick sanity check of numeric span",
        "explanation": "Correct practical application of Range."
      },
      {
        "id": "opt-05",
        "text": "Foundation of Bayes' theorem and Naive Bayes",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Range is used for: Quick sanity check of numeric span.",
    "example": "Quick sanity check of numeric span",
    "examTrap": "Depends solely on the two most extreme points",
    "keyTakeaway": "Range: Simple difference between max and min (Max - Min)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q130",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **Variance** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Run via scipy.stats.ttest_rel(before, after)",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-02",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-03",
        "text": "Core spread measure in statistics and ML",
        "explanation": "Correct practical application of Variance."
      },
      {
        "id": "opt-04",
        "text": "Exports first_frame.jpg from event_clip.mp4",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-05",
        "text": "Raised by larger n, higher alpha, or bigger effect",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Variance is used for: Core spread measure in statistics and ML.",
    "example": "Core spread measure in statistics and ML",
    "examTrap": "Units are squared original units",
    "keyTakeaway": "Variance: Average squared deviation from the mean",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q131",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **Standard Deviation (SD)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Core EDA visual diagnostics",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-02",
        "text": "Measures typical distance from the mean",
        "explanation": "Correct practical application of Standard Deviation (SD)."
      },
      {
        "id": "opt-03",
        "text": "Enables cross-filtering across dashboard visuals",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-04",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-05",
        "text": "First step of every EDA notebook",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Standard Deviation (SD) is used for: Measures typical distance from the mean.",
    "example": "Measures typical distance from the mean",
    "examTrap": "Always >= 0; equals 0 only if all values match",
    "keyTakeaway": "Standard Deviation (SD): Positive square root of variance restoring original units",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q132",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-shape"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Shape",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **Skewness** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "68-95-99.7 rule models noise and sample means",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-02",
        "text": "Tested against sample evidence",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-03",
        "text": "Ideal for categorical features",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-04",
        "text": "Detects long right (positive) or left (negative) tails",
        "explanation": "Correct practical application of Skewness."
      },
      {
        "id": "opt-05",
        "text": "Computes z=1.96 via ppf(0.975) for 95% CI",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Skewness is used for: Detects long right (positive) or left (negative) tails.",
    "example": "Detects long right (positive) or left (negative) tails",
    "examTrap": "Right-skewed typically has Mean > Median > Mode",
    "keyTakeaway": "Skewness: Measures asymmetry of a distribution around its mean",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q133",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-shape"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Shape",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **Kurtosis** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Ideal for categorical features",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-02",
        "text": "Downloads raw HTML for BeautifulSoup parsing",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-03",
        "text": "Tracks executive goals at a glance",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      },
      {
        "id": "opt-04",
        "text": "Enables cross-filtering across dashboard visuals",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-05",
        "text": "Flags fat-tailed financial or spike data",
        "explanation": "Correct practical application of Kurtosis."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Kurtosis is used for: Flags fat-tailed financial or spike data.",
    "example": "Flags fat-tailed financial or spike data",
    "examTrap": "Excess kurtosis = 0 for a normal distribution",
    "keyTakeaway": "Kurtosis: Measures tail heaviness and outlier propensity vs normal",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q134",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-outliers"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Outliers",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Descriptive Statistics workflow, why or when is **IQR Outlier Fence Rule** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Standard boxplot whisker diagnostic in EDA",
        "explanation": "Correct practical application of IQR Outlier Fence Rule."
      },
      {
        "id": "opt-02",
        "text": "Detects long right (positive) or left (negative) tails",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-03",
        "text": "r=0 means no LINEAR relation",
        "explanation": "Incorrect. Refers to 'Pearson Correlation (r)' (Inferential Statistics): r=0 means no LINEAR relation."
      },
      {
        "id": "opt-04",
        "text": "Enables compact C-speed vectorized math",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-05",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, IQR Outlier Fence Rule is used for: Standard boxplot whisker diagnostic in EDA.",
    "example": "Standard boxplot whisker diagnostic in EDA",
    "examTrap": "Do not blindly delete outliers without domain check",
    "keyTakeaway": "IQR Outlier Fence Rule: Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1 & 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q135",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-random-variables"
    ],
    "topic": "Probability",
    "subtopic": "Random Variables",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Probability workflow, why or when is **Discrete vs Continuous RV** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Chooses PMF (sum) vs PDF (integral)",
        "explanation": "Correct practical application of Discrete vs Continuous RV."
      },
      {
        "id": "opt-02",
        "text": "Flags fat-tailed financial or spike data",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-03",
        "text": "Distributes interactive dashboards via web links",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-04",
        "text": "Shrinks as n grows, narrowing CIs",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      },
      {
        "id": "opt-05",
        "text": "Foundation of Bayes' theorem and Naive Bayes",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Discrete vs Continuous RV is used for: Chooses PMF (sum) vs PDF (integral).",
    "example": "Chooses PMF (sum) vs PDF (integral)",
    "examTrap": "For continuous RVs, P(X = exact point) = 0",
    "keyTakeaway": "Discrete vs Continuous RV: Discrete takes countable values; continuous takes uncountable interval values",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q136",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Probability workflow, why or when is **Normal Distribution** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-02",
        "text": "68-95-99.7 rule models noise and sample means",
        "explanation": "Correct practical application of Normal Distribution."
      },
      {
        "id": "opt-03",
        "text": "Inspect individual products inside a category",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-04",
        "text": "Foundation of Bayes' theorem and Naive Bayes",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      },
      {
        "id": "opt-05",
        "text": "First step of every EDA notebook",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Normal Distribution is used for: 68-95-99.7 rule models noise and sample means.",
    "example": "68-95-99.7 rule models noise and sample means",
    "examTrap": "Empirical rule holds accurately only for normal data",
    "keyTakeaway": "Normal Distribution: Symmetric bell curve parameterized by mean mu and std sigma",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q137",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Probability workflow, why or when is **Standard Normal (Z)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Standardizes dimensions before CNN inference",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      },
      {
        "id": "opt-02",
        "text": "Models pass/fail counts or conversions",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-03",
        "text": "Standardizes scores for z-tables and comparisons",
        "explanation": "Correct practical application of Standard Normal (Z)."
      },
      {
        "id": "opt-04",
        "text": "First step of every EDA notebook",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-05",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Standard Normal (Z) is used for: Standardizes scores for z-tables and comparisons.",
    "example": "Standardizes scores for z-tables and comparisons",
    "examTrap": "Negative z-score simply means below the mean",
    "keyTakeaway": "Standard Normal (Z): Normal with mean 0, std 1 via Z = (x - mu) / sigma",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q138",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Probability workflow, why or when is **Binomial Distribution** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Models pass/fail counts or conversions",
        "explanation": "Correct practical application of Binomial Distribution."
      },
      {
        "id": "opt-02",
        "text": "Flags fat-tailed financial or spike data",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-03",
        "text": "Extracts spectrograms and MFCC features",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-04",
        "text": "Raised by larger n, higher alpha, or bigger effect",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-05",
        "text": "Standard boxplot whisker diagnostic in EDA",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Binomial Distribution is used for: Models pass/fail counts or conversions.",
    "example": "Models pass/fail counts or conversions",
    "examTrap": "Requires fixed n and constant p",
    "keyTakeaway": "Binomial Distribution: Counts successes in n independent Bernoulli trials with probability p",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q139",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Probability workflow, why or when is **Poisson Distribution** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Computes z=1.96 via ppf(0.975) for 95% CI",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-02",
        "text": "Enables compact C-speed vectorized math",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-03",
        "text": "Extracts spectrograms and MFCC features",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-04",
        "text": "Flags fat-tailed financial or spike data",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-05",
        "text": "Models server requests/sec or defect counts",
        "explanation": "Correct practical application of Poisson Distribution."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Poisson Distribution is used for: Models server requests/sec or defect counts.",
    "example": "Models server requests/sec or defect counts",
    "examTrap": "For Poisson, Mean = Variance = lambda",
    "keyTakeaway": "Poisson Distribution: Counts rare events in a fixed interval at average rate lambda",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q140",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-rules"
    ],
    "topic": "Probability",
    "subtopic": "Rules",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Probability workflow, why or when is **Conditional Probability P(A|B)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cuts memory 3x for CV preprocessing",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-02",
        "text": "Foundation of Bayes' theorem and Naive Bayes",
        "explanation": "Correct practical application of Conditional Probability P(A|B)."
      },
      {
        "id": "opt-03",
        "text": "Downloads raw HTML for BeautifulSoup parsing",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-04",
        "text": "Enables compact C-speed vectorized math",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-05",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Conditional Probability P(A|B) is used for: Foundation of Bayes' theorem and Naive Bayes.",
    "example": "Foundation of Bayes' theorem and Naive Bayes",
    "examTrap": "Do not assume P(A|B) = P(B|A)",
    "keyTakeaway": "Conditional Probability P(A|B): Probability of A given B occurred: P(A and B) / P(B)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q141",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-rules"
    ],
    "topic": "Probability",
    "subtopic": "Rules",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Probability workflow, why or when is **Independent Events** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Models pass/fail counts or conversions",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-02",
        "text": "Measures typical distance from the mean",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      },
      {
        "id": "opt-03",
        "text": "Inspect individual products inside a category",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-04",
        "text": "Run via scipy.stats.ttest_rel(before, after)",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-05",
        "text": "Simplifies joint probabilities across trials",
        "explanation": "Correct practical application of Independent Events."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Independent Events is used for: Simplifies joint probabilities across trials.",
    "example": "Simplifies joint probabilities across trials",
    "examTrap": "Mutually exclusive events (P>0) are NOT independent",
    "keyTakeaway": "Independent Events: P(A and B) = P(A)P(B); knowing one does not alter the other",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q142",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "SciPy Stats",
    "subtopic": "Distributions",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical SciPy Stats workflow, why or when is **scipy.stats.norm.ppf()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Computes z=1.96 via ppf(0.975) for 95% CI",
        "explanation": "Correct practical application of scipy.stats.norm.ppf()."
      },
      {
        "id": "opt-02",
        "text": "Common when sample size is too small",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-03",
        "text": "Guides equal_var=True/False in ttest_ind",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-04",
        "text": "Standard boxplot whisker diagnostic in EDA",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-05",
        "text": "Flags fat-tailed financial or spike data",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, scipy.stats.norm.ppf() is used for: Computes z=1.96 via ppf(0.975) for 95% CI.",
    "example": "Computes z=1.96 via ppf(0.975) for 95% CI",
    "examTrap": "Two-tailed 95% CI uses 0.975, not 0.95",
    "keyTakeaway": "scipy.stats.norm.ppf(): Inverse CDF returning critical z-value for cumulative probability",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q143",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-estimation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Estimation",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **Point vs Interval Estimate** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Quantifies uncertainty around population parameters",
        "explanation": "Correct practical application of Point vs Interval Estimate."
      },
      {
        "id": "opt-02",
        "text": "Run via scipy.stats.ttest_rel(before, after)",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-03",
        "text": "Standard tabular EDA structure in Python",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-04",
        "text": "Replaces slow Python loops with SIMD speed",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      },
      {
        "id": "opt-05",
        "text": "Detects long right (positive) or left (negative) tails",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Point vs Interval Estimate is used for: Quantifies uncertainty around population parameters.",
    "example": "Quantifies uncertainty around population parameters",
    "examTrap": "95% CI is NOT 95% of raw observations",
    "keyTakeaway": "Point vs Interval Estimate: Point = single value (mean); Interval = CI range with confidence level",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q144",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-estimation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Estimation",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **Standard Error (SEM)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Distributes interactive dashboards via web links",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-02",
        "text": "Models pass/fail counts or conversions",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-03",
        "text": "Reports rankings and p95/p99 latencies",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-04",
        "text": "Discretize ages into categorical bins",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-05",
        "text": "Shrinks as n grows, narrowing CIs",
        "explanation": "Correct practical application of Standard Error (SEM)."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Standard Error (SEM) is used for: Shrinks as n grows, narrowing CIs.",
    "example": "Shrinks as n grows, narrowing CIs",
    "examTrap": "Halving SEM requires 4x sample size",
    "keyTakeaway": "Standard Error (SEM): Std of sample mean distribution: sigma / sqrt(n)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q145",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-testing"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Testing",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **Null Hypothesis (H0)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prepares dirty real-world datasets for ML",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-02",
        "text": "Common when sample size is too small",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      },
      {
        "id": "opt-03",
        "text": "Detects long right (positive) or left (negative) tails",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-04",
        "text": "Chooses PMF (sum) vs PDF (integral)",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-05",
        "text": "Tested against sample evidence",
        "explanation": "Correct practical application of Null Hypothesis (H0)."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Null Hypothesis (H0) is used for: Tested against sample evidence.",
    "example": "Tested against sample evidence",
    "examTrap": "Tests never prove H0 true with 100% certainty",
    "keyTakeaway": "Null Hypothesis (H0): Default claim of no effect or no difference",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q146",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-testing"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Testing",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **Alternative Hypothesis (H1)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "First step of every EDA notebook",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-02",
        "text": "68-95-99.7 rule models noise and sample means",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-03",
        "text": "Can be one-tailed or two-tailed",
        "explanation": "Correct practical application of Alternative Hypothesis (H1)."
      },
      {
        "id": "opt-04",
        "text": "Prevents KeyError during multi-file merges",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-05",
        "text": "Measures typical distance from the mean",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Alternative Hypothesis (H1) is used for: Can be one-tailed or two-tailed.",
    "example": "Can be one-tailed or two-tailed",
    "examTrap": "Choose tailedness BEFORE inspecting p-value",
    "keyTakeaway": "Alternative Hypothesis (H1): Claim that an effect or difference exists",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q147",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-errors"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Errors",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **Type II Error (Beta)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Common when sample size is too small",
        "explanation": "Correct practical application of Type II Error (Beta)."
      },
      {
        "id": "opt-02",
        "text": "Standardizes dimensions before CNN inference",
        "explanation": "Incorrect. Refers to 'cv2.resize(img, (100,100))' (Image Processing): Standardizes dimensions before CNN inference."
      },
      {
        "id": "opt-03",
        "text": "Prevents KeyError during multi-file merges",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-04",
        "text": "Discretize ages into categorical bins",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-05",
        "text": "Replaces slow Python loops with SIMD speed",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Type II Error (Beta) is used for: Common when sample size is too small.",
    "example": "Common when sample size is too small",
    "examTrap": "Power equals 1 - beta",
    "keyTakeaway": "Type II Error (Beta): Failing to reject a false null hypothesis (false negative)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q148",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-errors"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Errors",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **Statistical Power** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Raised by larger n, higher alpha, or bigger effect",
        "explanation": "Correct practical application of Statistical Power."
      },
      {
        "id": "opt-02",
        "text": "Discretize ages into categorical bins",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-03",
        "text": "Prevents double-counting in aggregations",
        "explanation": "Incorrect. Refers to 'drop_duplicates()' (Pandas): Prevents double-counting in aggregations."
      },
      {
        "id": "opt-04",
        "text": "Reports rankings and p95/p99 latencies",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-05",
        "text": "Downloads raw HTML for BeautifulSoup parsing",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Statistical Power is used for: Raised by larger n, higher alpha, or bigger effect.",
    "example": "Raised by larger n, higher alpha, or bigger effect",
    "examTrap": "Standard target power is 80%",
    "keyTakeaway": "Statistical Power: Probability of correctly rejecting a false H0 (1 - beta)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q149",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **One-Sample t-test** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Modifying a view mutates original unless .copy() used",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      },
      {
        "id": "opt-02",
        "text": "Models server requests/sec or defect counts",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-03",
        "text": "Quick sanity check of numeric span",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-04",
        "text": "Turns 1D (n,) vector into 2D (n,1) for sklearn",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-05",
        "text": "Run via scipy.stats.ttest_1samp(data, popmean)",
        "explanation": "Correct practical application of One-Sample t-test."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, One-Sample t-test is used for: Run via scipy.stats.ttest_1samp(data, popmean).",
    "example": "Run via scipy.stats.ttest_1samp(data, popmean)",
    "examTrap": "Use z-test only when population sigma is known",
    "keyTakeaway": "One-Sample t-test: Compares single sample mean to hypothesized constant (unknown sigma)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q150",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **Paired t-test** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Run via scipy.stats.ttest_rel(before, after)",
        "explanation": "Correct practical application of Paired t-test."
      },
      {
        "id": "opt-02",
        "text": "Cuts memory 3x for CV preprocessing",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-03",
        "text": "Standard tabular EDA structure in Python",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-04",
        "text": "Models server requests/sec or defect counts",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-05",
        "text": "Core EDA visual diagnostics",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Paired t-test is used for: Run via scipy.stats.ttest_rel(before, after).",
    "example": "Run via scipy.stats.ttest_rel(before, after)",
    "examTrap": "Do not use ttest_ind for paired samples",
    "keyTakeaway": "Paired t-test: Compares means of two dependent/before-after samples",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q151",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **Levene's Test** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Guides equal_var=True/False in ttest_ind",
        "explanation": "Correct practical application of Levene's Test."
      },
      {
        "id": "opt-02",
        "text": "Distributes interactive dashboards via web links",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-03",
        "text": "Extracts spectrograms and MFCC features",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-04",
        "text": "Shrinks as n grows, narrowing CIs",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      },
      {
        "id": "opt-05",
        "text": "Cuts memory 3x for CV preprocessing",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Levene's Test is used for: Guides equal_var=True/False in ttest_ind.",
    "example": "Guides equal_var=True/False in ttest_ind",
    "examTrap": "Run via scipy.stats.levene(g1, g2)",
    "keyTakeaway": "Levene's Test: Tests equality of variances across two or more groups",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q152",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-correlation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Correlation",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Inferential Statistics workflow, why or when is **Pearson Correlation (r)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cuts memory 3x for CV preprocessing",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-02",
        "text": "r=0 means no LINEAR relation",
        "explanation": "Correct practical application of Pearson Correlation (r)."
      },
      {
        "id": "opt-03",
        "text": "Standard boxplot whisker diagnostic in EDA",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-04",
        "text": "Core EDA visual diagnostics",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-05",
        "text": "Prevents KeyError during multi-file merges",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Pearson Correlation (r) is used for: r=0 means no LINEAR relation.",
    "example": "r=0 means no LINEAR relation",
    "examTrap": "Correlation does NOT imply causation",
    "keyTakeaway": "Pearson Correlation (r): Measures linear strength and direction between two continuous vars (-1 to +1)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q153",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-core"
    ],
    "topic": "NumPy",
    "subtopic": "Core",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical NumPy workflow, why or when is **ndarray Attributes** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prepares dirty real-world datasets for ML",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-02",
        "text": "Enables compact C-speed vectorized math",
        "explanation": "Correct practical application of ndarray Attributes."
      },
      {
        "id": "opt-03",
        "text": "Tested against sample evidence",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-04",
        "text": "Discretize ages into categorical bins",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-05",
        "text": "Tracks executive goals at a glance",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, ndarray Attributes is used for: Enables compact C-speed vectorized math.",
    "example": "Enables compact C-speed vectorized math",
    "examTrap": "Mixed types get upcast to a common dtype",
    "keyTakeaway": "ndarray Attributes: Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q154",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-memory"
    ],
    "topic": "NumPy",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical NumPy workflow, why or when is **Copy vs View** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Flags fat-tailed financial or spike data",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-02",
        "text": "First step of every EDA notebook",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-03",
        "text": "Cuts memory 3x for CV preprocessing",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-04",
        "text": "Modifying a view mutates original unless .copy() used",
        "explanation": "Correct practical application of Copy vs View."
      },
      {
        "id": "opt-05",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Copy vs View is used for: Modifying a view mutates original unless .copy() used.",
    "example": "Modifying a view mutates original unless .copy() used",
    "examTrap": "Fancy indexing returns a copy, basic slicing a view",
    "keyTakeaway": "Copy vs View: Slice view shares memory; copy allocates independent memory",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q155",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-operations"
    ],
    "topic": "NumPy",
    "subtopic": "Operations",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical NumPy workflow, why or when is **Universal Functions (ufuncs)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Tested against sample evidence",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-02",
        "text": "Standard boxplot whisker diagnostic in EDA",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-03",
        "text": "Downloads raw HTML for BeautifulSoup parsing",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-04",
        "text": "Exports first_frame.jpg from event_clip.mp4",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-05",
        "text": "Replaces slow Python loops with SIMD speed",
        "explanation": "Correct practical application of Universal Functions (ufuncs)."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Universal Functions (ufuncs) is used for: Replaces slow Python loops with SIMD speed.",
    "example": "Replaces slow Python loops with SIMD speed",
    "examTrap": "Avoid explicit loops when a ufunc works",
    "keyTakeaway": "Universal Functions (ufuncs): Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q156",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-linear-algebra"
    ],
    "topic": "NumPy",
    "subtopic": "Linear Algebra",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical NumPy workflow, why or when is **np.dot / @ Operator** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Unifies multi-format inputs before merging",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-02",
        "text": "Can be one-tailed or two-tailed",
        "explanation": "Incorrect. Refers to 'Alternative Hypothesis (H1)' (Inferential Statistics): Can be one-tailed or two-tailed."
      },
      {
        "id": "opt-03",
        "text": "Core building block for regression and PCA",
        "explanation": "Correct practical application of np.dot / @ Operator."
      },
      {
        "id": "opt-04",
        "text": "Enables cross-filtering across dashboard visuals",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-05",
        "text": "Cuts memory 3x for CV preprocessing",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, np.dot / @ Operator is used for: Core building block for regression and PCA.",
    "example": "Core building block for regression and PCA",
    "examTrap": "* is element-wise; @ is matrix multiply",
    "keyTakeaway": "np.dot / @ Operator: Computes matrix multiply or 1D dot product",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q157",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-shape"
    ],
    "topic": "NumPy",
    "subtopic": "Shape",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical NumPy workflow, why or when is **reshape(-1, 1)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Core spread measure in statistics and ML",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-02",
        "text": "Run via scipy.stats.ttest_1samp(data, popmean)",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-03",
        "text": "68-95-99.7 rule models noise and sample means",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-04",
        "text": "Extracts spectrograms and MFCC features",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-05",
        "text": "Turns 1D (n,) vector into 2D (n,1) for sklearn",
        "explanation": "Correct practical application of reshape(-1, 1)."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, reshape(-1, 1) is used for: Turns 1D (n,) vector into 2D (n,1) for sklearn.",
    "example": "Turns 1D (n,) vector into 2D (n,1) for sklearn",
    "examTrap": "Total element count must stay identical",
    "keyTakeaway": "reshape(-1, 1): Reshapes array automatically inferring dimension marked -1",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q158",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-structures"
    ],
    "topic": "Pandas",
    "subtopic": "Structures",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Pandas workflow, why or when is **Series vs DataFrame** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Core EDA visual diagnostics",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-02",
        "text": "Reports rankings and p95/p99 latencies",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-03",
        "text": "Prevents KeyError during multi-file merges",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      },
      {
        "id": "opt-04",
        "text": "Standard boxplot whisker diagnostic in EDA",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-05",
        "text": "Standard tabular EDA structure in Python",
        "explanation": "Correct practical application of Series vs DataFrame."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Series vs DataFrame is used for: Standard tabular EDA structure in Python.",
    "example": "Standard tabular EDA structure in Python",
    "examTrap": "df['a'] is Series; df[['a']] is DataFrame",
    "keyTakeaway": "Series vs DataFrame: Series = labeled 1D array; DataFrame = labeled 2D table",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q159",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-inspection"
    ],
    "topic": "Pandas",
    "subtopic": "Inspection",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Pandas workflow, why or when is **df.info() & df.describe()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "68-95-99.7 rule models noise and sample means",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-02",
        "text": "First step of every EDA notebook",
        "explanation": "Correct practical application of df.info() & df.describe()."
      },
      {
        "id": "opt-03",
        "text": "Shrinks as n grows, narrowing CIs",
        "explanation": "Incorrect. Refers to 'Standard Error (SEM)' (Inferential Statistics): Shrinks as n grows, narrowing CIs."
      },
      {
        "id": "opt-04",
        "text": "Quick sanity check of numeric span",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-05",
        "text": "Replaces slow Python loops with SIMD speed",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, df.info() & df.describe() is used for: First step of every EDA notebook.",
    "example": "First step of every EDA notebook",
    "examTrap": "describe() skips categoricals unless include='all'",
    "keyTakeaway": "df.info() & df.describe(): info() shows dtypes/nulls; describe() shows summary stats",
    "sourceReferences": [
      "Statistical.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q160",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-cleaning"
    ],
    "topic": "Pandas",
    "subtopic": "Cleaning",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Pandas workflow, why or when is **fillna() & dropna()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cuts memory 3x for CV preprocessing",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-02",
        "text": "Run via scipy.stats.ttest_rel(before, after)",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-03",
        "text": "Prepares dirty real-world datasets for ML",
        "explanation": "Correct practical application of fillna() & dropna()."
      },
      {
        "id": "opt-04",
        "text": "Core spread measure in statistics and ML",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-05",
        "text": "Ideal for categorical features",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, fillna() & dropna() is used for: Prepares dirty real-world datasets for ML.",
    "example": "Prepares dirty real-world datasets for ML",
    "examTrap": "Use median for imputing skewed numeric cols",
    "keyTakeaway": "fillna() & dropna(): Imputes or drops missing NaN values",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q161",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-cleaning"
    ],
    "topic": "Pandas",
    "subtopic": "Cleaning",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Pandas workflow, why or when is **drop_duplicates()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prevents double-counting in aggregations",
        "explanation": "Correct practical application of drop_duplicates()."
      },
      {
        "id": "opt-02",
        "text": "Prepares dirty real-world datasets for ML",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-03",
        "text": "Measures typical distance from the mean",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      },
      {
        "id": "opt-04",
        "text": "Best center summary for symmetric data without outliers",
        "explanation": "Incorrect. Refers to 'Arithmetic Mean' (Descriptive Statistics): Best center summary for symmetric data without outliers."
      },
      {
        "id": "opt-05",
        "text": "Guides equal_var=True/False in ttest_ind",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, drop_duplicates() is used for: Prevents double-counting in aggregations.",
    "example": "Prevents double-counting in aggregations",
    "examTrap": "Needs inplace=True or reassignment",
    "keyTakeaway": "drop_duplicates(): Removes duplicate rows globally or by subset key",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q162",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-aggregation"
    ],
    "topic": "Pandas",
    "subtopic": "Aggregation",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Pandas workflow, why or when is **groupby()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Summarize sales by Region or scores by Batch",
        "explanation": "Correct practical application of groupby()."
      },
      {
        "id": "opt-02",
        "text": "Run via scipy.stats.ttest_rel(before, after)",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-03",
        "text": "Computes z=1.96 via ppf(0.975) for 95% CI",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-04",
        "text": "r=0 means no LINEAR relation",
        "explanation": "Incorrect. Refers to 'Pearson Correlation (r)' (Inferential Statistics): r=0 means no LINEAR relation."
      },
      {
        "id": "opt-05",
        "text": "Replaces slow Python loops with SIMD speed",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, groupby() is used for: Summarize sales by Region or scores by Batch.",
    "example": "Summarize sales by Region or scores by Batch",
    "examTrap": "Call reset_index() to flatten keys",
    "keyTakeaway": "groupby(): Split-apply-combine aggregation by category",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q163",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-transform"
    ],
    "topic": "Pandas",
    "subtopic": "Transform",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Pandas workflow, why or when is **df.apply() & pd.cut()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Raised by larger n, higher alpha, or bigger effect",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-02",
        "text": "Run via scipy.stats.ttest_1samp(data, popmean)",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-03",
        "text": "Standardizes scores for z-tables and comparisons",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      },
      {
        "id": "opt-04",
        "text": "Inspect individual products inside a category",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-05",
        "text": "Discretize ages into categorical bins",
        "explanation": "Correct practical application of df.apply() & pd.cut()."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, df.apply() & pd.cut() is used for: Discretize ages into categorical bins.",
    "example": "Discretize ages into categorical bins",
    "examTrap": "Prefer vectorized ops over apply() for speed",
    "keyTakeaway": "df.apply() & pd.cut(): apply() maps a function; pd.cut() bins continuous vars",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q164",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-seaborn"
    ],
    "topic": "Visualization",
    "subtopic": "Seaborn",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Visualization workflow, why or when is **Heatmap & Boxplot** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Core EDA visual diagnostics",
        "explanation": "Correct practical application of Heatmap & Boxplot."
      },
      {
        "id": "opt-02",
        "text": "Tested against sample evidence",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-03",
        "text": "68-95-99.7 rule models noise and sample means",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-04",
        "text": "Core spread measure in statistics and ML",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-05",
        "text": "Reports rankings and p95/p99 latencies",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Heatmap & Boxplot is used for: Core EDA visual diagnostics.",
    "example": "Core EDA visual diagnostics",
    "examTrap": "Correlation heatmap shows linear relation only",
    "keyTakeaway": "Heatmap & Boxplot: Heatmap shows correlations; boxplot shows quartiles/outliers",
    "sourceReferences": [
      "Python.pdf, p. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q165",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-readers"
    ],
    "topic": "Tabular I/O",
    "subtopic": "Readers",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Tabular I/O workflow, why or when is **read_csv / read_excel / read_json** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Exports first_frame.jpg from event_clip.mp4",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-02",
        "text": "Standard tabular EDA structure in Python",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-03",
        "text": "Unifies multi-format inputs before merging",
        "explanation": "Correct practical application of read_csv / read_excel / read_json."
      },
      {
        "id": "opt-04",
        "text": "Prevents double-counting in aggregations",
        "explanation": "Incorrect. Refers to 'drop_duplicates()' (Pandas): Prevents double-counting in aggregations."
      },
      {
        "id": "opt-05",
        "text": "Standardizes scores for z-tables and comparisons",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, read_csv / read_excel / read_json is used for: Unifies multi-format inputs before merging.",
    "example": "Unifies multi-format inputs before merging",
    "examTrap": "Use openpyxl engine for modern .xlsx",
    "keyTakeaway": "read_csv / read_excel / read_json: Loads CSV, Excel, and JSON into Pandas DataFrames",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q166",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-http"
    ],
    "topic": "Web Scraping",
    "subtopic": "HTTP",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Web Scraping workflow, why or when is **requests.get()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "r=0 means no LINEAR relation",
        "explanation": "Incorrect. Refers to 'Pearson Correlation (r)' (Inferential Statistics): r=0 means no LINEAR relation."
      },
      {
        "id": "opt-02",
        "text": "Models server requests/sec or defect counts",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-03",
        "text": "Tested against sample evidence",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-04",
        "text": "Downloads raw HTML for BeautifulSoup parsing",
        "explanation": "Correct practical application of requests.get()."
      },
      {
        "id": "opt-05",
        "text": "68-95-99.7 rule models noise and sample means",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, requests.get() is used for: Downloads raw HTML for BeautifulSoup parsing.",
    "example": "Downloads raw HTML for BeautifulSoup parsing",
    "examTrap": "Always check status_code == 200 first",
    "keyTakeaway": "requests.get(): Sends HTTP GET returning status_code and text",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q167",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-cleaning"
    ],
    "topic": "Web Scraping",
    "subtopic": "Cleaning",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Web Scraping workflow, why or when is **Column Normalization** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prevents KeyError during multi-file merges",
        "explanation": "Correct practical application of Column Normalization."
      },
      {
        "id": "opt-02",
        "text": "Standard tabular EDA structure in Python",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-03",
        "text": "Exports first_frame.jpg from event_clip.mp4",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-04",
        "text": "Run via scipy.stats.ttest_1samp(data, popmean)",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-05",
        "text": "Models server requests/sec or defect counts",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Column Normalization is used for: Prevents KeyError during multi-file merges.",
    "example": "Prevents KeyError during multi-file merges",
    "examTrap": "Normalize columns BEFORE merging",
    "keyTakeaway": "Column Normalization: Lowercasing, trimming, replacing spaces in column names",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q168",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv"
    ],
    "topic": "Image Processing",
    "subtopic": "OpenCV",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Image Processing workflow, why or when is **cv2.cvtColor BGR2GRAY** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Extracts spectrograms and MFCC features",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-02",
        "text": "Discretize ages into categorical bins",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-03",
        "text": "Cuts memory 3x for CV preprocessing",
        "explanation": "Correct practical application of cv2.cvtColor BGR2GRAY."
      },
      {
        "id": "opt-04",
        "text": "Reports rankings and p95/p99 latencies",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-05",
        "text": "68-95-99.7 rule models noise and sample means",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, cv2.cvtColor BGR2GRAY is used for: Cuts memory 3x for CV preprocessing.",
    "example": "Cuts memory 3x for CV preprocessing",
    "examTrap": "OpenCV uses BGR, while PIL/Matplotlib use RGB",
    "keyTakeaway": "cv2.cvtColor BGR2GRAY: Converts 3-channel BGR OpenCV image to grayscale",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q169",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv"
    ],
    "topic": "Image Processing",
    "subtopic": "OpenCV",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Image Processing workflow, why or when is **cv2.resize(img, (100,100))** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Standardizes dimensions before CNN inference",
        "explanation": "Correct practical application of cv2.resize(img, (100,100))."
      },
      {
        "id": "opt-02",
        "text": "Turns 1D (n,) vector into 2D (n,1) for sklearn",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-03",
        "text": "Summarize sales by Region or scores by Batch",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      },
      {
        "id": "opt-04",
        "text": "Distributes interactive dashboards via web links",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-05",
        "text": "68-95-99.7 rule models noise and sample means",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, cv2.resize(img, (100,100)) is used for: Standardizes dimensions before CNN inference.",
    "example": "Standardizes dimensions before CNN inference",
    "examTrap": "Takes (width, height), opposite to NumPy (h, w)",
    "keyTakeaway": "cv2.resize(img, (100,100)): Resizes image to exact (width, height) pixels",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q170",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-librosa"
    ],
    "topic": "Audio Processing",
    "subtopic": "Librosa",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Audio Processing workflow, why or when is **librosa.load()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Quick sanity check of numeric span",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-02",
        "text": "Standard boxplot whisker diagnostic in EDA",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-03",
        "text": "Enables cross-filtering across dashboard visuals",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-04",
        "text": "Extracts spectrograms and MFCC features",
        "explanation": "Correct practical application of librosa.load()."
      },
      {
        "id": "opt-05",
        "text": "Computes z=1.96 via ppf(0.975) for 95% CI",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, librosa.load() is used for: Extracts spectrograms and MFCC features.",
    "example": "Extracts spectrograms and MFCC features",
    "examTrap": "Resamples to 22050 Hz unless sr=None",
    "keyTakeaway": "librosa.load(): Loads audio as 1D float waveform and sample rate sr",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q171",
    "subjectId": "stat",
    "moduleId": "stat-m5",
    "topicIds": [
      "stat-m5"
    ],
    "subtopicIds": [
      "stat-m5-opencv"
    ],
    "topic": "Video Processing",
    "subtopic": "OpenCV",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Video Processing workflow, why or when is **cv2.imwrite()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Summarize sales by Region or scores by Batch",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      },
      {
        "id": "opt-02",
        "text": "Exports first_frame.jpg from event_clip.mp4",
        "explanation": "Correct practical application of cv2.imwrite()."
      },
      {
        "id": "opt-03",
        "text": "Standardizes scores for z-tables and comparisons",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      },
      {
        "id": "opt-04",
        "text": "Guides equal_var=True/False in ttest_ind",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-05",
        "text": "Standard tabular EDA structure in Python",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, cv2.imwrite() is used for: Exports first_frame.jpg from event_clip.mp4.",
    "example": "Exports first_frame.jpg from event_clip.mp4",
    "examTrap": "Check ret from cap.read() before saving",
    "keyTakeaway": "cv2.imwrite(): Saves a NumPy image array frame to JPG/PNG",
    "sourceReferences": [
      "Statistical.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q172",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-modeling"
    ],
    "topic": "Power BI",
    "subtopic": "Modeling",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Power BI workflow, why or when is **1-to-Many Relationships** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Quick sanity check of numeric span",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-02",
        "text": "Standard boxplot whisker diagnostic in EDA",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-03",
        "text": "Cuts memory 3x for CV preprocessing",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-04",
        "text": "Summarize sales by Region or scores by Batch",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      },
      {
        "id": "opt-05",
        "text": "Enables cross-filtering across dashboard visuals",
        "explanation": "Correct practical application of 1-to-Many Relationships."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, 1-to-Many Relationships is used for: Enables cross-filtering across dashboard visuals.",
    "example": "Enables cross-filtering across dashboard visuals",
    "examTrap": "Prefer star-schema 1-to-many links",
    "keyTakeaway": "1-to-Many Relationships: Links dimension tables to fact tables via keys",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q173",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-visuals"
    ],
    "topic": "Power BI",
    "subtopic": "Visuals",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Power BI workflow, why or when is **Bar vs Line vs Pie** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Replaces slow Python loops with SIMD speed",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      },
      {
        "id": "opt-02",
        "text": "Distributes interactive dashboards via web links",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-03",
        "text": "Matches chart type to analytical question",
        "explanation": "Correct practical application of Bar vs Line vs Pie."
      },
      {
        "id": "opt-04",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-05",
        "text": "Standard tabular EDA structure in Python",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Bar vs Line vs Pie is used for: Matches chart type to analytical question.",
    "example": "Matches chart type to analytical question",
    "examTrap": "Avoid Pie charts with too many slices",
    "keyTakeaway": "Bar vs Line vs Pie: Bar compares categories; Line shows trends; Pie shows parts of whole",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q174",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-interactivity"
    ],
    "topic": "Power BI",
    "subtopic": "Interactivity",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Power BI workflow, why or when is **Drill-Through Page** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Flags fat-tailed financial or spike data",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-02",
        "text": "Tracks executive goals at a glance",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      },
      {
        "id": "opt-03",
        "text": "Unifies multi-format inputs before merging",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-04",
        "text": "Inspect individual products inside a category",
        "explanation": "Correct practical application of Drill-Through Page."
      },
      {
        "id": "opt-05",
        "text": "Computes z=1.96 via ppf(0.975) for 95% CI",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Drill-Through Page is used for: Inspect individual products inside a category.",
    "example": "Inspect individual products inside a category",
    "examTrap": "Stays separate from same-page slicers",
    "keyTakeaway": "Drill-Through Page: Right-click a data point to jump to filtered detail page",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q175",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-kpis"
    ],
    "topic": "Power BI",
    "subtopic": "KPIs",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Power BI workflow, why or when is **KPI Visual** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Quick sanity check of numeric span",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-02",
        "text": "Tracks executive goals at a glance",
        "explanation": "Correct practical application of KPI Visual."
      },
      {
        "id": "opt-03",
        "text": "Inspect individual products inside a category",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-04",
        "text": "Summarizes spread and constructs boxplots",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-05",
        "text": "Prepares dirty real-world datasets for ML",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, KPI Visual is used for: Tracks executive goals at a glance.",
    "example": "Tracks executive goals at a glance",
    "examTrap": "Ensure target and actual share granularity",
    "keyTakeaway": "KPI Visual: Shows headline metric, target, and status indicator",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q176",
    "subjectId": "stat",
    "moduleId": "stat-m6",
    "topicIds": [
      "stat-m6"
    ],
    "subtopicIds": [
      "stat-m6-sharing"
    ],
    "topic": "Power BI",
    "subtopic": "Sharing",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Power BI workflow, why or when is **Power BI Service** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Tested against sample evidence",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-02",
        "text": "Distributes interactive dashboards via web links",
        "explanation": "Correct practical application of Power BI Service."
      },
      {
        "id": "opt-03",
        "text": "Quantifies uncertainty around population parameters",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-04",
        "text": "Chooses PMF (sum) vs PDF (integral)",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-05",
        "text": "Foundation of Bayes' theorem and Naive Bayes",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Power BI Service is used for: Distributes interactive dashboards via web links.",
    "example": "Distributes interactive dashboards via web links",
    "examTrap": "Desktop builds; Service publishes/shares",
    "keyTakeaway": "Power BI Service: Cloud platform for publishing, refresh, and sharing .pbix reports",
    "sourceReferences": [
      "Statistical.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q177",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-central-tendency"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Central Tendency",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: 'Heavily distorted by extreme outliers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures asymmetry of a distribution around its mean",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      },
      {
        "id": "opt-02",
        "text": "Sum of all numeric observations divided by count n",
        "explanation": "Correctly clarifies the rule: Heavily distorted by extreme outliers"
      },
      {
        "id": "opt-03",
        "text": "Probability of A given B occurred: P(A and B) / P(B)",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      },
      {
        "id": "opt-04",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-05",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Arithmetic Mean: Sum of all numeric observations divided by count n Avoid the trap: Heavily distorted by extreme outliers.",
    "example": "Best center summary for symmetric data without outliers",
    "examTrap": "Heavily distorted by extreme outliers",
    "keyTakeaway": "Arithmetic Mean: Sum of all numeric observations divided by count n",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q178",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-central-tendency"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Central Tendency",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: 'Data can be unimodal, bimodal, or have no mode'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      },
      {
        "id": "opt-02",
        "text": "Bar compares categories; Line shows trends; Pie shows parts of whole",
        "explanation": "Incorrect. Refers to 'Bar vs Line vs Pie' (Power BI): Matches chart type to analytical question."
      },
      {
        "id": "opt-03",
        "text": "Heatmap shows correlations; boxplot shows quartiles/outliers",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-04",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Correctly clarifies the rule: Data can be unimodal, bimodal, or have no mode"
      },
      {
        "id": "opt-05",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Mode: Most frequently occurring value(s) in a dataset Avoid the trap: Data can be unimodal, bimodal, or have no mode.",
    "example": "Ideal for categorical features",
    "examTrap": "Data can be unimodal, bimodal, or have no mode",
    "keyTakeaway": "Mode: Most frequently occurring value(s) in a dataset",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q179",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-position"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Position",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: 'Q2 is always equal to the median'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Bar compares categories; Line shows trends; Pie shows parts of whole",
        "explanation": "Incorrect. Refers to 'Bar vs Line vs Pie' (Power BI): Matches chart type to analytical question."
      },
      {
        "id": "opt-02",
        "text": "info() shows dtypes/nulls; describe() shows summary stats",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-03",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-04",
        "text": "Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
        "explanation": "Correctly clarifies the rule: Q2 is always equal to the median"
      },
      {
        "id": "opt-05",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Quartiles (Q1, Q2, Q3): Divides sorted data into four equal quarters (25th/50th/75th percentiles) Avoid the trap: Q2 is always equal to the median.",
    "example": "Summarizes spread and constructs boxplots",
    "examTrap": "Q2 is always equal to the median",
    "keyTakeaway": "Quartiles (Q1, Q2, Q3): Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q180",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-position"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Position",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: '95th percentile does not mean score of 95/100'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-02",
        "text": "Positive square root of variance restoring original units",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      },
      {
        "id": "opt-03",
        "text": "Compares means of two dependent/before-after samples",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-04",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Correctly clarifies the rule: 95th percentile does not mean score of 95/100"
      },
      {
        "id": "opt-05",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Percentiles: Value below which a given percentage of ordered data falls Avoid the trap: 95th percentile does not mean score of 95/100.",
    "example": "Reports rankings and p95/p99 latencies",
    "examTrap": "95th percentile does not mean score of 95/100",
    "keyTakeaway": "Percentiles: Value below which a given percentage of ordered data falls",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q181",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: 'Depends solely on the two most extreme points'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-02",
        "text": "P(A and B) = P(A)P(B); knowing one does not alter the other",
        "explanation": "Incorrect. Refers to 'Independent Events' (Probability): Simplifies joint probabilities across trials."
      },
      {
        "id": "opt-03",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-04",
        "text": "Simple difference between max and min (Max - Min)",
        "explanation": "Correctly clarifies the rule: Depends solely on the two most extreme points"
      },
      {
        "id": "opt-05",
        "text": "Shows headline metric, target, and status indicator",
        "explanation": "Incorrect. Refers to 'KPI Visual' (Power BI): Tracks executive goals at a glance."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Range: Simple difference between max and min (Max - Min) Avoid the trap: Depends solely on the two most extreme points.",
    "example": "Quick sanity check of numeric span",
    "examTrap": "Depends solely on the two most extreme points",
    "keyTakeaway": "Range: Simple difference between max and min (Max - Min)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q182",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: 'Units are squared original units'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Average squared deviation from the mean",
        "explanation": "Correctly clarifies the rule: Units are squared original units"
      },
      {
        "id": "opt-02",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-03",
        "text": "Slice view shares memory; copy allocates independent memory",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      },
      {
        "id": "opt-04",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-05",
        "text": "Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Variance: Average squared deviation from the mean Avoid the trap: Units are squared original units.",
    "example": "Core spread measure in statistics and ML",
    "examTrap": "Units are squared original units",
    "keyTakeaway": "Variance: Average squared deviation from the mean",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q183",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-dispersion"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Dispersion",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: 'Always >= 0; equals 0 only if all values match'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Slice view shares memory; copy allocates independent memory",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      },
      {
        "id": "opt-02",
        "text": "Series = labeled 1D array; DataFrame = labeled 2D table",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-03",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-04",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-05",
        "text": "Positive square root of variance restoring original units",
        "explanation": "Correctly clarifies the rule: Always >= 0; equals 0 only if all values match"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Standard Deviation (SD): Positive square root of variance restoring original units Avoid the trap: Always >= 0; equals 0 only if all values match.",
    "example": "Measures typical distance from the mean",
    "examTrap": "Always >= 0; equals 0 only if all values match",
    "keyTakeaway": "Standard Deviation (SD): Positive square root of variance restoring original units",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q184",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-shape"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Shape",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: 'Right-skewed typically has Mean > Median > Mode'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Divides sorted data into four equal quarters (25th/50th/75th percentiles)",
        "explanation": "Incorrect. Refers to 'Quartiles (Q1, Q2, Q3)' (Descriptive Statistics): Summarizes spread and constructs boxplots."
      },
      {
        "id": "opt-02",
        "text": "Measures asymmetry of a distribution around its mean",
        "explanation": "Correctly clarifies the rule: Right-skewed typically has Mean > Median > Mode"
      },
      {
        "id": "opt-03",
        "text": "Measures tail heaviness and outlier propensity vs normal",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-04",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-05",
        "text": "Bar compares categories; Line shows trends; Pie shows parts of whole",
        "explanation": "Incorrect. Refers to 'Bar vs Line vs Pie' (Power BI): Matches chart type to analytical question."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Skewness: Measures asymmetry of a distribution around its mean Avoid the trap: Right-skewed typically has Mean > Median > Mode.",
    "example": "Detects long right (positive) or left (negative) tails",
    "examTrap": "Right-skewed typically has Mean > Median > Mode",
    "keyTakeaway": "Skewness: Measures asymmetry of a distribution around its mean",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q185",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-shape"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Shape",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: 'Excess kurtosis = 0 for a normal distribution'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-02",
        "text": "Counts rare events in a fixed interval at average rate lambda",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-03",
        "text": "Measures tail heaviness and outlier propensity vs normal",
        "explanation": "Correctly clarifies the rule: Excess kurtosis = 0 for a normal distribution"
      },
      {
        "id": "opt-04",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-05",
        "text": "Lowercasing, trimming, replacing spaces in column names",
        "explanation": "Incorrect. Refers to 'Column Normalization' (Web Scraping): Prevents KeyError during multi-file merges."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Kurtosis: Measures tail heaviness and outlier propensity vs normal Avoid the trap: Excess kurtosis = 0 for a normal distribution.",
    "example": "Flags fat-tailed financial or spike data",
    "examTrap": "Excess kurtosis = 0 for a normal distribution",
    "keyTakeaway": "Kurtosis: Measures tail heaviness and outlier propensity vs normal",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q186",
    "subjectId": "stat",
    "moduleId": "stat-m1",
    "topicIds": [
      "stat-m1"
    ],
    "subtopicIds": [
      "stat-m1-outliers"
    ],
    "topic": "Descriptive Statistics",
    "subtopic": "Outliers",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Descriptive Statistics misconception: 'Do not blindly delete outliers without domain check'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-02",
        "text": "Compares single sample mean to hypothesized constant (unknown sigma)",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-03",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Correctly clarifies the rule: Do not blindly delete outliers without domain check"
      },
      {
        "id": "opt-04",
        "text": "Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      },
      {
        "id": "opt-05",
        "text": "Failing to reject a false null hypothesis (false negative)",
        "explanation": "Incorrect. Refers to 'Type II Error (Beta)' (Inferential Statistics): Common when sample size is too small."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on IQR Outlier Fence Rule: Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers Avoid the trap: Do not blindly delete outliers without domain check.",
    "example": "Standard boxplot whisker diagnostic in EDA",
    "examTrap": "Do not blindly delete outliers without domain check",
    "keyTakeaway": "IQR Outlier Fence Rule: Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
    "sourceReferences": [
      "Statistical.pdf, Sess. 1 & 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q187",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-random-variables"
    ],
    "topic": "Probability",
    "subtopic": "Random Variables",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Probability misconception: 'For continuous RVs, P(X = exact point) = 0'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Heatmap shows correlations; boxplot shows quartiles/outliers",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      },
      {
        "id": "opt-02",
        "text": "Counts rare events in a fixed interval at average rate lambda",
        "explanation": "Incorrect. Refers to 'Poisson Distribution' (Probability): Models server requests/sec or defect counts."
      },
      {
        "id": "opt-03",
        "text": "Slice view shares memory; copy allocates independent memory",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      },
      {
        "id": "opt-04",
        "text": "Bar compares categories; Line shows trends; Pie shows parts of whole",
        "explanation": "Incorrect. Refers to 'Bar vs Line vs Pie' (Power BI): Matches chart type to analytical question."
      },
      {
        "id": "opt-05",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Correctly clarifies the rule: For continuous RVs, P(X = exact point) = 0"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Discrete vs Continuous RV: Discrete takes countable values; continuous takes uncountable interval values Avoid the trap: For continuous RVs, P(X = exact point) = 0.",
    "example": "Chooses PMF (sum) vs PDF (integral)",
    "examTrap": "For continuous RVs, P(X = exact point) = 0",
    "keyTakeaway": "Discrete vs Continuous RV: Discrete takes countable values; continuous takes uncountable interval values",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q188",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Probability misconception: 'Empirical rule holds accurately only for normal data'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Claim that an effect or difference exists",
        "explanation": "Incorrect. Refers to 'Alternative Hypothesis (H1)' (Inferential Statistics): Can be one-tailed or two-tailed."
      },
      {
        "id": "opt-02",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-03",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-04",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-05",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Correctly clarifies the rule: Empirical rule holds accurately only for normal data"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Normal Distribution: Symmetric bell curve parameterized by mean mu and std sigma Avoid the trap: Empirical rule holds accurately only for normal data.",
    "example": "68-95-99.7 rule models noise and sample means",
    "examTrap": "Empirical rule holds accurately only for normal data",
    "keyTakeaway": "Normal Distribution: Symmetric bell curve parameterized by mean mu and std sigma",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q189",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Probability misconception: 'Negative z-score simply means below the mean'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-02",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-03",
        "text": "Computes matrix multiply or 1D dot product",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      },
      {
        "id": "opt-04",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-05",
        "text": "Normal with mean 0, std 1 via Z = (x - mu) / sigma",
        "explanation": "Correctly clarifies the rule: Negative z-score simply means below the mean"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Standard Normal (Z): Normal with mean 0, std 1 via Z = (x - mu) / sigma Avoid the trap: Negative z-score simply means below the mean.",
    "example": "Standardizes scores for z-tables and comparisons",
    "examTrap": "Negative z-score simply means below the mean",
    "keyTakeaway": "Standard Normal (Z): Normal with mean 0, std 1 via Z = (x - mu) / sigma",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q190",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Probability misconception: 'Requires fixed n and constant p'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Compares single sample mean to hypothesized constant (unknown sigma)",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-02",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-03",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Correctly clarifies the rule: Requires fixed n and constant p"
      },
      {
        "id": "opt-04",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-05",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Binomial Distribution: Counts successes in n independent Bernoulli trials with probability p Avoid the trap: Requires fixed n and constant p.",
    "example": "Models pass/fail counts or conversions",
    "examTrap": "Requires fixed n and constant p",
    "keyTakeaway": "Binomial Distribution: Counts successes in n independent Bernoulli trials with probability p",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q191",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "Probability",
    "subtopic": "Distributions",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Probability misconception: 'For Poisson, Mean = Variance = lambda'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Normal with mean 0, std 1 via Z = (x - mu) / sigma",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      },
      {
        "id": "opt-02",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-03",
        "text": "Counts rare events in a fixed interval at average rate lambda",
        "explanation": "Correctly clarifies the rule: For Poisson, Mean = Variance = lambda"
      },
      {
        "id": "opt-04",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-05",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Poisson Distribution: Counts rare events in a fixed interval at average rate lambda Avoid the trap: For Poisson, Mean = Variance = lambda.",
    "example": "Models server requests/sec or defect counts",
    "examTrap": "For Poisson, Mean = Variance = lambda",
    "keyTakeaway": "Poisson Distribution: Counts rare events in a fixed interval at average rate lambda",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q192",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-rules"
    ],
    "topic": "Probability",
    "subtopic": "Rules",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Probability misconception: 'Do not assume P(A|B) = P(B|A)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Bar compares categories; Line shows trends; Pie shows parts of whole",
        "explanation": "Incorrect. Refers to 'Bar vs Line vs Pie' (Power BI): Matches chart type to analytical question."
      },
      {
        "id": "opt-02",
        "text": "Probability of A given B occurred: P(A and B) / P(B)",
        "explanation": "Correctly clarifies the rule: Do not assume P(A|B) = P(B|A)"
      },
      {
        "id": "opt-03",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-04",
        "text": "Loads CSV, Excel, and JSON into Pandas DataFrames",
        "explanation": "Incorrect. Refers to 'read_csv / read_excel / read_json' (Tabular I/O): Unifies multi-format inputs before merging."
      },
      {
        "id": "opt-05",
        "text": "Default claim of no effect or no difference",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Conditional Probability P(A|B): Probability of A given B occurred: P(A and B) / P(B) Avoid the trap: Do not assume P(A|B) = P(B|A).",
    "example": "Foundation of Bayes' theorem and Naive Bayes",
    "examTrap": "Do not assume P(A|B) = P(B|A)",
    "keyTakeaway": "Conditional Probability P(A|B): Probability of A given B occurred: P(A and B) / P(B)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q193",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-rules"
    ],
    "topic": "Probability",
    "subtopic": "Rules",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Probability misconception: 'Mutually exclusive events (P>0) are NOT independent'?",
    "options": [
      {
        "id": "opt-01",
        "text": "P(A and B) = P(A)P(B); knowing one does not alter the other",
        "explanation": "Correctly clarifies the rule: Mutually exclusive events (P>0) are NOT independent"
      },
      {
        "id": "opt-02",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-03",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-04",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-05",
        "text": "Measures asymmetry of a distribution around its mean",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Independent Events: P(A and B) = P(A)P(B); knowing one does not alter the other Avoid the trap: Mutually exclusive events (P>0) are NOT independent.",
    "example": "Simplifies joint probabilities across trials",
    "examTrap": "Mutually exclusive events (P>0) are NOT independent",
    "keyTakeaway": "Independent Events: P(A and B) = P(A)P(B); knowing one does not alter the other",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q194",
    "subjectId": "stat",
    "moduleId": "stat-m2",
    "topicIds": [
      "stat-m2"
    ],
    "subtopicIds": [
      "stat-m2-distributions"
    ],
    "topic": "SciPy Stats",
    "subtopic": "Distributions",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common SciPy Stats misconception: 'Two-tailed 95% CI uses 0.975, not 0.95'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Counts successes in n independent Bernoulli trials with probability p",
        "explanation": "Incorrect. Refers to 'Binomial Distribution' (Probability): Models pass/fail counts or conversions."
      },
      {
        "id": "opt-02",
        "text": "Normal with mean 0, std 1 via Z = (x - mu) / sigma",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      },
      {
        "id": "opt-03",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Correctly clarifies the rule: Two-tailed 95% CI uses 0.975, not 0.95"
      },
      {
        "id": "opt-04",
        "text": "Split-apply-combine aggregation by category",
        "explanation": "Incorrect. Refers to 'groupby()' (Pandas): Summarize sales by Region or scores by Batch."
      },
      {
        "id": "opt-05",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on scipy.stats.norm.ppf(): Inverse CDF returning critical z-value for cumulative probability Avoid the trap: Two-tailed 95% CI uses 0.975, not 0.95.",
    "example": "Computes z=1.96 via ppf(0.975) for 95% CI",
    "examTrap": "Two-tailed 95% CI uses 0.975, not 0.95",
    "keyTakeaway": "scipy.stats.norm.ppf(): Inverse CDF returning critical z-value for cumulative probability",
    "sourceReferences": [
      "Statistical.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q195",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-estimation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Estimation",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: '95% CI is NOT 95% of raw observations'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Positive square root of variance restoring original units",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      },
      {
        "id": "opt-02",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-03",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-04",
        "text": "Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
        "explanation": "Incorrect. Refers to 'Universal Functions (ufuncs)' (NumPy): Replaces slow Python loops with SIMD speed."
      },
      {
        "id": "opt-05",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Correctly clarifies the rule: 95% CI is NOT 95% of raw observations"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Point vs Interval Estimate: Point = single value (mean); Interval = CI range with confidence level Avoid the trap: 95% CI is NOT 95% of raw observations.",
    "example": "Quantifies uncertainty around population parameters",
    "examTrap": "95% CI is NOT 95% of raw observations",
    "keyTakeaway": "Point vs Interval Estimate: Point = single value (mean); Interval = CI range with confidence level",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q196",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-estimation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Estimation",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: 'Halving SEM requires 4x sample size'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Saves a NumPy image array frame to JPG/PNG",
        "explanation": "Incorrect. Refers to 'cv2.imwrite()' (Video Processing): Exports first_frame.jpg from event_clip.mp4."
      },
      {
        "id": "opt-02",
        "text": "Std of sample mean distribution: sigma / sqrt(n)",
        "explanation": "Correctly clarifies the rule: Halving SEM requires 4x sample size"
      },
      {
        "id": "opt-03",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-04",
        "text": "Sends HTTP GET returning status_code and text",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-05",
        "text": "Positive square root of variance restoring original units",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Standard Error (SEM): Std of sample mean distribution: sigma / sqrt(n) Avoid the trap: Halving SEM requires 4x sample size.",
    "example": "Shrinks as n grows, narrowing CIs",
    "examTrap": "Halving SEM requires 4x sample size",
    "keyTakeaway": "Standard Error (SEM): Std of sample mean distribution: sigma / sqrt(n)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q197",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-testing"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Testing",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: 'Tests never prove H0 true with 100% certainty'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Compares means of two dependent/before-after samples",
        "explanation": "Incorrect. Refers to 'Paired t-test' (Inferential Statistics): Run via scipy.stats.ttest_rel(before, after)."
      },
      {
        "id": "opt-02",
        "text": "Series = labeled 1D array; DataFrame = labeled 2D table",
        "explanation": "Incorrect. Refers to 'Series vs DataFrame' (Pandas): Standard tabular EDA structure in Python."
      },
      {
        "id": "opt-03",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-04",
        "text": "Default claim of no effect or no difference",
        "explanation": "Correctly clarifies the rule: Tests never prove H0 true with 100% certainty"
      },
      {
        "id": "opt-05",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Null Hypothesis (H0): Default claim of no effect or no difference Avoid the trap: Tests never prove H0 true with 100% certainty.",
    "example": "Tested against sample evidence",
    "examTrap": "Tests never prove H0 true with 100% certainty",
    "keyTakeaway": "Null Hypothesis (H0): Default claim of no effect or no difference",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q198",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-testing"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Testing",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: 'Choose tailedness BEFORE inspecting p-value'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-02",
        "text": "Sends HTTP GET returning status_code and text",
        "explanation": "Incorrect. Refers to 'requests.get()' (Web Scraping): Downloads raw HTML for BeautifulSoup parsing."
      },
      {
        "id": "opt-03",
        "text": "Measures tail heaviness and outlier propensity vs normal",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      },
      {
        "id": "opt-04",
        "text": "Claim that an effect or difference exists",
        "explanation": "Correctly clarifies the rule: Choose tailedness BEFORE inspecting p-value"
      },
      {
        "id": "opt-05",
        "text": "Heatmap shows correlations; boxplot shows quartiles/outliers",
        "explanation": "Incorrect. Refers to 'Heatmap & Boxplot' (Visualization): Core EDA visual diagnostics."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Alternative Hypothesis (H1): Claim that an effect or difference exists Avoid the trap: Choose tailedness BEFORE inspecting p-value.",
    "example": "Can be one-tailed or two-tailed",
    "examTrap": "Choose tailedness BEFORE inspecting p-value",
    "keyTakeaway": "Alternative Hypothesis (H1): Claim that an effect or difference exists",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q199",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-errors"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Errors",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: 'Power equals 1 - beta'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Failing to reject a false null hypothesis (false negative)",
        "explanation": "Correctly clarifies the rule: Power equals 1 - beta"
      },
      {
        "id": "opt-02",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Incorrect. Refers to 'ndarray Attributes' (NumPy): Enables compact C-speed vectorized math."
      },
      {
        "id": "opt-03",
        "text": "Probability of correctly rejecting a false H0 (1 - beta)",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-04",
        "text": "Bar compares categories; Line shows trends; Pie shows parts of whole",
        "explanation": "Incorrect. Refers to 'Bar vs Line vs Pie' (Power BI): Matches chart type to analytical question."
      },
      {
        "id": "opt-05",
        "text": "Symmetric bell curve parameterized by mean mu and std sigma",
        "explanation": "Incorrect. Refers to 'Normal Distribution' (Probability): 68-95-99.7 rule models noise and sample means."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Type II Error (Beta): Failing to reject a false null hypothesis (false negative) Avoid the trap: Power equals 1 - beta.",
    "example": "Common when sample size is too small",
    "examTrap": "Power equals 1 - beta",
    "keyTakeaway": "Type II Error (Beta): Failing to reject a false null hypothesis (false negative)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q200",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-errors"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Errors",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: 'Standard target power is 80%'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Probability of correctly rejecting a false H0 (1 - beta)",
        "explanation": "Correctly clarifies the rule: Standard target power is 80%"
      },
      {
        "id": "opt-02",
        "text": "apply() maps a function; pd.cut() bins continuous vars",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-03",
        "text": "Compares single sample mean to hypothesized constant (unknown sigma)",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      },
      {
        "id": "opt-04",
        "text": "Claim that an effect or difference exists",
        "explanation": "Incorrect. Refers to 'Alternative Hypothesis (H1)' (Inferential Statistics): Can be one-tailed or two-tailed."
      },
      {
        "id": "opt-05",
        "text": "Converts 3-channel BGR OpenCV image to grayscale",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Statistical Power: Probability of correctly rejecting a false H0 (1 - beta) Avoid the trap: Standard target power is 80%.",
    "example": "Raised by larger n, higher alpha, or bigger effect",
    "examTrap": "Standard target power is 80%",
    "keyTakeaway": "Statistical Power: Probability of correctly rejecting a false H0 (1 - beta)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q201",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: 'Use z-test only when population sigma is known'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-02",
        "text": "Loads audio as 1D float waveform and sample rate sr",
        "explanation": "Incorrect. Refers to 'librosa.load()' (Audio Processing): Extracts spectrograms and MFCC features."
      },
      {
        "id": "opt-03",
        "text": "Compares single sample mean to hypothesized constant (unknown sigma)",
        "explanation": "Correctly clarifies the rule: Use z-test only when population sigma is known"
      },
      {
        "id": "opt-04",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-05",
        "text": "Measures tail heaviness and outlier propensity vs normal",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on One-Sample t-test: Compares single sample mean to hypothesized constant (unknown sigma) Avoid the trap: Use z-test only when population sigma is known.",
    "example": "Run via scipy.stats.ttest_1samp(data, popmean)",
    "examTrap": "Use z-test only when population sigma is known",
    "keyTakeaway": "One-Sample t-test: Compares single sample mean to hypothesized constant (unknown sigma)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q202",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: 'Do not use ttest_ind for paired samples'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Right-click a data point to jump to filtered detail page",
        "explanation": "Incorrect. Refers to 'Drill-Through Page' (Power BI): Inspect individual products inside a category."
      },
      {
        "id": "opt-02",
        "text": "Flags values < Q1 - 1.5*IQR or > Q3 + 1.5*IQR as outliers",
        "explanation": "Incorrect. Refers to 'IQR Outlier Fence Rule' (Descriptive Statistics): Standard boxplot whisker diagnostic in EDA."
      },
      {
        "id": "opt-03",
        "text": "Probability of A given B occurred: P(A and B) / P(B)",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      },
      {
        "id": "opt-04",
        "text": "Average squared deviation from the mean",
        "explanation": "Incorrect. Refers to 'Variance' (Descriptive Statistics): Core spread measure in statistics and ML."
      },
      {
        "id": "opt-05",
        "text": "Compares means of two dependent/before-after samples",
        "explanation": "Correctly clarifies the rule: Do not use ttest_ind for paired samples"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Paired t-test: Compares means of two dependent/before-after samples Avoid the trap: Do not use ttest_ind for paired samples.",
    "example": "Run via scipy.stats.ttest_rel(before, after)",
    "examTrap": "Do not use ttest_ind for paired samples",
    "keyTakeaway": "Paired t-test: Compares means of two dependent/before-after samples",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q203",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-tests"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Tests",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: 'Run via scipy.stats.levene(g1, g2)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "apply() maps a function; pd.cut() bins continuous vars",
        "explanation": "Incorrect. Refers to 'df.apply() & pd.cut()' (Pandas): Discretize ages into categorical bins."
      },
      {
        "id": "opt-02",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Correctly clarifies the rule: Run via scipy.stats.levene(g1, g2)"
      },
      {
        "id": "opt-03",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-04",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      },
      {
        "id": "opt-05",
        "text": "Compares single sample mean to hypothesized constant (unknown sigma)",
        "explanation": "Incorrect. Refers to 'One-Sample t-test' (Inferential Statistics): Run via scipy.stats.ttest_1samp(data, popmean)."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Levene's Test: Tests equality of variances across two or more groups Avoid the trap: Run via scipy.stats.levene(g1, g2).",
    "example": "Guides equal_var=True/False in ttest_ind",
    "examTrap": "Run via scipy.stats.levene(g1, g2)",
    "keyTakeaway": "Levene's Test: Tests equality of variances across two or more groups",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q204",
    "subjectId": "stat",
    "moduleId": "stat-m3",
    "topicIds": [
      "stat-m3"
    ],
    "subtopicIds": [
      "stat-m3-correlation"
    ],
    "topic": "Inferential Statistics",
    "subtopic": "Correlation",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Inferential Statistics misconception: 'Correlation does NOT imply causation'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cloud platform for publishing, refresh, and sharing .pbix reports",
        "explanation": "Incorrect. Refers to 'Power BI Service' (Power BI): Distributes interactive dashboards via web links."
      },
      {
        "id": "opt-02",
        "text": "Measures linear strength and direction between two continuous vars (-1 to +1)",
        "explanation": "Correctly clarifies the rule: Correlation does NOT imply causation"
      },
      {
        "id": "opt-03",
        "text": "info() shows dtypes/nulls; describe() shows summary stats",
        "explanation": "Incorrect. Refers to 'df.info() & df.describe()' (Pandas): First step of every EDA notebook."
      },
      {
        "id": "opt-04",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-05",
        "text": "Measures asymmetry of a distribution around its mean",
        "explanation": "Incorrect. Refers to 'Skewness' (Descriptive Statistics): Detects long right (positive) or left (negative) tails."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Pearson Correlation (r): Measures linear strength and direction between two continuous vars (-1 to +1) Avoid the trap: Correlation does NOT imply causation.",
    "example": "r=0 means no LINEAR relation",
    "examTrap": "Correlation does NOT imply causation",
    "keyTakeaway": "Pearson Correlation (r): Measures linear strength and direction between two continuous vars (-1 to +1)",
    "sourceReferences": [
      "Statistical.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q205",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-core"
    ],
    "topic": "NumPy",
    "subtopic": "Core",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common NumPy misconception: 'Mixed types get upcast to a common dtype'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Converts 3-channel BGR OpenCV image to grayscale",
        "explanation": "Incorrect. Refers to 'cv2.cvtColor BGR2GRAY' (Image Processing): Cuts memory 3x for CV preprocessing."
      },
      {
        "id": "opt-02",
        "text": "Measures linear strength and direction between two continuous vars (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Pearson Correlation (r)' (Inferential Statistics): r=0 means no LINEAR relation."
      },
      {
        "id": "opt-03",
        "text": "Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
        "explanation": "Correctly clarifies the rule: Mixed types get upcast to a common dtype"
      },
      {
        "id": "opt-04",
        "text": "Probability of A given B occurred: P(A and B) / P(B)",
        "explanation": "Incorrect. Refers to 'Conditional Probability P(A|B)' (Probability): Foundation of Bayes' theorem and Naive Bayes."
      },
      {
        "id": "opt-05",
        "text": "Computes matrix multiply or 1D dot product",
        "explanation": "Incorrect. Refers to 'np.dot / @ Operator' (NumPy): Core building block for regression and PCA."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on ndarray Attributes: Homogeneous N-D array exposing .ndim, .shape, .size, .dtype Avoid the trap: Mixed types get upcast to a common dtype.",
    "example": "Enables compact C-speed vectorized math",
    "examTrap": "Mixed types get upcast to a common dtype",
    "keyTakeaway": "ndarray Attributes: Homogeneous N-D array exposing .ndim, .shape, .size, .dtype",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q206",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-memory"
    ],
    "topic": "NumPy",
    "subtopic": "Memory",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common NumPy misconception: 'Fancy indexing returns a copy, basic slicing a view'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-02",
        "text": "Simple difference between max and min (Max - Min)",
        "explanation": "Incorrect. Refers to 'Range' (Descriptive Statistics): Quick sanity check of numeric span."
      },
      {
        "id": "opt-03",
        "text": "Sum of all numeric observations divided by count n",
        "explanation": "Incorrect. Refers to 'Arithmetic Mean' (Descriptive Statistics): Best center summary for symmetric data without outliers."
      },
      {
        "id": "opt-04",
        "text": "Value below which a given percentage of ordered data falls",
        "explanation": "Incorrect. Refers to 'Percentiles' (Descriptive Statistics): Reports rankings and p95/p99 latencies."
      },
      {
        "id": "opt-05",
        "text": "Slice view shares memory; copy allocates independent memory",
        "explanation": "Correctly clarifies the rule: Fancy indexing returns a copy, basic slicing a view"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Copy vs View: Slice view shares memory; copy allocates independent memory Avoid the trap: Fancy indexing returns a copy, basic slicing a view.",
    "example": "Modifying a view mutates original unless .copy() used",
    "examTrap": "Fancy indexing returns a copy, basic slicing a view",
    "keyTakeaway": "Copy vs View: Slice view shares memory; copy allocates independent memory",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q207",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-operations"
    ],
    "topic": "NumPy",
    "subtopic": "Operations",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common NumPy misconception: 'Avoid explicit loops when a ufunc works'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Incorrect. Refers to 'reshape(-1, 1)' (NumPy): Turns 1D (n,) vector into 2D (n,1) for sklearn."
      },
      {
        "id": "opt-02",
        "text": "Point = single value (mean); Interval = CI range with confidence level",
        "explanation": "Incorrect. Refers to 'Point vs Interval Estimate' (Inferential Statistics): Quantifies uncertainty around population parameters."
      },
      {
        "id": "opt-03",
        "text": "Most frequently occurring value(s) in a dataset",
        "explanation": "Incorrect. Refers to 'Mode' (Descriptive Statistics): Ideal for categorical features."
      },
      {
        "id": "opt-04",
        "text": "Default claim of no effect or no difference",
        "explanation": "Incorrect. Refers to 'Null Hypothesis (H0)' (Inferential Statistics): Tested against sample evidence."
      },
      {
        "id": "opt-05",
        "text": "Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
        "explanation": "Correctly clarifies the rule: Avoid explicit loops when a ufunc works"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Universal Functions (ufuncs): Vectorized element-wise C ops like np.sqrt, np.exp, np.log Avoid the trap: Avoid explicit loops when a ufunc works.",
    "example": "Replaces slow Python loops with SIMD speed",
    "examTrap": "Avoid explicit loops when a ufunc works",
    "keyTakeaway": "Universal Functions (ufuncs): Vectorized element-wise C ops like np.sqrt, np.exp, np.log",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q208",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-linear-algebra"
    ],
    "topic": "NumPy",
    "subtopic": "Linear Algebra",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common NumPy misconception: '* is element-wise; @ is matrix multiply'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-02",
        "text": "Inverse CDF returning critical z-value for cumulative probability",
        "explanation": "Incorrect. Refers to 'scipy.stats.norm.ppf()' (SciPy Stats): Computes z=1.96 via ppf(0.975) for 95% CI."
      },
      {
        "id": "opt-03",
        "text": "Normal with mean 0, std 1 via Z = (x - mu) / sigma",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      },
      {
        "id": "opt-04",
        "text": "Computes matrix multiply or 1D dot product",
        "explanation": "Correctly clarifies the rule: * is element-wise; @ is matrix multiply"
      },
      {
        "id": "opt-05",
        "text": "Positive square root of variance restoring original units",
        "explanation": "Incorrect. Refers to 'Standard Deviation (SD)' (Descriptive Statistics): Measures typical distance from the mean."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on np.dot / @ Operator: Computes matrix multiply or 1D dot product Avoid the trap: * is element-wise; @ is matrix multiply.",
    "example": "Core building block for regression and PCA",
    "examTrap": "* is element-wise; @ is matrix multiply",
    "keyTakeaway": "np.dot / @ Operator: Computes matrix multiply or 1D dot product",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q209",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-shape"
    ],
    "topic": "NumPy",
    "subtopic": "Shape",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common NumPy misconception: 'Total element count must stay identical'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Discrete takes countable values; continuous takes uncountable interval values",
        "explanation": "Incorrect. Refers to 'Discrete vs Continuous RV' (Probability): Chooses PMF (sum) vs PDF (integral)."
      },
      {
        "id": "opt-02",
        "text": "Reshapes array automatically inferring dimension marked -1",
        "explanation": "Correctly clarifies the rule: Total element count must stay identical"
      },
      {
        "id": "opt-03",
        "text": "Probability of correctly rejecting a false H0 (1 - beta)",
        "explanation": "Incorrect. Refers to 'Statistical Power' (Inferential Statistics): Raised by larger n, higher alpha, or bigger effect."
      },
      {
        "id": "opt-04",
        "text": "Normal with mean 0, std 1 via Z = (x - mu) / sigma",
        "explanation": "Incorrect. Refers to 'Standard Normal (Z)' (Probability): Standardizes scores for z-tables and comparisons."
      },
      {
        "id": "opt-05",
        "text": "Measures tail heaviness and outlier propensity vs normal",
        "explanation": "Incorrect. Refers to 'Kurtosis' (Descriptive Statistics): Flags fat-tailed financial or spike data."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on reshape(-1, 1): Reshapes array automatically inferring dimension marked -1 Avoid the trap: Total element count must stay identical.",
    "example": "Turns 1D (n,) vector into 2D (n,1) for sklearn",
    "examTrap": "Total element count must stay identical",
    "keyTakeaway": "reshape(-1, 1): Reshapes array automatically inferring dimension marked -1",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "STAT-Q210",
    "subjectId": "stat",
    "moduleId": "stat-m4",
    "topicIds": [
      "stat-m4"
    ],
    "subtopicIds": [
      "stat-m4-structures"
    ],
    "topic": "Pandas",
    "subtopic": "Structures",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Pandas misconception: 'df['a'] is Series; df[['a']] is DataFrame'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Imputes or drops missing NaN values",
        "explanation": "Incorrect. Refers to 'fillna() & dropna()' (Pandas): Prepares dirty real-world datasets for ML."
      },
      {
        "id": "opt-02",
        "text": "Series = labeled 1D array; DataFrame = labeled 2D table",
        "explanation": "Correctly clarifies the rule: df['a'] is Series; df[['a']] is DataFrame"
      },
      {
        "id": "opt-03",
        "text": "Tests equality of variances across two or more groups",
        "explanation": "Incorrect. Refers to 'Levene's Test' (Inferential Statistics): Guides equal_var=True/False in ttest_ind."
      },
      {
        "id": "opt-04",
        "text": "Slice view shares memory; copy allocates independent memory",
        "explanation": "Incorrect. Refers to 'Copy vs View' (NumPy): Modifying a view mutates original unless .copy() used."
      },
      {
        "id": "opt-05",
        "text": "Links dimension tables to fact tables via keys",
        "explanation": "Incorrect. Refers to '1-to-Many Relationships' (Power BI): Enables cross-filtering across dashboard visuals."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Series vs DataFrame: Series = labeled 1D array; DataFrame = labeled 2D table Avoid the trap: df['a'] is Series; df[['a']] is DataFrame.",
    "example": "Standard tabular EDA structure in Python",
    "examTrap": "df['a'] is Series; df[['a']] is DataFrame",
    "keyTakeaway": "Series vs DataFrame: Series = labeled 1D array; DataFrame = labeled 2D table",
    "sourceReferences": [
      "Python.pdf, p. 5"
    ],
    "verificationStatus": "reviewed"
  }
];
