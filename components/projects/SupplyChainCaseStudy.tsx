import Link from "next/link";
import Image from "next/image";
import SupplyChainScenarios from "./SupplyChainScenarios";

const repository =
  "https://github.com/abhisarthak/AI-Driven-Circular-Supply-Chain-Optimization";

const metrics = [
  ["R$391,321.05", "Modeled net recovery value"],
  ["5,567", "Simulated products allocated"],
  ["90.01%", "Non-disposal rate"],
  ["R$1,871.69", "Incremental value over greedy"],
  ["30/30", "Optimal stochastic scenarios"],
  ["118", "Automated tests passed"],
  ["96,470", "Historical delivered orders"],
  ["110,189", "Historical order items"],
  ["20,016", "Eligible binary variables"],
  ["5,572", "Live model constraints"],
  ["0.6835", "Retrospective ML ROC-AUC"],
  ["v1.0.0", "Stable public release"],
];

const architecture = [
  ["01", "Business data", "Upload returned-product CSV data or select a demonstration dataset."],
  ["02", "Input validation", "Validate identifiers, prices, freight costs and recovery conditions."],
  ["03", "Business configuration", "Configure processing capacities, disposal limits and recovery economics."],
  ["04", "Live optimization", "Calculate the optimal feasible recovery allocation using MILP and CBC."],
  ["05", "Strategy comparison", "Compare feasible rule-based, economic greedy and optimized decisions."],
  ["06", "Management delivery", "Review financial results, capacity utilization and downloadable allocation reports."],
];

const capacityRows = [
  ["Reselling", "R$2,086.82", "R$3,814.93", "R$15.3927"],
  ["Repair", "R$567.75", "R$1,052.89", "R$2.9997"],
  ["Refurbishment", "R$0", "R$0", "R$0"],
  ["Recycling", "R$0", "R$0", "R$0"],
];

function StudyTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="supply-table-wrapper">
      <table className="supply-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map((value, column) => (
                <td key={column}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SupplyChainCaseStudy() {
  return (
    <main className="section">
      <div className="container">

        <Link href="/#projects" className="project-link">
          ← Back to projects
        </Link>

        <div className="case-study-header">
          <p className="eyebrow">
            Operations Research / Supply Chain Intelligence
          </p>

          <h1>Circular Supply Chain Intelligence</h1>

          <p>
            A deployed decision-support application that transforms
            returned-product data into economically optimized
            recovery plans under operational constraints.
          </p>

          <div className="tags">
            {[
              "Python",
              "Operations Research",
              "MILP",
              "PuLP",
              "CBC",
              "XGBoost",
              "SciPy",
              "Streamlit",
              "Sensitivity Analysis",
            ].map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <div className="supply-actions">
            <a
              href="https://circular-supply-chain-intelligence.streamlit.app/"
              className="button button-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Launch live application
            </a>
            <a
              href={`${repository}/releases/tag/v1.0.0`}
              className="button button-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Release v1.0.0
            </a>
            <a
              href={repository}
              className="button button-primary"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub repository
            </a>

            <a
              href={`${repository}/blob/v1.0.0/docs/VALIDATION_REPORT.md`}
              className="button"
              target="_blank"
              rel="noreferrer"
            >
              Validation report
            </a>

            <a
              href={`${repository}/blob/v1.0.0/docs/REPRODUCTION_GUIDE.md`}
              className="button"
              target="_blank"
              rel="noreferrer"
            >
              Reproduction guide
            </a>
          </div>
        </div>

        <div className="body-copy">

          <section className="study-section">
            <p className="eyebrow">Executive summary</p>
            <h2>From business data to actionable recovery decisions</h2>
            <p>
              The application helps reverse-logistics managers determine
              whether returned products should be resold, repaired,
              refurbished, recycled or disposed of while maximizing
              modeled net recovery value.
            </p>
            <p>
              Managers can upload business data, configure operational
              constraints, run optimization and download actionable
              recovery plans without writing code.
            </p>
            <div className="supply-metrics">
              {metrics.map(([value, label]) => (
                <div className="supply-metric" key={label}>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <p className="supply-note">
              Financial outcomes are modeled, not realized commercial
              savings. Historical orders and simulated returns are
              distinct populations.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">Working application</p>
            <h2>Manager-operated recovery workspace</h2>
            <p>
              Actual application screenshots showing the business
              input interface and optimization results.
            </p>

            <figure className="my-6">
              <Image
                src="/images/projects/circular-supply-chain/dashboard-overview.png"
                alt="Circular supply chain live recovery workspace"
                width={1600}
                height={1200}
                className="w-full h-auto rounded-xl border border-slate-200"
              />
              <figcaption className="mt-3 text-sm text-slate-500">
                Business data selection and recovery workspace.
              </figcaption>
            </figure>

            <figure className="my-6">
              <Image
                src="/images/projects/circular-supply-chain/business-results.png"
                alt="Validated recovery optimization and management results"
                width={1600}
                height={1200}
                className="w-full h-auto rounded-xl border border-slate-200"
              />
              <figcaption className="mt-3 text-sm text-slate-500">
                Optimization results and financial decision support.
              </figcaption>
            </figure>
          </section>

          <section className="study-section">
            <p className="eyebrow">01 / Business problem</p>
            <h2>Supply chain decision complexity</h2>

            <p>
              E-commerce operations face uncertain demand,
              delivery delays, returned products and limited
              processing capacity. Recovery decisions must
              balance economic value against disposal reduction
              while respecting pathway eligibility and operational
              constraints.
            </p>

            <p>
              This project examines how predictive and
              prescriptive analytics can support these decisions
              through a reproducible research framework.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">02 / System architecture</p>
            <h2>Analytical framework</h2>

            <div className="supply-architecture">
              {architecture.map(([number, title, description]) => (
                <div className="architecture-node" key={number}>
                  <p className="eyebrow">{number}</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>

            <p className="supply-note">
              The recovery workflow is executable end to end.
              Delivery-risk prediction and stochastic inventory
              research remain separate analytical modules.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">03 / Data engineering</p>
            <h2>Historical e-commerce data</h2>

            <p>
              The Brazilian Olist dataset contains nine
              relational datasets and 1,550,922 raw records.
              Data preparation produced 96,470 valid delivered
              orders and 110,189 order-item records.
            </p>

            <p>
              Independent reconciliation verified order
              identifiers, relational integrity, selected
              aggregated features and delivery labels.
            </p>

            <StudyTable
              headers={["Data characteristic", "Verified value"]}
              rows={[
                ["Delivered orders", "96,470"],
                ["Late orders", "7,826"],
                ["Late delivery rate", "8.11%"],
                ["Recorded payment value", "R$15,421,082.85"],
              ]}
            />

            <p>
              Dataset source:{" "}
              <a
                href="https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce"
                target="_blank"
                rel="noreferrer"
              >
                Brazilian E-Commerce Public Dataset by Olist
              </a>.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">04 / Stochastic optimization</p>
            <h2>Inventory decisions under uncertain demand</h2>

            <p>
              Demand is modeled using a normal distribution
              with mean 10,000 and standard deviation 2,500.
              Grid search and continuous analytical optimization
              are used to compare linear and closed-loop
              supply chain models.
            </p>

            <StudyTable
              headers={[
                "Model",
                "Grid-search quantity",
                "Analytical quantity",
                "Analytical expected profit",
              ]}
              rows={[
                [
                  "Linear supply chain",
                  "9,250",
                  "9,277.0014",
                  "1,420,187.51",
                ],
                [
                  "Closed-loop supply chain",
                  "7,750",
                  "7,666.1942",
                  "1,047,601.98",
                ],
              ]}
            />

            <p>
              Analytical first-order conditions and negative
              second derivatives were independently verified.
              Results depend on the assumed demand distribution
              and economic coefficients.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">05 / Predictive analytics</p>
            <h2>Delivery-risk intelligence</h2>
            <p>
              Logistic regression, random forest and XGBoost were
              investigated using chronological evaluation and
              label-availability controls. The final logistic
              regression model uses 29 engineered features.
            </p>

            <StudyTable
              headers={["Evaluation population", "Orders"]}
              rows={[
                ["Training", "64,403"],
                ["Validation", "12,611"],
                ["Retrospective test", "14,468"],
              ]}
            />

            <StudyTable
              headers={["Metric", "Logistic regression", "Business rule"]}
              rows={[
                ["ROC-AUC", "0.6835", "0.7865"],
                ["Average precision", "0.1133", "0.2970"],
                ["Monitoring workload", "25%", "25%"],
                ["Late orders identified", "405", "635"],
                ["Recall", "42.41%", "66.49%"],
                ["Risk concentration lift", "1.70x", "2.66x"],
              ]}
            />

            <p>
              The simple business rule outperformed the ML model
              on the final retrospective period at equal workload.
              Model selection must therefore consider business
              baselines, not predictive complexity alone.
            </p>

            <p className="supply-note">
              The evaluation period was previously examined.
              Prospective performance and live ML inference
              have not been established.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">06 / Robustness validation</p>
            <h2>Performance across stochastic return scenarios</h2>

            <StudyTable
              headers={["Validation metric", "Result"]}
              rows={[
                ["Independent simulation seeds", "30"],
                ["Strategy evaluations", "90"],
                ["Optimal scenarios", "30/30"],
                ["Mean optimized recovery value", "R$395,339.68"],
                ["Mean gain over economic greedy", "0.4966%"],
                ["Mean absolute gain over greedy", "R$1,950.79"],
                ["Minimum gain over greedy", "0.4170%"],
                ["Maximum gain over greedy", "0.5822%"],
                ["Mean non-disposal rate", "90.0085%"],
              ]}
            />

            <p className="supply-note">
              Robustness covers random return selection under fixed
              economic and capacity assumptions, not all possible
              commercial operating conditions.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">07 / Return simulation</p>
            <h2>Constructing a reproducible recovery population</h2>

            <p>
              Returns are simulated rather than observed.
              Explicit heuristic probabilities and recovery
              assumptions are applied to the historical
              order-item population.
            </p>

            <StudyTable
              headers={["Simulation parameter", "Value"]}
              rows={[
                ["Source population", "110,189"],
                ["Random seed", "42"],
                ["Expected simulated returns", "5,655.21"],
                ["Realized simulated returns", "5,567"],
                ["Simulated return rate", "5.0522%"],
                ["Standard deviation", "70.368"],
              ]}
            />
          </section>

          <section className="study-section">
            <p className="eyebrow">08 / Mathematical optimization</p>
            <h2>Capacity-constrained recovery allocation</h2>

            <p>
              The optimization model allocates simulated
              returned items across resale, repair,
              refurbishment, recycling and disposal.
              PuLP provides the modeling interface and CBC
              solves the binary optimization problem.
            </p>

            <p>
              Let x(i,j) denote the binary decision to assign
              item i to recovery pathway j, and let v(i,j)
              represent its modeled economic contribution.
            </p>

            <div className="supply-equation">
              Maximize Z = Σᵢ Σⱼ v(i,j) x(i,j)
            </div>

            <StudyTable
              headers={["Constraint", "General formulation"]}
              rows={[
                ["Unique assignment", "Σⱼ x(i,j) = 1, for every i"],
                ["Eligibility", "x(i,j) ≤ e(i,j)"],
                ["Processing capacity", "Σᵢ x(i,j) ≤ C(j)"],
                ["Disposal limit", "Σᵢ x(i,disposal) ≤ floor(αN)"],
                ["Decision domain", "x(i,j) ∈ {0,1}"],
              ]}
            />

            <p>
              Here e(i,j) represents pathway eligibility,
              C(j) represents processing capacity, α is
              the permitted disposal proportion and N is
              the simulated item population.
            </p>

            <p>
              The live implementation uses 20,016 eligible binary
              decision variables and 5,572 constraints for
              the balanced historical simulation, reproducing
              the original audited objective.
            </p>

            <p className="supply-note">
              The equations summarize the constraint structure.
              Refer to the repository for the exact implemented
              coefficients and scenario parameters.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">09 / Policy trade-offs</p>
            <h2>Economic value versus circular recovery</h2>

            <StudyTable
              headers={[
                "Disposal cap",
                "Modeled value",
                "Non-disposal rate",
              ]}
              rows={[
                ["20%", "R$392,359.49", "83.46%"],
                ["10%", "R$391,321.05", "90.01%"],
                ["5%", "R$389,319.41", "95.01%"],
                ["2%", "R$387,540.57", "98.01%"],
                ["0%", "R$385,064.18", "100.00%"],
              ]}
            />

            <SupplyChainScenarios />

            <p>
              All five scenario objectives were independently
              reproduced with optimal solver status.
              Non-disposal rate is an allocation-based
              circularity proxy, not a measured environmental
              life-cycle impact.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">10 / Optimality verification</p>
            <h2>LP relaxation and feasible benchmarking</h2>

            <StudyTable
              headers={["Optimality metric", "Result"]}
              rows={[
                ["MILP objective", "R$391,321.0471"],
                ["LP upper bound", "R$391,321.0471"],
                ["Fractional LP variables", "0"],
                ["Integrality gap", "Zero within tolerance"],
              ]}
            />

            <p>
              The audited formulation exhibits a capacitated
              bipartite assignment structure with integral
              extreme points.
            </p>

            <h3>Corrected feasible benchmark comparison</h3>

            <StudyTable
              headers={["Method", "Modeled recovery value"]}
              rows={[
                ["Feasible rule-based heuristic", "R$384,990.61"],
                ["Feasible economic greedy", "R$389,449.36"],
                ["MILP", "R$391,321.05"],
              ]}
            />

            <p>
              MILP achieves R$1,871.6879 additional modeled
              value, or 0.480599% improvement over the
              strongest tested feasible heuristic, at the
              same non-disposal rate.
            </p>

            <p>
              An earlier heuristic was excluded because it
              contained 1,117 prohibited assignments and
              exceeded repair capacity by 741 items.
              The earlier 4.97% improvement claim is invalid.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">11 / Capacity planning</p>
            <h2>Sensitivity analysis and shadow prices</h2>

            <p>
              Eight one-at-a-time capacity expansion
              experiments were conducted under the 10%
              disposal cap.
            </p>

            <StudyTable
              headers={[
                "Pathway",
                "10% expansion gain",
                "20% expansion gain",
                "Shadow price",
              ]}
              rows={capacityRows}
            />

            <p>
              Reselling provides the highest modeled
              expansion benefit among the tested alternatives.
              The baseline disposal allowance shadow price
              is R$5.2600.
            </p>

            <p className="supply-note">
              Expansion costs are not included. These gains
              are not net investment returns.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">12 / Application engineering</p>
            <h2>Live business decision engine</h2>

            <p>
              The deployed Streamlit application accepts external
              CSV inputs and solves new recovery optimization
              problems interactively.
            </p>

            <StudyTable
              headers={["Historical simulation financials", "Modeled value"]}
              rows={[
                ["Gross recovery revenue", "R$540,117.89"],
                ["Processing cost", "R$60,854.23"],
                ["Reverse freight cost", "R$87,942.61"],
                ["Net recovery value", "R$391,321.05"],
              ]}
            />

            <ul>
              <li>Live CSV ingestion and input validation.</li>
              <li>Configurable recovery economics and capacities.</li>
              <li>Dynamic optimization and feasible benchmarks.</li>
              <li>Financial reconciliation and capacity utilization.</li>
              <li>Downloadable product allocations and reports.</li>
              <li>Six supporting analytical dashboard sections.</li>
            </ul>
          </section>

          <section className="study-section">
            <p className="eyebrow">13 / Engineering validation</p>
            <h2>Reproducibility and software testing</h2>

            <StudyTable
              headers={["Validation characteristic", "Result"]}
              rows={[
                ["Automated tests", "118 passed"],
                ["Stochastic scenarios", "30/30 optimal"],
                ["Release", "v1.0.0"],
                ["Release commit", "f474bc0"],
                ["Application", "Public Streamlit deployment"],
                ["Optimization solver", "PuLP 3.3.2 / CBC"],
              ]}
            />

            <p>
              Validation covers input handling, financial reconciliation,
              optimization feasibility, benchmark comparisons,
              report generation and application execution.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">14 / Research limitations</p>
            <h2>Assumptions and operational readiness</h2>

            <ul>
              <li>Returns and recovery conditions are simulated.</li>
              <li>Economic coefficients and capacities are assumed.</li>
              <li>Retrospective ML performance does not establish prospective usefulness.</li>
              <li>Historical threshold analysis is exploratory.</li>
              <li>Historical analysis is restricted to delivered orders.</li>
              <li>Non-disposal rate is not environmental LCA.</li>
              <li>Economic values are not realized savings.</li>
              <li>Capacity expansion costs are not observed.</li>
              <li>Production-scale performance and commercial integration remain unverified.</li>
              <li>Predictive and recovery components are not fully coupled.</li>
            </ul>
          </section>

          <section className="study-section">
            <p className="eyebrow">15 / Business implications</p>
            <h2>Evidence-based supply chain decisions</h2>

            <p>
              The project demonstrates how mathematical
              optimization can compare feasible recovery
              decisions, quantify economic trade-offs and
              identify potentially valuable capacity
              expansions.
            </p>

            <p>
              The public application demonstrates end-to-end
              delivery of a reproducible business decision-support
              prototype, without claiming measured commercial
              savings or production-grade readiness.
            </p>

            <div className="supply-actions">
              <a
                href={repository}
                className="button button-primary"
                target="_blank"
                rel="noreferrer"
              >
                Explore source code
              </a>

              <a
                href={`${repository}/blob/v1.0.0/docs/VALIDATION_REPORT.md`}
                className="button"
                target="_blank"
                rel="noreferrer"
              >
                Read technical validation
              </a>
            </div>
          </section>

        </div>

        <nav
          className="study-navigation"
          aria-label="Project navigation"
        >
          <div>
            <Link href="/projects/predictive-maintenance">
              <small>← Previous project</small>
              <strong>Industrial Pump Condition Monitoring &amp; Maintenance Optimization</strong>
            </Link>
          </div>

          <div>
            <Link href="/projects/shipment-cost-prediction">
              <small>Next project →</small>
              <strong>Global Shipment Cost Prediction &amp; Risk Intelligence</strong>
            </Link>
          </div>
        </nav>

      </div>
    </main>
  );
}
