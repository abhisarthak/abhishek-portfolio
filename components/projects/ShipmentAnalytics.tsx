"use client";

import { useState } from "react";

const scenarios = [
  {
    name: "Random",
    model: "XGBoost Log",
    records: 1199,
    mae: 3973.64,
    rmse: 9089.19,
    r2: 0.7280,
    improvement: 58.39,
  },
  {
    name: "Purchase order grouped",
    model: "XGBoost Direct",
    records: 1208,
    mae: 3794.91,
    rmse: 6852.10,
    r2: 0.7184,
    improvement: 53.24,
  },
  {
    name: "Project grouped",
    model: "XGBoost Log",
    records: 887,
    mae: 4480.12,
    rmse: 10577.31,
    r2: 0.4006,
    improvement: 40.46,
  },
  {
    name: "Temporal",
    model: "XGBoost Log",
    records: 1203,
    mae: 7593.95,
    rmse: 14861.43,
    r2: 0.3813,
    improvement: 33.56,
  },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function ShipmentAnalytics() {
  const [selected, setSelected] = useState(0);
  const scenario = scenarios[selected];

  return (
    <section className="study-section">
      <p className="eyebrow">Interactive analytical evidence</p>
      <h2>Model generalization explorer</h2>

      <p>
        Compare held-out performance across four
        independently defined evaluation strategies.
      </p>

      <div className="audit-controls">
        {scenarios.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className={`audit-option ${selected === index ? "active" : ""}`}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="audit-panel" aria-live="polite">
        <h3>{scenario.name} evaluation</h3>
        <p>
          {scenario.model} · {scenario.records.toLocaleString()} test shipments
        </p>

        <div className="supply-metrics">
          {[
            ["MAE", currency.format(scenario.mae)],
            ["RMSE", currency.format(scenario.rmse)],
            ["R²", scenario.r2.toFixed(4)],
            ["MAE reduction", `${scenario.improvement.toFixed(2)}%`],
          ].map(([label, value]) => (
            <div className="supply-metric" key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </div>

      <h3>Improvement against median baseline</h3>

      {scenarios.map((item) => (
        <div className="audit-bar-row" key={item.name}>
          <div className="audit-bar-label">
            <span>{item.name}</span>
            <strong>{item.improvement.toFixed(2)}%</strong>
          </div>
          <div className="audit-track">
            <div
              className="audit-fill"
              style={{ width: `${item.improvement}%` }}
            />
          </div>
        </div>
      ))}

      <h3>Random holdout investigation concentration</h3>

      <div className="supply-metrics">
        {[
          ["Priority shipments", "157 / 1,199"],
          ["Investigation population", "13.09%"],
          ["Positive deviations captured", "69.79%"],
          ["Concentration ratio", "5.33x"],
        ].map(([label, value]) => (
          <div className="supply-metric" key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <p className="study-note">
        Results are precomputed from the audited evaluation
        reports. Positive deviations are investigation
        indicators, not confirmed losses or savings.
      </p>
    </section>
  );
}
