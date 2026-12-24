import { doorCaseStudy } from "./door-case-study";
import { pumpCaseStudy } from "./pump-case-study";
import { shipmentCaseStudy } from "./shipment-case-study";
import { hormuzCaseStudy } from "./hormuz-case-study";

export type CaseStudyMetric = {
  value: string;
  label: string;
  context: string;
};

export type CaseStudySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Benchmark = {
  dataset: string;
  environment: string;
  correct: number;
  total: number;
};

export type CaseStudy = {
  subtitle: string;
  status: string;
  summary: string;
  metrics: CaseStudyMetric[];
  architecture: string[];
  sections: CaseStudySection[];
  benchmarks?: Benchmark[];
  github?: string;
  documentation?: string;
  liveApplication?: string;
};

export const caseStudies: Record<string, CaseStudy> = {
  "predictive-maintenance": pumpCaseStudy,
  "shipment-cost-prediction": shipmentCaseStudy,
  "strait-of-hormuz": hormuzCaseStudy,

  "door-schedule-ai": doorCaseStudy,
};
