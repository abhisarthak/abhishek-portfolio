export type PreviewScreen = {
  src: string;
  title: string;
  label: string;
  alt: string;
  description: string;
  width: number;
  height: number;
};

export const projectPreviews = {
  "door-schedule-ai": [
    {
      src: "/images/projects/door-schedule-ai/dashboard-overview.png",
      label: "Extraction & review",
      title: "Multi-source recognition and engineering review",
      alt: "Multi-source extraction summary and engineering review workspace",
      description: "Multi-source recognition and human verification: 48 extracted records, 123 source agreements, nine conflicts and three unresolved fields.",
      width: 882,
      height: 1206,
    },
    {
      src: "/images/projects/door-schedule-ai/business-results.png",
      label: "Estimation",
      title: "Controlled commercial estimation",
      alt: "Commercial estimation dashboard showing synthetic benchmark pricing",
      description: "Controlled commercial estimation: USD 1,000 benchmark subtotal, two priced openings and 47 pending items. Synthetic pricing only.",
      width: 1308,
      height: 714,
    },
  ],
  "predictive-maintenance": [
    {
      src: "/images/projects/industrial-maintenance/dashboard-overview.png",
      label: "Maintenance planner",
      title: "Industrial Maintenance Intelligence workspace",
      alt: "Industrial Maintenance Intelligence application overview",
      description: "Maintenance planner with financial assumptions, equipment-specific costs, operational constraints and risk policy.",
      width: 1498,
      height: 3482,
    },
    {
      src: "/images/projects/industrial-maintenance/business-results.png",
      label: "Optimization results",
      title: "Maintenance optimization results",
      alt: "Maintenance optimization results showing modeled economic benefit and risk coverage",
      description: "Default research scenario: INR 21.02 lakh modeled net benefit, 37 selected recording-based candidates, 148 maintenance hours and 62.71% high-risk coverage.",
      width: 1498,
      height: 2758,
    },
  ],
  "circular-supply-chain": [
    {
      src: "/images/projects/circular-supply-chain/dashboard-overview.png",
      label: "Recovery workspace",
      title: "Business data and recovery workspace",
      alt: "Circular supply chain live recovery workspace",
      description: "Eight-product quick demonstration: business data validation, operating constraints and recovery economics.",
      width: 1364,
      height: 2015,
    },
    {
      src: "/images/projects/circular-supply-chain/business-results.png",
      label: "Optimization results",
      title: "Recovery optimization and management results",
      alt: "Validated recovery optimization and management results",
      description: "Illustrative eight-product optimization: BRL 1,041.80 modeled net recovery value and 100% non-disposal. Not historical simulation results or realized savings.",
      width: 1364,
      height: 1836,
    },
  ],
  "shipment-cost-prediction": [
    {
      src: "/images/projects/shipment-cost-prediction/dashboard-overview.png",
      label: "Executive dashboard",
      title: "Executive intelligence dashboard",
      alt: "Executive intelligence dashboard",
      description: "Validated expenditure, shipment coverage and held-out model performance.",
      width: 1498,
      height: 1658,
    },
    {
      src: "/images/projects/shipment-cost-prediction/business-results.png",
      label: "Expenditure & risk",
      title: "Expenditure and investigation intelligence",
      alt: "Expenditure and investigation intelligence",
      description: "Actual versus predicted expenditure, risk distribution and investigation concentration.",
      width: 1498,
      height: 3032,
    },
  ],
  "strait-of-hormuz": [
    {
      src: "/images/projects/strait-of-hormuz/dashboard-overview.png",
      label: "Decision workspace",
      title: "Manager-operated decision workspace",
      alt: "Manager-operated decision workspace",
      description: "Configure disruption exposure, recovery budgets, delay costs and risk constraints without writing code.",
      width: 1306,
      height: 1044,
    },
    {
      src: "/images/projects/strait-of-hormuz/business-results.png",
      label: "Economic analysis",
      title: "Economic decisions and business value",
      alt: "Economic decisions and business value",
      description: "Compare five recovery policies using expected modeled costs, financial benefits and downside risk.",
      width: 1378,
      height: 1390,
    },
    {
      src: "/images/projects/strait-of-hormuz/ai-assistant.png",
      label: "AI assistant",
      title: "Agentic AI management assistant",
      alt: "Agentic AI management assistant",
      description: "Translate natural-language business questions into structured analytical requests through restricted AI demonstration access.",
      width: 1366,
      height: 1076,
    },
  ],
} satisfies Record<string, PreviewScreen[]>;
