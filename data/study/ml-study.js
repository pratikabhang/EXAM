window.CCEE_STUDY = window.CCEE_STUDY || {};
window.CCEE_STUDY.ml = [
  {
    "moduleId": "ml-m1",
    "title": "ML Fundamentals & Preprocessing",
    "summary": "Types of ML, pipeline design, and leakage-free preprocessing.",
    "points": [
      "Supervised (labeled), Unsupervised (unlabeled), Reinforcement (rewards)",
      "Prevent leakage: fit scalers ONLY on X_train, transform X_test"
    ]
  },
  {
    "moduleId": "ml-m2",
    "title": "Supervised Learning & Metrics",
    "summary": "Classification, regression, and imbalanced-data metrics.",
    "points": [
      "Logistic Regression is a CLASSIFICATION model using sigmoid/softmax",
      "F1 = 2*(P*R)/(P+R) (harmonic mean)",
      "Classification tree split: Gini impurity or Entropy",
      "Naive Bayes assumes conditional feature independence given the class"
    ]
  },
  {
    "moduleId": "ml-m3",
    "title": "Unsupervised Learning",
    "summary": "Clustering, association rules, and dimensionality reduction.",
    "points": [
      "K-Means K = number of clusters (choose via Elbow/Silhouette)",
      "PCA projects data onto orthogonal axes maximizing variance (standardize first)",
      "Association rule Confidence(A->B) = P(B|A) = Support(A U B)/Support(A)"
    ]
  },
  {
    "moduleId": "ml-m4",
    "title": "Ensemble Learning",
    "summary": "Combining multiple learners to cut variance or bias.",
    "points": [
      "Bagging (Random Forest): parallel trees reducing variance",
      "Boosting (GBDT/XGBoost/CatBoost): sequential trees reducing bias",
      "CatBoost handles categorical features natively via ordered encoding"
    ]
  },
  {
    "moduleId": "ml-m5",
    "title": "Deep Learning (NN, CNN, RNN, LSTM)",
    "summary": "Neural architectures for vision, sequences, and tabular patterns.",
    "points": [
      "High train + low val accuracy = Overfitting (high variance)",
      "ReLU = max(0, x) reduces vanishing gradients in hidden layers",
      "CNN output: floor((W - K + 2P)/S) + 1",
      "LSTM uses gated cell state to solve vanilla RNN vanishing gradients"
    ]
  },
  {
    "moduleId": "ml-m6",
    "title": "OpenVINO Inference Optimization",
    "summary": "Low-latency DL inference across Intel CPUs, iGPUs, and edge devices.",
    "points": [
      "OpenVINO optimizes INFERENCE (not training)",
      "IR format: .xml (topology) + .bin (weights)",
      "INT8 quantization cuts memory ~4x and speeds up inference"
    ]
  },
  {
    "moduleId": "ml-m7",
    "title": "Flask Deployment & Frameworks",
    "summary": "Serving ML/DL models as REST APIs.",
    "points": [
      "Use HTTP POST with JSON payload for /predict endpoints",
      "Keras is the high-level neural network API inside TensorFlow"
    ]
  }
];
