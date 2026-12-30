window.CCEE_QUESTIONS = window.CCEE_QUESTIONS || {};
window.CCEE_QUESTIONS.ml = [
  {
    "id": "ML-Q001",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-types-of-ml"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "Types of ML",
    "difficulty": "Easy",
    "questionType": "Classification",
    "question": "Which type of machine learning trains on **labeled input-output pairs** to predict categories or continuous values?",
    "options": [
      {
        "id": "opt-01",
        "text": "Supervised Learning",
        "explanation": "Correct. Includes classification and regression."
      },
      {
        "id": "opt-02",
        "text": "Unsupervised Learning",
        "explanation": "Finds structure in unlabeled data (e.g., clustering, PCA)."
      },
      {
        "id": "opt-03",
        "text": "Reinforcement Learning",
        "explanation": "Learns via agent-environment rewards and penalties."
      },
      {
        "id": "opt-04",
        "text": "Static Rule Parsing",
        "explanation": "Hardcoded logic, not machine learning."
      },
      {
        "id": "opt-05",
        "text": "Data Serialization",
        "explanation": "Storing objects to JSON/Pickle, not ML."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Supervised learning maps input features X to known targets y.",
    "example": "Predicting house prices (regression) or spam detection (classification).",
    "examTrap": "Confusing clustering (unsupervised) with classification (supervised).",
    "keyTakeaway": "Labeled targets = Supervised Learning.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q002",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-data-leakage"
    ],
    "topic": "Preprocessing",
    "subtopic": "Data Leakage",
    "difficulty": "Hard",
    "questionType": "Scenario",
    "question": "Why must you call `scaler.fit_transform(X_train)` on the **training set** and only `scaler.transform(X_test)` on the **test set**?",
    "options": [
      {
        "id": "opt-01",
        "text": "To prevent data leakage from test-set statistics into the training pipeline",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "Because test sets cannot be scaled in Scikit-learn",
        "explanation": "False; `transform()` scales the test set using train mean/std."
      },
      {
        "id": "opt-03",
        "text": "To make test accuracy artificially 100%",
        "explanation": "False; preventing leakage gives realistic evaluation."
      },
      {
        "id": "opt-04",
        "text": "Because `fit_transform` deletes test rows",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "To double the number of features",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Fitting a scaler on the full dataset leaks test distribution statistics (mean/std) into training, inflating evaluation metrics.",
    "example": "Always wrap preprocessing + model inside a `sklearn.pipeline.Pipeline`.",
    "examTrap": "Calling `fit_transform()` on the entire dataset before `train_test_split()`.",
    "keyTakeaway": "Fit ONLY on train; transform both train and test.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q003",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-logistic-regressio"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Logistic Regression",
    "difficulty": "Easy",
    "questionType": "Conceptual",
    "question": "Despite its name, **Logistic Regression** is primarily used for which type of machine learning task?",
    "options": [
      {
        "id": "opt-01",
        "text": "Binary/multiclass classification",
        "explanation": "Correct. Uses sigmoid/softmax to output class probabilities."
      },
      {
        "id": "opt-02",
        "text": "Continuous house-price forecasting",
        "explanation": "That is Linear Regression."
      },
      {
        "id": "opt-03",
        "text": "Unlabeled image clustering",
        "explanation": "That is K-Means."
      },
      {
        "id": "opt-04",
        "text": "Dimensionality reduction",
        "explanation": "That is PCA."
      },
      {
        "id": "opt-05",
        "text": "Market-basket association rules",
        "explanation": "That is Apriori/FP-Growth."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Logistic regression passes a linear combination through the sigmoid function $\\sigma(z) = \\frac{1}{1+e^{-z}}$ to output probabilities in (0, 1).",
    "example": "Predicting whether a customer will churn (yes/no).",
    "examTrap": "Being misled by the word 'Regression' in the name.",
    "keyTakeaway": "Logistic Regression = Classification algorithm.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q004",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-f1-score"
    ],
    "topic": "Evaluation Metrics",
    "subtopic": "F1-Score",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A spam classifier achieves **Precision = 0.80** and **Recall = 0.60**. What is its **F1-score**?",
    "options": [
      {
        "id": "opt-01",
        "text": "0.700",
        "explanation": "Arithmetic mean (0.8+0.6)/2, not harmonic mean."
      },
      {
        "id": "opt-02",
        "text": "0.686",
        "explanation": "Correct: 2 * (0.80 * 0.60) / (0.80 + 0.60) = 0.96 / 1.40 = 0.6857."
      },
      {
        "id": "opt-03",
        "text": "0.480",
        "explanation": "Simple product Precision * Recall."
      },
      {
        "id": "opt-04",
        "text": "0.850",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "0.500",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "F1 is the harmonic mean of Precision and Recall, penalizing extreme imbalance between the two.",
    "example": "Preferred over raw accuracy on imbalanced fraud/disease datasets.",
    "examTrap": "Using arithmetic average instead of harmonic mean.",
    "keyTakeaway": "F1 = 2 * (P * R) / (P + R).",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q005",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-decision-trees"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Decision Trees",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which metric does a Decision Tree commonly minimize when choosing the best feature split for classification?",
    "options": [
      {
        "id": "opt-01",
        "text": "Gini Impurity or Entropy (maximizing Information Gain)",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "Mean Squared Error (MSE)",
        "explanation": "Used for *regression* trees, not classification."
      },
      {
        "id": "opt-03",
        "text": "R-squared",
        "explanation": "Regression goodness-of-fit metric."
      },
      {
        "id": "opt-04",
        "text": "Euclidean cluster centroid",
        "explanation": "Used in K-Means."
      },
      {
        "id": "opt-05",
        "text": "BLEU score",
        "explanation": "Used in machine translation."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Gini impurity = $1 - \\sum p_i^2$; lower impurity means purer child nodes.",
    "example": "Scikit-learn `DecisionTreeClassifier` defaults to `criterion='gini'`.",
    "examTrap": "Mixing up classification criteria (Gini/Entropy) with regression criteria (MSE).",
    "keyTakeaway": "Classification tree split = Gini / Entropy.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q006",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-naive-bayes"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Naive Bayes",
    "difficulty": "Easy",
    "questionType": "Fundamental",
    "question": "What is the 'naive' assumption made by the **Na\u00efve Bayes** classifier?",
    "options": [
      {
        "id": "opt-01",
        "text": "All input features are conditionally independent given the class label",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "All data must be negative numbers",
        "explanation": "False."
      },
      {
        "id": "opt-03",
        "text": "There are no class labels",
        "explanation": "False; Na\u00efve Bayes is supervised."
      },
      {
        "id": "opt-04",
        "text": "Trees must have depth 100",
        "explanation": "False; unrelated to trees."
      },
      {
        "id": "opt-05",
        "text": "Learning rate must be zero",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Conditional independence simplifies joint likelihood into a product of individual feature likelihoods.",
    "example": "Performs remarkably well in fast spam filtering and text classification.",
    "examTrap": "Thinking 'naive' means it ignores Bayes' theorem.",
    "keyTakeaway": "Na\u00efve Bayes assumes conditional feature independence given the class.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q007",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-k-means"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "K-Means",
    "difficulty": "Easy",
    "questionType": "Fundamental",
    "question": "In **K-Means clustering**, what does the hyperparameter **K** represent?",
    "options": [
      {
        "id": "opt-01",
        "text": "The number of clusters to partition the data into",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "The number of neural network hidden layers",
        "explanation": "Unrelated."
      },
      {
        "id": "opt-03",
        "text": "The number of target class labels in training data",
        "explanation": "K-Means is unsupervised (no labels)."
      },
      {
        "id": "opt-04",
        "text": "The test-set split percentage",
        "explanation": "Unrelated."
      },
      {
        "id": "opt-05",
        "text": "The learning rate multiplier",
        "explanation": "Unrelated."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "K-Means iteratively assigns each point to its nearest centroid and updates centroids until convergence.",
    "example": "Use the Elbow Method (WCSS/inertia vs K) or Silhouette Score to pick K.",
    "examTrap": "Confusing K in K-Means (clusters) with K in KNN (neighbors).",
    "keyTakeaway": "K-Means K = number of clusters.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q008",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-pca"
    ],
    "topic": "Dimensionality Reduction",
    "subtopic": "PCA",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "What is the primary goal of **Principal Component Analysis (PCA)**?",
    "options": [
      {
        "id": "opt-01",
        "text": "Project high-dimensional data onto orthogonal axes capturing maximum variance",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "Classify labeled images using convolution filters",
        "explanation": "Describes CNNs."
      },
      {
        "id": "opt-03",
        "text": "Increase the number of noisy redundant features",
        "explanation": "Opposite of dimensionality reduction."
      },
      {
        "id": "opt-04",
        "text": "Train gradient boosted decision trees",
        "explanation": "Describes XGBoost."
      },
      {
        "id": "opt-05",
        "text": "Serve REST APIs over HTTP",
        "explanation": "Describes Flask."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "PCA computes eigenvectors/eigenvalues of the covariance matrix and keeps the top components explaining most variance.",
    "example": "Always standardize features before PCA when features have different scales.",
    "examTrap": "Forgetting that PCA is unsupervised and sensitive to feature scaling.",
    "keyTakeaway": "PCA = orthogonal projections maximizing variance.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q009",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-support-&-confiden"
    ],
    "topic": "Association Rules",
    "subtopic": "Support & Confidence",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "In association rule mining for rule $A \\rightarrow B$, what does **Confidence($A \\rightarrow B$)** measure?",
    "options": [
      {
        "id": "opt-01",
        "text": "The conditional probability P(B | A) that transactions containing A also contain B",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "The total number of columns in the CSV",
        "explanation": "False."
      },
      {
        "id": "opt-03",
        "text": "The fraction of transactions containing neither A nor B",
        "explanation": "False."
      },
      {
        "id": "opt-04",
        "text": "The MSE of linear regression",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "The depth of a Random Forest",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Confidence(A -> B) = Support(A U B) / Support(A).",
    "example": "If 40% of bread buyers also buy butter, Confidence(bread -> butter) = 0.40.",
    "examTrap": "Confusing Support P(A U B) with Confidence P(B | A).",
    "keyTakeaway": "Confidence = P(B | A).",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q010",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-bagging-vs-boostin"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Bagging vs Boosting",
    "difficulty": "Medium",
    "questionType": "Comparison",
    "question": "Which statement accurately contrasts **Bagging** (e.g., Random Forest) and **Boosting** (e.g., Gradient Boosting / XGBoost)?",
    "options": [
      {
        "id": "opt-01",
        "text": "Bagging trains independent models in parallel to reduce variance; Boosting trains models sequentially to reduce bias",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "Bagging is strictly sequential; Boosting trains models independently in parallel",
        "explanation": "Reversed!"
      },
      {
        "id": "opt-03",
        "text": "Both only work with K-Means",
        "explanation": "False."
      },
      {
        "id": "opt-04",
        "text": "Boosting cannot handle tabular data",
        "explanation": "False; XGBoost/CatBoost dominate tabular benchmarks."
      },
      {
        "id": "opt-05",
        "text": "Random Forest trains only 1 tree",
        "explanation": "False; it trains an ensemble of trees."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Bagging averages diverse bootstrapped learners (low variance); Boosting fits each new weak learner to previous errors (low bias).",
    "example": "Random Forest = Bagging + random feature subsets per split.",
    "examTrap": "Reversing parallel/variance (Bagging) and sequential/bias (Boosting).",
    "keyTakeaway": "Bagging = parallel, cuts variance; Boosting = sequential, cuts bias.",
    "sourceReferences": [
      "ML & DL.pdf, Session 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q011",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-catboost-&-xgboost"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "CatBoost & XGBoost",
    "difficulty": "Medium",
    "questionType": "Comparison",
    "question": "Which gradient boosting library is specifically known for **native, ordered handling of categorical features** without manual one-hot encoding?",
    "options": [
      {
        "id": "opt-01",
        "text": "CatBoost",
        "explanation": "Correct. 'Cat' literally highlights categorical feature handling via ordered target statistics."
      },
      {
        "id": "opt-02",
        "text": "Linear Regression",
        "explanation": "Requires explicit encoding of categoricals."
      },
      {
        "id": "opt-03",
        "text": "K-Means",
        "explanation": "Distance-based clustering, not boosting."
      },
      {
        "id": "opt-04",
        "text": "PCA",
        "explanation": "Continuous linear projection."
      },
      {
        "id": "opt-05",
        "text": "Flask",
        "explanation": "Web deployment framework."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "CatBoost uses symmetric (oblivious) trees and ordered target encoding to handle high-cardinality categorical columns effectively.",
    "example": "Useful on retail/insurance datasets rich in string categories.",
    "examTrap": "Assuming all boosting libraries require manual one-hot encoding.",
    "keyTakeaway": "CatBoost excels at native categorical features.",
    "sourceReferences": [
      "ML & DL.pdf, Session 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q012",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-bias-variance"
    ],
    "topic": "Deep Learning",
    "subtopic": "Bias-Variance",
    "difficulty": "Easy",
    "questionType": "Conceptual",
    "question": "A neural network achieves **99% training accuracy** but only **61% validation accuracy**. Which issue is occurring?",
    "options": [
      {
        "id": "opt-01",
        "text": "Overfitting (high variance)",
        "explanation": "Correct. Model memorized training noise instead of generalizing."
      },
      {
        "id": "opt-02",
        "text": "Underfitting (high bias)",
        "explanation": "Both train and validation accuracy would be low."
      },
      {
        "id": "opt-03",
        "text": "Perfect generalization",
        "explanation": "False; 38% gap indicates severe overfitting."
      },
      {
        "id": "opt-04",
        "text": "Zero variance",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "Vanishing learning rate before training starts",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Fixes include more data, dropout, L2 weight decay, data augmentation, early stopping, or reducing model complexity.",
    "example": "Plotting train vs. val loss reveals widening gap after a few epochs.",
    "examTrap": "Confusing overfitting (high train, low val) with underfitting (low train, low val).",
    "keyTakeaway": "High train + low val = Overfitting.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q013",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-activation-functio"
    ],
    "topic": "Deep Learning",
    "subtopic": "Activation Functions",
    "difficulty": "Easy",
    "questionType": "Fundamental",
    "question": "Which activation function is defined as $f(x) = \\max(0, x)$ and is widely used in hidden layers to mitigate vanishing gradients?",
    "options": [
      {
        "id": "opt-01",
        "text": "ReLU (Rectified Linear Unit)",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "Sigmoid",
        "explanation": "Maps to (0, 1); saturates and causes vanishing gradients."
      },
      {
        "id": "opt-03",
        "text": "Tanh",
        "explanation": "Maps to (-1, 1); still saturates at large magnitudes."
      },
      {
        "id": "opt-04",
        "text": "Softmax",
        "explanation": "Used on *output* layer for multi-class probabilities."
      },
      {
        "id": "opt-05",
        "text": "Step function",
        "explanation": "Zero derivative almost everywhere; cannot train via standard backprop."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "ReLU passes positive values linearly (gradient = 1) and zeroes negative inputs, enabling fast deep network training.",
    "example": "Standard default in CNN and MLP hidden layers.",
    "examTrap": "Using Softmax inside hidden layers instead of output layer.",
    "keyTakeaway": "ReLU = max(0, x).",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q014",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-cnn-output-size"
    ],
    "topic": "Deep Learning",
    "subtopic": "CNN Output Size",
    "difficulty": "Hard",
    "questionType": "Numerical",
    "question": "An input image of size **$32 \\times 32$** passes through a 2D convolution layer with **$3 \\times 3$ kernel, stride = 1, padding = 0**. What is the spatial output size?",
    "options": [
      {
        "id": "opt-01",
        "text": "32 x 32",
        "explanation": "Would require padding = 1 ('same' padding)."
      },
      {
        "id": "opt-02",
        "text": "30 x 30",
        "explanation": "Correct: floor((32 - 3 + 0) / 1) + 1 = 30."
      },
      {
        "id": "opt-03",
        "text": "29 x 29",
        "explanation": "Forgets the '+ 1' in the formula."
      },
      {
        "id": "opt-04",
        "text": "16 x 16",
        "explanation": "Would happen with stride = 2 or 2x2 pooling."
      },
      {
        "id": "opt-05",
        "text": "34 x 34",
        "explanation": "Convolution with valid padding shrinks, never grows."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Formula: $O = \\lfloor \\frac{W - K + 2P}{S} \\rfloor + 1 = \\frac{32 - 3 + 0}{1} + 1 = 30$.",
    "example": "Standard formula for CNN layer dimension tracking.",
    "examTrap": "Forgetting to add `+ 1` after dividing by stride.",
    "keyTakeaway": "Output = floor((W - K + 2P)/S) + 1.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q015",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-rnn-vs-lstm"
    ],
    "topic": "Deep Learning",
    "subtopic": "RNN vs LSTM",
    "difficulty": "Medium",
    "questionType": "Comparison",
    "question": "Why were **LSTM (Long Short-Term Memory)** networks introduced to improve upon vanilla **RNNs**?",
    "options": [
      {
        "id": "opt-01",
        "text": "To overcome vanishing/exploding gradients using cell state and input/forget/output gates for long-term dependencies",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "To eliminate all matrix multiplications",
        "explanation": "False."
      },
      {
        "id": "opt-03",
        "text": "To convert video files to CSV",
        "explanation": "False."
      },
      {
        "id": "opt-04",
        "text": "To replace K-Means clustering",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "To remove the need for training data",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "LSTMs maintain an additive cell state regulated by sigmoid/tanh gates, allowing gradients to flow over longer sequences.",
    "example": "Used in time-series forecasting, speech, and sequence modeling.",
    "examTrap": "Saying LSTMs remove sequential processing (Transformers do that via attention).",
    "keyTakeaway": "LSTM = gated cell state solving vanilla RNN vanishing gradients.",
    "sourceReferences": [
      "ML & DL.pdf, Sessions 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q016",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-purpose"
    ],
    "topic": "OpenVINO",
    "subtopic": "Purpose",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "What is **Intel OpenVINO** primarily used for?",
    "options": [
      {
        "id": "opt-01",
        "text": "Optimizing and deploying high-performance deep learning **inference** across CPUs, integrated GPUs, and edge devices",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "Training multi-billion-parameter LLMs from scratch on tape drives",
        "explanation": "False; OpenVINO focuses on inference, not training."
      },
      {
        "id": "opt-03",
        "text": "Managing Kubernetes YAML files",
        "explanation": "False."
      },
      {
        "id": "opt-04",
        "text": "Web scraping HTML pages",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "Creating Power BI bar charts",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "OpenVINO converts models (PyTorch, TensorFlow, ONNX) into optimized Intermediate Representation (IR: `.xml` + `.bin`) for low-latency inference.",
    "example": "Running real-time CV object detection on an Intel CPU or iGPU edge node.",
    "examTrap": "Thinking OpenVINO is a model *training* framework.",
    "keyTakeaway": "OpenVINO = high-performance DL **inference** toolkit.",
    "sourceReferences": [
      "ML & DL.pdf, Session 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q017",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-ir-format"
    ],
    "topic": "OpenVINO",
    "subtopic": "IR Format",
    "difficulty": "Medium",
    "questionType": "Fundamental",
    "question": "Which two files make up an **OpenVINO Intermediate Representation (IR)** model?",
    "options": [
      {
        "id": "opt-01",
        "text": ".xml (network topology) and .bin (trained weights/biases)",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": ".html and .css",
        "explanation": "Web frontend files."
      },
      {
        "id": "opt-03",
        "text": ".py and .txt",
        "explanation": "Source scripts and plain text."
      },
      {
        "id": "opt-04",
        "text": ".csv and .xlsx",
        "explanation": "Tabular data files."
      },
      {
        "id": "opt-05",
        "text": ".mp4 and .wav",
        "explanation": "Media files."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The `.xml` file describes the graph architecture/layers; the `.bin` file stores binary weights and biases.",
    "example": "`core.read_model('model.xml')` automatically loads the paired `model.bin`.",
    "examTrap": "Copying only `.xml` without `.bin` causes model load failure.",
    "keyTakeaway": "OpenVINO IR = `.xml` (topology) + `.bin` (weights).",
    "sourceReferences": [
      "ML & DL.pdf, Session 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q018",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-quantization"
    ],
    "topic": "OpenVINO",
    "subtopic": "Quantization",
    "difficulty": "Hard",
    "questionType": "Conceptual",
    "question": "How does **INT8 quantization** (e.g., via NNCF in OpenVINO) accelerate inference?",
    "options": [
      {
        "id": "opt-01",
        "text": "Converts FP32 weights/activations to 8-bit integers, cutting memory footprint ~4x and using fast INT8 SIMD/VNNI instructions",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "Increases weight size from 32 bits to 128 bits",
        "explanation": "Opposite of quantization."
      },
      {
        "id": "opt-03",
        "text": "Forces the model to run in Python interpreted loops only",
        "explanation": "False."
      },
      {
        "id": "opt-04",
        "text": "Deletes all convolutional layers",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "Always increases classification accuracy by 50%",
        "explanation": "False; minor accuracy drop is carefully calibrated."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Quantization dramatically lowers latency and memory bandwidth with minimal accuracy loss when properly calibrated.",
    "example": "Deploying a ResNet/YOLO model on edge hardware with strict latency budgets.",
    "examTrap": "Assuming INT8 always increases accuracy.",
    "keyTakeaway": "INT8 quantization = ~4x smaller, faster inference, minimal accuracy trade-off.",
    "sourceReferences": [
      "ML & DL.pdf, Session 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q019",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-rest-api"
    ],
    "topic": "Flask Deployment",
    "subtopic": "REST API",
    "difficulty": "Easy",
    "questionType": "Practical",
    "question": "When deploying an ML model as a Flask REST API, which HTTP method is standard for sending JSON input features to a `/predict` endpoint?",
    "options": [
      {
        "id": "opt-01",
        "text": "POST",
        "explanation": "Correct. Sends input payload safely inside the HTTP request body."
      },
      {
        "id": "opt-02",
        "text": "DELETE",
        "explanation": "Used for removing resources."
      },
      {
        "id": "opt-03",
        "text": "TRACE",
        "explanation": "Diagnostic loopback method."
      },
      {
        "id": "opt-04",
        "text": "HEAD",
        "explanation": "Requests headers only with no body."
      },
      {
        "id": "opt-05",
        "text": "CONNECT",
        "explanation": "Used for HTTP tunneling/proxies."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "`@app.route('/predict', methods=['POST'])` reads JSON via `request.get_json()`, runs `model.predict()`, and returns `jsonify(...)`.",
    "example": "Clients send `{\"age\": 30, \"income\": 50000}` via POST.",
    "examTrap": "Putting large feature arrays in GET query strings.",
    "keyTakeaway": "ML inference APIs use POST with JSON body.",
    "sourceReferences": [
      "ML & DL.pdf, Session 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q020",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-keras-vs-tensorflo"
    ],
    "topic": "Frameworks",
    "subtopic": "Keras vs TensorFlow",
    "difficulty": "Easy",
    "questionType": "Comparison",
    "question": "How does **Keras** relate to **TensorFlow** in modern ML/DL development?",
    "options": [
      {
        "id": "opt-01",
        "text": "Keras is the high-level neural network API integrated inside TensorFlow for rapid model building",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "Keras is a bare-metal GPU driver replacing CUDA",
        "explanation": "False."
      },
      {
        "id": "opt-03",
        "text": "TensorFlow is only for HTML styling",
        "explanation": "False."
      },
      {
        "id": "opt-04",
        "text": "Keras cannot build CNNs or LSTMs",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "They are incompatible spreadsheet programs",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Keras provides user-friendly Sequential/Functional APIs atop backends like TensorFlow (and multi-backend Keras 3).",
    "example": "`model = tf.keras.Sequential([layers.Dense(64, activation='relu'), layers.Dense(1)])`",
    "examTrap": "Treating Keras and TensorFlow as completely unrelated domains.",
    "keyTakeaway": "Keras = high-level DL API; TensorFlow = underlying execution engine.",
    "sourceReferences": [
      "ML & DL.pdf, Session 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q021",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-pipeline"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "Pipeline",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Train / Val / Test Split** in ML Fundamentals?",
    "options": [
      {
        "id": "opt-01",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-02",
        "text": "Trains k times across k folds so each sample validates once",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      },
      {
        "id": "opt-03",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-04",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-05",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Correct definition of Train / Val / Test Split."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Train / Val / Test Split (ML Fundamentals): Splits data into train (fit), val (tune), and test (unbiased eval) Practical use: Prevents overfitting hyperparameters to test score.",
    "example": "Prevents overfitting hyperparameters to test score",
    "examTrap": "Never tune directly on held-out test set",
    "keyTakeaway": "Train / Val / Test Split: Splits data into train (fit), val (tune), and test (unbiased eval)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q022",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-cv"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "CV",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **K-Fold Cross-Validation** in ML Fundamentals?",
    "options": [
      {
        "id": "opt-01",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-02",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-03",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-04",
        "text": "Trains k times across k folds so each sample validates once",
        "explanation": "Correct definition of K-Fold Cross-Validation."
      },
      {
        "id": "opt-05",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "K-Fold Cross-Validation (ML Fundamentals): Trains k times across k folds so each sample validates once Practical use: Reliable evaluation on small datasets.",
    "example": "Reliable evaluation on small datasets",
    "examTrap": "Use StratifiedKFold for imbalanced classes",
    "keyTakeaway": "K-Fold Cross-Validation: Trains k times across k folds so each sample validates once",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q023",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-encoding"
    ],
    "topic": "Feature Engineering",
    "subtopic": "Encoding",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **One-Hot Encoding** in Feature Engineering?",
    "options": [
      {
        "id": "opt-01",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Correct definition of One-Hot Encoding."
      },
      {
        "id": "opt-02",
        "text": "Uniform fit(), predict(), transform() interface",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-03",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-04",
        "text": "Finds maximum-margin hyperplane supported by boundary points",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-05",
        "text": "Adds 1 to counts to prevent zero prob for unseen words",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "One-Hot Encoding (Feature Engineering): Creates binary 0/1 columns per category Practical use: Avoids false ordinal ranking on nominal features.",
    "example": "Avoids false ordinal ranking on nominal features",
    "examTrap": "Avoid integer LabelEncoding for linear inputs",
    "keyTakeaway": "One-Hot Encoding: Creates binary 0/1 columns per category",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q024",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-scaling"
    ],
    "topic": "Feature Engineering",
    "subtopic": "Scaling",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **StandardScaler vs MinMaxScaler** in Feature Engineering?",
    "options": [
      {
        "id": "opt-01",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-02",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-03",
        "text": "StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1]",
        "explanation": "Correct definition of StandardScaler vs MinMaxScaler."
      },
      {
        "id": "opt-04",
        "text": "Fraction of transactions containing A and B",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-05",
        "text": "Sequential trees fit negative loss gradients (residuals)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "StandardScaler vs MinMaxScaler (Feature Engineering): StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1] Practical use: Needed for KNN, SVM, PCA, NN, Logistic.",
    "example": "Needed for KNN, SVM, PCA, NN, Logistic",
    "examTrap": "Tree models are scale-invariant",
    "keyTakeaway": "StandardScaler vs MinMaxScaler: StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1]",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q025",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-paradigms"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "Paradigms",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Reinforcement Learning** in ML Fundamentals?",
    "options": [
      {
        "id": "opt-01",
        "text": "Agent maximizes cumulative reward via environment actions",
        "explanation": "Correct definition of Reinforcement Learning."
      },
      {
        "id": "opt-02",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-03",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-04",
        "text": "Fraction of transactions containing A and B",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-05",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Reinforcement Learning (ML Fundamentals): Agent maximizes cumulative reward via environment actions Practical use: Robotics, games, and dynamic scheduling.",
    "example": "Robotics, games, and dynamic scheduling",
    "examTrap": "No static labeled target per input sample",
    "keyTakeaway": "Reinforcement Learning: Agent maximizes cumulative reward via environment actions",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q026",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-confusion-matrix"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Confusion Matrix",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **TP, TN, FP, FN** in ML Evaluation?",
    "options": [
      {
        "id": "opt-01",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-02",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-03",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-04",
        "text": "2x2 table of True/False Positives and Negatives",
        "explanation": "Correct definition of TP, TN, FP, FN."
      },
      {
        "id": "opt-05",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "TP, TN, FP, FN (ML Evaluation): 2x2 table of True/False Positives and Negatives Practical use: Derives Precision, Recall, F1, Accuracy.",
    "example": "Derives Precision, Recall, F1, Accuracy",
    "examTrap": "Raw accuracy misleads on imbalanced classes",
    "keyTakeaway": "TP, TN, FP, FN: 2x2 table of True/False Positives and Negatives",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q027",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-metrics"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Metrics",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Precision vs Recall** in ML Evaluation?",
    "options": [
      {
        "id": "opt-01",
        "text": "Uniform fit(), predict(), transform() interface",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-02",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-03",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Correct definition of Precision vs Recall."
      },
      {
        "id": "opt-04",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-05",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Precision vs Recall (ML Evaluation): Precision = TP/(TP+FP); Recall = TP/(TP+FN) Practical use: Prioritize Recall for disease; Precision for spam.",
    "example": "Prioritize Recall for disease; Precision for spam",
    "examTrap": "Match metric to business error cost",
    "keyTakeaway": "Precision vs Recall: Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q028",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-regression"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Regression",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **MAE, MSE, RMSE & R^2** in ML Evaluation?",
    "options": [
      {
        "id": "opt-01",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-02",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Correct definition of MAE, MSE, RMSE & R^2."
      },
      {
        "id": "opt-03",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-04",
        "text": "Measures cohesion vs separation (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-05",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "MAE, MSE, RMSE & R^2 (ML Evaluation): MAE avg abs err; MSE squared; RMSE original units; R^2 var explained Practical use: Evaluates continuous regression models.",
    "example": "Evaluates continuous regression models",
    "examTrap": "MSE/RMSE penalize large outliers heavily",
    "keyTakeaway": "MAE, MSE, RMSE & R^2: MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q029",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-linear"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Linear",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OLS Linear Regression** in Supervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-02",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-03",
        "text": "Maps logit z to (0, 1): 1 / (1 + e^-z)",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-04",
        "text": "Agent maximizes cumulative reward via environment actions",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-05",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Correct definition of OLS Linear Regression."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "OLS Linear Regression (Supervised Learning): Minimizes sum of squared residuals with linear hyperplane Practical use: Fast interpretable regression baseline.",
    "example": "Fast interpretable regression baseline",
    "examTrap": "Sensitive to outliers and non-linearity",
    "keyTakeaway": "OLS Linear Regression: Minimizes sum of squared residuals with linear hyperplane",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q030",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-regularization"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Regularization",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **L1 (Lasso) vs L2 (Ridge)** in Supervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-02",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-03",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-04",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-05",
        "text": "L1 drives some weights to 0; L2 shrinks smoothly",
        "explanation": "Correct definition of L1 (Lasso) vs L2 (Ridge)."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "L1 (Lasso) vs L2 (Ridge) (Supervised Learning): L1 drives some weights to 0; L2 shrinks smoothly Practical use: Prevents overfitting; L1 selects features.",
    "example": "Prevents overfitting; L1 selects features",
    "examTrap": "Always scale features before penalizing",
    "keyTakeaway": "L1 (Lasso) vs L2 (Ridge): L1 drives some weights to 0; L2 shrinks smoothly",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q031",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-logistic"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Logistic",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Sigmoid Function** in Supervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-02",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-03",
        "text": "Maps logit z to (0, 1): 1 / (1 + e^-z)",
        "explanation": "Correct definition of Sigmoid Function."
      },
      {
        "id": "opt-04",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-05",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Sigmoid Function (Supervised Learning): Maps logit z to (0, 1): 1 / (1 + e^-z) Practical use: Outputs binary class probabilities.",
    "example": "Outputs binary class probabilities",
    "examTrap": "Threshold 0.5 is tunable for imbalance",
    "keyTakeaway": "Sigmoid Function: Maps logit z to (0, 1): 1 / (1 + e^-z)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q032",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-trees"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Trees",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Pruning & max_depth** in Supervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-02",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-03",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-04",
        "text": "2x2 table of True/False Positives and Negatives",
        "explanation": "Incorrect. Refers to 'TP, TN, FP, FN' (ML Evaluation): Derives Precision, Recall, F1, Accuracy."
      },
      {
        "id": "opt-05",
        "text": "Restricts tree depth to prevent memorizing noise",
        "explanation": "Correct definition of Pruning & max_depth."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Pruning & max_depth (Supervised Learning): Restricts tree depth to prevent memorizing noise Practical use: Balances bias-variance in Decision Trees.",
    "example": "Balances bias-variance in Decision Trees",
    "examTrap": "Unpruned trees overfit severely",
    "keyTakeaway": "Pruning & max_depth: Restricts tree depth to prevent memorizing noise",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q033",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-naive-bayes"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Naive Bayes",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Laplace Smoothing** in Supervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-02",
        "text": "Adds 1 to counts to prevent zero prob for unseen words",
        "explanation": "Correct definition of Laplace Smoothing."
      },
      {
        "id": "opt-03",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-04",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-05",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Laplace Smoothing (Supervised Learning): Adds 1 to counts to prevent zero prob for unseen words Practical use: Keeps product of likelihoods non-zero in text ML.",
    "example": "Keeps product of likelihoods non-zero in text ML",
    "examTrap": "Crucial in Multinomial Naive Bayes",
    "keyTakeaway": "Laplace Smoothing: Adds 1 to counts to prevent zero prob for unseen words",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q034",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-svm"
    ],
    "topic": "Supervised Learning",
    "subtopic": "SVM",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Support Vector Machine** in Supervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-02",
        "text": "Downsamples feature map taking max in local window",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      },
      {
        "id": "opt-03",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-04",
        "text": "Finds maximum-margin hyperplane supported by boundary points",
        "explanation": "Correct definition of Support Vector Machine."
      },
      {
        "id": "opt-05",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Support Vector Machine (Supervised Learning): Finds maximum-margin hyperplane supported by boundary points Practical use: Strong in high dimensions with RBF kernel.",
    "example": "Strong in high dimensions with RBF kernel",
    "examTrap": "Sensitive to scaling and large-n runtime",
    "keyTakeaway": "Support Vector Machine: Finds maximum-margin hyperplane supported by boundary points",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q035",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-knn"
    ],
    "topic": "Supervised Learning",
    "subtopic": "KNN",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **K-Nearest Neighbors** in Supervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-02",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-03",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Correct definition of K-Nearest Neighbors."
      },
      {
        "id": "opt-04",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-05",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "K-Nearest Neighbors (Supervised Learning): Lazy learner predicting from k closest training samples Practical use: Simple non-parametric baseline.",
    "example": "Simple non-parametric baseline",
    "examTrap": "Slow inference and curse of dimensionality",
    "keyTakeaway": "K-Nearest Neighbors: Lazy learner predicting from k closest training samples",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q036",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-k-means"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "K-Means",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Elbow Method & WCSS** in Unsupervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Correct definition of Elbow Method & WCSS."
      },
      {
        "id": "opt-02",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-03",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-04",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-05",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Elbow Method & WCSS (Unsupervised Learning): Plots inertia vs K to pick diminishing-return bend Practical use: Heuristic for selecting optimal K.",
    "example": "Heuristic for selecting optimal K",
    "examTrap": "WCSS drops to 0 when K = n",
    "keyTakeaway": "Elbow Method & WCSS: Plots inertia vs K to pick diminishing-return bend",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q037",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-clustering"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Clustering",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Silhouette Score** in Unsupervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Downsamples feature map taking max in local window",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      },
      {
        "id": "opt-02",
        "text": "Measures cohesion vs separation (-1 to +1)",
        "explanation": "Correct definition of Silhouette Score."
      },
      {
        "id": "opt-03",
        "text": "Finds maximum-margin hyperplane supported by boundary points",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-04",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-05",
        "text": "Uniform fit(), predict(), transform() interface",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Silhouette Score (Unsupervised Learning): Measures cohesion vs separation (-1 to +1) Practical use: Higher means tighter, better-separated clusters.",
    "example": "Higher means tighter, better-separated clusters",
    "examTrap": "Negative implies possible misassignment",
    "keyTakeaway": "Silhouette Score: Measures cohesion vs separation (-1 to +1)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q038",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-rules"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Rules",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Lift Metric** in Unsupervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-02",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-03",
        "text": "Feeds out-of-fold base model predictions to a meta-learner",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-04",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-05",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Correct definition of Lift Metric."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Lift Metric (Unsupervised Learning): Confidence(A->B) / Support(B); >1 means positive link Practical use: Filters trivial frequent-item coincidences.",
    "example": "Filters trivial frequent-item coincidences",
    "examTrap": "Lift = 1 means independence",
    "keyTakeaway": "Lift Metric: Confidence(A->B) / Support(B); >1 means positive link",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q039",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-rules"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Rules",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Support Metric** in Unsupervised Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-02",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-03",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-04",
        "text": "L1 drives some weights to 0; L2 shrinks smoothly",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      },
      {
        "id": "opt-05",
        "text": "Fraction of transactions containing A and B",
        "explanation": "Correct definition of Support Metric."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Support Metric (Unsupervised Learning): Fraction of transactions containing A and B Practical use: Prunes rare noisy itemsets first.",
    "example": "Prunes rare noisy itemsets first",
    "examTrap": "High support alone != predictive power",
    "keyTakeaway": "Support Metric: Fraction of transactions containing A and B",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q040",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-pca"
    ],
    "topic": "Dimensionality Reduction",
    "subtopic": "PCA",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Explained Variance Ratio** in Dimensionality Reduction?",
    "options": [
      {
        "id": "opt-01",
        "text": "Trains learners on bootstrap samples and averages/votes",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      },
      {
        "id": "opt-02",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-03",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-04",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-05",
        "text": "Fraction of total variance kept per component",
        "explanation": "Correct definition of Explained Variance Ratio."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Explained Variance Ratio (Dimensionality Reduction): Fraction of total variance kept per component Practical use: Guides choosing k components (e.g., 95%).",
    "example": "Guides choosing k components (e.g., 95%)",
    "examTrap": "Components lose direct feature interpretability",
    "keyTakeaway": "Explained Variance Ratio: Fraction of total variance kept per component",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q041",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-bagging"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Bagging",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Bootstrap Aggregating** in Ensemble Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      },
      {
        "id": "opt-02",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-03",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-04",
        "text": "Sequential trees fit negative loss gradients (residuals)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      },
      {
        "id": "opt-05",
        "text": "Trains learners on bootstrap samples and averages/votes",
        "explanation": "Correct definition of Bootstrap Aggregating."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Bootstrap Aggregating (Ensemble Learning): Trains learners on bootstrap samples and averages/votes Practical use: Reduces variance of unstable base trees.",
    "example": "Reduces variance of unstable base trees",
    "examTrap": "OOB samples provide built-in validation",
    "keyTakeaway": "Bootstrap Aggregating: Trains learners on bootstrap samples and averages/votes",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q042",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-random-forest"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Random Forest",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Random Feature Subsampling** in Ensemble Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-02",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-03",
        "text": "Same small kernel slides across all image positions",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-04",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-05",
        "text": "Picks random feature subset per split to decorrelate trees",
        "explanation": "Correct definition of Random Feature Subsampling."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Random Feature Subsampling (Ensemble Learning): Picks random feature subset per split to decorrelate trees Practical use: Stops one feature from dominating every tree.",
    "example": "Stops one feature from dominating every tree",
    "examTrap": "Adding trees rarely overfits RF",
    "keyTakeaway": "Random Feature Subsampling: Picks random feature subset per split to decorrelate trees",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q043",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-boosting"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Boosting",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Gradient Boosting (GBDT)** in Ensemble Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Finds maximum-margin hyperplane supported by boundary points",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-02",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-03",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-04",
        "text": "Sequential trees fit negative loss gradients (residuals)",
        "explanation": "Correct definition of Gradient Boosting (GBDT)."
      },
      {
        "id": "opt-05",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Gradient Boosting (GBDT) (Ensemble Learning): Sequential trees fit negative loss gradients (residuals) Practical use: Top accuracy on structured tabular data.",
    "example": "Top accuracy on structured tabular data",
    "examTrap": "High lr/n_estimators can overfit",
    "keyTakeaway": "Gradient Boosting (GBDT): Sequential trees fit negative loss gradients (residuals)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q044",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-boosting"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Boosting",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **XGBoost** in Ensemble Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures cohesion vs separation (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-02",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-03",
        "text": "Downsamples feature map taking max in local window",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      },
      {
        "id": "opt-04",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-05",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Correct definition of XGBoost."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "XGBoost (Ensemble Learning): Regularized parallel gradient boosting handling sparsity Practical use: Industry-standard tabular ML winner.",
    "example": "Industry-standard tabular ML winner",
    "examTrap": "Still requires tuning depth and lr",
    "keyTakeaway": "XGBoost: Regularized parallel gradient boosting handling sparsity",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q045",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-stacking"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Stacking",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Stacking** in Ensemble Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-02",
        "text": "Feeds out-of-fold base model predictions to a meta-learner",
        "explanation": "Correct definition of Stacking."
      },
      {
        "id": "opt-03",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-04",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-05",
        "text": "Downsamples feature map taking max in local window",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Stacking (Ensemble Learning): Feeds out-of-fold base model predictions to a meta-learner Practical use: Combines diverse model families.",
    "example": "Combines diverse model families",
    "examTrap": "Use out-of-fold preds to avoid leakage",
    "keyTakeaway": "Stacking: Feeds out-of-fold base model predictions to a meta-learner",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q046",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-nn-basics"
    ],
    "topic": "Deep Learning",
    "subtopic": "NN Basics",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Perceptron & MLP** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Dense layers of weighted sums + bias + nonlinear activation",
        "explanation": "Correct definition of Perceptron & MLP."
      },
      {
        "id": "opt-02",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-03",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-04",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-05",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Perceptron & MLP (Deep Learning): Dense layers of weighted sums + bias + nonlinear activation Practical use: Universal function approximator.",
    "example": "Universal function approximator",
    "examTrap": "Without nonlinearity, deep stacks stay linear",
    "keyTakeaway": "Perceptron & MLP: Dense layers of weighted sums + bias + nonlinear activation",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q047",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Backpropagation** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-02",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Correct definition of Backpropagation."
      },
      {
        "id": "opt-03",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-04",
        "text": "Maps logit z to (0, 1): 1 / (1 + e^-z)",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-05",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Backpropagation (Deep Learning): Chain rule computing exact loss gradients wrt every weight Practical use: Feeds gradients to SGD/Adam optimizers.",
    "example": "Feeds gradients to SGD/Adam optimizers",
    "examTrap": "Needs differentiable activations and loss",
    "keyTakeaway": "Backpropagation: Chain rule computing exact loss gradients wrt every weight",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q048",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Adam Optimizer** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-02",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-03",
        "text": "2x2 table of True/False Positives and Negatives",
        "explanation": "Incorrect. Refers to 'TP, TN, FP, FN' (ML Evaluation): Derives Precision, Recall, F1, Accuracy."
      },
      {
        "id": "opt-04",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Correct definition of Adam Optimizer."
      },
      {
        "id": "opt-05",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Adam Optimizer (Deep Learning): Combines momentum and RMSProp adaptive scaling Practical use: Fast default optimizer for DL.",
    "example": "Fast default optimizer for DL",
    "examTrap": "LR scheduling still aids generalization",
    "keyTakeaway": "Adam Optimizer: Combines momentum and RMSProp adaptive scaling",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q049",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Epoch vs Batch Size** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-02",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Correct definition of Epoch vs Batch Size."
      },
      {
        "id": "opt-03",
        "text": "L1 drives some weights to 0; L2 shrinks smoothly",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      },
      {
        "id": "opt-04",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-05",
        "text": "Trains k times across k folds so each sample validates once",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Epoch vs Batch Size (Deep Learning): Batch = samples per update; Epoch = full pass over train set Practical use: Controls VRAM use and gradient noise.",
    "example": "Controls VRAM use and gradient noise",
    "examTrap": "Steps/epoch = ceil(N / batch_size)",
    "keyTakeaway": "Epoch vs Batch Size: Batch = samples per update; Epoch = full pass over train set",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q050",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-regularization"
    ],
    "topic": "Deep Learning",
    "subtopic": "Regularization",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Dropout** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Correct definition of Dropout."
      },
      {
        "id": "opt-02",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-03",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-04",
        "text": "L1 drives some weights to 0; L2 shrinks smoothly",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      },
      {
        "id": "opt-05",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Dropout (Deep Learning): Randomly zeroes activations during training only Practical use: Forces redundancy and cuts overfitting.",
    "example": "Forces redundancy and cuts overfitting",
    "examTrap": "Automatically disabled during inference",
    "keyTakeaway": "Dropout: Randomly zeroes activations during training only",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q051",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-loss"
    ],
    "topic": "Deep Learning",
    "subtopic": "Loss",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Cross-Entropy Loss** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Correct definition of Cross-Entropy Loss."
      },
      {
        "id": "opt-02",
        "text": "L1 drives some weights to 0; L2 shrinks smoothly",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      },
      {
        "id": "opt-03",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-04",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-05",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Cross-Entropy Loss (Deep Learning): Measures divergence between predicted probs and true labels Practical use: Standard classification NN loss.",
    "example": "Standard classification NN loss",
    "examTrap": "Use MSE/MAE for regression, not CE",
    "keyTakeaway": "Cross-Entropy Loss: Measures divergence between predicted probs and true labels",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q052",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-cnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "CNN",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Max Pooling** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-02",
        "text": "Downsamples feature map taking max in local window",
        "explanation": "Correct definition of Max Pooling."
      },
      {
        "id": "opt-03",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-04",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-05",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Max Pooling (Deep Learning): Downsamples feature map taking max in local window Practical use: Reduces compute, adds slight invariance.",
    "example": "Reduces compute, adds slight invariance",
    "examTrap": "Has zero trainable parameters",
    "keyTakeaway": "Max Pooling: Downsamples feature map taking max in local window",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q053",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-cnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "CNN",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Weight Sharing** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-02",
        "text": "Unified entry point discovering devices and compiling models",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-03",
        "text": "Same small kernel slides across all image positions",
        "explanation": "Correct definition of Weight Sharing."
      },
      {
        "id": "opt-04",
        "text": "Picks random feature subset per split to decorrelate trees",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-05",
        "text": "Downsamples feature map taking max in local window",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Weight Sharing (Deep Learning): Same small kernel slides across all image positions Practical use: Slashes parameter count vs dense layers.",
    "example": "Slashes parameter count vs dense layers",
    "examTrap": "Detects local edges/textures anywhere",
    "keyTakeaway": "Weight Sharing: Same small kernel slides across all image positions",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q054",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-rnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "RNN",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Vanishing Gradients** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-02",
        "text": "Feeds out-of-fold base model predictions to a meta-learner",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-03",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Correct definition of Vanishing Gradients."
      },
      {
        "id": "opt-04",
        "text": "Fraction of transactions containing A and B",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-05",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Vanishing Gradients (Deep Learning): Gradients shrink exponentially over many time steps Practical use: Blocks long-range learning in vanilla RNNs.",
    "example": "Blocks long-range learning in vanilla RNNs",
    "examTrap": "Solved via LSTM/GRU gates & ReLU",
    "keyTakeaway": "Vanishing Gradients: Gradients shrink exponentially over many time steps",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q055",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-lstm"
    ],
    "topic": "Deep Learning",
    "subtopic": "LSTM",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **LSTM Forget Gate** in Deep Learning?",
    "options": [
      {
        "id": "opt-01",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-02",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      },
      {
        "id": "opt-03",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Correct definition of LSTM Forget Gate."
      },
      {
        "id": "opt-04",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-05",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "LSTM Forget Gate (Deep Learning): Sigmoid gate deciding how much past cell state to keep Practical use: Resets memory cleanly on context change.",
    "example": "Resets memory cleanly on context change",
    "examTrap": "0 forgets; 1 retains",
    "keyTakeaway": "LSTM Forget Gate: Sigmoid gate deciding how much past cell state to keep",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q056",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-runtime"
    ],
    "topic": "OpenVINO",
    "subtopic": "Runtime",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **ov.Core** in OpenVINO?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maps logit z to (0, 1): 1 / (1 + e^-z)",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-02",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-03",
        "text": "Dense layers of weighted sums + bias + nonlinear activation",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      },
      {
        "id": "opt-04",
        "text": "Feeds out-of-fold base model predictions to a meta-learner",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-05",
        "text": "Unified entry point discovering devices and compiling models",
        "explanation": "Correct definition of ov.Core."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "ov.Core (OpenVINO): Unified entry point discovering devices and compiling models Practical use: core.compile_model(model, 'CPU'/'GPU'/'AUTO').",
    "example": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
    "examTrap": "Replaces legacy IECore from OpenVINO 1.x",
    "keyTakeaway": "ov.Core: Unified entry point discovering devices and compiling models",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q057",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-plugin"
    ],
    "topic": "OpenVINO",
    "subtopic": "Plugin",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **AUTO Device Plugin** in OpenVINO?",
    "options": [
      {
        "id": "opt-01",
        "text": "Same small kernel slides across all image positions",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-02",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Correct definition of AUTO Device Plugin."
      },
      {
        "id": "opt-03",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-04",
        "text": "Unified entry point discovering devices and compiling models",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-05",
        "text": "Measures cohesion vs separation (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "AUTO Device Plugin (OpenVINO): Selects best available device automatically (CPU/GPU/NPU) Practical use: Portable cross-hardware deployment.",
    "example": "Portable cross-hardware deployment",
    "examTrap": "Latency/throughput hints guide selection",
    "keyTakeaway": "AUTO Device Plugin: Selects best available device automatically (CPU/GPU/NPU)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q058",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-optimization"
    ],
    "topic": "OpenVINO",
    "subtopic": "Optimization",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Layer Fusion** in OpenVINO?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures cohesion vs separation (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-02",
        "text": "Fraction of transactions containing A and B",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-03",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-04",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Correct definition of Layer Fusion."
      },
      {
        "id": "opt-05",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Layer Fusion (OpenVINO): Merges Conv+BN+ReLU into one optimized kernel Practical use: Cuts intermediate memory reads/writes.",
    "example": "Cuts intermediate memory reads/writes",
    "examTrap": "Applied automatically in OpenVINO graph opt",
    "keyTakeaway": "Layer Fusion: Merges Conv+BN+ReLU into one optimized kernel",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q059",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-metrics"
    ],
    "topic": "OpenVINO",
    "subtopic": "Metrics",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Latency vs Throughput** in OpenVINO?",
    "options": [
      {
        "id": "opt-01",
        "text": "Adds 1 to counts to prevent zero prob for unseen words",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-02",
        "text": "Feeds out-of-fold base model predictions to a meta-learner",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-03",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-04",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-05",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Correct definition of Latency vs Throughput."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Latency vs Throughput (OpenVINO): Latency = ms per request; Throughput = FPS total Practical use: Real-time robotics vs batch video analytics.",
    "example": "Real-time robotics vs batch video analytics",
    "examTrap": "Huge batches raise throughput and latency",
    "keyTakeaway": "Latency vs Throughput: Latency = ms per request; Throughput = FPS total",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q060",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-execution"
    ],
    "topic": "OpenVINO",
    "subtopic": "Execution",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **AsyncInferQueue** in OpenVINO?",
    "options": [
      {
        "id": "opt-01",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-02",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-03",
        "text": "Sequential trees fit negative loss gradients (residuals)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      },
      {
        "id": "opt-04",
        "text": "Runs multiple async inference requests concurrently",
        "explanation": "Correct definition of AsyncInferQueue."
      },
      {
        "id": "opt-05",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "AsyncInferQueue (OpenVINO): Runs multiple async inference requests concurrently Practical use: Saturates CPU/GPU and boosts FPS.",
    "example": "Saturates CPU/GPU and boosts FPS",
    "examTrap": "Prefer over blocking loop for video streams",
    "keyTakeaway": "AsyncInferQueue: Runs multiple async inference requests concurrently",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q061",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-serialization"
    ],
    "topic": "Flask",
    "subtopic": "Serialization",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **joblib / pickle** in Flask?",
    "options": [
      {
        "id": "opt-01",
        "text": "Restricts tree depth to prevent memorizing noise",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-02",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-03",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Correct definition of joblib / pickle."
      },
      {
        "id": "opt-04",
        "text": "Unified entry point discovering devices and compiling models",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-05",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "joblib / pickle (Flask): Saves trained models to disk for single startup load Practical use: Avoids retraining per HTTP request.",
    "example": "Avoids retraining per HTTP request",
    "examTrap": "Never unpickle untrusted external files",
    "keyTakeaway": "joblib / pickle: Saves trained models to disk for single startup load",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q062",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-production"
    ],
    "topic": "Flask",
    "subtopic": "Production",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Gunicorn WSGI** in Flask?",
    "options": [
      {
        "id": "opt-01",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-02",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-03",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Correct definition of Gunicorn WSGI."
      },
      {
        "id": "opt-04",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-05",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Gunicorn WSGI (Flask): Production HTTP server handling concurrent Flask workers Practical use: Deploy behind Nginx reverse proxy.",
    "example": "Deploy behind Nginx reverse proxy",
    "examTrap": "app.run(debug=True) is dev-only",
    "keyTakeaway": "Gunicorn WSGI: Production HTTP server handling concurrent Flask workers",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q063",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-ops"
    ],
    "topic": "Flask",
    "subtopic": "Ops",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Load Balancing & Monitoring** in Flask?",
    "options": [
      {
        "id": "opt-01",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-02",
        "text": "2x2 table of True/False Positives and Negatives",
        "explanation": "Incorrect. Refers to 'TP, TN, FP, FN' (ML Evaluation): Derives Precision, Recall, F1, Accuracy."
      },
      {
        "id": "opt-03",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-04",
        "text": "Maps logit z to (0, 1): 1 / (1 + e^-z)",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-05",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Correct definition of Load Balancing & Monitoring."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Load Balancing & Monitoring (Flask): Spreads requests across replicas and tracks drift/latency Practical use: Ensures uptime and catches silent degradation.",
    "example": "Ensures uptime and catches silent degradation",
    "examTrap": "Monitor predictions, not just HTTP 200",
    "keyTakeaway": "Load Balancing & Monitoring: Spreads requests across replicas and tracks drift/latency",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q064",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-scikit-learn"
    ],
    "topic": "Frameworks",
    "subtopic": "Scikit-learn",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Estimator API** in Frameworks?",
    "options": [
      {
        "id": "opt-01",
        "text": "Picks random feature subset per split to decorrelate trees",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-02",
        "text": "2x2 table of True/False Positives and Negatives",
        "explanation": "Incorrect. Refers to 'TP, TN, FP, FN' (ML Evaluation): Derives Precision, Recall, F1, Accuracy."
      },
      {
        "id": "opt-03",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-04",
        "text": "Runs multiple async inference requests concurrently",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      },
      {
        "id": "opt-05",
        "text": "Uniform fit(), predict(), transform() interface",
        "explanation": "Correct definition of Estimator API."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Estimator API (Frameworks): Uniform fit(), predict(), transform() interface Practical use: Swaps models seamlessly in Pipelines.",
    "example": "Swaps models seamlessly in Pipelines",
    "examTrap": "Call fit() only on training data",
    "keyTakeaway": "Estimator API: Uniform fit(), predict(), transform() interface",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q065",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-tensorflow"
    ],
    "topic": "Frameworks",
    "subtopic": "TensorFlow",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Eager vs @tf.function** in Frameworks?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-02",
        "text": "Feeds out-of-fold base model predictions to a meta-learner",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-03",
        "text": "Agent maximizes cumulative reward via environment actions",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-04",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Correct definition of Eager vs @tf.function."
      },
      {
        "id": "opt-05",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Eager vs @tf.function (Frameworks): Eager aids debugging; @tf.function compiles fast graphs Practical use: Combines usability with C++/GPU speed.",
    "example": "Combines usability with C++/GPU speed",
    "examTrap": "Avoid Python side-effects in traced code",
    "keyTakeaway": "Eager vs @tf.function: Eager aids debugging; @tf.function compiles fast graphs",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q066",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-keras"
    ],
    "topic": "Frameworks",
    "subtopic": "Keras",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **compile() & fit()** in Frameworks?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures cohesion vs separation (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-02",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Correct definition of compile() & fit()."
      },
      {
        "id": "opt-03",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-04",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-05",
        "text": "Dense layers of weighted sums + bias + nonlinear activation",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "compile() & fit() (Frameworks): Configures optimizer/loss/metrics and trains model Practical use: Builds CNNs/LSTMs in minimal code.",
    "example": "Builds CNNs/LSTMs in minimal code",
    "examTrap": "Match final activation with loss function",
    "keyTakeaway": "compile() & fit(): Configures optimizer/loss/metrics and trains model",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q067",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-pipeline"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "Pipeline",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Splits data into train (fit), val (tune), and test (unbiased eval)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Dropout",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-02",
        "text": "ov.Core",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-03",
        "text": "AsyncInferQueue",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      },
      {
        "id": "opt-04",
        "text": "Max Pooling",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      },
      {
        "id": "opt-05",
        "text": "Train / Val / Test Split",
        "explanation": "Correct. Train / Val / Test Split matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Train / Val / Test Split: Splits data into train (fit), val (tune), and test (unbiased eval).",
    "example": "Prevents overfitting hyperparameters to test score",
    "examTrap": "Never tune directly on held-out test set",
    "keyTakeaway": "Train / Val / Test Split: Splits data into train (fit), val (tune), and test (unbiased eval)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q068",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-cv"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "CV",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Trains k times across k folds so each sample validates once'?",
    "options": [
      {
        "id": "opt-01",
        "text": "K-Fold Cross-Validation",
        "explanation": "Correct. K-Fold Cross-Validation matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Estimator API",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-03",
        "text": "Pruning & max_depth",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-04",
        "text": "Load Balancing & Monitoring",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-05",
        "text": "Explained Variance Ratio",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is K-Fold Cross-Validation: Trains k times across k folds so each sample validates once.",
    "example": "Reliable evaluation on small datasets",
    "examTrap": "Use StratifiedKFold for imbalanced classes",
    "keyTakeaway": "K-Fold Cross-Validation: Trains k times across k folds so each sample validates once",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q069",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-encoding"
    ],
    "topic": "Feature Engineering",
    "subtopic": "Encoding",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Creates binary 0/1 columns per category'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Layer Fusion",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-02",
        "text": "Laplace Smoothing",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-03",
        "text": "One-Hot Encoding",
        "explanation": "Correct. One-Hot Encoding matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Gunicorn WSGI",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      },
      {
        "id": "opt-05",
        "text": "XGBoost",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is One-Hot Encoding: Creates binary 0/1 columns per category.",
    "example": "Avoids false ordinal ranking on nominal features",
    "examTrap": "Avoid integer LabelEncoding for linear inputs",
    "keyTakeaway": "One-Hot Encoding: Creates binary 0/1 columns per category",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q070",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-scaling"
    ],
    "topic": "Feature Engineering",
    "subtopic": "Scaling",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1]'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OLS Linear Regression",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-02",
        "text": "Cross-Entropy Loss",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-03",
        "text": "Dropout",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-04",
        "text": "StandardScaler vs MinMaxScaler",
        "explanation": "Correct. StandardScaler vs MinMaxScaler matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Support Vector Machine",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is StandardScaler vs MinMaxScaler: StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1].",
    "example": "Needed for KNN, SVM, PCA, NN, Logistic",
    "examTrap": "Tree models are scale-invariant",
    "keyTakeaway": "StandardScaler vs MinMaxScaler: StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1]",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q071",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-paradigms"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "Paradigms",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Agent maximizes cumulative reward via environment actions'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Train / Val / Test Split",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-02",
        "text": "Reinforcement Learning",
        "explanation": "Correct. Reinforcement Learning matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "TP, TN, FP, FN",
        "explanation": "Incorrect. Refers to 'TP, TN, FP, FN' (ML Evaluation): Derives Precision, Recall, F1, Accuracy."
      },
      {
        "id": "opt-04",
        "text": "Elbow Method & WCSS",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-05",
        "text": "Max Pooling",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Reinforcement Learning: Agent maximizes cumulative reward via environment actions.",
    "example": "Robotics, games, and dynamic scheduling",
    "examTrap": "No static labeled target per input sample",
    "keyTakeaway": "Reinforcement Learning: Agent maximizes cumulative reward via environment actions",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q072",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-confusion-matrix"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Confusion Matrix",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: '2x2 table of True/False Positives and Negatives'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Latency vs Throughput",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-02",
        "text": "Bootstrap Aggregating",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      },
      {
        "id": "opt-03",
        "text": "Weight Sharing",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-04",
        "text": "TP, TN, FP, FN",
        "explanation": "Correct. TP, TN, FP, FN matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "K-Fold Cross-Validation",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is TP, TN, FP, FN: 2x2 table of True/False Positives and Negatives.",
    "example": "Derives Precision, Recall, F1, Accuracy",
    "examTrap": "Raw accuracy misleads on imbalanced classes",
    "keyTakeaway": "TP, TN, FP, FN: 2x2 table of True/False Positives and Negatives",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q073",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-metrics"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Metrics",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Precision = TP/(TP+FP); Recall = TP/(TP+FN)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Adam Optimizer",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-02",
        "text": "Vanishing Gradients",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-03",
        "text": "AUTO Device Plugin",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-04",
        "text": "joblib / pickle",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-05",
        "text": "Precision vs Recall",
        "explanation": "Correct. Precision vs Recall matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Precision vs Recall: Precision = TP/(TP+FP); Recall = TP/(TP+FN).",
    "example": "Prioritize Recall for disease; Precision for spam",
    "examTrap": "Match metric to business error cost",
    "keyTakeaway": "Precision vs Recall: Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q074",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-regression"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Regression",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'MAE avg abs err; MSE squared; RMSE original units; R^2 var explained'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Gradient Boosting (GBDT)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      },
      {
        "id": "opt-02",
        "text": "MAE, MSE, RMSE & R^2",
        "explanation": "Correct. MAE, MSE, RMSE & R^2 matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Laplace Smoothing",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-04",
        "text": "Dropout",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-05",
        "text": "Train / Val / Test Split",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is MAE, MSE, RMSE & R^2: MAE avg abs err; MSE squared; RMSE original units; R^2 var explained.",
    "example": "Evaluates continuous regression models",
    "examTrap": "MSE/RMSE penalize large outliers heavily",
    "keyTakeaway": "MAE, MSE, RMSE & R^2: MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q075",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-linear"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Linear",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Minimizes sum of squared residuals with linear hyperplane'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OLS Linear Regression",
        "explanation": "Correct. OLS Linear Regression matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Random Feature Subsampling",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-03",
        "text": "Reinforcement Learning",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-04",
        "text": "Sigmoid Function",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-05",
        "text": "Weight Sharing",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is OLS Linear Regression: Minimizes sum of squared residuals with linear hyperplane.",
    "example": "Fast interpretable regression baseline",
    "examTrap": "Sensitive to outliers and non-linearity",
    "keyTakeaway": "OLS Linear Regression: Minimizes sum of squared residuals with linear hyperplane",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q076",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-regularization"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Regularization",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'L1 drives some weights to 0; L2 shrinks smoothly'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OLS Linear Regression",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-02",
        "text": "L1 (Lasso) vs L2 (Ridge)",
        "explanation": "Correct. L1 (Lasso) vs L2 (Ridge) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Laplace Smoothing",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-04",
        "text": "Max Pooling",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      },
      {
        "id": "opt-05",
        "text": "Bootstrap Aggregating",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is L1 (Lasso) vs L2 (Ridge): L1 drives some weights to 0; L2 shrinks smoothly.",
    "example": "Prevents overfitting; L1 selects features",
    "examTrap": "Always scale features before penalizing",
    "keyTakeaway": "L1 (Lasso) vs L2 (Ridge): L1 drives some weights to 0; L2 shrinks smoothly",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q077",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-logistic"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Logistic",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Maps logit z to (0, 1): 1 / (1 + e^-z)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Layer Fusion",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-02",
        "text": "Sigmoid Function",
        "explanation": "Correct. Sigmoid Function matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "LSTM Forget Gate",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-04",
        "text": "joblib / pickle",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-05",
        "text": "TP, TN, FP, FN",
        "explanation": "Incorrect. Refers to 'TP, TN, FP, FN' (ML Evaluation): Derives Precision, Recall, F1, Accuracy."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Sigmoid Function: Maps logit z to (0, 1): 1 / (1 + e^-z).",
    "example": "Outputs binary class probabilities",
    "examTrap": "Threshold 0.5 is tunable for imbalance",
    "keyTakeaway": "Sigmoid Function: Maps logit z to (0, 1): 1 / (1 + e^-z)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q078",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-trees"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Trees",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Restricts tree depth to prevent memorizing noise'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Pruning & max_depth",
        "explanation": "Correct. Pruning & max_depth matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Weight Sharing",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-03",
        "text": "K-Nearest Neighbors",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-04",
        "text": "AUTO Device Plugin",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-05",
        "text": "joblib / pickle",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Pruning & max_depth: Restricts tree depth to prevent memorizing noise.",
    "example": "Balances bias-variance in Decision Trees",
    "examTrap": "Unpruned trees overfit severely",
    "keyTakeaway": "Pruning & max_depth: Restricts tree depth to prevent memorizing noise",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q079",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-naive-bayes"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Naive Bayes",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Adds 1 to counts to prevent zero prob for unseen words'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Laplace Smoothing",
        "explanation": "Correct. Laplace Smoothing matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Backpropagation",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-03",
        "text": "Precision vs Recall",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-04",
        "text": "TP, TN, FP, FN",
        "explanation": "Incorrect. Refers to 'TP, TN, FP, FN' (ML Evaluation): Derives Precision, Recall, F1, Accuracy."
      },
      {
        "id": "opt-05",
        "text": "Bootstrap Aggregating",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Laplace Smoothing: Adds 1 to counts to prevent zero prob for unseen words.",
    "example": "Keeps product of likelihoods non-zero in text ML",
    "examTrap": "Crucial in Multinomial Naive Bayes",
    "keyTakeaway": "Laplace Smoothing: Adds 1 to counts to prevent zero prob for unseen words",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q080",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-svm"
    ],
    "topic": "Supervised Learning",
    "subtopic": "SVM",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Finds maximum-margin hyperplane supported by boundary points'?",
    "options": [
      {
        "id": "opt-01",
        "text": "LSTM Forget Gate",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-02",
        "text": "compile() & fit()",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-03",
        "text": "XGBoost",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-04",
        "text": "Support Vector Machine",
        "explanation": "Correct. Support Vector Machine matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "AsyncInferQueue",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Support Vector Machine: Finds maximum-margin hyperplane supported by boundary points.",
    "example": "Strong in high dimensions with RBF kernel",
    "examTrap": "Sensitive to scaling and large-n runtime",
    "keyTakeaway": "Support Vector Machine: Finds maximum-margin hyperplane supported by boundary points",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q081",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-knn"
    ],
    "topic": "Supervised Learning",
    "subtopic": "KNN",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Lazy learner predicting from k closest training samples'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Elbow Method & WCSS",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-02",
        "text": "Reinforcement Learning",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-03",
        "text": "Sigmoid Function",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-04",
        "text": "K-Nearest Neighbors",
        "explanation": "Correct. K-Nearest Neighbors matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Random Feature Subsampling",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is K-Nearest Neighbors: Lazy learner predicting from k closest training samples.",
    "example": "Simple non-parametric baseline",
    "examTrap": "Slow inference and curse of dimensionality",
    "keyTakeaway": "K-Nearest Neighbors: Lazy learner predicting from k closest training samples",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q082",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-k-means"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "K-Means",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Plots inertia vs K to pick diminishing-return bend'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Weight Sharing",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-02",
        "text": "Gradient Boosting (GBDT)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      },
      {
        "id": "opt-03",
        "text": "compile() & fit()",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-04",
        "text": "OLS Linear Regression",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-05",
        "text": "Elbow Method & WCSS",
        "explanation": "Correct. Elbow Method & WCSS matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Elbow Method & WCSS: Plots inertia vs K to pick diminishing-return bend.",
    "example": "Heuristic for selecting optimal K",
    "examTrap": "WCSS drops to 0 when K = n",
    "keyTakeaway": "Elbow Method & WCSS: Plots inertia vs K to pick diminishing-return bend",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q083",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-clustering"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Clustering",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Measures cohesion vs separation (-1 to +1)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Silhouette Score",
        "explanation": "Correct. Silhouette Score matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "MAE, MSE, RMSE & R^2",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-03",
        "text": "Support Metric",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-04",
        "text": "Load Balancing & Monitoring",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-05",
        "text": "Epoch vs Batch Size",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Silhouette Score: Measures cohesion vs separation (-1 to +1).",
    "example": "Higher means tighter, better-separated clusters",
    "examTrap": "Negative implies possible misassignment",
    "keyTakeaway": "Silhouette Score: Measures cohesion vs separation (-1 to +1)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q084",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-rules"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Rules",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Confidence(A->B) / Support(B); >1 means positive link'?",
    "options": [
      {
        "id": "opt-01",
        "text": "K-Nearest Neighbors",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-02",
        "text": "Lift Metric",
        "explanation": "Correct. Lift Metric matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Eager vs @tf.function",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-04",
        "text": "Dropout",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-05",
        "text": "TP, TN, FP, FN",
        "explanation": "Incorrect. Refers to 'TP, TN, FP, FN' (ML Evaluation): Derives Precision, Recall, F1, Accuracy."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Lift Metric: Confidence(A->B) / Support(B); >1 means positive link.",
    "example": "Filters trivial frequent-item coincidences",
    "examTrap": "Lift = 1 means independence",
    "keyTakeaway": "Lift Metric: Confidence(A->B) / Support(B); >1 means positive link",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q085",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-rules"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Rules",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Fraction of transactions containing A and B'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Support Vector Machine",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-02",
        "text": "joblib / pickle",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-03",
        "text": "Support Metric",
        "explanation": "Correct. Support Metric matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Gradient Boosting (GBDT)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      },
      {
        "id": "opt-05",
        "text": "L1 (Lasso) vs L2 (Ridge)",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Support Metric: Fraction of transactions containing A and B.",
    "example": "Prunes rare noisy itemsets first",
    "examTrap": "High support alone != predictive power",
    "keyTakeaway": "Support Metric: Fraction of transactions containing A and B",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q086",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-pca"
    ],
    "topic": "Dimensionality Reduction",
    "subtopic": "PCA",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Fraction of total variance kept per component'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Vanishing Gradients",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-02",
        "text": "Explained Variance Ratio",
        "explanation": "Correct. Explained Variance Ratio matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Perceptron & MLP",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      },
      {
        "id": "opt-04",
        "text": "One-Hot Encoding",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-05",
        "text": "Bootstrap Aggregating",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Explained Variance Ratio: Fraction of total variance kept per component.",
    "example": "Guides choosing k components (e.g., 95%)",
    "examTrap": "Components lose direct feature interpretability",
    "keyTakeaway": "Explained Variance Ratio: Fraction of total variance kept per component",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q087",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-bagging"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Bagging",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Trains learners on bootstrap samples and averages/votes'?",
    "options": [
      {
        "id": "opt-01",
        "text": "MAE, MSE, RMSE & R^2",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-02",
        "text": "Sigmoid Function",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-03",
        "text": "Support Vector Machine",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-04",
        "text": "LSTM Forget Gate",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-05",
        "text": "Bootstrap Aggregating",
        "explanation": "Correct. Bootstrap Aggregating matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Bootstrap Aggregating: Trains learners on bootstrap samples and averages/votes.",
    "example": "Reduces variance of unstable base trees",
    "examTrap": "OOB samples provide built-in validation",
    "keyTakeaway": "Bootstrap Aggregating: Trains learners on bootstrap samples and averages/votes",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q088",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-random-forest"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Random Forest",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Picks random feature subset per split to decorrelate trees'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Support Vector Machine",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-02",
        "text": "L1 (Lasso) vs L2 (Ridge)",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      },
      {
        "id": "opt-03",
        "text": "Random Feature Subsampling",
        "explanation": "Correct. Random Feature Subsampling matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "compile() & fit()",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-05",
        "text": "Epoch vs Batch Size",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Random Feature Subsampling: Picks random feature subset per split to decorrelate trees.",
    "example": "Stops one feature from dominating every tree",
    "examTrap": "Adding trees rarely overfits RF",
    "keyTakeaway": "Random Feature Subsampling: Picks random feature subset per split to decorrelate trees",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q089",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-boosting"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Boosting",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Sequential trees fit negative loss gradients (residuals)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Explained Variance Ratio",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-02",
        "text": "Perceptron & MLP",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      },
      {
        "id": "opt-03",
        "text": "OLS Linear Regression",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-04",
        "text": "Gradient Boosting (GBDT)",
        "explanation": "Correct. Gradient Boosting (GBDT) matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Backpropagation",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Gradient Boosting (GBDT): Sequential trees fit negative loss gradients (residuals).",
    "example": "Top accuracy on structured tabular data",
    "examTrap": "High lr/n_estimators can overfit",
    "keyTakeaway": "Gradient Boosting (GBDT): Sequential trees fit negative loss gradients (residuals)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q090",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-boosting"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Boosting",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Regularized parallel gradient boosting handling sparsity'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cross-Entropy Loss",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-02",
        "text": "Sigmoid Function",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-03",
        "text": "AUTO Device Plugin",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-04",
        "text": "StandardScaler vs MinMaxScaler",
        "explanation": "Incorrect. Refers to 'StandardScaler vs MinMaxScaler' (Feature Engineering): Needed for KNN, SVM, PCA, NN, Logistic."
      },
      {
        "id": "opt-05",
        "text": "XGBoost",
        "explanation": "Correct. XGBoost matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is XGBoost: Regularized parallel gradient boosting handling sparsity.",
    "example": "Industry-standard tabular ML winner",
    "examTrap": "Still requires tuning depth and lr",
    "keyTakeaway": "XGBoost: Regularized parallel gradient boosting handling sparsity",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q091",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-stacking"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Stacking",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Feeds out-of-fold base model predictions to a meta-learner'?",
    "options": [
      {
        "id": "opt-01",
        "text": "K-Fold Cross-Validation",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      },
      {
        "id": "opt-02",
        "text": "Stacking",
        "explanation": "Correct. Stacking matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Laplace Smoothing",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-04",
        "text": "Layer Fusion",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-05",
        "text": "Dropout",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Stacking: Feeds out-of-fold base model predictions to a meta-learner.",
    "example": "Combines diverse model families",
    "examTrap": "Use out-of-fold preds to avoid leakage",
    "keyTakeaway": "Stacking: Feeds out-of-fold base model predictions to a meta-learner",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q092",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-nn-basics"
    ],
    "topic": "Deep Learning",
    "subtopic": "NN Basics",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Dense layers of weighted sums + bias + nonlinear activation'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Bootstrap Aggregating",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      },
      {
        "id": "opt-02",
        "text": "compile() & fit()",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-03",
        "text": "Elbow Method & WCSS",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-04",
        "text": "Support Vector Machine",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-05",
        "text": "Perceptron & MLP",
        "explanation": "Correct. Perceptron & MLP matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Perceptron & MLP: Dense layers of weighted sums + bias + nonlinear activation.",
    "example": "Universal function approximator",
    "examTrap": "Without nonlinearity, deep stacks stay linear",
    "keyTakeaway": "Perceptron & MLP: Dense layers of weighted sums + bias + nonlinear activation",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q093",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Chain rule computing exact loss gradients wrt every weight'?",
    "options": [
      {
        "id": "opt-01",
        "text": "ov.Core",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-02",
        "text": "XGBoost",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-03",
        "text": "Latency vs Throughput",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-04",
        "text": "Eager vs @tf.function",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-05",
        "text": "Backpropagation",
        "explanation": "Correct. Backpropagation matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Backpropagation: Chain rule computing exact loss gradients wrt every weight.",
    "example": "Feeds gradients to SGD/Adam optimizers",
    "examTrap": "Needs differentiable activations and loss",
    "keyTakeaway": "Backpropagation: Chain rule computing exact loss gradients wrt every weight",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q094",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Combines momentum and RMSProp adaptive scaling'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Adam Optimizer",
        "explanation": "Correct. Adam Optimizer matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Epoch vs Batch Size",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-03",
        "text": "Latency vs Throughput",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-04",
        "text": "AUTO Device Plugin",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-05",
        "text": "Gradient Boosting (GBDT)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Adam Optimizer: Combines momentum and RMSProp adaptive scaling.",
    "example": "Fast default optimizer for DL",
    "examTrap": "LR scheduling still aids generalization",
    "keyTakeaway": "Adam Optimizer: Combines momentum and RMSProp adaptive scaling",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q095",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Batch = samples per update; Epoch = full pass over train set'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Epoch vs Batch Size",
        "explanation": "Correct. Epoch vs Batch Size matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Train / Val / Test Split",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-03",
        "text": "Support Vector Machine",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-04",
        "text": "Eager vs @tf.function",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-05",
        "text": "Estimator API",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Epoch vs Batch Size: Batch = samples per update; Epoch = full pass over train set.",
    "example": "Controls VRAM use and gradient noise",
    "examTrap": "Steps/epoch = ceil(N / batch_size)",
    "keyTakeaway": "Epoch vs Batch Size: Batch = samples per update; Epoch = full pass over train set",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q096",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-regularization"
    ],
    "topic": "Deep Learning",
    "subtopic": "Regularization",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Randomly zeroes activations during training only'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Elbow Method & WCSS",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-02",
        "text": "Max Pooling",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      },
      {
        "id": "opt-03",
        "text": "ov.Core",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-04",
        "text": "Random Feature Subsampling",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-05",
        "text": "Dropout",
        "explanation": "Correct. Dropout matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Dropout: Randomly zeroes activations during training only.",
    "example": "Forces redundancy and cuts overfitting",
    "examTrap": "Automatically disabled during inference",
    "keyTakeaway": "Dropout: Randomly zeroes activations during training only",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q097",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-loss"
    ],
    "topic": "Deep Learning",
    "subtopic": "Loss",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Measures divergence between predicted probs and true labels'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Vanishing Gradients",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-02",
        "text": "Lift Metric",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-03",
        "text": "Cross-Entropy Loss",
        "explanation": "Correct. Cross-Entropy Loss matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Sigmoid Function",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-05",
        "text": "OLS Linear Regression",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Cross-Entropy Loss: Measures divergence between predicted probs and true labels.",
    "example": "Standard classification NN loss",
    "examTrap": "Use MSE/MAE for regression, not CE",
    "keyTakeaway": "Cross-Entropy Loss: Measures divergence between predicted probs and true labels",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q098",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-cnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "CNN",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Downsamples feature map taking max in local window'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Max Pooling",
        "explanation": "Correct. Max Pooling matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Train / Val / Test Split",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-03",
        "text": "Weight Sharing",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-04",
        "text": "Elbow Method & WCSS",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-05",
        "text": "Backpropagation",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Max Pooling: Downsamples feature map taking max in local window.",
    "example": "Reduces compute, adds slight invariance",
    "examTrap": "Has zero trainable parameters",
    "keyTakeaway": "Max Pooling: Downsamples feature map taking max in local window",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q099",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-cnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "CNN",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Same small kernel slides across all image positions'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Weight Sharing",
        "explanation": "Correct. Weight Sharing matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Silhouette Score",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-03",
        "text": "Layer Fusion",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-04",
        "text": "Backpropagation",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-05",
        "text": "MAE, MSE, RMSE & R^2",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Weight Sharing: Same small kernel slides across all image positions.",
    "example": "Slashes parameter count vs dense layers",
    "examTrap": "Detects local edges/textures anywhere",
    "keyTakeaway": "Weight Sharing: Same small kernel slides across all image positions",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q100",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-rnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "RNN",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Gradients shrink exponentially over many time steps'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Pruning & max_depth",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-02",
        "text": "Vanishing Gradients",
        "explanation": "Correct. Vanishing Gradients matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Estimator API",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-04",
        "text": "MAE, MSE, RMSE & R^2",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-05",
        "text": "Lift Metric",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Vanishing Gradients: Gradients shrink exponentially over many time steps.",
    "example": "Blocks long-range learning in vanilla RNNs",
    "examTrap": "Solved via LSTM/GRU gates & ReLU",
    "keyTakeaway": "Vanishing Gradients: Gradients shrink exponentially over many time steps",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q101",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-lstm"
    ],
    "topic": "Deep Learning",
    "subtopic": "LSTM",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Sigmoid gate deciding how much past cell state to keep'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Perceptron & MLP",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      },
      {
        "id": "opt-02",
        "text": "joblib / pickle",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-03",
        "text": "One-Hot Encoding",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-04",
        "text": "Pruning & max_depth",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-05",
        "text": "LSTM Forget Gate",
        "explanation": "Correct. LSTM Forget Gate matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is LSTM Forget Gate: Sigmoid gate deciding how much past cell state to keep.",
    "example": "Resets memory cleanly on context change",
    "examTrap": "0 forgets; 1 retains",
    "keyTakeaway": "LSTM Forget Gate: Sigmoid gate deciding how much past cell state to keep",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q102",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-runtime"
    ],
    "topic": "OpenVINO",
    "subtopic": "Runtime",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Unified entry point discovering devices and compiling models'?",
    "options": [
      {
        "id": "opt-01",
        "text": "ov.Core",
        "explanation": "Correct. ov.Core matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Layer Fusion",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-03",
        "text": "compile() & fit()",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-04",
        "text": "Epoch vs Batch Size",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-05",
        "text": "One-Hot Encoding",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is ov.Core: Unified entry point discovering devices and compiling models.",
    "example": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
    "examTrap": "Replaces legacy IECore from OpenVINO 1.x",
    "keyTakeaway": "ov.Core: Unified entry point discovering devices and compiling models",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q103",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-plugin"
    ],
    "topic": "OpenVINO",
    "subtopic": "Plugin",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Selects best available device automatically (CPU/GPU/NPU)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "AUTO Device Plugin",
        "explanation": "Correct. AUTO Device Plugin matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "K-Fold Cross-Validation",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      },
      {
        "id": "opt-03",
        "text": "OLS Linear Regression",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-04",
        "text": "Layer Fusion",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-05",
        "text": "ov.Core",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is AUTO Device Plugin: Selects best available device automatically (CPU/GPU/NPU).",
    "example": "Portable cross-hardware deployment",
    "examTrap": "Latency/throughput hints guide selection",
    "keyTakeaway": "AUTO Device Plugin: Selects best available device automatically (CPU/GPU/NPU)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q104",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-optimization"
    ],
    "topic": "OpenVINO",
    "subtopic": "Optimization",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Merges Conv+BN+ReLU into one optimized kernel'?",
    "options": [
      {
        "id": "opt-01",
        "text": "AUTO Device Plugin",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-02",
        "text": "Support Metric",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-03",
        "text": "Latency vs Throughput",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-04",
        "text": "Layer Fusion",
        "explanation": "Correct. Layer Fusion matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Eager vs @tf.function",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Layer Fusion: Merges Conv+BN+ReLU into one optimized kernel.",
    "example": "Cuts intermediate memory reads/writes",
    "examTrap": "Applied automatically in OpenVINO graph opt",
    "keyTakeaway": "Layer Fusion: Merges Conv+BN+ReLU into one optimized kernel",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q105",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-metrics"
    ],
    "topic": "OpenVINO",
    "subtopic": "Metrics",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Latency = ms per request; Throughput = FPS total'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Load Balancing & Monitoring",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-02",
        "text": "Stacking",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-03",
        "text": "One-Hot Encoding",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-04",
        "text": "Eager vs @tf.function",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-05",
        "text": "Latency vs Throughput",
        "explanation": "Correct. Latency vs Throughput matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Latency vs Throughput: Latency = ms per request; Throughput = FPS total.",
    "example": "Real-time robotics vs batch video analytics",
    "examTrap": "Huge batches raise throughput and latency",
    "keyTakeaway": "Latency vs Throughput: Latency = ms per request; Throughput = FPS total",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q106",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-execution"
    ],
    "topic": "OpenVINO",
    "subtopic": "Execution",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Runs multiple async inference requests concurrently'?",
    "options": [
      {
        "id": "opt-01",
        "text": "compile() & fit()",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-02",
        "text": "K-Nearest Neighbors",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-03",
        "text": "AsyncInferQueue",
        "explanation": "Correct. AsyncInferQueue matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "StandardScaler vs MinMaxScaler",
        "explanation": "Incorrect. Refers to 'StandardScaler vs MinMaxScaler' (Feature Engineering): Needed for KNN, SVM, PCA, NN, Logistic."
      },
      {
        "id": "opt-05",
        "text": "Pruning & max_depth",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is AsyncInferQueue: Runs multiple async inference requests concurrently.",
    "example": "Saturates CPU/GPU and boosts FPS",
    "examTrap": "Prefer over blocking loop for video streams",
    "keyTakeaway": "AsyncInferQueue: Runs multiple async inference requests concurrently",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q107",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-serialization"
    ],
    "topic": "Flask",
    "subtopic": "Serialization",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Saves trained models to disk for single startup load'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Weight Sharing",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-02",
        "text": "Elbow Method & WCSS",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-03",
        "text": "K-Nearest Neighbors",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-04",
        "text": "joblib / pickle",
        "explanation": "Correct. joblib / pickle matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Epoch vs Batch Size",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is joblib / pickle: Saves trained models to disk for single startup load.",
    "example": "Avoids retraining per HTTP request",
    "examTrap": "Never unpickle untrusted external files",
    "keyTakeaway": "joblib / pickle: Saves trained models to disk for single startup load",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q108",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-production"
    ],
    "topic": "Flask",
    "subtopic": "Production",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Production HTTP server handling concurrent Flask workers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cross-Entropy Loss",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-02",
        "text": "Support Metric",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-03",
        "text": "Gunicorn WSGI",
        "explanation": "Correct. Gunicorn WSGI matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Support Vector Machine",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-05",
        "text": "LSTM Forget Gate",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Gunicorn WSGI: Production HTTP server handling concurrent Flask workers.",
    "example": "Deploy behind Nginx reverse proxy",
    "examTrap": "app.run(debug=True) is dev-only",
    "keyTakeaway": "Gunicorn WSGI: Production HTTP server handling concurrent Flask workers",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q109",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-ops"
    ],
    "topic": "Flask",
    "subtopic": "Ops",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Spreads requests across replicas and tracks drift/latency'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Load Balancing & Monitoring",
        "explanation": "Correct. Load Balancing & Monitoring matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "OLS Linear Regression",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-03",
        "text": "Backpropagation",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-04",
        "text": "Reinforcement Learning",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-05",
        "text": "Max Pooling",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Load Balancing & Monitoring: Spreads requests across replicas and tracks drift/latency.",
    "example": "Ensures uptime and catches silent degradation",
    "examTrap": "Monitor predictions, not just HTTP 200",
    "keyTakeaway": "Load Balancing & Monitoring: Spreads requests across replicas and tracks drift/latency",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q110",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-scikit-learn"
    ],
    "topic": "Frameworks",
    "subtopic": "Scikit-learn",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Uniform fit(), predict(), transform() interface'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Dropout",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-02",
        "text": "Estimator API",
        "explanation": "Correct. Estimator API matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "ov.Core",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-04",
        "text": "Weight Sharing",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-05",
        "text": "Latency vs Throughput",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Estimator API: Uniform fit(), predict(), transform() interface.",
    "example": "Swaps models seamlessly in Pipelines",
    "examTrap": "Call fit() only on training data",
    "keyTakeaway": "Estimator API: Uniform fit(), predict(), transform() interface",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q111",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-tensorflow"
    ],
    "topic": "Frameworks",
    "subtopic": "TensorFlow",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Eager aids debugging; @tf.function compiles fast graphs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Random Feature Subsampling",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-02",
        "text": "Lift Metric",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-03",
        "text": "Reinforcement Learning",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-04",
        "text": "Eager vs @tf.function",
        "explanation": "Correct. Eager vs @tf.function matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "OLS Linear Regression",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Eager vs @tf.function: Eager aids debugging; @tf.function compiles fast graphs.",
    "example": "Combines usability with C++/GPU speed",
    "examTrap": "Avoid Python side-effects in traced code",
    "keyTakeaway": "Eager vs @tf.function: Eager aids debugging; @tf.function compiles fast graphs",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q112",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-keras"
    ],
    "topic": "Frameworks",
    "subtopic": "Keras",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Configures optimizer/loss/metrics and trains model'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Vanishing Gradients",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-02",
        "text": "joblib / pickle",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-03",
        "text": "OLS Linear Regression",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-04",
        "text": "compile() & fit()",
        "explanation": "Correct. compile() & fit() matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Backpropagation",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is compile() & fit(): Configures optimizer/loss/metrics and trains model.",
    "example": "Builds CNNs/LSTMs in minimal code",
    "examTrap": "Match final activation with loss function",
    "keyTakeaway": "compile() & fit(): Configures optimizer/loss/metrics and trains model",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q113",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-pipeline"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "Pipeline",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical ML Fundamentals workflow, why or when is **Train / Val / Test Split** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Keeps product of likelihoods non-zero in text ML",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-02",
        "text": "Saturates CPU/GPU and boosts FPS",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      },
      {
        "id": "opt-03",
        "text": "Prevents overfitting hyperparameters to test score",
        "explanation": "Correct practical application of Train / Val / Test Split."
      },
      {
        "id": "opt-04",
        "text": "Stops one feature from dominating every tree",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-05",
        "text": "Avoids retraining per HTTP request",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Train / Val / Test Split is used for: Prevents overfitting hyperparameters to test score.",
    "example": "Prevents overfitting hyperparameters to test score",
    "examTrap": "Never tune directly on held-out test set",
    "keyTakeaway": "Train / Val / Test Split: Splits data into train (fit), val (tune), and test (unbiased eval)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q114",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-cv"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "CV",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical ML Fundamentals workflow, why or when is **K-Fold Cross-Validation** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Needed for KNN, SVM, PCA, NN, Logistic",
        "explanation": "Incorrect. Refers to 'StandardScaler vs MinMaxScaler' (Feature Engineering): Needed for KNN, SVM, PCA, NN, Logistic."
      },
      {
        "id": "opt-02",
        "text": "Reliable evaluation on small datasets",
        "explanation": "Correct practical application of K-Fold Cross-Validation."
      },
      {
        "id": "opt-03",
        "text": "Guides choosing k components (e.g., 95%)",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-04",
        "text": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-05",
        "text": "Combines diverse model families",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, K-Fold Cross-Validation is used for: Reliable evaluation on small datasets.",
    "example": "Reliable evaluation on small datasets",
    "examTrap": "Use StratifiedKFold for imbalanced classes",
    "keyTakeaway": "K-Fold Cross-Validation: Trains k times across k folds so each sample validates once",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q115",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-encoding"
    ],
    "topic": "Feature Engineering",
    "subtopic": "Encoding",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Feature Engineering workflow, why or when is **One-Hot Encoding** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Swaps models seamlessly in Pipelines",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-02",
        "text": "Avoids false ordinal ranking on nominal features",
        "explanation": "Correct practical application of One-Hot Encoding."
      },
      {
        "id": "opt-03",
        "text": "Simple non-parametric baseline",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-04",
        "text": "Robotics, games, and dynamic scheduling",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-05",
        "text": "Keeps product of likelihoods non-zero in text ML",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, One-Hot Encoding is used for: Avoids false ordinal ranking on nominal features.",
    "example": "Avoids false ordinal ranking on nominal features",
    "examTrap": "Avoid integer LabelEncoding for linear inputs",
    "keyTakeaway": "One-Hot Encoding: Creates binary 0/1 columns per category",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q116",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-scaling"
    ],
    "topic": "Feature Engineering",
    "subtopic": "Scaling",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Feature Engineering workflow, why or when is **StandardScaler vs MinMaxScaler** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-02",
        "text": "Heuristic for selecting optimal K",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-03",
        "text": "Needed for KNN, SVM, PCA, NN, Logistic",
        "explanation": "Correct practical application of StandardScaler vs MinMaxScaler."
      },
      {
        "id": "opt-04",
        "text": "Fast default optimizer for DL",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-05",
        "text": "Prevents overfitting; L1 selects features",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, StandardScaler vs MinMaxScaler is used for: Needed for KNN, SVM, PCA, NN, Logistic.",
    "example": "Needed for KNN, SVM, PCA, NN, Logistic",
    "examTrap": "Tree models are scale-invariant",
    "keyTakeaway": "StandardScaler vs MinMaxScaler: StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1]",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q117",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-paradigms"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "Paradigms",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical ML Fundamentals workflow, why or when is **Reinforcement Learning** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Swaps models seamlessly in Pipelines",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-02",
        "text": "Industry-standard tabular ML winner",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-03",
        "text": "Prioritize Recall for disease; Precision for spam",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-04",
        "text": "Guides choosing k components (e.g., 95%)",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-05",
        "text": "Robotics, games, and dynamic scheduling",
        "explanation": "Correct practical application of Reinforcement Learning."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Reinforcement Learning is used for: Robotics, games, and dynamic scheduling.",
    "example": "Robotics, games, and dynamic scheduling",
    "examTrap": "No static labeled target per input sample",
    "keyTakeaway": "Reinforcement Learning: Agent maximizes cumulative reward via environment actions",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q118",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-confusion-matrix"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Confusion Matrix",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical ML Evaluation workflow, why or when is **TP, TN, FP, FN** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Feeds gradients to SGD/Adam optimizers",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-02",
        "text": "Derives Precision, Recall, F1, Accuracy",
        "explanation": "Correct practical application of TP, TN, FP, FN."
      },
      {
        "id": "opt-03",
        "text": "Needed for KNN, SVM, PCA, NN, Logistic",
        "explanation": "Incorrect. Refers to 'StandardScaler vs MinMaxScaler' (Feature Engineering): Needed for KNN, SVM, PCA, NN, Logistic."
      },
      {
        "id": "opt-04",
        "text": "Reduces compute, adds slight invariance",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      },
      {
        "id": "opt-05",
        "text": "Prunes rare noisy itemsets first",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, TP, TN, FP, FN is used for: Derives Precision, Recall, F1, Accuracy.",
    "example": "Derives Precision, Recall, F1, Accuracy",
    "examTrap": "Raw accuracy misleads on imbalanced classes",
    "keyTakeaway": "TP, TN, FP, FN: 2x2 table of True/False Positives and Negatives",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q119",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-metrics"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Metrics",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical ML Evaluation workflow, why or when is **Precision vs Recall** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Universal function approximator",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      },
      {
        "id": "opt-02",
        "text": "Prioritize Recall for disease; Precision for spam",
        "explanation": "Correct practical application of Precision vs Recall."
      },
      {
        "id": "opt-03",
        "text": "Guides choosing k components (e.g., 95%)",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-04",
        "text": "Avoids retraining per HTTP request",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-05",
        "text": "Deploy behind Nginx reverse proxy",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Precision vs Recall is used for: Prioritize Recall for disease; Precision for spam.",
    "example": "Prioritize Recall for disease; Precision for spam",
    "examTrap": "Match metric to business error cost",
    "keyTakeaway": "Precision vs Recall: Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q120",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-regression"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Regression",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical ML Evaluation workflow, why or when is **MAE, MSE, RMSE & R^2** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fast interpretable regression baseline",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-02",
        "text": "Evaluates continuous regression models",
        "explanation": "Correct practical application of MAE, MSE, RMSE & R^2."
      },
      {
        "id": "opt-03",
        "text": "Avoids false ordinal ranking on nominal features",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-04",
        "text": "Industry-standard tabular ML winner",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-05",
        "text": "Prevents overfitting hyperparameters to test score",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, MAE, MSE, RMSE & R^2 is used for: Evaluates continuous regression models.",
    "example": "Evaluates continuous regression models",
    "examTrap": "MSE/RMSE penalize large outliers heavily",
    "keyTakeaway": "MAE, MSE, RMSE & R^2: MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q121",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-linear"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Linear",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Supervised Learning workflow, why or when is **OLS Linear Regression** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fast interpretable regression baseline",
        "explanation": "Correct practical application of OLS Linear Regression."
      },
      {
        "id": "opt-02",
        "text": "Real-time robotics vs batch video analytics",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-03",
        "text": "Feeds gradients to SGD/Adam optimizers",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-04",
        "text": "Resets memory cleanly on context change",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-05",
        "text": "Blocks long-range learning in vanilla RNNs",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, OLS Linear Regression is used for: Fast interpretable regression baseline.",
    "example": "Fast interpretable regression baseline",
    "examTrap": "Sensitive to outliers and non-linearity",
    "keyTakeaway": "OLS Linear Regression: Minimizes sum of squared residuals with linear hyperplane",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q122",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-regularization"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Regularization",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Supervised Learning workflow, why or when is **L1 (Lasso) vs L2 (Ridge)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Heuristic for selecting optimal K",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-02",
        "text": "Outputs binary class probabilities",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-03",
        "text": "Combines diverse model families",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-04",
        "text": "Prevents overfitting; L1 selects features",
        "explanation": "Correct practical application of L1 (Lasso) vs L2 (Ridge)."
      },
      {
        "id": "opt-05",
        "text": "Forces redundancy and cuts overfitting",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, L1 (Lasso) vs L2 (Ridge) is used for: Prevents overfitting; L1 selects features.",
    "example": "Prevents overfitting; L1 selects features",
    "examTrap": "Always scale features before penalizing",
    "keyTakeaway": "L1 (Lasso) vs L2 (Ridge): L1 drives some weights to 0; L2 shrinks smoothly",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q123",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-logistic"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Logistic",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Supervised Learning workflow, why or when is **Sigmoid Function** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Swaps models seamlessly in Pipelines",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-02",
        "text": "Heuristic for selecting optimal K",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-03",
        "text": "Outputs binary class probabilities",
        "explanation": "Correct practical application of Sigmoid Function."
      },
      {
        "id": "opt-04",
        "text": "Feeds gradients to SGD/Adam optimizers",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-05",
        "text": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Sigmoid Function is used for: Outputs binary class probabilities.",
    "example": "Outputs binary class probabilities",
    "examTrap": "Threshold 0.5 is tunable for imbalance",
    "keyTakeaway": "Sigmoid Function: Maps logit z to (0, 1): 1 / (1 + e^-z)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q124",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-trees"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Trees",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Supervised Learning workflow, why or when is **Pruning & max_depth** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Balances bias-variance in Decision Trees",
        "explanation": "Correct practical application of Pruning & max_depth."
      },
      {
        "id": "opt-02",
        "text": "Stops one feature from dominating every tree",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-03",
        "text": "Feeds gradients to SGD/Adam optimizers",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-04",
        "text": "Strong in high dimensions with RBF kernel",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-05",
        "text": "Prevents overfitting; L1 selects features",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Pruning & max_depth is used for: Balances bias-variance in Decision Trees.",
    "example": "Balances bias-variance in Decision Trees",
    "examTrap": "Unpruned trees overfit severely",
    "keyTakeaway": "Pruning & max_depth: Restricts tree depth to prevent memorizing noise",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q125",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-naive-bayes"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Naive Bayes",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Supervised Learning workflow, why or when is **Laplace Smoothing** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Swaps models seamlessly in Pipelines",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-02",
        "text": "Fast interpretable regression baseline",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-03",
        "text": "Keeps product of likelihoods non-zero in text ML",
        "explanation": "Correct practical application of Laplace Smoothing."
      },
      {
        "id": "opt-04",
        "text": "Slashes parameter count vs dense layers",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-05",
        "text": "Saturates CPU/GPU and boosts FPS",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Laplace Smoothing is used for: Keeps product of likelihoods non-zero in text ML.",
    "example": "Keeps product of likelihoods non-zero in text ML",
    "examTrap": "Crucial in Multinomial Naive Bayes",
    "keyTakeaway": "Laplace Smoothing: Adds 1 to counts to prevent zero prob for unseen words",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q126",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-svm"
    ],
    "topic": "Supervised Learning",
    "subtopic": "SVM",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Supervised Learning workflow, why or when is **Support Vector Machine** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Avoids false ordinal ranking on nominal features",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-02",
        "text": "Swaps models seamlessly in Pipelines",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-03",
        "text": "Higher means tighter, better-separated clusters",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-04",
        "text": "Resets memory cleanly on context change",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-05",
        "text": "Strong in high dimensions with RBF kernel",
        "explanation": "Correct practical application of Support Vector Machine."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Support Vector Machine is used for: Strong in high dimensions with RBF kernel.",
    "example": "Strong in high dimensions with RBF kernel",
    "examTrap": "Sensitive to scaling and large-n runtime",
    "keyTakeaway": "Support Vector Machine: Finds maximum-margin hyperplane supported by boundary points",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q127",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-knn"
    ],
    "topic": "Supervised Learning",
    "subtopic": "KNN",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Supervised Learning workflow, why or when is **K-Nearest Neighbors** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prunes rare noisy itemsets first",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-02",
        "text": "Cuts intermediate memory reads/writes",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-03",
        "text": "Stops one feature from dominating every tree",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-04",
        "text": "Needed for KNN, SVM, PCA, NN, Logistic",
        "explanation": "Incorrect. Refers to 'StandardScaler vs MinMaxScaler' (Feature Engineering): Needed for KNN, SVM, PCA, NN, Logistic."
      },
      {
        "id": "opt-05",
        "text": "Simple non-parametric baseline",
        "explanation": "Correct practical application of K-Nearest Neighbors."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, K-Nearest Neighbors is used for: Simple non-parametric baseline.",
    "example": "Simple non-parametric baseline",
    "examTrap": "Slow inference and curse of dimensionality",
    "keyTakeaway": "K-Nearest Neighbors: Lazy learner predicting from k closest training samples",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q128",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-k-means"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "K-Means",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Unsupervised Learning workflow, why or when is **Elbow Method & WCSS** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Guides choosing k components (e.g., 95%)",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-02",
        "text": "Higher means tighter, better-separated clusters",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-03",
        "text": "Combines diverse model families",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-04",
        "text": "Universal function approximator",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      },
      {
        "id": "opt-05",
        "text": "Heuristic for selecting optimal K",
        "explanation": "Correct practical application of Elbow Method & WCSS."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Elbow Method & WCSS is used for: Heuristic for selecting optimal K.",
    "example": "Heuristic for selecting optimal K",
    "examTrap": "WCSS drops to 0 when K = n",
    "keyTakeaway": "Elbow Method & WCSS: Plots inertia vs K to pick diminishing-return bend",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q129",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-clustering"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Clustering",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Unsupervised Learning workflow, why or when is **Silhouette Score** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Swaps models seamlessly in Pipelines",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-02",
        "text": "Ensures uptime and catches silent degradation",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-03",
        "text": "Higher means tighter, better-separated clusters",
        "explanation": "Correct practical application of Silhouette Score."
      },
      {
        "id": "opt-04",
        "text": "Balances bias-variance in Decision Trees",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-05",
        "text": "Cuts intermediate memory reads/writes",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Silhouette Score is used for: Higher means tighter, better-separated clusters.",
    "example": "Higher means tighter, better-separated clusters",
    "examTrap": "Negative implies possible misassignment",
    "keyTakeaway": "Silhouette Score: Measures cohesion vs separation (-1 to +1)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q130",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-rules"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Rules",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Unsupervised Learning workflow, why or when is **Lift Metric** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Simple non-parametric baseline",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-02",
        "text": "Prevents overfitting; L1 selects features",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      },
      {
        "id": "opt-03",
        "text": "Forces redundancy and cuts overfitting",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-04",
        "text": "Prioritize Recall for disease; Precision for spam",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-05",
        "text": "Filters trivial frequent-item coincidences",
        "explanation": "Correct practical application of Lift Metric."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Lift Metric is used for: Filters trivial frequent-item coincidences.",
    "example": "Filters trivial frequent-item coincidences",
    "examTrap": "Lift = 1 means independence",
    "keyTakeaway": "Lift Metric: Confidence(A->B) / Support(B); >1 means positive link",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q131",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-rules"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Rules",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Unsupervised Learning workflow, why or when is **Support Metric** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Forces redundancy and cuts overfitting",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-02",
        "text": "Fast interpretable regression baseline",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-03",
        "text": "Prunes rare noisy itemsets first",
        "explanation": "Correct practical application of Support Metric."
      },
      {
        "id": "opt-04",
        "text": "Slashes parameter count vs dense layers",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-05",
        "text": "Builds CNNs/LSTMs in minimal code",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Support Metric is used for: Prunes rare noisy itemsets first.",
    "example": "Prunes rare noisy itemsets first",
    "examTrap": "High support alone != predictive power",
    "keyTakeaway": "Support Metric: Fraction of transactions containing A and B",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q132",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-pca"
    ],
    "topic": "Dimensionality Reduction",
    "subtopic": "PCA",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Dimensionality Reduction workflow, why or when is **Explained Variance Ratio** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Guides choosing k components (e.g., 95%)",
        "explanation": "Correct practical application of Explained Variance Ratio."
      },
      {
        "id": "opt-02",
        "text": "Industry-standard tabular ML winner",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-03",
        "text": "Blocks long-range learning in vanilla RNNs",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-04",
        "text": "Standard classification NN loss",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-05",
        "text": "Fast interpretable regression baseline",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Explained Variance Ratio is used for: Guides choosing k components (e.g., 95%).",
    "example": "Guides choosing k components (e.g., 95%)",
    "examTrap": "Components lose direct feature interpretability",
    "keyTakeaway": "Explained Variance Ratio: Fraction of total variance kept per component",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q133",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-bagging"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Bagging",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Ensemble Learning workflow, why or when is **Bootstrap Aggregating** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-02",
        "text": "Reduces variance of unstable base trees",
        "explanation": "Correct practical application of Bootstrap Aggregating."
      },
      {
        "id": "opt-03",
        "text": "Heuristic for selecting optimal K",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-04",
        "text": "Higher means tighter, better-separated clusters",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-05",
        "text": "Reliable evaluation on small datasets",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Bootstrap Aggregating is used for: Reduces variance of unstable base trees.",
    "example": "Reduces variance of unstable base trees",
    "examTrap": "OOB samples provide built-in validation",
    "keyTakeaway": "Bootstrap Aggregating: Trains learners on bootstrap samples and averages/votes",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q134",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-random-forest"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Random Forest",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Ensemble Learning workflow, why or when is **Random Feature Subsampling** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stops one feature from dominating every tree",
        "explanation": "Correct practical application of Random Feature Subsampling."
      },
      {
        "id": "opt-02",
        "text": "Portable cross-hardware deployment",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-03",
        "text": "Prioritize Recall for disease; Precision for spam",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-04",
        "text": "Standard classification NN loss",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-05",
        "text": "Balances bias-variance in Decision Trees",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Random Feature Subsampling is used for: Stops one feature from dominating every tree.",
    "example": "Stops one feature from dominating every tree",
    "examTrap": "Adding trees rarely overfits RF",
    "keyTakeaway": "Random Feature Subsampling: Picks random feature subset per split to decorrelate trees",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q135",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-boosting"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Boosting",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Ensemble Learning workflow, why or when is **Gradient Boosting (GBDT)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Simple non-parametric baseline",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-02",
        "text": "Deploy behind Nginx reverse proxy",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      },
      {
        "id": "opt-03",
        "text": "Ensures uptime and catches silent degradation",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-04",
        "text": "Top accuracy on structured tabular data",
        "explanation": "Correct practical application of Gradient Boosting (GBDT)."
      },
      {
        "id": "opt-05",
        "text": "Controls VRAM use and gradient noise",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Gradient Boosting (GBDT) is used for: Top accuracy on structured tabular data.",
    "example": "Top accuracy on structured tabular data",
    "examTrap": "High lr/n_estimators can overfit",
    "keyTakeaway": "Gradient Boosting (GBDT): Sequential trees fit negative loss gradients (residuals)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q136",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-boosting"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Boosting",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Ensemble Learning workflow, why or when is **XGBoost** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prevents overfitting; L1 selects features",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      },
      {
        "id": "opt-02",
        "text": "Industry-standard tabular ML winner",
        "explanation": "Correct practical application of XGBoost."
      },
      {
        "id": "opt-03",
        "text": "Guides choosing k components (e.g., 95%)",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-04",
        "text": "Combines usability with C++/GPU speed",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-05",
        "text": "Builds CNNs/LSTMs in minimal code",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, XGBoost is used for: Industry-standard tabular ML winner.",
    "example": "Industry-standard tabular ML winner",
    "examTrap": "Still requires tuning depth and lr",
    "keyTakeaway": "XGBoost: Regularized parallel gradient boosting handling sparsity",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q137",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-stacking"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Stacking",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Ensemble Learning workflow, why or when is **Stacking** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Strong in high dimensions with RBF kernel",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-02",
        "text": "Deploy behind Nginx reverse proxy",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      },
      {
        "id": "opt-03",
        "text": "Guides choosing k components (e.g., 95%)",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-04",
        "text": "Standard classification NN loss",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-05",
        "text": "Combines diverse model families",
        "explanation": "Correct practical application of Stacking."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Stacking is used for: Combines diverse model families.",
    "example": "Combines diverse model families",
    "examTrap": "Use out-of-fold preds to avoid leakage",
    "keyTakeaway": "Stacking: Feeds out-of-fold base model predictions to a meta-learner",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q138",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-nn-basics"
    ],
    "topic": "Deep Learning",
    "subtopic": "NN Basics",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **Perceptron & MLP** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Swaps models seamlessly in Pipelines",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-02",
        "text": "Strong in high dimensions with RBF kernel",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-03",
        "text": "Filters trivial frequent-item coincidences",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-04",
        "text": "Reduces compute, adds slight invariance",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      },
      {
        "id": "opt-05",
        "text": "Universal function approximator",
        "explanation": "Correct practical application of Perceptron & MLP."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Perceptron & MLP is used for: Universal function approximator.",
    "example": "Universal function approximator",
    "examTrap": "Without nonlinearity, deep stacks stay linear",
    "keyTakeaway": "Perceptron & MLP: Dense layers of weighted sums + bias + nonlinear activation",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q139",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **Backpropagation** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Combines diverse model families",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-02",
        "text": "Swaps models seamlessly in Pipelines",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-03",
        "text": "Feeds gradients to SGD/Adam optimizers",
        "explanation": "Correct practical application of Backpropagation."
      },
      {
        "id": "opt-04",
        "text": "Reliable evaluation on small datasets",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      },
      {
        "id": "opt-05",
        "text": "Portable cross-hardware deployment",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Backpropagation is used for: Feeds gradients to SGD/Adam optimizers.",
    "example": "Feeds gradients to SGD/Adam optimizers",
    "examTrap": "Needs differentiable activations and loss",
    "keyTakeaway": "Backpropagation: Chain rule computing exact loss gradients wrt every weight",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q140",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **Adam Optimizer** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fast default optimizer for DL",
        "explanation": "Correct practical application of Adam Optimizer."
      },
      {
        "id": "opt-02",
        "text": "Combines diverse model families",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-03",
        "text": "Prunes rare noisy itemsets first",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-04",
        "text": "Balances bias-variance in Decision Trees",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-05",
        "text": "Industry-standard tabular ML winner",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Adam Optimizer is used for: Fast default optimizer for DL.",
    "example": "Fast default optimizer for DL",
    "examTrap": "LR scheduling still aids generalization",
    "keyTakeaway": "Adam Optimizer: Combines momentum and RMSProp adaptive scaling",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q141",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **Epoch vs Batch Size** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Controls VRAM use and gradient noise",
        "explanation": "Correct practical application of Epoch vs Batch Size."
      },
      {
        "id": "opt-02",
        "text": "Strong in high dimensions with RBF kernel",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-03",
        "text": "Prunes rare noisy itemsets first",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-04",
        "text": "Real-time robotics vs batch video analytics",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-05",
        "text": "Guides choosing k components (e.g., 95%)",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Epoch vs Batch Size is used for: Controls VRAM use and gradient noise.",
    "example": "Controls VRAM use and gradient noise",
    "examTrap": "Steps/epoch = ceil(N / batch_size)",
    "keyTakeaway": "Epoch vs Batch Size: Batch = samples per update; Epoch = full pass over train set",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q142",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-regularization"
    ],
    "topic": "Deep Learning",
    "subtopic": "Regularization",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **Dropout** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fast interpretable regression baseline",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-02",
        "text": "Forces redundancy and cuts overfitting",
        "explanation": "Correct practical application of Dropout."
      },
      {
        "id": "opt-03",
        "text": "Filters trivial frequent-item coincidences",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-04",
        "text": "Blocks long-range learning in vanilla RNNs",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-05",
        "text": "Guides choosing k components (e.g., 95%)",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Dropout is used for: Forces redundancy and cuts overfitting.",
    "example": "Forces redundancy and cuts overfitting",
    "examTrap": "Automatically disabled during inference",
    "keyTakeaway": "Dropout: Randomly zeroes activations during training only",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q143",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-loss"
    ],
    "topic": "Deep Learning",
    "subtopic": "Loss",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **Cross-Entropy Loss** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Simple non-parametric baseline",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-02",
        "text": "Cuts intermediate memory reads/writes",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-03",
        "text": "Standard classification NN loss",
        "explanation": "Correct practical application of Cross-Entropy Loss."
      },
      {
        "id": "opt-04",
        "text": "Higher means tighter, better-separated clusters",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-05",
        "text": "Balances bias-variance in Decision Trees",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Cross-Entropy Loss is used for: Standard classification NN loss.",
    "example": "Standard classification NN loss",
    "examTrap": "Use MSE/MAE for regression, not CE",
    "keyTakeaway": "Cross-Entropy Loss: Measures divergence between predicted probs and true labels",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q144",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-cnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "CNN",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **Max Pooling** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Avoids retraining per HTTP request",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-02",
        "text": "Real-time robotics vs batch video analytics",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-03",
        "text": "Outputs binary class probabilities",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-04",
        "text": "Reduces compute, adds slight invariance",
        "explanation": "Correct practical application of Max Pooling."
      },
      {
        "id": "opt-05",
        "text": "Industry-standard tabular ML winner",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Max Pooling is used for: Reduces compute, adds slight invariance.",
    "example": "Reduces compute, adds slight invariance",
    "examTrap": "Has zero trainable parameters",
    "keyTakeaway": "Max Pooling: Downsamples feature map taking max in local window",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q145",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-cnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "CNN",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **Weight Sharing** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Standard classification NN loss",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-02",
        "text": "Outputs binary class probabilities",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-03",
        "text": "Slashes parameter count vs dense layers",
        "explanation": "Correct practical application of Weight Sharing."
      },
      {
        "id": "opt-04",
        "text": "Controls VRAM use and gradient noise",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-05",
        "text": "Stops one feature from dominating every tree",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Weight Sharing is used for: Slashes parameter count vs dense layers.",
    "example": "Slashes parameter count vs dense layers",
    "examTrap": "Detects local edges/textures anywhere",
    "keyTakeaway": "Weight Sharing: Same small kernel slides across all image positions",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q146",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-rnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "RNN",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **Vanishing Gradients** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Blocks long-range learning in vanilla RNNs",
        "explanation": "Correct practical application of Vanishing Gradients."
      },
      {
        "id": "opt-02",
        "text": "Fast default optimizer for DL",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-03",
        "text": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-04",
        "text": "Robotics, games, and dynamic scheduling",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-05",
        "text": "Filters trivial frequent-item coincidences",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Vanishing Gradients is used for: Blocks long-range learning in vanilla RNNs.",
    "example": "Blocks long-range learning in vanilla RNNs",
    "examTrap": "Solved via LSTM/GRU gates & ReLU",
    "keyTakeaway": "Vanishing Gradients: Gradients shrink exponentially over many time steps",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q147",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-lstm"
    ],
    "topic": "Deep Learning",
    "subtopic": "LSTM",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deep Learning workflow, why or when is **LSTM Forget Gate** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Resets memory cleanly on context change",
        "explanation": "Correct practical application of LSTM Forget Gate."
      },
      {
        "id": "opt-02",
        "text": "Filters trivial frequent-item coincidences",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-03",
        "text": "Reliable evaluation on small datasets",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      },
      {
        "id": "opt-04",
        "text": "Builds CNNs/LSTMs in minimal code",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-05",
        "text": "Prioritize Recall for disease; Precision for spam",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, LSTM Forget Gate is used for: Resets memory cleanly on context change.",
    "example": "Resets memory cleanly on context change",
    "examTrap": "0 forgets; 1 retains",
    "keyTakeaway": "LSTM Forget Gate: Sigmoid gate deciding how much past cell state to keep",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q148",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-runtime"
    ],
    "topic": "OpenVINO",
    "subtopic": "Runtime",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenVINO workflow, why or when is **ov.Core** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Keeps product of likelihoods non-zero in text ML",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-02",
        "text": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
        "explanation": "Correct practical application of ov.Core."
      },
      {
        "id": "opt-03",
        "text": "Fast interpretable regression baseline",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-04",
        "text": "Standard classification NN loss",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-05",
        "text": "Prevents overfitting; L1 selects features",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, ov.Core is used for: core.compile_model(model, 'CPU'/'GPU'/'AUTO').",
    "example": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
    "examTrap": "Replaces legacy IECore from OpenVINO 1.x",
    "keyTakeaway": "ov.Core: Unified entry point discovering devices and compiling models",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q149",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-plugin"
    ],
    "topic": "OpenVINO",
    "subtopic": "Plugin",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenVINO workflow, why or when is **AUTO Device Plugin** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Builds CNNs/LSTMs in minimal code",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-02",
        "text": "Deploy behind Nginx reverse proxy",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      },
      {
        "id": "opt-03",
        "text": "Robotics, games, and dynamic scheduling",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-04",
        "text": "Prioritize Recall for disease; Precision for spam",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-05",
        "text": "Portable cross-hardware deployment",
        "explanation": "Correct practical application of AUTO Device Plugin."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, AUTO Device Plugin is used for: Portable cross-hardware deployment.",
    "example": "Portable cross-hardware deployment",
    "examTrap": "Latency/throughput hints guide selection",
    "keyTakeaway": "AUTO Device Plugin: Selects best available device automatically (CPU/GPU/NPU)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q150",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-optimization"
    ],
    "topic": "OpenVINO",
    "subtopic": "Optimization",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenVINO workflow, why or when is **Layer Fusion** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Forces redundancy and cuts overfitting",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-02",
        "text": "Combines usability with C++/GPU speed",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-03",
        "text": "Fast interpretable regression baseline",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-04",
        "text": "Cuts intermediate memory reads/writes",
        "explanation": "Correct practical application of Layer Fusion."
      },
      {
        "id": "opt-05",
        "text": "Reduces variance of unstable base trees",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Layer Fusion is used for: Cuts intermediate memory reads/writes.",
    "example": "Cuts intermediate memory reads/writes",
    "examTrap": "Applied automatically in OpenVINO graph opt",
    "keyTakeaway": "Layer Fusion: Merges Conv+BN+ReLU into one optimized kernel",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q151",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-metrics"
    ],
    "topic": "OpenVINO",
    "subtopic": "Metrics",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenVINO workflow, why or when is **Latency vs Throughput** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prunes rare noisy itemsets first",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-02",
        "text": "Prevents overfitting hyperparameters to test score",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-03",
        "text": "Real-time robotics vs batch video analytics",
        "explanation": "Correct practical application of Latency vs Throughput."
      },
      {
        "id": "opt-04",
        "text": "Blocks long-range learning in vanilla RNNs",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-05",
        "text": "Simple non-parametric baseline",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Latency vs Throughput is used for: Real-time robotics vs batch video analytics.",
    "example": "Real-time robotics vs batch video analytics",
    "examTrap": "Huge batches raise throughput and latency",
    "keyTakeaway": "Latency vs Throughput: Latency = ms per request; Throughput = FPS total",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q152",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-execution"
    ],
    "topic": "OpenVINO",
    "subtopic": "Execution",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenVINO workflow, why or when is **AsyncInferQueue** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Top accuracy on structured tabular data",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      },
      {
        "id": "opt-02",
        "text": "Reduces variance of unstable base trees",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      },
      {
        "id": "opt-03",
        "text": "Saturates CPU/GPU and boosts FPS",
        "explanation": "Correct practical application of AsyncInferQueue."
      },
      {
        "id": "opt-04",
        "text": "Avoids retraining per HTTP request",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-05",
        "text": "Combines usability with C++/GPU speed",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, AsyncInferQueue is used for: Saturates CPU/GPU and boosts FPS.",
    "example": "Saturates CPU/GPU and boosts FPS",
    "examTrap": "Prefer over blocking loop for video streams",
    "keyTakeaway": "AsyncInferQueue: Runs multiple async inference requests concurrently",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q153",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-serialization"
    ],
    "topic": "Flask",
    "subtopic": "Serialization",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Flask workflow, why or when is **joblib / pickle** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Forces redundancy and cuts overfitting",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-02",
        "text": "Evaluates continuous regression models",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-03",
        "text": "Avoids retraining per HTTP request",
        "explanation": "Correct practical application of joblib / pickle."
      },
      {
        "id": "opt-04",
        "text": "Cuts intermediate memory reads/writes",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-05",
        "text": "Universal function approximator",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, joblib / pickle is used for: Avoids retraining per HTTP request.",
    "example": "Avoids retraining per HTTP request",
    "examTrap": "Never unpickle untrusted external files",
    "keyTakeaway": "joblib / pickle: Saves trained models to disk for single startup load",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q154",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-production"
    ],
    "topic": "Flask",
    "subtopic": "Production",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Flask workflow, why or when is **Gunicorn WSGI** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Filters trivial frequent-item coincidences",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-02",
        "text": "Top accuracy on structured tabular data",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      },
      {
        "id": "opt-03",
        "text": "Resets memory cleanly on context change",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-04",
        "text": "Prevents overfitting hyperparameters to test score",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-05",
        "text": "Deploy behind Nginx reverse proxy",
        "explanation": "Correct practical application of Gunicorn WSGI."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Gunicorn WSGI is used for: Deploy behind Nginx reverse proxy.",
    "example": "Deploy behind Nginx reverse proxy",
    "examTrap": "app.run(debug=True) is dev-only",
    "keyTakeaway": "Gunicorn WSGI: Production HTTP server handling concurrent Flask workers",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q155",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-ops"
    ],
    "topic": "Flask",
    "subtopic": "Ops",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Flask workflow, why or when is **Load Balancing & Monitoring** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Combines usability with C++/GPU speed",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-02",
        "text": "Prevents overfitting hyperparameters to test score",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-03",
        "text": "Standard classification NN loss",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-04",
        "text": "Keeps product of likelihoods non-zero in text ML",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-05",
        "text": "Ensures uptime and catches silent degradation",
        "explanation": "Correct practical application of Load Balancing & Monitoring."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Load Balancing & Monitoring is used for: Ensures uptime and catches silent degradation.",
    "example": "Ensures uptime and catches silent degradation",
    "examTrap": "Monitor predictions, not just HTTP 200",
    "keyTakeaway": "Load Balancing & Monitoring: Spreads requests across replicas and tracks drift/latency",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q156",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-scikit-learn"
    ],
    "topic": "Frameworks",
    "subtopic": "Scikit-learn",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Frameworks workflow, why or when is **Estimator API** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Heuristic for selecting optimal K",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-02",
        "text": "Filters trivial frequent-item coincidences",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      },
      {
        "id": "opt-03",
        "text": "Prunes rare noisy itemsets first",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-04",
        "text": "Blocks long-range learning in vanilla RNNs",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-05",
        "text": "Swaps models seamlessly in Pipelines",
        "explanation": "Correct practical application of Estimator API."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Estimator API is used for: Swaps models seamlessly in Pipelines.",
    "example": "Swaps models seamlessly in Pipelines",
    "examTrap": "Call fit() only on training data",
    "keyTakeaway": "Estimator API: Uniform fit(), predict(), transform() interface",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q157",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-tensorflow"
    ],
    "topic": "Frameworks",
    "subtopic": "TensorFlow",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Frameworks workflow, why or when is **Eager vs @tf.function** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Blocks long-range learning in vanilla RNNs",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-02",
        "text": "Prunes rare noisy itemsets first",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-03",
        "text": "Avoids false ordinal ranking on nominal features",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-04",
        "text": "Combines usability with C++/GPU speed",
        "explanation": "Correct practical application of Eager vs @tf.function."
      },
      {
        "id": "opt-05",
        "text": "Evaluates continuous regression models",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Eager vs @tf.function is used for: Combines usability with C++/GPU speed.",
    "example": "Combines usability with C++/GPU speed",
    "examTrap": "Avoid Python side-effects in traced code",
    "keyTakeaway": "Eager vs @tf.function: Eager aids debugging; @tf.function compiles fast graphs",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q158",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-keras"
    ],
    "topic": "Frameworks",
    "subtopic": "Keras",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Frameworks workflow, why or when is **compile() & fit()** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prevents overfitting hyperparameters to test score",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-02",
        "text": "Builds CNNs/LSTMs in minimal code",
        "explanation": "Correct practical application of compile() & fit()."
      },
      {
        "id": "opt-03",
        "text": "Evaluates continuous regression models",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-04",
        "text": "Forces redundancy and cuts overfitting",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-05",
        "text": "Slashes parameter count vs dense layers",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, compile() & fit() is used for: Builds CNNs/LSTMs in minimal code.",
    "example": "Builds CNNs/LSTMs in minimal code",
    "examTrap": "Match final activation with loss function",
    "keyTakeaway": "compile() & fit(): Configures optimizer/loss/metrics and trains model",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q159",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-pipeline"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "Pipeline",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common ML Fundamentals misconception: 'Never tune directly on held-out test set'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-02",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Correctly clarifies the rule: Never tune directly on held-out test set"
      },
      {
        "id": "opt-03",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-04",
        "text": "Runs multiple async inference requests concurrently",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      },
      {
        "id": "opt-05",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Train / Val / Test Split: Splits data into train (fit), val (tune), and test (unbiased eval) Avoid the trap: Never tune directly on held-out test set.",
    "example": "Prevents overfitting hyperparameters to test score",
    "examTrap": "Never tune directly on held-out test set",
    "keyTakeaway": "Train / Val / Test Split: Splits data into train (fit), val (tune), and test (unbiased eval)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q160",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-cv"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "CV",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common ML Fundamentals misconception: 'Use StratifiedKFold for imbalanced classes'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-02",
        "text": "Trains k times across k folds so each sample validates once",
        "explanation": "Correctly clarifies the rule: Use StratifiedKFold for imbalanced classes"
      },
      {
        "id": "opt-03",
        "text": "Sequential trees fit negative loss gradients (residuals)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      },
      {
        "id": "opt-04",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-05",
        "text": "Downsamples feature map taking max in local window",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on K-Fold Cross-Validation: Trains k times across k folds so each sample validates once Avoid the trap: Use StratifiedKFold for imbalanced classes.",
    "example": "Reliable evaluation on small datasets",
    "examTrap": "Use StratifiedKFold for imbalanced classes",
    "keyTakeaway": "K-Fold Cross-Validation: Trains k times across k folds so each sample validates once",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q161",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-encoding"
    ],
    "topic": "Feature Engineering",
    "subtopic": "Encoding",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Feature Engineering misconception: 'Avoid integer LabelEncoding for linear inputs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-02",
        "text": "Fraction of transactions containing A and B",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-03",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-04",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Correctly clarifies the rule: Avoid integer LabelEncoding for linear inputs"
      },
      {
        "id": "opt-05",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on One-Hot Encoding: Creates binary 0/1 columns per category Avoid the trap: Avoid integer LabelEncoding for linear inputs.",
    "example": "Avoids false ordinal ranking on nominal features",
    "examTrap": "Avoid integer LabelEncoding for linear inputs",
    "keyTakeaway": "One-Hot Encoding: Creates binary 0/1 columns per category",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q162",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-scaling"
    ],
    "topic": "Feature Engineering",
    "subtopic": "Scaling",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Feature Engineering misconception: 'Tree models are scale-invariant'?",
    "options": [
      {
        "id": "opt-01",
        "text": "StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1]",
        "explanation": "Correctly clarifies the rule: Tree models are scale-invariant"
      },
      {
        "id": "opt-02",
        "text": "Picks random feature subset per split to decorrelate trees",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-03",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-04",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-05",
        "text": "Downsamples feature map taking max in local window",
        "explanation": "Incorrect. Refers to 'Max Pooling' (Deep Learning): Reduces compute, adds slight invariance."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on StandardScaler vs MinMaxScaler: StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1] Avoid the trap: Tree models are scale-invariant.",
    "example": "Needed for KNN, SVM, PCA, NN, Logistic",
    "examTrap": "Tree models are scale-invariant",
    "keyTakeaway": "StandardScaler vs MinMaxScaler: StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1]",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q163",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-paradigms"
    ],
    "topic": "ML Fundamentals",
    "subtopic": "Paradigms",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common ML Fundamentals misconception: 'No static labeled target per input sample'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Agent maximizes cumulative reward via environment actions",
        "explanation": "Correctly clarifies the rule: No static labeled target per input sample"
      },
      {
        "id": "opt-02",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-03",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-04",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-05",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Reinforcement Learning: Agent maximizes cumulative reward via environment actions Avoid the trap: No static labeled target per input sample.",
    "example": "Robotics, games, and dynamic scheduling",
    "examTrap": "No static labeled target per input sample",
    "keyTakeaway": "Reinforcement Learning: Agent maximizes cumulative reward via environment actions",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q164",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-confusion-matrix"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Confusion Matrix",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common ML Evaluation misconception: 'Raw accuracy misleads on imbalanced classes'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-02",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-03",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-04",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-05",
        "text": "2x2 table of True/False Positives and Negatives",
        "explanation": "Correctly clarifies the rule: Raw accuracy misleads on imbalanced classes"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on TP, TN, FP, FN: 2x2 table of True/False Positives and Negatives Avoid the trap: Raw accuracy misleads on imbalanced classes.",
    "example": "Derives Precision, Recall, F1, Accuracy",
    "examTrap": "Raw accuracy misleads on imbalanced classes",
    "keyTakeaway": "TP, TN, FP, FN: 2x2 table of True/False Positives and Negatives",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q165",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-metrics"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Metrics",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common ML Evaluation misconception: 'Match metric to business error cost'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fraction of transactions containing A and B",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-02",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Correctly clarifies the rule: Match metric to business error cost"
      },
      {
        "id": "opt-03",
        "text": "Same small kernel slides across all image positions",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-04",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-05",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Precision vs Recall: Precision = TP/(TP+FP); Recall = TP/(TP+FN) Avoid the trap: Match metric to business error cost.",
    "example": "Prioritize Recall for disease; Precision for spam",
    "examTrap": "Match metric to business error cost",
    "keyTakeaway": "Precision vs Recall: Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q166",
    "subjectId": "ml",
    "moduleId": "ml-m1",
    "topicIds": [
      "ml-m1"
    ],
    "subtopicIds": [
      "ml-m1-regression"
    ],
    "topic": "ML Evaluation",
    "subtopic": "Regression",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common ML Evaluation misconception: 'MSE/RMSE penalize large outliers heavily'?",
    "options": [
      {
        "id": "opt-01",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Correctly clarifies the rule: MSE/RMSE penalize large outliers heavily"
      },
      {
        "id": "opt-02",
        "text": "StandardScaler: mean=0, std=1; MinMaxScaler: [0, 1]",
        "explanation": "Incorrect. Refers to 'StandardScaler vs MinMaxScaler' (Feature Engineering): Needed for KNN, SVM, PCA, NN, Logistic."
      },
      {
        "id": "opt-03",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-04",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-05",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on MAE, MSE, RMSE & R^2: MAE avg abs err; MSE squared; RMSE original units; R^2 var explained Avoid the trap: MSE/RMSE penalize large outliers heavily.",
    "example": "Evaluates continuous regression models",
    "examTrap": "MSE/RMSE penalize large outliers heavily",
    "keyTakeaway": "MAE, MSE, RMSE & R^2: MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 1-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q167",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-linear"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Linear",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Supervised Learning misconception: 'Sensitive to outliers and non-linearity'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-02",
        "text": "Agent maximizes cumulative reward via environment actions",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-03",
        "text": "Uniform fit(), predict(), transform() interface",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-04",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      },
      {
        "id": "opt-05",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Correctly clarifies the rule: Sensitive to outliers and non-linearity"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on OLS Linear Regression: Minimizes sum of squared residuals with linear hyperplane Avoid the trap: Sensitive to outliers and non-linearity.",
    "example": "Fast interpretable regression baseline",
    "examTrap": "Sensitive to outliers and non-linearity",
    "keyTakeaway": "OLS Linear Regression: Minimizes sum of squared residuals with linear hyperplane",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q168",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-regularization"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Regularization",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Supervised Learning misconception: 'Always scale features before penalizing'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Runs multiple async inference requests concurrently",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      },
      {
        "id": "opt-02",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-03",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-04",
        "text": "L1 drives some weights to 0; L2 shrinks smoothly",
        "explanation": "Correctly clarifies the rule: Always scale features before penalizing"
      },
      {
        "id": "opt-05",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on L1 (Lasso) vs L2 (Ridge): L1 drives some weights to 0; L2 shrinks smoothly Avoid the trap: Always scale features before penalizing.",
    "example": "Prevents overfitting; L1 selects features",
    "examTrap": "Always scale features before penalizing",
    "keyTakeaway": "L1 (Lasso) vs L2 (Ridge): L1 drives some weights to 0; L2 shrinks smoothly",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q169",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-logistic"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Logistic",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Supervised Learning misconception: 'Threshold 0.5 is tunable for imbalance'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-02",
        "text": "Measures cohesion vs separation (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-03",
        "text": "Maps logit z to (0, 1): 1 / (1 + e^-z)",
        "explanation": "Correctly clarifies the rule: Threshold 0.5 is tunable for imbalance"
      },
      {
        "id": "opt-04",
        "text": "Dense layers of weighted sums + bias + nonlinear activation",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      },
      {
        "id": "opt-05",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Sigmoid Function: Maps logit z to (0, 1): 1 / (1 + e^-z) Avoid the trap: Threshold 0.5 is tunable for imbalance.",
    "example": "Outputs binary class probabilities",
    "examTrap": "Threshold 0.5 is tunable for imbalance",
    "keyTakeaway": "Sigmoid Function: Maps logit z to (0, 1): 1 / (1 + e^-z)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q170",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-trees"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Trees",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Supervised Learning misconception: 'Unpruned trees overfit severely'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Uniform fit(), predict(), transform() interface",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-02",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-03",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-04",
        "text": "Restricts tree depth to prevent memorizing noise",
        "explanation": "Correctly clarifies the rule: Unpruned trees overfit severely"
      },
      {
        "id": "opt-05",
        "text": "Trains learners on bootstrap samples and averages/votes",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Pruning & max_depth: Restricts tree depth to prevent memorizing noise Avoid the trap: Unpruned trees overfit severely.",
    "example": "Balances bias-variance in Decision Trees",
    "examTrap": "Unpruned trees overfit severely",
    "keyTakeaway": "Pruning & max_depth: Restricts tree depth to prevent memorizing noise",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q171",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-naive-bayes"
    ],
    "topic": "Supervised Learning",
    "subtopic": "Naive Bayes",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Supervised Learning misconception: 'Crucial in Multinomial Naive Bayes'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Finds maximum-margin hyperplane supported by boundary points",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-02",
        "text": "Adds 1 to counts to prevent zero prob for unseen words",
        "explanation": "Correctly clarifies the rule: Crucial in Multinomial Naive Bayes"
      },
      {
        "id": "opt-03",
        "text": "Restricts tree depth to prevent memorizing noise",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-04",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-05",
        "text": "Sequential trees fit negative loss gradients (residuals)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Laplace Smoothing: Adds 1 to counts to prevent zero prob for unseen words Avoid the trap: Crucial in Multinomial Naive Bayes.",
    "example": "Keeps product of likelihoods non-zero in text ML",
    "examTrap": "Crucial in Multinomial Naive Bayes",
    "keyTakeaway": "Laplace Smoothing: Adds 1 to counts to prevent zero prob for unseen words",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q172",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-svm"
    ],
    "topic": "Supervised Learning",
    "subtopic": "SVM",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Supervised Learning misconception: 'Sensitive to scaling and large-n runtime'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-02",
        "text": "Runs multiple async inference requests concurrently",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      },
      {
        "id": "opt-03",
        "text": "Finds maximum-margin hyperplane supported by boundary points",
        "explanation": "Correctly clarifies the rule: Sensitive to scaling and large-n runtime"
      },
      {
        "id": "opt-04",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-05",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Support Vector Machine: Finds maximum-margin hyperplane supported by boundary points Avoid the trap: Sensitive to scaling and large-n runtime.",
    "example": "Strong in high dimensions with RBF kernel",
    "examTrap": "Sensitive to scaling and large-n runtime",
    "keyTakeaway": "Support Vector Machine: Finds maximum-margin hyperplane supported by boundary points",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q173",
    "subjectId": "ml",
    "moduleId": "ml-m2",
    "topicIds": [
      "ml-m2"
    ],
    "subtopicIds": [
      "ml-m2-knn"
    ],
    "topic": "Supervised Learning",
    "subtopic": "KNN",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Supervised Learning misconception: 'Slow inference and curse of dimensionality'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-02",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-03",
        "text": "Runs multiple async inference requests concurrently",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      },
      {
        "id": "opt-04",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-05",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Correctly clarifies the rule: Slow inference and curse of dimensionality"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on K-Nearest Neighbors: Lazy learner predicting from k closest training samples Avoid the trap: Slow inference and curse of dimensionality.",
    "example": "Simple non-parametric baseline",
    "examTrap": "Slow inference and curse of dimensionality",
    "keyTakeaway": "K-Nearest Neighbors: Lazy learner predicting from k closest training samples",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 3-4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q174",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-k-means"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "K-Means",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Unsupervised Learning misconception: 'WCSS drops to 0 when K = n'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Agent maximizes cumulative reward via environment actions",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-02",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-03",
        "text": "Uniform fit(), predict(), transform() interface",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-04",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Correctly clarifies the rule: WCSS drops to 0 when K = n"
      },
      {
        "id": "opt-05",
        "text": "Trains k times across k folds so each sample validates once",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Elbow Method & WCSS: Plots inertia vs K to pick diminishing-return bend Avoid the trap: WCSS drops to 0 when K = n.",
    "example": "Heuristic for selecting optimal K",
    "examTrap": "WCSS drops to 0 when K = n",
    "keyTakeaway": "Elbow Method & WCSS: Plots inertia vs K to pick diminishing-return bend",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q175",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-clustering"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Clustering",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Unsupervised Learning misconception: 'Negative implies possible misassignment'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-02",
        "text": "Unified entry point discovering devices and compiling models",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-03",
        "text": "Measures cohesion vs separation (-1 to +1)",
        "explanation": "Correctly clarifies the rule: Negative implies possible misassignment"
      },
      {
        "id": "opt-04",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-05",
        "text": "Agent maximizes cumulative reward via environment actions",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Silhouette Score: Measures cohesion vs separation (-1 to +1) Avoid the trap: Negative implies possible misassignment.",
    "example": "Higher means tighter, better-separated clusters",
    "examTrap": "Negative implies possible misassignment",
    "keyTakeaway": "Silhouette Score: Measures cohesion vs separation (-1 to +1)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q176",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-rules"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Rules",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Unsupervised Learning misconception: 'Lift = 1 means independence'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-02",
        "text": "Dense layers of weighted sums + bias + nonlinear activation",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      },
      {
        "id": "opt-03",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-04",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-05",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Correctly clarifies the rule: Lift = 1 means independence"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Lift Metric: Confidence(A->B) / Support(B); >1 means positive link Avoid the trap: Lift = 1 means independence.",
    "example": "Filters trivial frequent-item coincidences",
    "examTrap": "Lift = 1 means independence",
    "keyTakeaway": "Lift Metric: Confidence(A->B) / Support(B); >1 means positive link",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q177",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-rules"
    ],
    "topic": "Unsupervised Learning",
    "subtopic": "Rules",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Unsupervised Learning misconception: 'High support alone != predictive power'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-02",
        "text": "Fraction of transactions containing A and B",
        "explanation": "Correctly clarifies the rule: High support alone != predictive power"
      },
      {
        "id": "opt-03",
        "text": "Restricts tree depth to prevent memorizing noise",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-04",
        "text": "Adds 1 to counts to prevent zero prob for unseen words",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-05",
        "text": "Same small kernel slides across all image positions",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Support Metric: Fraction of transactions containing A and B Avoid the trap: High support alone != predictive power.",
    "example": "Prunes rare noisy itemsets first",
    "examTrap": "High support alone != predictive power",
    "keyTakeaway": "Support Metric: Fraction of transactions containing A and B",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q178",
    "subjectId": "ml",
    "moduleId": "ml-m3",
    "topicIds": [
      "ml-m3"
    ],
    "subtopicIds": [
      "ml-m3-pca"
    ],
    "topic": "Dimensionality Reduction",
    "subtopic": "PCA",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Dimensionality Reduction misconception: 'Components lose direct feature interpretability'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-02",
        "text": "Adds 1 to counts to prevent zero prob for unseen words",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-03",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-04",
        "text": "Fraction of total variance kept per component",
        "explanation": "Correctly clarifies the rule: Components lose direct feature interpretability"
      },
      {
        "id": "opt-05",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Explained Variance Ratio: Fraction of total variance kept per component Avoid the trap: Components lose direct feature interpretability.",
    "example": "Guides choosing k components (e.g., 95%)",
    "examTrap": "Components lose direct feature interpretability",
    "keyTakeaway": "Explained Variance Ratio: Fraction of total variance kept per component",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 5-6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q179",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-bagging"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Bagging",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Ensemble Learning misconception: 'OOB samples provide built-in validation'?",
    "options": [
      {
        "id": "opt-01",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-02",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      },
      {
        "id": "opt-03",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-04",
        "text": "Fraction of transactions containing A and B",
        "explanation": "Incorrect. Refers to 'Support Metric' (Unsupervised Learning): Prunes rare noisy itemsets first."
      },
      {
        "id": "opt-05",
        "text": "Trains learners on bootstrap samples and averages/votes",
        "explanation": "Correctly clarifies the rule: OOB samples provide built-in validation"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Bootstrap Aggregating: Trains learners on bootstrap samples and averages/votes Avoid the trap: OOB samples provide built-in validation.",
    "example": "Reduces variance of unstable base trees",
    "examTrap": "OOB samples provide built-in validation",
    "keyTakeaway": "Bootstrap Aggregating: Trains learners on bootstrap samples and averages/votes",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q180",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-random-forest"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Random Forest",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Ensemble Learning misconception: 'Adding trees rarely overfits RF'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-02",
        "text": "Picks random feature subset per split to decorrelate trees",
        "explanation": "Correctly clarifies the rule: Adding trees rarely overfits RF"
      },
      {
        "id": "opt-03",
        "text": "Agent maximizes cumulative reward via environment actions",
        "explanation": "Incorrect. Refers to 'Reinforcement Learning' (ML Fundamentals): Robotics, games, and dynamic scheduling."
      },
      {
        "id": "opt-04",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-05",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Random Feature Subsampling: Picks random feature subset per split to decorrelate trees Avoid the trap: Adding trees rarely overfits RF.",
    "example": "Stops one feature from dominating every tree",
    "examTrap": "Adding trees rarely overfits RF",
    "keyTakeaway": "Random Feature Subsampling: Picks random feature subset per split to decorrelate trees",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q181",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-boosting"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Boosting",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Ensemble Learning misconception: 'High lr/n_estimators can overfit'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Same small kernel slides across all image positions",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-02",
        "text": "Runs multiple async inference requests concurrently",
        "explanation": "Incorrect. Refers to 'AsyncInferQueue' (OpenVINO): Saturates CPU/GPU and boosts FPS."
      },
      {
        "id": "opt-03",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-04",
        "text": "Sequential trees fit negative loss gradients (residuals)",
        "explanation": "Correctly clarifies the rule: High lr/n_estimators can overfit"
      },
      {
        "id": "opt-05",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Gradient Boosting (GBDT): Sequential trees fit negative loss gradients (residuals) Avoid the trap: High lr/n_estimators can overfit.",
    "example": "Top accuracy on structured tabular data",
    "examTrap": "High lr/n_estimators can overfit",
    "keyTakeaway": "Gradient Boosting (GBDT): Sequential trees fit negative loss gradients (residuals)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q182",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-boosting"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Boosting",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Ensemble Learning misconception: 'Still requires tuning depth and lr'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Correctly clarifies the rule: Still requires tuning depth and lr"
      },
      {
        "id": "opt-02",
        "text": "Sequential trees fit negative loss gradients (residuals)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      },
      {
        "id": "opt-03",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-04",
        "text": "Same small kernel slides across all image positions",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-05",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on XGBoost: Regularized parallel gradient boosting handling sparsity Avoid the trap: Still requires tuning depth and lr.",
    "example": "Industry-standard tabular ML winner",
    "examTrap": "Still requires tuning depth and lr",
    "keyTakeaway": "XGBoost: Regularized parallel gradient boosting handling sparsity",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q183",
    "subjectId": "ml",
    "moduleId": "ml-m4",
    "topicIds": [
      "ml-m4"
    ],
    "subtopicIds": [
      "ml-m4-stacking"
    ],
    "topic": "Ensemble Learning",
    "subtopic": "Stacking",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Ensemble Learning misconception: 'Use out-of-fold preds to avoid leakage'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Feeds out-of-fold base model predictions to a meta-learner",
        "explanation": "Correctly clarifies the rule: Use out-of-fold preds to avoid leakage"
      },
      {
        "id": "opt-02",
        "text": "Trains k times across k folds so each sample validates once",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      },
      {
        "id": "opt-03",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-04",
        "text": "2x2 table of True/False Positives and Negatives",
        "explanation": "Incorrect. Refers to 'TP, TN, FP, FN' (ML Evaluation): Derives Precision, Recall, F1, Accuracy."
      },
      {
        "id": "opt-05",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Stacking: Feeds out-of-fold base model predictions to a meta-learner Avoid the trap: Use out-of-fold preds to avoid leakage.",
    "example": "Combines diverse model families",
    "examTrap": "Use out-of-fold preds to avoid leakage",
    "keyTakeaway": "Stacking: Feeds out-of-fold base model predictions to a meta-learner",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 7"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q184",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-nn-basics"
    ],
    "topic": "Deep Learning",
    "subtopic": "NN Basics",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: 'Without nonlinearity, deep stacks stay linear'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maps logit z to (0, 1): 1 / (1 + e^-z)",
        "explanation": "Incorrect. Refers to 'Sigmoid Function' (Supervised Learning): Outputs binary class probabilities."
      },
      {
        "id": "opt-02",
        "text": "Dense layers of weighted sums + bias + nonlinear activation",
        "explanation": "Correctly clarifies the rule: Without nonlinearity, deep stacks stay linear"
      },
      {
        "id": "opt-03",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-04",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-05",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Perceptron & MLP: Dense layers of weighted sums + bias + nonlinear activation Avoid the trap: Without nonlinearity, deep stacks stay linear.",
    "example": "Universal function approximator",
    "examTrap": "Without nonlinearity, deep stacks stay linear",
    "keyTakeaway": "Perceptron & MLP: Dense layers of weighted sums + bias + nonlinear activation",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q185",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: 'Needs differentiable activations and loss'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-02",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      },
      {
        "id": "opt-03",
        "text": "Feeds out-of-fold base model predictions to a meta-learner",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-04",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-05",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Correctly clarifies the rule: Needs differentiable activations and loss"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Backpropagation: Chain rule computing exact loss gradients wrt every weight Avoid the trap: Needs differentiable activations and loss.",
    "example": "Feeds gradients to SGD/Adam optimizers",
    "examTrap": "Needs differentiable activations and loss",
    "keyTakeaway": "Backpropagation: Chain rule computing exact loss gradients wrt every weight",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q186",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: 'LR scheduling still aids generalization'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-02",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Incorrect. Refers to 'AUTO Device Plugin' (OpenVINO): Portable cross-hardware deployment."
      },
      {
        "id": "opt-03",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-04",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-05",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Correctly clarifies the rule: LR scheduling still aids generalization"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Adam Optimizer: Combines momentum and RMSProp adaptive scaling Avoid the trap: LR scheduling still aids generalization.",
    "example": "Fast default optimizer for DL",
    "examTrap": "LR scheduling still aids generalization",
    "keyTakeaway": "Adam Optimizer: Combines momentum and RMSProp adaptive scaling",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q187",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-training"
    ],
    "topic": "Deep Learning",
    "subtopic": "Training",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: 'Steps/epoch = ceil(N / batch_size)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "L1 drives some weights to 0; L2 shrinks smoothly",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      },
      {
        "id": "opt-02",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Correctly clarifies the rule: Steps/epoch = ceil(N / batch_size)"
      },
      {
        "id": "opt-03",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      },
      {
        "id": "opt-04",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-05",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Epoch vs Batch Size: Batch = samples per update; Epoch = full pass over train set Avoid the trap: Steps/epoch = ceil(N / batch_size).",
    "example": "Controls VRAM use and gradient noise",
    "examTrap": "Steps/epoch = ceil(N / batch_size)",
    "keyTakeaway": "Epoch vs Batch Size: Batch = samples per update; Epoch = full pass over train set",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q188",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-regularization"
    ],
    "topic": "Deep Learning",
    "subtopic": "Regularization",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: 'Automatically disabled during inference'?",
    "options": [
      {
        "id": "opt-01",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-02",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-03",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Incorrect. Refers to 'Latency vs Throughput' (OpenVINO): Real-time robotics vs batch video analytics."
      },
      {
        "id": "opt-04",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Correctly clarifies the rule: Automatically disabled during inference"
      },
      {
        "id": "opt-05",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Dropout: Randomly zeroes activations during training only Avoid the trap: Automatically disabled during inference.",
    "example": "Forces redundancy and cuts overfitting",
    "examTrap": "Automatically disabled during inference",
    "keyTakeaway": "Dropout: Randomly zeroes activations during training only",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q189",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-loss"
    ],
    "topic": "Deep Learning",
    "subtopic": "Loss",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: 'Use MSE/MAE for regression, not CE'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-02",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-03",
        "text": "Trains learners on bootstrap samples and averages/votes",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      },
      {
        "id": "opt-04",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-05",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Correctly clarifies the rule: Use MSE/MAE for regression, not CE"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Cross-Entropy Loss: Measures divergence between predicted probs and true labels Avoid the trap: Use MSE/MAE for regression, not CE.",
    "example": "Standard classification NN loss",
    "examTrap": "Use MSE/MAE for regression, not CE",
    "keyTakeaway": "Cross-Entropy Loss: Measures divergence between predicted probs and true labels",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q190",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-cnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "CNN",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: 'Has zero trainable parameters'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      },
      {
        "id": "opt-02",
        "text": "Finds maximum-margin hyperplane supported by boundary points",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      },
      {
        "id": "opt-03",
        "text": "Downsamples feature map taking max in local window",
        "explanation": "Correctly clarifies the rule: Has zero trainable parameters"
      },
      {
        "id": "opt-04",
        "text": "Plots inertia vs K to pick diminishing-return bend",
        "explanation": "Incorrect. Refers to 'Elbow Method & WCSS' (Unsupervised Learning): Heuristic for selecting optimal K."
      },
      {
        "id": "opt-05",
        "text": "Picks random feature subset per split to decorrelate trees",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Max Pooling: Downsamples feature map taking max in local window Avoid the trap: Has zero trainable parameters.",
    "example": "Reduces compute, adds slight invariance",
    "examTrap": "Has zero trainable parameters",
    "keyTakeaway": "Max Pooling: Downsamples feature map taking max in local window",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q191",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-cnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "CNN",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: 'Detects local edges/textures anywhere'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Same small kernel slides across all image positions",
        "explanation": "Correctly clarifies the rule: Detects local edges/textures anywhere"
      },
      {
        "id": "opt-02",
        "text": "Lazy learner predicting from k closest training samples",
        "explanation": "Incorrect. Refers to 'K-Nearest Neighbors' (Supervised Learning): Simple non-parametric baseline."
      },
      {
        "id": "opt-03",
        "text": "Measures cohesion vs separation (-1 to +1)",
        "explanation": "Incorrect. Refers to 'Silhouette Score' (Unsupervised Learning): Higher means tighter, better-separated clusters."
      },
      {
        "id": "opt-04",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Incorrect. Refers to 'Gunicorn WSGI' (Flask): Deploy behind Nginx reverse proxy."
      },
      {
        "id": "opt-05",
        "text": "L1 drives some weights to 0; L2 shrinks smoothly",
        "explanation": "Incorrect. Refers to 'L1 (Lasso) vs L2 (Ridge)' (Supervised Learning): Prevents overfitting; L1 selects features."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Weight Sharing: Same small kernel slides across all image positions Avoid the trap: Detects local edges/textures anywhere.",
    "example": "Slashes parameter count vs dense layers",
    "examTrap": "Detects local edges/textures anywhere",
    "keyTakeaway": "Weight Sharing: Same small kernel slides across all image positions",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q192",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-rnn"
    ],
    "topic": "Deep Learning",
    "subtopic": "RNN",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: 'Solved via LSTM/GRU gates & ReLU'?",
    "options": [
      {
        "id": "opt-01",
        "text": "MAE avg abs err; MSE squared; RMSE original units; R^2 var explained",
        "explanation": "Incorrect. Refers to 'MAE, MSE, RMSE & R^2' (ML Evaluation): Evaluates continuous regression models."
      },
      {
        "id": "opt-02",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Correctly clarifies the rule: Solved via LSTM/GRU gates & ReLU"
      },
      {
        "id": "opt-03",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-04",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      },
      {
        "id": "opt-05",
        "text": "Measures divergence between predicted probs and true labels",
        "explanation": "Incorrect. Refers to 'Cross-Entropy Loss' (Deep Learning): Standard classification NN loss."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Vanishing Gradients: Gradients shrink exponentially over many time steps Avoid the trap: Solved via LSTM/GRU gates & ReLU.",
    "example": "Blocks long-range learning in vanilla RNNs",
    "examTrap": "Solved via LSTM/GRU gates & ReLU",
    "keyTakeaway": "Vanishing Gradients: Gradients shrink exponentially over many time steps",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q193",
    "subjectId": "ml",
    "moduleId": "ml-m5",
    "topicIds": [
      "ml-m5"
    ],
    "subtopicIds": [
      "ml-m5-lstm"
    ],
    "topic": "Deep Learning",
    "subtopic": "LSTM",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Deep Learning misconception: '0 forgets; 1 retains'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Chain rule computing exact loss gradients wrt every weight",
        "explanation": "Incorrect. Refers to 'Backpropagation' (Deep Learning): Feeds gradients to SGD/Adam optimizers."
      },
      {
        "id": "opt-02",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-03",
        "text": "Feeds out-of-fold base model predictions to a meta-learner",
        "explanation": "Incorrect. Refers to 'Stacking' (Ensemble Learning): Combines diverse model families."
      },
      {
        "id": "opt-04",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-05",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Correctly clarifies the rule: 0 forgets; 1 retains"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on LSTM Forget Gate: Sigmoid gate deciding how much past cell state to keep Avoid the trap: 0 forgets; 1 retains.",
    "example": "Resets memory cleanly on context change",
    "examTrap": "0 forgets; 1 retains",
    "keyTakeaway": "LSTM Forget Gate: Sigmoid gate deciding how much past cell state to keep",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 8-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q194",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-runtime"
    ],
    "topic": "OpenVINO",
    "subtopic": "Runtime",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenVINO misconception: 'Replaces legacy IECore from OpenVINO 1.x'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Trains learners on bootstrap samples and averages/votes",
        "explanation": "Incorrect. Refers to 'Bootstrap Aggregating' (Ensemble Learning): Reduces variance of unstable base trees."
      },
      {
        "id": "opt-02",
        "text": "Unified entry point discovering devices and compiling models",
        "explanation": "Correctly clarifies the rule: Replaces legacy IECore from OpenVINO 1.x"
      },
      {
        "id": "opt-03",
        "text": "Picks random feature subset per split to decorrelate trees",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-04",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-05",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Incorrect. Refers to 'joblib / pickle' (Flask): Avoids retraining per HTTP request."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on ov.Core: Unified entry point discovering devices and compiling models Avoid the trap: Replaces legacy IECore from OpenVINO 1.x.",
    "example": "core.compile_model(model, 'CPU'/'GPU'/'AUTO')",
    "examTrap": "Replaces legacy IECore from OpenVINO 1.x",
    "keyTakeaway": "ov.Core: Unified entry point discovering devices and compiling models",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q195",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-plugin"
    ],
    "topic": "OpenVINO",
    "subtopic": "Plugin",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenVINO misconception: 'Latency/throughput hints guide selection'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Unified entry point discovering devices and compiling models",
        "explanation": "Incorrect. Refers to 'ov.Core' (OpenVINO): core.compile_model(model, 'CPU'/'GPU'/'AUTO')."
      },
      {
        "id": "opt-02",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-03",
        "text": "Uniform fit(), predict(), transform() interface",
        "explanation": "Incorrect. Refers to 'Estimator API' (Frameworks): Swaps models seamlessly in Pipelines."
      },
      {
        "id": "opt-04",
        "text": "Selects best available device automatically (CPU/GPU/NPU)",
        "explanation": "Correctly clarifies the rule: Latency/throughput hints guide selection"
      },
      {
        "id": "opt-05",
        "text": "Confidence(A->B) / Support(B); >1 means positive link",
        "explanation": "Incorrect. Refers to 'Lift Metric' (Unsupervised Learning): Filters trivial frequent-item coincidences."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on AUTO Device Plugin: Selects best available device automatically (CPU/GPU/NPU) Avoid the trap: Latency/throughput hints guide selection.",
    "example": "Portable cross-hardware deployment",
    "examTrap": "Latency/throughput hints guide selection",
    "keyTakeaway": "AUTO Device Plugin: Selects best available device automatically (CPU/GPU/NPU)",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q196",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-optimization"
    ],
    "topic": "OpenVINO",
    "subtopic": "Optimization",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenVINO misconception: 'Applied automatically in OpenVINO graph opt'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Correctly clarifies the rule: Applied automatically in OpenVINO graph opt"
      },
      {
        "id": "opt-02",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-03",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      },
      {
        "id": "opt-04",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-05",
        "text": "Finds maximum-margin hyperplane supported by boundary points",
        "explanation": "Incorrect. Refers to 'Support Vector Machine' (Supervised Learning): Strong in high dimensions with RBF kernel."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Layer Fusion: Merges Conv+BN+ReLU into one optimized kernel Avoid the trap: Applied automatically in OpenVINO graph opt.",
    "example": "Cuts intermediate memory reads/writes",
    "examTrap": "Applied automatically in OpenVINO graph opt",
    "keyTakeaway": "Layer Fusion: Merges Conv+BN+ReLU into one optimized kernel",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q197",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-metrics"
    ],
    "topic": "OpenVINO",
    "subtopic": "Metrics",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenVINO misconception: 'Huge batches raise throughput and latency'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-02",
        "text": "Latency = ms per request; Throughput = FPS total",
        "explanation": "Correctly clarifies the rule: Huge batches raise throughput and latency"
      },
      {
        "id": "opt-03",
        "text": "Adds 1 to counts to prevent zero prob for unseen words",
        "explanation": "Incorrect. Refers to 'Laplace Smoothing' (Supervised Learning): Keeps product of likelihoods non-zero in text ML."
      },
      {
        "id": "opt-04",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Incorrect. Refers to 'Eager vs @tf.function' (Frameworks): Combines usability with C++/GPU speed."
      },
      {
        "id": "opt-05",
        "text": "Sequential trees fit negative loss gradients (residuals)",
        "explanation": "Incorrect. Refers to 'Gradient Boosting (GBDT)' (Ensemble Learning): Top accuracy on structured tabular data."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Latency vs Throughput: Latency = ms per request; Throughput = FPS total Avoid the trap: Huge batches raise throughput and latency.",
    "example": "Real-time robotics vs batch video analytics",
    "examTrap": "Huge batches raise throughput and latency",
    "keyTakeaway": "Latency vs Throughput: Latency = ms per request; Throughput = FPS total",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q198",
    "subjectId": "ml",
    "moduleId": "ml-m6",
    "topicIds": [
      "ml-m6"
    ],
    "subtopicIds": [
      "ml-m6-execution"
    ],
    "topic": "OpenVINO",
    "subtopic": "Execution",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenVINO misconception: 'Prefer over blocking loop for video streams'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Restricts tree depth to prevent memorizing noise",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-02",
        "text": "Gradients shrink exponentially over many time steps",
        "explanation": "Incorrect. Refers to 'Vanishing Gradients' (Deep Learning): Blocks long-range learning in vanilla RNNs."
      },
      {
        "id": "opt-03",
        "text": "Runs multiple async inference requests concurrently",
        "explanation": "Correctly clarifies the rule: Prefer over blocking loop for video streams"
      },
      {
        "id": "opt-04",
        "text": "Creates binary 0/1 columns per category",
        "explanation": "Incorrect. Refers to 'One-Hot Encoding' (Feature Engineering): Avoids false ordinal ranking on nominal features."
      },
      {
        "id": "opt-05",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Incorrect. Refers to 'compile() & fit()' (Frameworks): Builds CNNs/LSTMs in minimal code."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on AsyncInferQueue: Runs multiple async inference requests concurrently Avoid the trap: Prefer over blocking loop for video streams.",
    "example": "Saturates CPU/GPU and boosts FPS",
    "examTrap": "Prefer over blocking loop for video streams",
    "keyTakeaway": "AsyncInferQueue: Runs multiple async inference requests concurrently",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 10"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q199",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-serialization"
    ],
    "topic": "Flask",
    "subtopic": "Serialization",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Flask misconception: 'Never unpickle untrusted external files'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Saves trained models to disk for single startup load",
        "explanation": "Correctly clarifies the rule: Never unpickle untrusted external files"
      },
      {
        "id": "opt-02",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      },
      {
        "id": "opt-03",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-04",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-05",
        "text": "Regularized parallel gradient boosting handling sparsity",
        "explanation": "Incorrect. Refers to 'XGBoost' (Ensemble Learning): Industry-standard tabular ML winner."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on joblib / pickle: Saves trained models to disk for single startup load Avoid the trap: Never unpickle untrusted external files.",
    "example": "Avoids retraining per HTTP request",
    "examTrap": "Never unpickle untrusted external files",
    "keyTakeaway": "joblib / pickle: Saves trained models to disk for single startup load",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q200",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-production"
    ],
    "topic": "Flask",
    "subtopic": "Production",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Flask misconception: 'app.run(debug=True) is dev-only'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-02",
        "text": "Dense layers of weighted sums + bias + nonlinear activation",
        "explanation": "Incorrect. Refers to 'Perceptron & MLP' (Deep Learning): Universal function approximator."
      },
      {
        "id": "opt-03",
        "text": "Production HTTP server handling concurrent Flask workers",
        "explanation": "Correctly clarifies the rule: app.run(debug=True) is dev-only"
      },
      {
        "id": "opt-04",
        "text": "Same small kernel slides across all image positions",
        "explanation": "Incorrect. Refers to 'Weight Sharing' (Deep Learning): Slashes parameter count vs dense layers."
      },
      {
        "id": "opt-05",
        "text": "Restricts tree depth to prevent memorizing noise",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Gunicorn WSGI: Production HTTP server handling concurrent Flask workers Avoid the trap: app.run(debug=True) is dev-only.",
    "example": "Deploy behind Nginx reverse proxy",
    "examTrap": "app.run(debug=True) is dev-only",
    "keyTakeaway": "Gunicorn WSGI: Production HTTP server handling concurrent Flask workers",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q201",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-ops"
    ],
    "topic": "Flask",
    "subtopic": "Ops",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Flask misconception: 'Monitor predictions, not just HTTP 200'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Correctly clarifies the rule: Monitor predictions, not just HTTP 200"
      },
      {
        "id": "opt-02",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-03",
        "text": "Trains k times across k folds so each sample validates once",
        "explanation": "Incorrect. Refers to 'K-Fold Cross-Validation' (ML Fundamentals): Reliable evaluation on small datasets."
      },
      {
        "id": "opt-04",
        "text": "Randomly zeroes activations during training only",
        "explanation": "Incorrect. Refers to 'Dropout' (Deep Learning): Forces redundancy and cuts overfitting."
      },
      {
        "id": "opt-05",
        "text": "Minimizes sum of squared residuals with linear hyperplane",
        "explanation": "Incorrect. Refers to 'OLS Linear Regression' (Supervised Learning): Fast interpretable regression baseline."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Load Balancing & Monitoring: Spreads requests across replicas and tracks drift/latency Avoid the trap: Monitor predictions, not just HTTP 200.",
    "example": "Ensures uptime and catches silent degradation",
    "examTrap": "Monitor predictions, not just HTTP 200",
    "keyTakeaway": "Load Balancing & Monitoring: Spreads requests across replicas and tracks drift/latency",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 11"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q202",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-scikit-learn"
    ],
    "topic": "Frameworks",
    "subtopic": "Scikit-learn",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Frameworks misconception: 'Call fit() only on training data'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Picks random feature subset per split to decorrelate trees",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-02",
        "text": "Merges Conv+BN+ReLU into one optimized kernel",
        "explanation": "Incorrect. Refers to 'Layer Fusion' (OpenVINO): Cuts intermediate memory reads/writes."
      },
      {
        "id": "opt-03",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      },
      {
        "id": "opt-04",
        "text": "Uniform fit(), predict(), transform() interface",
        "explanation": "Correctly clarifies the rule: Call fit() only on training data"
      },
      {
        "id": "opt-05",
        "text": "Fraction of total variance kept per component",
        "explanation": "Incorrect. Refers to 'Explained Variance Ratio' (Dimensionality Reduction): Guides choosing k components (e.g., 95%)."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Estimator API: Uniform fit(), predict(), transform() interface Avoid the trap: Call fit() only on training data.",
    "example": "Swaps models seamlessly in Pipelines",
    "examTrap": "Call fit() only on training data",
    "keyTakeaway": "Estimator API: Uniform fit(), predict(), transform() interface",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q203",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-tensorflow"
    ],
    "topic": "Frameworks",
    "subtopic": "TensorFlow",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Frameworks misconception: 'Avoid Python side-effects in traced code'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Combines momentum and RMSProp adaptive scaling",
        "explanation": "Incorrect. Refers to 'Adam Optimizer' (Deep Learning): Fast default optimizer for DL."
      },
      {
        "id": "opt-02",
        "text": "Eager aids debugging; @tf.function compiles fast graphs",
        "explanation": "Correctly clarifies the rule: Avoid Python side-effects in traced code"
      },
      {
        "id": "opt-03",
        "text": "Restricts tree depth to prevent memorizing noise",
        "explanation": "Incorrect. Refers to 'Pruning & max_depth' (Supervised Learning): Balances bias-variance in Decision Trees."
      },
      {
        "id": "opt-04",
        "text": "Batch = samples per update; Epoch = full pass over train set",
        "explanation": "Incorrect. Refers to 'Epoch vs Batch Size' (Deep Learning): Controls VRAM use and gradient noise."
      },
      {
        "id": "opt-05",
        "text": "Precision = TP/(TP+FP); Recall = TP/(TP+FN)",
        "explanation": "Incorrect. Refers to 'Precision vs Recall' (ML Evaluation): Prioritize Recall for disease; Precision for spam."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Eager vs @tf.function: Eager aids debugging; @tf.function compiles fast graphs Avoid the trap: Avoid Python side-effects in traced code.",
    "example": "Combines usability with C++/GPU speed",
    "examTrap": "Avoid Python side-effects in traced code",
    "keyTakeaway": "Eager vs @tf.function: Eager aids debugging; @tf.function compiles fast graphs",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "ML-Q204",
    "subjectId": "ml",
    "moduleId": "ml-m7",
    "topicIds": [
      "ml-m7"
    ],
    "subtopicIds": [
      "ml-m7-keras"
    ],
    "topic": "Frameworks",
    "subtopic": "Keras",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Frameworks misconception: 'Match final activation with loss function'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Spreads requests across replicas and tracks drift/latency",
        "explanation": "Incorrect. Refers to 'Load Balancing & Monitoring' (Flask): Ensures uptime and catches silent degradation."
      },
      {
        "id": "opt-02",
        "text": "Configures optimizer/loss/metrics and trains model",
        "explanation": "Correctly clarifies the rule: Match final activation with loss function"
      },
      {
        "id": "opt-03",
        "text": "Sigmoid gate deciding how much past cell state to keep",
        "explanation": "Incorrect. Refers to 'LSTM Forget Gate' (Deep Learning): Resets memory cleanly on context change."
      },
      {
        "id": "opt-04",
        "text": "Picks random feature subset per split to decorrelate trees",
        "explanation": "Incorrect. Refers to 'Random Feature Subsampling' (Ensemble Learning): Stops one feature from dominating every tree."
      },
      {
        "id": "opt-05",
        "text": "Splits data into train (fit), val (tune), and test (unbiased eval)",
        "explanation": "Incorrect. Refers to 'Train / Val / Test Split' (ML Fundamentals): Prevents overfitting hyperparameters to test score."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on compile() & fit(): Configures optimizer/loss/metrics and trains model Avoid the trap: Match final activation with loss function.",
    "example": "Builds CNNs/LSTMs in minimal code",
    "examTrap": "Match final activation with loss function",
    "keyTakeaway": "compile() & fit(): Configures optimizer/loss/metrics and trains model",
    "sourceReferences": [
      "ML & DL.pdf, Sess. 12"
    ],
    "verificationStatus": "reviewed"
  }
];
