"use client";

import { useState } from "react";

const experiments = [
  {
    name: "Primary abstract",
    reduction: 58.98,
    description:
      "Original deterministic recovery simulation.",
  },
  {
    name: "Fixed-credit bounded",
    reduction: 55.18,
    description:
      "Recovery allowances restricted using observed inter-call elapsed time.",
  },
  {
    name: "Adaptive bounded",
    reduction: 56.33,
    description:
      "State-dependent bounded recovery sensitivity experiment.",
  },
];

export default function HormuzAnalytics() {
  const [selected, setSelected] = useState(0);
  const experiment = experiments[selected];

  return (
    <section className="study-section">
      <p className="eyebrow">Interactive research evidence</p>
      <h2>Maritime recovery experiment explorer</h2>

      <div className="audit-controls">
        {experiments.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === index}
            className={`audit-option ${selected === index ? "active" : ""}`}
            onClick={() => setSelected(index)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="audit-panel" aria-live="polite">
        <h3>{experiment.name}</h3>
        <p>{experiment.description}</p>

        <div className="supply-metrics">
          <div className="supply-metric">
            <small>Simulated delay reduction</small>
            <strong>{experiment.reduction.toFixed(2)}%</strong>
          </div>
          <div className="supply-metric">
            <small>Mathematical validation</small>
            <strong>13/13</strong>
          </div>
        </div>
      </div>

      <h3>Comparative recovery reductions</h3>

      {experiments.map((item) => (
        <div className="audit-bar-row" key={item.name}>
          <div className="audit-bar-label">
            <span>{item.name}</span>
            <strong>{item.reduction.toFixed(2)}%</strong>
          </div>
          <div className="audit-track">
            <div
              className="audit-fill"
              style={{ width: `${item.reduction}%` }}
            />
          </div>
        </div>
      ))}

      <h3>Primary experiment: average departure delay</h3>

      <div className="supply-metrics">
        {[
          ["P0 - No recovery", "36.84 h"],
          ["P2 - Fixed 12-hour recovery", "15.11 h"],
          ["P4 - Proportional 50%", "16.11 h"],
          ["Independent replay error", "0.0 h"],
        ].map(([label, value]) => (
          <div className="supply-metric" key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <p className="study-note">
        Reductions are relative to each experiment&apos;s
        corresponding no-recovery baseline. These are
        precomputed simulation results, not measured
        operational improvements.
      </p>

      <div className="study-actions">
        <a
          href="https://strait-of-hormuz-dashboard-srsgjc8tsgemy2tjaxnaag.streamlit.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="button button-primary"
        >
          Explore research dashboard ↗
        </a>

        <a
          href="https://github.com/abhisarthak/strait-of-hormuz-dashboard/blob/3620762/docs/mathematical-formulation.md"
          target="_blank"
          rel="noopener noreferrer"
          className="button button-secondary"
        >
          Mathematical formulation ↗
        </a>
      </div>
    </section>
  );
}
