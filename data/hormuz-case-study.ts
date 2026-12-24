import type { CaseStudy } from "./case-studies";

const repository =
  "https://github.com/abhisarthak/strait-of-hormuz-dashboard";

export const hormuzCaseStudy: CaseStudy = {
  subtitle:
    "An end-to-end maritime decision intelligence platform combining predictive analytics, stochastic simulation, risk-aware optimization and research-grounded AI.",

  status: "v2.0.1 | Cloud-deployed research prototype",

  summary:
    "Developed a manager-operated decision-support platform that transforms maritime disruption scenarios into quantified risk assessments, economically feasible recovery recommendations and downloadable management reports. The application combines independently replayed mathematical research, chronological predictive validation, Monte Carlo simulation, economic policy selection and a LangGraph-orchestrated Gemini assistant with research retrieval.",

  github: repository,

  documentation:
    `${repository}/tree/v2.0.1/docs`,

  metrics: [
    {
      value: "28.02%",
      label: "Modeled cost reduction",
      context: "Reference economic scenario",
    },
    {
      value: "$2,931.22",
      label: "Expected modeled benefit",
      context: "Per assessed port-call outcome",
    },
    {
      value: "76.78%",
      label: "Modeled delay reduction",
      context: "Stochastic reference scenario, P2",
    },
    {
      value: "23.26%",
      label: "Predictive MAE improvement",
      context: "Chronological test versus global median",
    },
    {
      value: "15.1M",
      label: "Simulated call-policy outcomes",
      context: "5,000 reference replications",
    },
    {
      value: "214/214",
      label: "Automated tests passed",
      context: "Release v2.0.1",
    },

    {
      value: "604",
      label: "Historical port calls",
      context: "Reconciled experimental population",
    },
    {
      value: "155",
      label: "Vessels",
      context: "Historical vessel sequences",
    },
    {
      value: "19",
      label: "Ports",
      context: "Represented maritime network",
    },
    {
      value: "16",
      label: "Disruption scenarios",
      context: "Controlled experimental design",
    },
    {
      value: "5",
      label: "Recovery policies",
      context: "Fixed and proportional allowances",
    },
    {
      value: "80",
      label: "Scenario-policy combinations",
      context: "Full experimental comparison",
    },
    {
      value: "48,320",
      label: "Independently replayed records",
      context: "Call-level computational verification",
    },
    {
      value: "0.0 h",
      label: "Maximum primary replay error",
      context: "Zero mismatched primary records",
    },
    {
      value: "58.98%",
      label: "Primary delay reduction",
      context: "Simulated fixed 12-hour policy",
    },
    {
      value: "55.18%",
      label: "Fixed-credit bounded reduction",
      context: "Elapsed-time sensitivity model",
    },
    {
      value: "56.33%",
      label: "Adaptive bounded reduction",
      context: "State-dependent sensitivity model",
    },
    {
      value: "13/13",
      label: "Mathematical validation checks",
      context: "Independent research audit",
    },
  ],

  architecture: [
    "Historical maritime data ingestion and reconciliation",
    "Chronological predictive model evaluation",
    "Empirical port-dwell uncertainty estimation",
    "Deterministic and stochastic delay propagation",
    "Monte Carlo recovery-policy simulation",
    "Expected delay and CVaR95 risk assessment",
    "Constrained economic policy selection",
    "LangGraph analytical orchestration",
    "Research-grounded retrieval and generation",
    "Manager-operated decision workspace",
    "Downloadable policy comparisons and management briefs",
    "Independent verification and human approval",
  ],

  sections: [
    {
      title: "Business problem",
      paragraphs: [
        "Maritime disruptions generate cascading schedule delays and potentially expensive recovery decisions. The fastest recovery strategy may not be the most economical.",
        "Managers require a decision-support system that evaluates expected costs, disruption uncertainty, recovery budgets and downside risk before recommending a policy.",
      ],
    },
    {
      title: "Manager-operated decision intelligence",
      paragraphs: [
        "The deployed application provides an API-independent structured workspace and a restricted natural-language AI management assistant.",
        "Users define disruption exposure, severity, delay costs, recovery budget and risk tolerance. The analytical engine evaluates five recovery policies and identifies the lowest-cost feasible alternative under the selected objective.",
      ],
      bullets: [
        "Interactive disruption and financial scenario configuration.",
        "Economic policy comparison and risk assessment.",
        "Explicit infeasibility reporting without silently relaxing constraints.",
        "Downloadable CSV comparisons and management decision briefs.",
      ],
    },
    {
      title: "Predictive analytics and uncertainty",
      paragraphs: [
        "A reconciled predictive dataset contains 1,008 port-call records. Chronological evaluation uses 202 final test observations.",
        "The selected port-median estimator achieves a test MAE of 9.14 hours versus 11.91 hours for the global-median baseline, an improvement of 23.26%. More complex regression models were benchmarked during development.",
        "Split-conformal intervals achieve 91.58% observed coverage on the final test set at a nominal 90% coverage level. This does not guarantee coverage under distribution shift.",
      ],
    },
    {
      title: "Stochastic disruption and risk simulation",
      paragraphs: [
        "The reference experiment evaluates five recovery policies over 5,000 Monte Carlo replications, producing 15.1 million simulated call-policy outcomes.",
        "The simulation represents uncertain disruption exposure, severity and recovery effectiveness, with common random inputs across policies.",
        "The fixed twelve-hour policy reduces expected mean delay by 76.78% relative to no recovery in the reference stochastic scenario. This is a conditional simulation result, not an operational forecast.",
      ],
    },
    {
      title: "Economic optimization and business value",
      paragraphs: [
        "For 25% disruption exposure, a 24-hour central shock, a hypothetical delay cost of $500 per hour, a $10,000 recovery budget and a 35-hour CVaR95 limit, the proportional 25% policy minimizes expected modeled cost at zero risk aversion.",
        "Expected modeled cost decreases from $10,461.34 to $7,530.12, producing a modeled benefit of $2,931.22 or 28.02% per assessed port-call outcome.",
        "The lowest-delay policy is not the lowest-cost policy. The economic layer explicitly evaluates this trade-off across five alternatives.",
      ],
    },
    {
      title: "Agentic AI and research-grounded reasoning",
      paragraphs: [
        "The Gemini assistant interprets natural-language management questions into structured analytical requests. LangGraph orchestrates validation, analytical execution, evidence retrieval and response assembly.",
        "Numerical recommendations are produced by the analytical engine rather than invented by the language model. Missing parameters trigger clarification requests.",
      ],
      bullets: [
        "Structured intent extraction and parameter validation.",
        "Deterministic analytical tool execution.",
        "Research document retrieval and grounded responses.",
        "Transparent analytical execution trace.",
        "Restricted AI demonstration access and session request safeguards.",
      ],
    },
    {
      title: "Deployment and engineering validation",
      paragraphs: [
        "Release v2.0.1 is deployed on Streamlit Cloud. Local and cloud reference-scenario results agree.",
        "The software test suite passes 214 automated tests. The original mathematical research also retains its independent replay of 48,320 records with zero mismatches.",
        "The application is a research prototype rather than a production maritime control system.",
      ],
    },
    {
      title: "Academic research foundation",
      paragraphs: [
        "The following sections preserve the original deterministic M.Tech research, mathematical formulation, independent replay and bounded sensitivity experiments.",
        "The predictive, stochastic, economic and agentic layers are subsequent engineering extensions. Full operational vessel scheduling and warehouse release optimization remain future research directions.",
      ],
    },

    {
      title: "Research motivation",
      paragraphs: [
        "Maritime disruptions can introduce schedule delays that propagate across consecutive vessel port calls. Recovery decisions influence the persistence and magnitude of downstream delays.",
        "This research investigates how alternative mathematical recovery allowances affect cascading delays under controlled disruption conditions.",
      ],
    },
    {
      title: "Research scope",
      paragraphs: [
        "The implemented study is a deterministic comparative simulation framework based on historical port-call records.",
        "The broader Dynamic Geopolitical Vessel Schedule Recovery Problem, or DG-VSRP, remains a proposed research direction rather than a fully implemented optimization model.",
      ],
    },
    {
      title: "Data engineering and reconciliation",
      paragraphs: [
        "The final experimental population contains 604 historical port calls across 155 vessels and 19 ports.",
        "Data preparation investigates vessel identifiers, timestamp provenance, repeated port-call representations and chronological consistency.",
      ],
      bullets: [
        "Vessel identity and schema validation.",
        "Timestamp source separation.",
        "Repeated port-call investigation.",
        "Voyage consistency and overlap analysis.",
        "Chronological vessel sequence construction.",
      ],
    },
    {
      title: "Controlled disruption scenarios",
      paragraphs: [
        "Sixteen scenarios are constructed using four disruption durations and four levels of affected inter-port links.",
        "Combining these scenarios with five recovery policies produces 80 scenario-policy combinations and 48,320 call-level records.",
        "The scenarios are hypothetical experiments rather than reconstructed real-world geopolitical disruptions.",
      ],
    },
    {
      title: "Mathematical delay propagation",
      paragraphs: [
        "The deterministic simulation propagates delay across consecutive represented vessel calls while applying scenario-specific disruption inputs and policy-dependent recovery allowances.",
        "Recovery and residual delays are constrained to remain non-negative. The independent audit reconstructs the primary recurrence and verifies the recorded outputs.",
        "The mathematical formulation documentation provides the exact recurrence and implementation assumptions.",
      ],
    },
    {
      title: "Recovery policy design",
      paragraphs: [
        "Five policies compare no recovery, fixed recovery allowances and proportional recovery allowances.",
      ],
      bullets: [
        "P0: No recovery.",
        "P1: Fixed six-hour recovery.",
        "P2: Fixed twelve-hour recovery.",
        "P3: 25% of current delay, capped at six hours.",
        "P4: 50% of current delay, capped at twelve hours.",
      ],
    },
    {
      title: "Primary experimental findings",
      paragraphs: [
        "The no-recovery baseline produces an average departure delay of 36.84 hours.",
        "The fixed twelve-hour policy achieves the lowest mean departure delay among the five tested policies, at 15.11 hours.",
        "The audited relative reduction is 58.98%. The proportional 50% policy is the second-best primary performer, with an average departure delay of 16.11 hours.",
      ],
    },
    {
      title: "Fixed-credit bounded sensitivity analysis",
      paragraphs: [
        "A separate sensitivity experiment restricts requested recovery allowances using observed inter-call elapsed time.",
        "The fixed-credit bounded experiment produces a 55.18% reduction relative to its corresponding no-recovery baseline.",
        "Observed elapsed time is a mathematical bound and does not establish physically available vessel recovery time.",
      ],
    },
    {
      title: "Adaptive bounded recovery",
      paragraphs: [
        "The independent research audit identifies limitations in fixed-credit replay and introduces state-dependent adaptive bounded recovery.",
        "The adaptive sensitivity experiment produces a 56.33% reduction relative to its corresponding no-recovery baseline.",
        "The audited adaptive P2 versus P1 comparison contains zero monotonicity violations. The adaptive experiment does not replace the original primary results.",
      ],
    },
    {
      title: "Independent computational verification",
      paragraphs: [
        "All 48,320 primary call-level records were independently replayed with zero mismatches and a maximum replay error of zero hours.",
        "The original primary experiment reports 10 successful computational checks. The subsequent independent research audit reports 13 of 13 mathematical validation checks.",
        "The audited repository version is 3620762.",
      ],
    },
    {
      title: "Application and decision support",
      paragraphs: [
        "The Streamlit dashboard separates real-world maritime context from controlled research simulation outputs.",
        "It supports scenario exploration, recovery-policy comparison and transparent presentation of computational validation evidence.",
      ],
      bullets: [
        "Live Overview",
        "Strait Map",
        "Scenario Explorer",
        "Decision Brief",
        "Validation Log",
      ],
    },
    {
      title: "Research limitations",
      paragraphs: [
        "The reported delay reductions are mathematical simulation outcomes, not measured operational improvements.",
      ],
      bullets: [
        "Recovery allowances are hypothetical.",
        "Actual vessel speed changes are not verified.",
        "AIS-confirmed Strait transit is not established.",
        "Port and berth capacity are not modeled.",
        "Fuel consumption and emissions are not evaluated.",
        "Navigational safety is not established.",
        "Economic extensions use hypothetical recovery costs; realized financial benefits have not been measured.",
        "The complete DG-VSRP optimization framework remains future work.",
      ],
    },
    {
      title: "Research contribution",
      paragraphs: [
        "The central contribution is a structured, reproducible experimental framework for evaluating cascading maritime schedule delays and comparing alternative recovery policies.",
        "Independent replay and bounded sensitivity experiments strengthen computational credibility while preserving a clear distinction between mathematical validity and real-world operational feasibility.",
      ],
    },
  ],
};
