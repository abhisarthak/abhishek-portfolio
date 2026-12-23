import Link from "next/link";
import SupplyChainScenarios from "./SupplyChainScenarios";

const repository =
  "https://github.com/abhisarthak/AI-Driven-Circular-Supply-Chain-Optimization";

const metrics = [
  ["1,550,922", "Raw relational records"],
  ["96,470", "Valid delivered orders"],
  ["110,189", "Processed order-item records"],
  ["5,567", "Simulated returned items"],
  ["27,835", "Binary decision variables"],
  ["33,407", "Explicit constraints"],
  ["R$391,321.05", "Balanced modeled recovery value"],
  ["90.01%", "Balanced non-disposal rate"],
  ["0.4806%", "Gain over feasible greedy baseline"],
  ["Zero", "LP integrality gap within tolerance"],
  ["14/14", "Regression tests passed"],
  ["6/6", "Dashboard sections validated"],
];

const architecture = [
  [
    "01",
    "Data engineering",
    "Nine relational datasets, order reconciliation, feature engineering and delivery labels.",
  ],
  [
    "02",
    "Stochastic inventory optimization",
    "Normal demand modeling, expected profit, grid search and analytical optimization.",
  ],
  [
    "03",
    "Predictive analytics",
    "Logistic Regression, Random Forest, XGBoost, threshold analysis and chronological validation.",
  ],
  [
    "04",
    "Return simulation",
    "Heuristic return probabilities, simulated recovery conditions and reproducible random sampling.",
  ],
  [
    "05",
    "Prescriptive optimization",
    "Binary allocation, eligibility, processing capacity, disposal constraints and CBC solver.",
  ],
  [
    "06",
    "Decision intelligence",
    "Feasible benchmarks, LP relaxation, policy trade-offs, shadow prices and capacity planning.",
  ],
];

const modelRows = [
  ["Logistic Regression", "0.649499", "0.142789"],
  ["Random Forest", "0.728005", "0.220320"],
  ["XGBoost", "0.733850", "0.224365"],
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

          <h1>AI-Driven Circular Supply Chain Optimization</h1>

          <p>
            A reproducible research prototype integrating historical
            e-commerce analytics, stochastic inventory optimization,
            machine learning, mixed-integer programming and capacity
            planning.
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
              href={repository}
              className="button button-primary"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub repository
            </a>

            <a
              href={`${repository}/blob/3844640/docs/VALIDATION_REPORT.md`}
              className="button"
              target="_blank"
              rel="noreferrer"
            >
              Validation report
            </a>

            <a
              href={`${repository}/blob/3844640/docs/REPRODUCTION_GUIDE.md`}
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
            <h2>From prediction to prescriptive decisions</h2>

            <p>
              The project investigates complementary supply chain
              decisions: inventory planning, delivery-risk
              prioritization, circular recovery allocation and
              processing-capacity expansion.
            </p>

            <p>
              The strongest contributions are reproducible
              optimization, feasible benchmarking, economic
              trade-off analysis and transparent assessment of
              predictive limitations.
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
              Historical order data and simulated returns are
              distinct populations. Economic results are modeled
              values, not realized savings.
            </p>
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
              These modules are complementary analytical
              components, not a fully coupled operational
              pipeline.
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
            <h2>Historical machine learning evaluation</h2>

            <p>
              Logistic Regression, Random Forest and XGBoost
              were evaluated for identifying late deliveries.
              Class imbalance makes accuracy alone an
              insufficient performance measure.
            </p>

            <StudyTable
              headers={[
                "Classifier",
                "ROC-AUC",
                "Average precision",
              ]}
              rows={modelRows}
            />

            <h3>Threshold-based intervention analysis</h3>

            <p>
              At a historical threshold of 0.10, XGBoost
              flagged 4,498 of 19,294 test orders and captured
              847 of 1,565 actual late deliveries.
            </p>

            <StudyTable
              headers={["Metric", "Result"]}
              rows={[
                ["Monitoring workload", "23.31%"],
                ["Late delivery recall", "54.12%"],
                ["Risk concentration lift", "2.32x"],
              ]}
            />

            <p className="supply-note">
              The threshold was examined using the historical
              test set. These results are exploratory and do
              not establish future operational performance.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">06 / Temporal validation</p>
            <h2>Testing chronological generalization</h2>

            <p>
              A chronological evaluation used approval
              timestamps and label availability checks.
              Random Forest was selected through the
              chronological evaluation procedure.
            </p>

            <StudyTable
              headers={["Evaluation population", "Orders"]}
              rows={[
                ["Training", "64,403"],
                ["Validation", "12,611"],
                ["Test", "14,468"],
              ]}
            />

            <StudyTable
              headers={["Chronological test metric", "Result"]}
              rows={[
                ["ROC-AUC", "0.516534"],
                ["Average precision", "0.065729"],
                ["Recall", "19.8953%"],
                ["Monitoring workload", "23.9425%"],
                ["Risk concentration lift", "0.830961"],
              ]}
            />

            <p>
              The chronological results show weak predictive
              generalization. The current classifier does not
              establish sufficient usefulness for operational
              deployment.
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
              The audited implementation contains 27,835
              binary decision variables and 33,407 explicit
              constraints.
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
            <h2>Decision-support dashboard</h2>

            <p>
              The Streamlit application presents six
              analytical sections using precomputed
              verified results.
            </p>

            <ul>
              <li>Executive Overview</li>
              <li>Delivery Analytics</li>
              <li>ML Evaluation</li>
              <li>Recovery Optimization</li>
              <li>Policy Trade-offs</li>
              <li>Capacity Planning</li>
            </ul>

            <p>
              The application does not perform live model
              inference or solve new optimization problems
              interactively.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">13 / Engineering validation</p>
            <h2>Reproducibility and software testing</h2>

            <StudyTable
              headers={["Validation characteristic", "Result"]}
              rows={[
                ["Operating system", "macOS"],
                ["Python", "3.12.14"],
                ["PuLP", "3.3.2"],
                ["Regression tests", "14/14 passed"],
                ["Dashboard sections", "6/6 passed"],
                ["Recorded test duration", "2.00 seconds"],
                ["Broken Python requirements", "None"],
                ["Audited repository commit", "3844640"],
              ]}
            />

            <p>
              Tests validate saved analytical results and
              dashboard execution. They do not constitute
              complete end-to-end retraining or production
              testing.
            </p>
          </section>

          <section className="study-section">
            <p className="eyebrow">14 / Research limitations</p>
            <h2>Assumptions and operational readiness</h2>

            <ul>
              <li>Returns and recovery conditions are simulated.</li>
              <li>Economic coefficients and capacities are assumed.</li>
              <li>Chronological ML generalization is weak.</li>
              <li>Historical threshold analysis is exploratory.</li>
              <li>Historical analysis is restricted to delivered orders.</li>
              <li>Non-disposal rate is not environmental LCA.</li>
              <li>Economic values are not realized savings.</li>
              <li>Capacity expansion costs are not observed.</li>
              <li>Cross-platform deployment remains unverified.</li>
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
              Its contribution is a transparent and
              reproducible analytical decision-support
              prototype rather than a claim of production
              deployment or measured commercial improvement.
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
                href={`${repository}/blob/3844640/docs/VALIDATION_REPORT.md`}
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
