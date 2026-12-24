import type { CaseStudy } from "./case-studies";

export const pumpCaseStudy: CaseStudy = {
  subtitle:
    "Turning equipment condition data into better business decisions.",

  status: "Verified research prototype | v1.2.1",

  summary:
    "An interactive industrial decision-support application that helps maintenance teams evaluate equipment conditions, model financial consequences and prioritize maintenance activities under limited capacity and risk constraints. Demonstrated using historical industrial pump recordings.",

  github:
    "https://github.com/abhisarthak/industrial-maintenance-intelligence",

  documentation:
    "https://github.com/abhisarthak/industrial-maintenance-intelligence/blob/v1.2.1/docs/final-verification-report.md",

  metrics: [
    {
      value: "₹21.02 lakh",
      label: "Modeled net benefit",
      context: "Default maintenance optimization scenario",
    },
    {
      value: "2.47%",
      label: "Modeled improvement",
      context: "Over best tested risk-compliant heuristic",
    },
    {
      value: "100%",
      label: "Maintenance-hour utilization",
      context: "148 of 148 available hours",
    },
    {
      value: "62.71%",
      label: "High-risk coverage",
      context: "37 of 59 high-risk candidates",
    },
    {
      value: "88.51%",
      label: "Classification accuracy",
      context: "Historical recording-level test split",
    },
    {
      value: "91.21%",
      label: "Abnormal-class recall",
      context: "83 of 91 abnormal test recordings",
    },
    {
      value: "89.25%",
      label: "F1 score",
      context: "Abnormal-class classification",
    },
    {
      value: "0.9597",
      label: "ROC-AUC",
      context: "Historical recording-level evaluation",
    },
    {
      value: "868",
      label: "Acoustic recordings",
      context: "Four MIMII pump identifiers",
    },
    {
      value: "18",
      label: "Acoustic features",
      context: "Spectral, temporal and MFCC features",
    },
    {
      value: "15,624/15,624",
      label: "Feature values verified",
      context: "Within specified numerical tolerances",
    },
    {
      value: "77/77",
      label: "Automated tests",
      context: "Recorded engineering verification",
    },
  ],

  architecture: [
    "MIMII acoustic recordings",
    "Acoustic feature engineering",
    "Dataset and partition integrity validation",
    "Random Forest condition classification",
    "Abnormal probability and TreeSHAP explanations",
    "Acoustic severity and economic decision modeling",
    "MILP maintenance selection using SciPy and HiGHS",
    "Independent optimality and strategy benchmarking",
    "Verified artifact publication and Streamlit dashboard",
  ],

  sections: [
    {
      title: "Industrial business problem",
      paragraphs: [
        "Industrial maintenance teams operate under limited workforce, maintenance capacity and financial resources. Detecting abnormal equipment conditions alone does not determine which maintenance activities should be prioritized.",
        "This project combines condition classification, explainable AI and mathematical optimization to investigate resource-constrained maintenance decisions.",
      ],
    },
    {
      title: "Dataset and acoustic signal processing",
      paragraphs: [
        "The project uses a subset of the MIMII industrial machine acoustic dataset containing 868 recordings associated with four pump identifiers.",
        "The original recordings contain eight channels, sampled at 16 kHz, with a duration of ten seconds each.",
        "The maintained analytical pipeline starts from processed features. A separate feature audit reproduced all 15,624 historical feature values within specified numerical tolerances.",
      ],
      bullets: [
        "412 normal and 456 abnormal recordings.",
        "id_00: 153 recordings; id_02: 120 recordings.",
        "id_04: 354 recordings; id_06: 241 recordings.",
        "Root Mean Square (RMS).",
        "Zero Crossing Rate (ZCR).",
        "Spectral centroid, bandwidth and rolloff.",
        "13 Mel-Frequency Cepstral Coefficients.",
        "Validation of missing values, duplicates, non-finite features and raw-audio correspondence.",
      ],
    },
    {
      title: "Machine learning methodology",
      paragraphs: [
        "Logistic Regression, Decision Tree and Random Forest were investigated during historical development. The maintained implementation reproduces the selected Random Forest baseline.",
        "A fingerprint-verified manifest preserves the historical stratified recording-level partition of 694 training and 174 testing recordings.",
        "Canonical labels are normal = 0 and abnormal = 1. Probability extraction explicitly identifies the abnormal class through the model class ordering.",
      ],
      bullets: [
        "200 decision trees.",
        "Unrestricted maximum depth.",
        "Square-root maximum feature sampling.",
        "Minimum samples split: 2.",
        "Minimum samples leaf: 1.",
        "Random state: 42.",
      ],
    },
    {
      title: "Classification performance",
      paragraphs: [
        "The historical recording-level test split achieves 88.51% accuracy, 87.37% abnormal-class precision, 91.21% recall and an F1 score of 89.25%.",
        "ROC-AUC is 0.9597 and the Brier score is 0.0844.",
        "The confusion matrix contains 71 true negatives, 12 false positives, 8 false negatives and 83 true positives.",
      ],
    },
    {
      title: "Generalization to unseen pumps",
      paragraphs: [
        "Leave-One-Pump-Out evaluation tests generalization to pump identifiers excluded from model training.",
        "Pooled unseen-pump accuracy is 54.15%, balanced accuracy is 52.41% and ROC-AUC is 0.6231.",
        "The substantial performance deterioration demonstrates weak generalization. The historical recording-level results should not be interpreted as evidence of deployment readiness for unseen physical equipment.",
      ],
    },
    {
      title: "Explainable artificial intelligence",
      paragraphs: [
        "TreeSHAP explains the Random Forest abnormal-condition probability. The implementation validates SHAP additivity against the correct probability class.",
        "Maximum observed reconstruction error is approximately 8.88e-16. SHAP explains model behavior and does not establish physical causation.",
      ],
      bullets: [
        "MFCC_13",
        "MFCC_11",
        "MFCC_8",
        "MFCC_5",
        "MFCC_7",
      ],
    },
    {
      title: "Economic decision modeling",
      paragraphs: [
        "Acoustic severity is calculated as the Euclidean distance of standardized acoustic features from the candidate population centroid.",
        "Normalized severity is used to construct heterogeneous economic scenario parameters.",
        "Assumed failure consequence: Cf = 50000(1 + s).",
        "Assumed maintenance cost: Cm = 6000(1 + 0.5s).",
        "Modeled expected net benefit: B = pCf - Cm.",
        "Maintenance durations are assigned using severity bands of 2, 4, 6 and 8 hours.",
        "Economic coefficients and durations are scenario assumptions. Abnormal-condition probability is not a validated time-dependent failure probability.",
      ],
    },
    {
      title: "Mathematical optimization",
      paragraphs: [
        "The binary maintenance selection problem maximizes total modeled expected net benefit subject to selection, maintenance-hour and high-risk coverage constraints.",
        "SciPy MILP with the HiGHS solver selects maintenance candidates from the recording-level population.",
        "The high-risk set contains 59 candidates with abnormal-condition probability of at least 0.80. The 60% minimum coverage requirement is rounded upward to 36 candidates.",
      ],
      bullets: [
        "Objective: maximize the sum of selected candidate benefits.",
        "Maximum maintenance selections: 37.",
        "Maximum maintenance capacity: 148 hours.",
        "Minimum high-risk selections: 36.",
        "Binary decision variables.",
        "Independent dynamic programming audit reproduced both optimal objectives with zero observed objective difference.",
      ],
    },
    {
      title: "Maintenance strategy benchmarking",
      paragraphs: [
        "Eight maintenance strategies were audited using modeled economic benefit, resource utilization and high-risk coverage.",
        "Economic MILP and risk-constrained MILP both achieve INR 2,101,517.10, compared with INR 1,938,618.58 for ML probability ranking.",
        "The optimized portfolio improves modeled benefit by 8.40% over unconstrained ML ranking and 2.47% over the best tested risk-compliant heuristic. The ML ranking baseline does not satisfy the minimum high-risk coverage requirement.",
      ],
      bullets: [
        "ML probability ranking: INR 1,938,618.58.",
        "Economic ranking: INR 1,772,662.75.",
        "Benefit-per-hour ranking: INR 1,812,322.86.",
        "Economic MILP: INR 2,101,517.10.",
        "Risk-constrained MILP: INR 2,101,517.10.",
      ],
    },
    {
      title: "Optimized maintenance portfolio",
      paragraphs: [
        "The risk-constrained MILP selects 37 recording-level candidates, including 36 observed abnormal recordings.",
        "The selected portfolio uses all 148 available maintenance hours, achieves 97.30% selection precision and covers 39.56% of observed abnormal test recordings.",
        "High-risk candidate coverage reaches 62.71%. These candidates represent recordings, not independent physical assets.",
      ],
    },
    {
      title: "Application engineering",
      paragraphs: [
        "The Streamlit application combines verified historical analytical outputs with an interactive business planner that recalculates maintenance recommendations using configurable economic assumptions and operational constraints.",
        "It resolves the latest successfully published local run, verifies artifact fingerprints and falls back to committed reference results when no local run is available.",
        "The dashboard does not perform live acoustic inference.",
      ],
      bullets: [
        "Executive maintenance KPIs.",
        "Classification performance and confusion matrix.",
        "Probability evaluation.",
        "Maintenance strategy comparison.",
        "Configurable failure consequences and maintenance costs.",
        "Pump-identifier-level economic overrides.",
        "Maintenance capacity and risk coverage controls.",
        "Infeasibility diagnostics.",
        "Capacity sensitivity analysis.",
        "Scenario assumptions and strategy exports.",
        "Selected maintenance portfolio.",
        "Pump-identifier filtering.",
        "CSV portfolio export.",
        "Global and local SHAP explanations.",
        "Economic assumptions and research limitations.",
      ],
    },
    {
      title: "Software engineering and reproducibility",
      paragraphs: [
        "The maintained implementation provides modular analytical components, single-command orchestration, persisted models and machine-readable results.",
        "The processed-feature analytical pipeline completed three consecutive local runs in 1.28, 1.13 and 1.18 seconds. These runtimes exclude raw-audio feature extraction.",
        "The tested environment uses Python 3.14.3 on macOS. Installation on other operating systems has not been independently verified.",
      ],
      bullets: [
        "13 analytical regression tests.",
        "14 dashboard integration tests.",
        "15 additional integrity tests.",
        "29 business engine tests.",
        "6 risk-precision tests.",
        "77 automated tests passed in the recorded engineering audit.",
        "Canonical label and partition verification.",
        "SHA-256 artifact fingerprints.",
        "Staged execution and atomic publication.",
        "Tested failure recovery and corruption detection.",
      ],
    },
    {
      title: "Research limitations and deployment readiness",
      paragraphs: [
        "The project is an offline research prototype rather than a production-ready industrial maintenance system.",
        "Financial results represent modeled scenario benefits, not realized industrial savings.",
      ],
      bullets: [
        "Only four pump identifiers are represented.",
        "Maintenance candidates are recordings, not independent assets.",
        "Generalization to unseen pump identifiers is weak.",
        "Historical test data informed threshold analysis.",
        "Classification does not estimate remaining useful life.",
        "Abnormal-condition probability is not time-to-failure probability.",
        "Acoustic severity is not a validated physical degradation measure.",
        "Economic parameters are assumed.",
        "Industrial deployment benefits remain unverified.",
      ],
    },
    {
      title: "Technology stack",
      paragraphs: [
        "Python, NumPy, Pandas, SciPy, scikit-learn, Librosa, SHAP, Matplotlib, Seaborn, Streamlit, Joblib and Git.",
      ],
    },
    {
      title: "Business implications",
      paragraphs: [
        "The project demonstrates how acoustic condition monitoring can be extended into transparent maintenance prioritization under limited resources.",
        "Its strongest contributions are reproducible acoustic feature validation, explicit probability interpretation, explainable classification, constrained economic optimization and transparent generalization assessment.",
      ],
    },
  ],
};
