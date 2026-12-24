const allProjects = [
  {
    id: "door-schedule-ai",
    number: "01",
    title: "Door Schedule AI — Construction Document Intelligence & Estimation",
    category: "Applied AI & Document Intelligence",
    industry: "Construction Technology",
    description:
      "A cloud-hosted document intelligence application that transforms architectural schedules into verified engineering data, controlled commercial estimates and downloadable business reports.",
    technologies: [
      "Python",
      "PyMuPDF",
      "OpenCV",
      "Tesseract",
      "Table Transformer",
      "Streamlit",
      "FastAPI",
      "SQLite",
      "Pytest",
    ],
    github: "",
  },
  {
    id: "predictive-maintenance",
    number: "02",
    title: "Industrial Maintenance Intelligence",
    category: "Machine Learning & Operations Research",
    industry: "Industrial Analytics",
    description:
      "An AI-enabled decision-support application for evaluating equipment conditions, estimating economic consequences and prioritizing maintenance under resource and risk constraints.",
    technologies: [
      "Python",
      "Signal Processing",
      "Random Forest",
      "SHAP",
      "MILP",
      "SciPy",
      "Streamlit",
    ],
    github: "https://github.com/abhisarthak/industrial-maintenance-intelligence",
  },
  {
    id: "circular-supply-chain",
    number: "03",
    title: "Circular Supply Chain Intelligence",
    category: "Operations Research & Machine Learning",
    industry: "E-commerce & Reverse Logistics",
    description:
      "A deployed business decision-support application that transforms returned-product data into economically optimized recovery plans under operational capacity and disposal constraints, with interactive management analytics and downloadable reports.",
    technologies: [
      "Python",
      "Scikit-learn",
      "MILP",
      "PuLP",
      "Streamlit",
      "Plotly",
      "Pytest",
    ],
    github: "https://github.com/abhisarthak/AI-Driven-Circular-Supply-Chain-Optimization",
  },
  {
    id: "shipment-cost-prediction",
    number: "04",
    title: "Logistics Cost Intelligence & Expenditure Review System",
    category: "Data Science & Machine Learning",
    industry: "International Logistics",
    description:
      "An interactive logistics decision-support application for shipment cost estimation, expenditure reconciliation, explainable risk assessment and management impact simulation.",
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
    title: "Agentic Maritime Risk & Decision Intelligence",
    category: "M.Tech Research, Applied AI & Operations Research",
    industry: "Maritime Logistics",
    description:
      "A cloud-deployed decision-support platform integrating predictive analytics, stochastic risk simulation, economic optimization and research-grounded AI for maritime disruption recovery.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Monte Carlo",
      "CVaR",
      "Optimization",
      "LangGraph",
      "Gemini",
      "RAG",
      "Streamlit",
      "Pytest",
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
