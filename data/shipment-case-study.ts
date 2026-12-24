import type { CaseStudy } from "./case-studies";

const repository =
  "https://github.com/abhisarthak/shipment-cost-prediction-xgboost";

export const shipmentCaseStudy: CaseStudy = {
  subtitle:
    "Estimate shipment expenditure, investigate financial deviations and prioritize management action.",

  status: "Cloud-hosted decision-support prototype",

  summary:
    "Built an end-to-end logistics decision-support application that transforms raw shipment records into validated financial data, generates model-based cost estimates, reconciles actual expenditure and prioritizes investigations. A manager-operated workspace and business impact simulator translate analytical results into actionable decisions without requiring programming knowledge.",

  github: repository,

  liveApplication:
    "https://logistics-cost-intelligence.streamlit.app",

  documentation:
    `${repository}/blob/982bfba/docs/business-workflow.md`,

  metrics: [
    {
      value: "86.91%",
      label: "Potential detailed review reduction",
      context: "Random holdout: 157 of 1,199 shipments prioritized",
    },
    {
      value: "69.79%",
      label: "Positive deviations captured",
      context: "Random holdout priority population",
    },
    {
      value: "8",
      label: "Interactive application pages",
      context: "Business workspace and analytical tools",
    },
    {
      value: "10,324",
      label: "Raw line items",
      context: "Original SCMS dataset",
    },
    {
      value: "7,030",
      label: "Shipment groups",
      context: "Before eligibility filtering",
    },
    {
      value: "5,991",
      label: "Validated shipments",
      context: "85.22% shipment coverage",
    },
    {
      value: "$69.78M",
      label: "Reconciled expenditure",
      context: "Historical freight and insurance",
    },
    {
      value: "$460,354.85",
      label: "Accounting correction",
      context: "Previously omitted insurance, not savings",
    },
    {
      value: "24",
      label: "Model-validation comparisons",
      context: "Six models across four strategies",
    },
    {
      value: "0.7280",
      label: "Random holdout R²",
      context: "Selected XGBoost Log model",
    },
    {
      value: "58.39%",
      label: "Random MAE reduction",
      context: "Against median baseline",
    },
    {
      value: "53.24%",
      label: "Grouped PO MAE reduction",
      context: "Unseen purchase order evaluation",
    },
    {
      value: "4,497",
      label: "SHAP explanations",
      context: "Scenario-specific test records",
    },
    {
      value: "119/119",
      label: "Automated tests",
      context: "Local and clean-checkout verification",
    },
    {
      value: "12/12",
      label: "Reproduced reports",
      context: "Independent clean-environment reproduction",
    },
  ],

  architecture: [
    "Raw SCMS dataset ingestion",
    "Shipment-level aggregation",
    "Financial reconciliation and eligibility validation",
    "Leakage-aware feature engineering",
    "Four validation strategies",
    "Six candidate model configurations",
    "Validation-based model selection",
    "Held-out prediction and error analysis",
    "Retrospective risk prioritization",
    "Global and local TreeSHAP explainability",
    "Analytical report generation",
    "Target-independent cost estimation",
    "Actual expenditure reconciliation",
    "Management recommendations and review exports",
    "Business impact simulation",
    "Cloud-hosted Streamlit application",
  ],

  sections: [
    {
      title: "Business problem",
      paragraphs: [
        "International logistics teams need reliable cost estimates, transparent expenditure analysis and systematic investigation priorities under limited analytical resources.",
        "The project combines financial data engineering, machine learning and explainability to support retrospective logistics decision-making.",
      ],
    },
    {
      title: "Data engineering and shipment identity",
      paragraphs: [
        "The source dataset contains 10,324 line items and 33 columns. Records are aggregated using ASN/DN shipment identifiers rather than treating every product line as an independent shipment.",
        "Of 7,030 shipment groups, 5,991 satisfy eligibility requirements and 1,039 are excluded.",
      ],
      bullets: [
        "Validate shipment identity and reference integrity.",
        "Require positive shipment weight.",
        "Check complete insurance information.",
        "Reconcile consistent shipment-level attributes.",
      ],
    },
    {
      title: "Financial reconciliation",
      paragraphs: [
        "Freight and shipment weight are counted once per shipment, while insurance is summed across associated line items.",
        "Validated freight expenditure is $67,540,938.75 and insurance expenditure is $2,239,504.64, producing total reconciled logistics expenditure of $69,780,443.39.",
        "The corrected aggregation recovers $460,354.85 in previously omitted historical insurance expenditure. This is an accounting correction, not a realized commercial saving.",
      ],
    },
    {
      title: "Mathematical target and feature engineering",
      paragraphs: [
        "The regression target is total shipment logistics cost, defined as shipment freight plus aggregated line-item insurance.",
        "The predictive pipeline uses 20 original features: 11 numerical and nine categorical. Preprocessing is fitted within the training pipeline.",
      ],
      bullets: [
        "Exclude shipment identifiers from predictive features.",
        "Exclude actual freight and insurance.",
        "Exclude realized cost efficiency and delivery outcomes.",
        "Evaluate direct and log-transformed regression targets.",
      ],
    },
    {
      title: "Machine learning benchmarking",
      paragraphs: [
        "Six model configurations are evaluated across four validation strategies, resulting in 24 model-validation comparisons.",
        "Model selection is based on validation MAE. Held-out test partitions are reserved for final evaluation.",
      ],
      bullets: [
        "Median baseline",
        "Ridge regression",
        "Random Forest",
        "XGBoost with direct target",
        "XGBoost with log-transformed target",
        "XGBoost with calibrated log-transformed target",
      ],
    },
    {
      title: "Generalization and validation design",
      paragraphs: [
        "Random, purchase-order-grouped, project-grouped and temporal evaluations investigate different generalization conditions.",
        "The random holdout achieves R² of 0.7280, while project-grouped and temporal evaluations achieve 0.4006 and 0.3813 respectively.",
        "The more demanding validation results demonstrate why random holdout performance should not be interpreted as guaranteed future deployment performance.",
      ],
    },
    {
      title: "Retrospective risk intelligence",
      paragraphs: [
        "The risk engine combines validation-reference percentile indicators for actual logistics cost, actual cost per kilogram and positive prediction deviation.",
        "Positive deviation is defined as max(0, actual cost minus predicted cost). It identifies records for investigation rather than confirmed financial losses.",
      ],
      bullets: [
        "Actual logistics cost: 30% weight.",
        "Actual cost per kilogram: 30% weight.",
        "Positive prediction deviation: 40% weight.",
      ],
    },
    {
      title: "Investigation prioritization",
      paragraphs: [
        "In the random holdout, 157 of 1,199 shipments are assigned high or critical priority.",
        "These shipments represent 13.09% of the evaluated population and contain $2,336,765.70 of the $3,348,047.60 total positive deviations.",
        "The resulting 69.79% deviation capture and 5.33x concentration ratio demonstrate retrospective investigation prioritization, not verified cost savings.",
      ],
    },
    {
      title: "Global and local explainable AI",
      paragraphs: [
        "Native XGBoost TreeSHAP contributions provide global feature importance and shipment-specific explanations.",
        "One-hot encoded contributions are aggregated back to original feature groups. Shipment weight is the leading feature in all four selected models.",
        "The 4,497 explanations are scenario-specific records, not necessarily distinct shipments. Log-target contributions are interpreted in log1p(USD) space.",
      ],
    },
    {
      title: "Sensitivity analysis",
      paragraphs: [
        "The framework examines feature dependence, alternative risk-scoring weights and stability of high-priority shipment selections.",
        "Removing shipment weight increases validation MAE by approximately 1.35% to 12.02%, depending on the model and evaluation scenario.",
      ],
    },
    {
      title: "Application engineering",
      paragraphs: [
        "The Streamlit application consumes verified analytical reports and supports all four evaluation scenarios.",
        "The application includes a manager-operated workspace with target-independent model inference, historical demonstration and custom shipment modes. Users can confirm estimates, enter actual expenditure, calculate variance and receive investigation recommendations.",
      ],
      bullets: [
        "Executive Overview",
        "Model Evaluation",
        "Risk Intelligence",
        "Shipment Investigation",
        "SHAP Explainability",
        "Sensitivity and Methodology",
        "Shipment Cost Workspace",
        "Business Impact Simulator",
      ],
    },
    {
      title: "Manager-operated expenditure workflow",
      paragraphs: [
        "A user enters shipment planning information and generates an exploratory cost estimate using the trained temporal XGBoost model. The estimate is confirmed within the application session before actual freight and insurance expenditure are entered.",
        "The application calculates financial variance, reference-based risk scores and investigation recommendations. Historical replay and custom shipment modes are supported.",
      ],
      bullets: [
        "Enter shipment planning information.",
        "Generate and confirm a model-based estimate.",
        "Record actual freight and insurance expenditure.",
        "Calculate variance and investigation priority.",
        "Review recommended actions and export results.",
      ],
    },
    {
      title: "Verified historical business demonstration",
      paragraphs: [
        "Historical shipment DN-3489 is a 935 kg Air Charter shipment to Nigeria. Local verification reproduced an estimated expenditure of $14,588.13 against actual expenditure of $49,230.61.",
        "The positive variance of $34,642.48 and investigation score of 96.38 out of 100 result in a critical review classification. This is an investigation indicator, not a confirmed overcharge.",
      ],
    },
    {
      title: "Operational business impact",
      paragraphs: [
        "Restricting detailed reviews to the 157 high and critical shipments in the random holdout would reduce detailed review volume by 86.91%, while retaining 69.79% of observed positive deviations in the priority queue.",
        "At an assumed 30 minutes per review and $25 hourly analyst cost, the strategy could release 521 analyst hours, equivalent to $13,025 of labor capacity. These are illustrative calculations rather than measured commercial outcomes.",
        "Approximately 30.21% of positive deviations remain outside the priority population. Routine financial controls remain necessary.",
      ],
    },
    {
      title: "Independent reproduction and quality assurance",
      paragraphs: [
        "The complete analytical pipeline was regenerated from raw data in an isolated Git worktree using a clean Python environment.",
        "All 12 analytical reports were reproduced and all 67 automated tests passed. Numerical comparison used relative tolerance 1e-5 and absolute tolerance 1e-4, excluding runtime columns.",
        "The original analytical audit was recorded at d53ae4a. The expanded business application subsequently passed 119 automated tests, including clean-checkout verification. All four packaged model artifacts passed SHA-256 integrity checks. The cloud import fix was published at 982bfba.",
      ],
    },
    {
      title: "Research limitations",
      paragraphs: [
        "The framework is a retrospective decision-support prototype, not a production freight quotation service.",
      ],
      bullets: [
        "Historical data do not represent current freight markets.",
        "Eligibility filtering introduces selection bias.",
        "Pre-dispatch availability of shipment weight is unverified.",
        "Temporal splitting uses scheduled delivery dates.",
        "Predictions exhibit scenario-dependent aggregate bias.",
        "Risk scores are not calibrated probabilities.",
        "SHAP explanations are not causal relationships.",
        "Scenario test populations may overlap.",
        "Full cross-platform analytical reproduction remains unverified.",
        "Confirmed estimates persist only within the application session.",
        "Invoice extraction and ERP integration are not implemented.",
        "Custom estimates are exploratory and not validated current-market quotations.",
        "Commercial savings and production-scale performance have not been established.",
      ],
    },
    {
      title: "Business implications",
      paragraphs: [
        "The project demonstrates how shipment-level data integrity, predictive analytics and explainability can support transparent logistics investigations.",
        "Its strongest contribution is the integration of financial reconciliation, rigorous model evaluation and explainable investigation prioritization into a manager-operated business application.",
      ],
    },
  ],
};
