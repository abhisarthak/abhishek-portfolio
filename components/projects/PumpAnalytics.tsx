"use client";

import { useState } from "react";

import Image from "next/image";
import audit from "../../data/pump-audit-results.json";

const strategies = audit.strategies;
const models = audit.models;

const currency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);

export default function PumpAnalytics() {
  const [probability, setProbability] = useState(85);
  const [severity, setSeverity] = useState(0.6);

  const failureConsequence = 50000 * (1 + severity);
  const maintenanceCost = 6000 * (1 + 0.5 * severity);

  const benefit =
    (probability / 100) * failureConsequence -
    maintenanceCost;

  return (
    <div className="pump-analytics">

      <section className="study-section">
        <p className="eyebrow">Working application</p>
        <h2>From equipment data to business decisions</h2>

        <p>
          The interactive maintenance planner allows business
          users to configure financial assumptions, available
          maintenance hours and operational risk requirements
          without retraining the machine learning model.
        </p>

        <figure>
          <Image
            src="/images/projects/industrial-maintenance/dashboard-overview.png"
            alt="Industrial Maintenance Intelligence application overview"
            width={1434}
            height={1134}
            style={{ width: "100%", height: "auto", borderRadius: "12px" }}
          />
          <figcaption>
            Interactive maintenance decision-support application.
          </figcaption>
        </figure>

        <figure>
          <Image
            src="/images/projects/industrial-maintenance/business-results.png"
            alt="Maintenance optimization results showing modeled economic benefit and risk coverage"
            width={1460}
            height={934}
            style={{ width: "100%", height: "auto", borderRadius: "12px" }}
          />
          <figcaption>
            Default scenario: INR 21.02 lakh modeled net benefit,
            37 selected candidates and 148 maintenance hours.
          </figcaption>
        </figure>

        <p className="supply-note">
          Demonstrated using historical industrial pump recordings.
          Financial benefits are modeled scenario results,
          not realized industrial savings.
        </p>

        <p>
          <a
            href="https://github.com/abhisarthak/industrial-maintenance-intelligence/releases/tag/v1.2.1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore the final application release (v1.2.1)
          </a>
        </p>
      </section>

      <section className="study-section">
        <p className="eyebrow">Model benchmarking</p>
        <h2>Machine learning comparison</h2>

        <div className="supply-table-wrapper">
          <table className="supply-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Accuracy</th>
                <th>Precision</th>
                <th>Recall</th>
                <th>F1 score</th>
                <th>ROC-AUC</th>
                <th>Brier score</th>
              </tr>
            </thead>
            <tbody>
              {models.map((model) => (
                <tr key={model.name}>
                  <td>{model.name}</td>
                  <td>{(model.accuracy * 100).toFixed(2)}%</td>
                  <td>{(model.precision * 100).toFixed(2)}%</td>
                  <td>{(model.recall * 100).toFixed(2)}%</td>
                  <td>{(model.f1 * 100).toFixed(2)}%</td>
                  <td>{model.auc.toFixed(4)}</td>
                  <td>{model.brier.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="supply-note">
          Random Forest achieved the highest observed accuracy,
          F1 score and ROC-AUC on the historical recording-level
          test split. Its advantage over Logistic Regression was
          not statistically significant in the paired audit.
          These results do not establish performance on new equipment.
        </p>
      </section>

      <section className="study-section">
        <p className="eyebrow">Classification evaluation</p>
        <h2>Confusion matrix</h2>

        <div className="supply-table-wrapper">
          <table className="supply-table">
            <thead>
              <tr>
                <th>Actual condition</th>
                <th>Predicted normal</th>
                <th>Predicted abnormal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Normal</th>
                <td className="pump-correct">71</td>
                <td className="pump-incorrect">12</td>
              </tr>
              <tr>
                <th>Abnormal</th>
                <td className="pump-incorrect">8</td>
                <td className="pump-correct">83</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="supply-note">
          Historical recording-level evaluation:
          174 test recordings.
        </p>
      </section>

      <section className="study-section">
        <p className="eyebrow">Generalization evaluation</p>
        <h2>Recording split versus unseen pumps</h2>

        {[
          ["Recording-level accuracy", 88.51],
          ["Unseen-pump accuracy", 54.15],
          ["Unseen-pump balanced accuracy", 52.41],
        ].map(([name, value]) => (
          <div className="pump-bar-row" key={name}>
            <div className="pump-bar-label">
              <span>{name}</span>
              <strong>{value}%</strong>
            </div>
            <div className="pump-bar-track">
              <div style={{ width: `${value}%` }} />
            </div>
          </div>
        ))}

        <p className="supply-note">
          Leave-One-Pump-Out evaluation demonstrates weak
          generalization to unseen pump identifiers.
        </p>
      </section>

      <section className="study-section">
        <p className="eyebrow">Interactive economic modeling</p>
        <h2>Maintenance benefit simulator</h2>

        <div className="supply-scenario-panel">

          <label htmlFor="pump-probability">
            Abnormal-condition probability: {probability}%
          </label>

          <input
            id="pump-probability"
            className="pump-slider"
            type="range"
            min="0"
            max="100"
            step="1"
            value={probability}
            onChange={(event) =>
              setProbability(Number(event.target.value))
            }
          />

          <label htmlFor="pump-severity">
            Normalized acoustic severity: {severity.toFixed(2)}
          </label>

          <input
            id="pump-severity"
            className="pump-slider"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={severity}
            onChange={(event) =>
              setSeverity(Number(event.target.value))
            }
          />

          <div className="supply-metrics">
            <div className="supply-metric">
              <small>Assumed failure consequence</small>
              <strong>{currency(failureConsequence)}</strong>
            </div>

            <div className="supply-metric">
              <small>Assumed maintenance cost</small>
              <strong>{currency(maintenanceCost)}</strong>
            </div>

            <div className="supply-metric">
              <small>Modeled expected net benefit</small>
              <strong
                style={{
                  color: benefit < 0 ? "#b91c1c" : undefined,
                }}
              >
                {currency(benefit)}
              </strong>
            </div>
          </div>

          <p className="supply-note">
            Illustrative calculation using the project economic
            assumptions. This simulator does not perform live
            acoustic inference or estimate time-dependent
            failure probability.
          </p>
        </div>
      </section>

      <section className="study-section">
        <p className="eyebrow">Prescriptive optimization</p>
        <h2>Mathematical formulation</h2>

        <div className="supply-equation">
          Maximize Z = Σᵢ Bᵢxᵢ
        </div>

        <div className="supply-table-wrapper">
          <table className="supply-table">
            <thead>
              <tr>
                <th>Constraint</th>
                <th>Formulation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Maximum selections</td>
                <td>Σᵢ xᵢ ≤ 37</td>
              </tr>
              <tr>
                <td>Maintenance capacity</td>
                <td>Σᵢ tᵢxᵢ ≤ 148</td>
              </tr>
              <tr>
                <td>Minimum high-risk coverage</td>
                <td>Σᵢ∈H xᵢ ≥ 36</td>
              </tr>
              <tr>
                <td>Decision domain</td>
                <td>Binary: 0 or 1</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          SciPy MILP with HiGHS solves the selection problem.
          Independent dynamic programming reproduced both
          optimal objectives.
        </p>
      </section>

      <section className="study-section">
        <p className="eyebrow">Strategy benchmarking</p>
        <h2>Modeled maintenance value</h2>

        {strategies.map((strategy) => (
          <div className="pump-bar-row" key={strategy.name}>
            <div className="pump-bar-label">
              <span>{strategy.name}</span>
              <strong>{currency(strategy.benefit)}</strong>
            </div>
            <div className="pump-bar-track">
              <div
                style={{
                  width: `${strategy.benefit / 2101517.10 * 100}%`,
                }}
              />
            </div>
          </div>
        ))}

        <div className="supply-table-wrapper">
          <table className="supply-table">
            <thead>
              <tr>
                <th>Strategy</th>
                <th>Selected</th>
                <th>Hours</th>
                <th>Abnormal selected</th>
                <th>High-risk selected</th>
                <th>Risk policy</th>
                <th>Modeled benefit</th>
              </tr>
            </thead>
            <tbody>
              {strategies.map((strategy) => (
                <tr key={strategy.name}>
                  <td>{strategy.name}</td>
                  <td>{strategy.selected}</td>
                  <td>{strategy.hours}</td>
                  <td>{strategy.abnormal}</td>
                  <td>{strategy.highRisk}</td>
                  <td>{strategy.riskCompliant ? "Satisfied" : "Not satisfied"}</td>
                  <td>{currency(strategy.benefit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="supply-metrics">
          <div className="supply-metric">
            <small>Additional benefit over best feasible heuristic</small>
            <strong>{currency(audit.additionalBenefit)}</strong>
          </div>
          <div className="supply-metric">
            <small>Improvement over best feasible heuristic</small>
            <strong>{audit.improvementPct.toFixed(2)}%</strong>
          </div>
          <div className="supply-metric">
            <small>Optimality audit difference</small>
            <strong>Zero</strong>
          </div>
        </div>

        <p className="supply-note">
          Financial values are modeled scenario benefits,
          not realized industrial savings.
        </p>
      </section>

    </div>
  );
}
