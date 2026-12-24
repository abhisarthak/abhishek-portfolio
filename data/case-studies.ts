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

  "door-schedule-ai": {
    subtitle:
      "Hybrid document intelligence for architectural drawings and construction estimation.",

    status: "Cloud-validated engineering prototype",

    summary:
      "Designed and implemented an end-to-end document intelligence system that converts selected architectural door schedules into structured, reviewable engineering data. The system combines classical computer vision, pretrained table recognition, adaptive OCR, human verification and automated estimation.",

    metrics: [
      {
        value: "154",
        label: "Local tests passed",
        context: "Recorded engineering validation",
      },
      {
        value: "130",
        label: "CI tests passed",
        context: "Remote automated validation",
      },
      {
        value: "36/36",
        label: "Holt local extraction",
        context: "Selected core fields",
      },
      {
        value: "97.22%",
        label: "Holt cloud extraction",
        context: "Before manual correction",
      },
    ],

    architecture: [
      "Architectural PDF ingestion",
      "Page rendering and region selection",
      "Classical geometry and Table Transformer",
      "Hybrid table structure validation",
      "Adaptive cell-level OCR",
      "Dimension normalization",
      "Human verification and correction",
      "Engineering estimation",
      "CSV and Excel reporting",
      "SQLite persistence and application delivery",
    ],

    benchmarks: [
      {
        dataset: "Tarrant",
        environment: "Local",
        correct: 15,
        total: 15,
      },
      {
        dataset: "Holabird",
        environment: "Local",
        correct: 15,
        total: 15,
      },
      {
        dataset: "Holt",
        environment: "Local",
        correct: 36,
        total: 36,
      },
      {
        dataset: "Holt",
        environment: "Cloud",
        correct: 35,
        total: 36,
      },
    ],

    sections: [
      {
        title: "Business problem",
        paragraphs: [
          "Architectural drawings frequently contain door schedules that must be interpreted before construction estimation, procurement and material planning can begin.",
          "Manual transcription is repetitive and can introduce errors in door identifiers, dimensions and fire-rating information. The project investigates how document intelligence can assist this workflow while preserving engineering review.",
        ],
      },
      {
        title: "Data and problem formulation",
        paragraphs: [
          "The system processes architectural PDF drawings containing tabular door schedules. Selected schedule regions from Tarrant, Holabird and Holt were used during development and evaluation.",
          "The extraction problem involves identifying table geometry, associating cells with engineering fields, recognizing text and normalizing values into a structured representation.",
        ],
        bullets: [
          "Door identifiers and marks",
          "Door width and height",
          "Fire-rating information",
          "Table rows and column relationships",
          "OCR confidence and review requirements",
        ],
      },
      {
        title: "Mathematical and technical foundations",
        paragraphs: [
          "The pipeline combines image-coordinate transformations, geometric table analysis, pretrained neural table recognition and optical character recognition.",
          "Spatial consistency between detected rows, columns and cells supports the reconciliation of competing table structure predictions.",
        ],
        bullets: [
          "Image processing and coordinate transformations",
          "Geometric row and column detection",
          "Transformer-based table structure recognition",
          "OCR confidence assessment",
          "Engineering dimension normalization",
        ],
      },
      {
        title: "Methodology and implementation",
        paragraphs: [
          "Architectural PDF pages are rendered and a relevant schedule region is selected. Classical geometry and pretrained Table Transformer predictions provide complementary approaches to table structure recognition.",
          "The hybrid pipeline validates table structure before performing cell-level OCR. Extracted engineering values are normalized and presented for human review before estimation and export.",
        ],
        bullets: [
          "Python, PyMuPDF and OpenCV",
          "PyTorch and Hugging Face Table Transformer",
          "Tesseract OCR",
          "Streamlit application",
          "FastAPI service",
          "SQLite persistence",
          "CSV and Excel reporting",
          "pytest and GitHub Actions",
        ],
      },
      {
        title: "Model comparison and experimental evaluation",
        paragraphs: [
          "On the selected Tarrant benchmark, classical extraction correctly recovered 15 of 15 core fields, standalone Table Transformer recovered 2 of 15, and the hybrid approach recovered 15 of 15.",
          "The result illustrates the importance of evaluating pretrained models against domain-specific classical baselines rather than assuming that a more complex model will always perform better.",
          "The selected Holt cloud benchmark achieved 35 of 36 correct fields before human correction. The remaining field was corrected through the review workflow.",
        ],
      },
      {
        title: "Software engineering and validation",
        paragraphs: [
          "The application separates extraction, table structure recognition, review, estimation, persistence and application delivery into modular engineering components.",
          "The recorded engineering audit reported 154 passing local tests and 130 passing remote CI tests. These results describe the audited development snapshot rather than a guarantee of future execution.",
        ],
      },
      {
        title: "Limitations and failure analysis",
        paragraphs: [
          "The current implementation is a cloud-validated engineering prototype, not a universally validated autonomous construction estimation system.",
        ],
        bullets: [
          "Manual schedule region selection and field mapping may be required.",
          "Extraction performance depends on drawing quality and execution environment.",
          "Arbitrary table layouts are not guaranteed to work.",
          "Complex and metric dimension formats have limited coverage.",
          "Selected development benchmarks are relatively small.",
          "Larger independent evaluation is required before generalizing accuracy claims.",
        ],
      },
      {
        title: "Business implications",
        paragraphs: [
          "The system demonstrates how document intelligence can support construction workflows by converting unstructured drawings into reviewable engineering information.",
          "Potential applications include assisted quantity estimation, procurement preparation, structured schedule management and reducing repetitive transcription.",
          "Commercial time savings, cost reductions and return on investment have not yet been independently measured.",
        ],
      },
    ],

    github:
      "https://github.com/abhisarthak/door-schedule-ai",

    documentation:
      "https://github.com/abhisarthak/door-schedule-ai/tree/docs/comprehensive-documentation",
  },
};
