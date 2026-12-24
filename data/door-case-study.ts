import type { CaseStudy } from "./case-studies";

export const doorCaseStudy: CaseStudy = {
  subtitle:
    "Transform architectural drawings into verified engineering data and auditable commercial estimates.",

  status: "v1.1.1 — Cloud-validated business workflow with public demo privacy safeguards",

  summary:
    "An end-to-end construction document intelligence application combining computer vision, native PDF extraction, adaptive OCR, engineering verification and commercial estimation. A manager-operated workspace supports source inspection, human approval, project-specific pricing and downloadable business reports.",

  github: "",

  liveApplication:
    "https://door-schedule-ai.streamlit.app/",

  documentation: "",

  metrics: [
    {
      value: "97.73%",
      label: "Development core-field accuracy",
      context: "258 of 264 expected fields",
    },
    {
      value: "+29.17 pp",
      label: "Accuracy improvement",
      context: "Against original OCR baseline",
    },
    {
      value: "92.77%",
      label: "Development error reduction",
      context: "83 errors reduced to 6",
    },
    {
      value: "87/88",
      label: "Exact identifier matches",
      context: "Three development drawings",
    },
    {
      value: "95.45%",
      label: "Complete correct records",
      context: "84 of 88 reference records",
    },
    {
      value: "274/274",
      label: "Local regression tests",
      context: "Full regression suite",
    },
    {
      value: "250/250",
      label: "Portable regression tests",
      context: "Expanded CI-compatible suite",
    },
    {
      value: "48",
      label: "Cloud extraction records",
      context: "New Melle acceptance demonstration",
    },
  ],

  architecture: [
    "Architectural PDF ingestion",
    "Page and schedule region selection",
    "Classical geometry and pretrained Table Transformer",
    "Native PDF text extraction",
    "Adaptive cell-level OCR",
    "Identifier and dimension normalization",
    "Multi-source reconciliation",
    "Conflict and ambiguity detection",
    "Source-linked human verification",
    "Project-specific quantities and rates",
    "Commercial eligibility validation",
    "Cost estimation and pending-item reporting",
    "CSV and Excel reporting",
    "Optional SQLite persistence for trusted private local operation",
    "Cloud-hosted Streamlit application",
  ],

  sections: [
    {
      title: "Business problem",
      paragraphs: [
        "Construction estimation teams must convert architectural door schedules into structured information before preparing material requirements and commercial estimates.",
        "Manual transcription introduces repetitive work and potential errors in identifiers, dimensions and downstream pricing. The application addresses this workflow through assisted extraction and auditable engineering review.",
      ],
    },
    {
      title: "Manager-operated business workflow",
      paragraphs: [
        "A user selects an architectural schedule, extracts structured records, inspects source evidence, confirms engineering values and enters verified quantities and package rates.",
        "The application generates an estimate only for commercially eligible records. Unconfirmed, incomplete or unmapped records remain pending.",
      ],
      bullets: [
        "Upload an authorized architectural drawing.",
        "Select the schedule region and recognition method.",
        "Inspect and correct extracted engineering fields.",
        "Confirm verified records.",
        "Enter opening quantities and package rates.",
        "Generate and export the commercial estimate.",
        "Retain results through CSV and Excel exports in public demonstration mode.",
      ],
    },
    {
      title: "Multi-source document intelligence",
      paragraphs: [
        "The recognition pipeline combines native PDF text and adaptive OCR. Geometry-based table analysis and optional pretrained Table Transformer predictions support structure recognition.",
        "Source agreement, disagreement and ambiguity are recorded explicitly. Conflicting or unresolved values require human verification rather than unconditional acceptance.",
      ],
    },
    {
      title: "Technical evaluation",
      paragraphs: [
        "Across three development drawings containing 88 reference records and 264 core fields, the original OCR baseline recovered 181 correct fields.",
        "Identifier normalization increased this to 233 fields. Multi-source recognition subsequently recovered 258 fields, reaching 97.73% development accuracy.",
        "The final system matched 87 of 88 reference identifiers and recovered 84 complete correct records. Six expected fields remained missing.",
      ],
    },
    {
      title: "Classical versus pretrained AI",
      paragraphs: [
        "On the selected Tarrant structure benchmark, classical extraction recovered 15 of 15 core fields, standalone Table Transformer recovered 2 of 15 and the hybrid method recovered 15 of 15.",
        "The result supports domain-specific baseline evaluation and selective use of pretrained models rather than assuming neural models always outperform classical methods.",
      ],
    },
    {
      title: "Comparison with general-purpose AI",
      paragraphs: [
        "On one development drawing, a general-purpose Codex agent recovered 142 of 144 core fields, compared with 141 of 144 for the specialized application.",
        "The agent used document-specific extraction and verification logic. The specialized system provides a reusable review, estimation and reporting workflow.",
        "This single comparison does not establish general accuracy superiority or a speed advantage. The two execution boundaries differ.",
      ],
    },
    {
      title: "Cloud business acceptance",
      paragraphs: [
        "The hosted application reproduced 48 extracted records, 123 source agreements, nine source conflicts and three unresolved fields.",
        "A controlled commercial demonstration confirmed one record and entered two openings at an illustrative USD 500 package rate. The application produced a USD 1,000 benchmark subtotal and retained 47 records as pending.",
        "The quantities and rates were synthetic demonstration inputs, not verified procurement quantities or supplier quotations.",
      ],
    },
    {
      title: "Commercial safeguards",
      paragraphs: [
        "Pricing is based on confirmed engineering records and explicitly supplied opening counts and package rates.",
        "The system excludes unresolved or unconfirmed records from priced totals and preserves source references for review.",
      ],
      bullets: [
        "Strict reviewer confirmation.",
        "Review-row identity validation when IDs are supplied.",
        "Duplicate identifier safeguards.",
        "Missing quantity and rate checks.",
        "Stale estimate invalidation.",
        "Source-linked commercial reporting.",
      ],
    },
    {
      title: "Public demonstration privacy safeguards",
      paragraphs: [
        "The v1.1.1 release disables shared project persistence by default in public demonstration mode.",
        "Normal and incognito browser checks confirmed that saved project discovery and restoration controls were unavailable. Extraction, review, estimation and reporting remained operational.",
      ],
      bullets: [
        "Shared project saving and restoration disabled in public mode.",
        "CSV and Excel exports remain available.",
        "Optional persistence for trusted private local operation.",
        "Only non-confidential demonstration documents should be uploaded.",
        "Source repository and technical documentation are private.",
        "Production authentication and comprehensive security auditing remain outside the validated scope.",
      ],
    },
    {
      title: "Financial business case",
      paragraphs: [
        "A scenario-based model estimates potential labor capacity released through assisted processing.",
        "Under the illustrative base case of 100 schedules per month, 20 minutes of manual processing, six minutes of assisted processing, USD 25 hourly labor cost, USD 50 monthly operating cost and USD 1,000 implementation investment, the modeled first-year net benefit is USD 5,400.",
        "These assumptions imply 1.875 months of payback and 540% first-year modeled ROI. Actual productivity, adoption and realized commercial savings have not been measured.",
      ],
    },
    {
      title: "Software engineering and validation",
      paragraphs: [
        "The v1.1.1 implementation passed 274 local regression tests and 250 portable tests, including 10 privacy-specific regression tests. GitHub Actions runs 11 and 12 passed successfully.",
        "The privacy safeguards were integrated at commit 21ce871. Release v1.1.1 was published at d3e2fac. The hosted application was checked in normal and incognito browser sessions.",
      ],
      bullets: [
        "Python, PyMuPDF, OpenCV and Tesseract.",
        "PyTorch and pretrained Table Transformer.",
        "Streamlit and FastAPI.",
        "SQLite, CSV and Excel.",
        "Pytest and GitHub Actions.",
      ],
    },
    {
      title: "Failure analysis and limitations",
      paragraphs: [
        "A difficult held-out drawing produced zero exact identifier matches and 0% exact-match core-field accuracy. Development accuracy must not be generalized to arbitrary drawings.",
        "Experimental preprocessing and confidence thresholds did not reliably resolve the failure. These changes were excluded from the release.",
      ],
      bullets: [
        "Manual schedule selection and mapping may be required.",
        "Difficult scans and complex identifiers remain challenging.",
        "Independent native-text generalization remains unverified.",
        "Automatic quantity takeoff is not implemented.",
        "Supplier pricing and ERP integration are not implemented.",
        "Production authentication and durable cloud storage are not established.",
        "Commercial savings have not been independently measured.",
      ],
    },
    {
      title: "Business implications",
      paragraphs: [
        "The primary contribution is an integrated workflow that converts architectural documents into reviewable engineering information and controlled commercial estimates.",
        "The application demonstrates ownership across document intelligence, evaluation, failure analysis, software engineering, deployment and business decision support.",
      ],
    },
  ],
};
