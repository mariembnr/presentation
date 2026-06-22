/** Single source of truth for all presentation metrics */

export const METRICS = {
  nbo: {
    accuracy: 80.6,
    precision: 61.5,
    recall: 82.2,
    f1: 70.4,
    auc: 0.838,
    trainSize: 12281,
    testSize: 3075,
    threshold: 0.41,
    note: "AUC NBO — validation croisée 5-fold",
  },
  churn: {
    accuracy: 94.3,
    f1: 89.0,
    auc: 0.987,
    trainSize: 4800,
    testSize: 1200,
    note: "AUC 0.987 — corpus synthétique",
  },
  scoring: {
    r2: 0.993,
    rmse: 0.447,
    mae: 0.061,
  },
  cti: {
    testsTotal: 246,
    testsPassed: 246,
    precisionAt3: 100,
    outOfContextAdmin: 3,
    outOfContextAgent: 10,
    latencyMs: 200,
    ragAccuracyTarget: 97,
  },
  platform: {
    latencyMs: 200,
    catalogOffers: 102,
    timeReductionPercent: 30,
    retentionRatio: 5,
  },
  confusion: {
    vn: 1771,
    fn: 153,
    fp: 443,
    vp: 708,
  },
  models: {
    logisticAuc: 0.714,
    randomForestAuc: 0.798,
    gradientBoostAuc: 0.821,
    xgboostAuc: 0.838,
  },
  xgboostHyperparams: {
    nEstimators: 300,
    learningRate: 0.05,
    maxDepth: 6,
    colsampleBytree: 0.8,
    subsample: 0.85,
  },
} as const;

export type Metrics = typeof METRICS;
