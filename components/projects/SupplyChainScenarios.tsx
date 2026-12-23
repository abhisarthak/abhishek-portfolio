"use client";

import { useState } from "react";

const scenarios = [
  {
    name: "Profit focused",
    cap: "20%",
    value: 392359.4873,
    rate: 83.456080,
    disposed: 921,
  },
  {
    name: "Balanced",
    cap: "10%",
    value: 391321.0471,
    rate: 90.012574,
    disposed: 556,
  },
  {
    name: "Green",
    cap: "5%",
    value: 389319.4050,
    rate: 95.006287,
    disposed: 278,
  },
  {
    name: "Highly circular",
    cap: "2%",
    value: 387540.5665,
    rate: 98.006107,
    disposed: 111,
  },
  {
    name: "Zero disposal",
    cap: "0%",
    value: 385064.1780,
    rate: 100,
    disposed: 0,
  },
];

const currency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 2,
  }).format(value);

export default function SupplyChainScenarios() {
  const [selected, setSelected] = useState(1);
  const scenario = scenarios[selected];

  const sacrifice =
    ((scenarios[0].value - scenario.value) /
      scenarios[0].value) *
    100;

  return (
    <div className="supply-scenario-panel">
      <p className="eyebrow">Interactive policy comparison</p>

      <div className="supply-scenario-controls">
        {scenarios.map((item, index) => (
          <button
            key={item.cap}
            type="button"
            aria-pressed={selected === index}
            className={
              selected === index
                ? "scenario-button active"
                : "scenario-button"
            }
            onClick={() => setSelected(index)}
          >
            {item.cap} cap
          </button>
        ))}
      </div>

      <h3>{scenario.name}</h3>

      <div className="supply-metrics">
        <div className="supply-metric">
          <small>Modeled recovery value</small>
          <strong>{currency(scenario.value)}</strong>
        </div>

        <div className="supply-metric">
          <small>Non-disposal rate</small>
          <strong>{scenario.rate.toFixed(2)}%</strong>
        </div>

        <div className="supply-metric">
          <small>Items diverted from disposal</small>
          <strong>{(5567 - scenario.disposed).toLocaleString()}</strong>
        </div>

        <div className="supply-metric">
          <small>Items disposed</small>
          <strong>{scenario.disposed}</strong>
        </div>

        <div className="supply-metric">
          <small>Economic sacrifice</small>
          <strong>{sacrifice.toFixed(2)}%</strong>
        </div>

        <div className="supply-metric">
          <small>Additional items diverted</small>
          <strong>{921 - scenario.disposed}</strong>
        </div>
      </div>

      <div
        className="supply-progress"
        role="progressbar"
        aria-label="Non-disposal rate"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={scenario.rate}
      >
        <div style={{ width: `${scenario.rate}%` }} />
      </div>

      <p className="supply-note">
        Comparison of precomputed optimization scenarios.
        Economic sacrifice is measured against the profit-focused
        scenario. Results are modeled, not realized commercial
        savings. This interface does not run a live solver.
      </p>
    </div>
  );
}
