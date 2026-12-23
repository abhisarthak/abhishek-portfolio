const allProjects = [
  {
    id: "door-schedule-ai",
    number: "01",
    title: "Door Schedule AI",
    category: "Applied AI",
    industry: "Construction Technology",
    description:
      "An intelligent document processing system for extracting structured door schedule information from architectural drawings.",
    technologies: [
      "Python",
      "OCR",
      "Computer Vision",
      "Streamlit",
      "FastAPI",
    ],
    github: "",
  },
  {
    id: "predictive-maintenance",
    number: "02",
    title: "Industrial Pump Condition Monitoring & Maintenance Optimization",
    category: "Machine Learning & Operations Research",
    industry: "Industrial Analytics",
    description:
      "An explainable industrial decision-support framework integrating acoustic signal processing, Random Forest classification, SHAP explainability and resource-constrained maintenance optimization.",
    technologies: [
      "Python",
      "Signal Processing",
      "Random Forest",
      "SHAP",
      "MILP",
      "SciPy",
      "Streamlit",
    ],
    github: "https://github.com/abhisarthak/industrial-pump-failure-prediction",
  },
  {
    id: "circular-supply-chain",
    number: "03",
    title: "Circular Supply Chain Optimization",
    category: "Operations Research",
    industry: "Supply Chain",
    description:
      "A decision-support framework integrating predictive analytics and mathematical optimization for circular supply chain operations.",
    technologies: [
      "Python",
      "XGBoost",
      "Optimization",
      "Decision Analytics",
    ],
    github: "",
  },
  {
    id: "shipment-cost-prediction",
    number: "04",
    title: "Global Shipment Cost Prediction & Risk Intelligence",
    category: "Data Science & Machine Learning",
    industry: "International Logistics",
    description:
      "An audited shipment-level intelligence framework integrating financial reconciliation, XGBoost regression, TreeSHAP explainability and retrospective risk prioritization.",
    technologies: [
      "Python",
      "XGBoost",
      "Scikit-learn",
      "TreeSHAP",
      "Streamlit",
      "Pytest",
    ],
    github: "https://github.com/abhisarthak/shipment-cost-prediction-xgboost",
  },
  {
    id: "strait-of-hormuz",
    number: "05",
    title: "Vessel Schedule Recovery under Disruptions in the Strait of Hormuz",
    category: "M.Tech Research & Operations Research",
    industry: "Maritime Logistics",
    description:
      "An independently verified mathematical simulation framework for cascading vessel schedule delays, recovery-policy comparison and bounded sensitivity analysis.",
    technologies: [
      "Python",
      "Mathematical Modeling",
      "Simulation",
      "Operations Research",
      "Sensitivity Analysis",
      "Streamlit",
    ],
    github: "https://github.com/abhisarthak/strait-of-hormuz-dashboard",
  },
];


/*
 * Only verified projects are included in the public portfolio.
 * Deferred projects remain available for future development.
 */

const publishedProjectIds = new Set([
  "door-schedule-ai",
  "predictive-maintenance",
  "circular-supply-chain",
  "shipment-cost-prediction",
  "strait-of-hormuz",
]);

export const projects = allProjects.filter(
  (project) => publishedProjectIds.has(project.id)
);
