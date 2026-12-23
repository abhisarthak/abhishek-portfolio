import type { CaseStudy } from "./case-studies";

const repository =
  "https://github.com/abhisarthak/strait-of-hormuz-dashboard";

export const hormuzCaseStudy: CaseStudy = {
  subtitle:
    "Mathematical simulation of cascading vessel schedule delays and recovery policies under controlled maritime disruptions.",

  status: "Independently verified M.Tech research framework",

  summary:
    "Developed a reproducible maritime research framework using historical vessel port-call records, controlled disruption scenarios, deterministic delay propagation and comparative recovery-policy simulation. The research includes independent computational replay, elapsed-time-bounded sensitivity analysis and an interactive decision-support dashboard.",

  github: repository,

  documentation:
    `${repository}/blob/3620762/docs/verification-report.md`,

  metrics: [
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
    "Historical maritime data ingestion",
    "Vessel identifier and schema validation",
    "Timestamp and provenance reconciliation",
    "Port-call sequence construction",
    "Controlled disruption scenario generation",
    "Deterministic delay propagation",
    "Five recovery-policy simulations",
    "Independent call-level replay",
    "Fixed-credit bounded sensitivity analysis",
    "Adaptive bounded recovery analysis",
    "Mathematical validation and reporting",
    "Interactive maritime research dashboard",
  ],

  sections: [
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
        "Recovery costs and financial benefits are not measured.",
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
