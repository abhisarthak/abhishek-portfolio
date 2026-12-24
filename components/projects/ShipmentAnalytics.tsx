"use client";

import { useState } from "react";
import Image from "next/image";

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

  const [reviewMinutes, setReviewMinutes] = useState(30);
  const [hourlyCost, setHourlyCost] = useState(25);

  const totalShipments = 1199;
  const priorityShipments = 157;
  const avoidedReviews = totalShipments - priorityShipments;

  const conventionalHours =
    totalShipments * reviewMinutes / 60;

  const prioritizedHours =
    priorityShipments * reviewMinutes / 60;

  const releasedHours =
    avoidedReviews * reviewMinutes / 60;

  const laborCapacityValue =
    releasedHours * hourlyCost;

  return (
    <section className="study-section">
      <p className="eyebrow">Working business application</p>

      <h2>From shipment data to management decisions</h2>

      {[
        {
          file: "dashboard-overview.png",
          title: "Executive intelligence dashboard",
          description: "Validated expenditure, shipment coverage and held-out model performance.",
          width: 1344,
          height: 1134,
        },
        {
          file: "business-results.png",
          title: "Expenditure and investigation intelligence",
          description: "Actual versus predicted expenditure, risk distribution and investigation concentration.",
          width: 1336,
          height: 944,
        },
      ].map((item) => (
        <figure key={item.file} style={{ margin: "1.5rem 0" }}>
          <h3>{item.title}</h3>
          <Image
            src={`/images/projects/shipment-cost-prediction/${item.file}`}
            alt={item.title}
            width={item.width}
            height={item.height}
            sizes="(max-width: 768px) 100vw, 1100px"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "12px",
            }}
          />
          <figcaption className="study-note">
            {item.description}
          </figcaption>
        </figure>
      ))}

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

      <h3>Interactive business impact simulator</h3>

      <p>
        Explore the potential operational value of
        prioritizing detailed shipment expenditure reviews.
        This simulator uses the audited random holdout
        population.
      </p>

      <div className="audit-panel">

        <div className="audit-bar-row">
          <div className="audit-bar-label">
            <span>Conventional detailed review</span>
            <strong>1,199 shipments</strong>
          </div>
          <div className="audit-track">
            <div
              className="audit-fill"
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div className="audit-bar-row">
          <div className="audit-bar-label">
            <span>Risk-prioritized detailed review</span>
            <strong>157 shipments</strong>
          </div>
          <div className="audit-track">
            <div
              className="audit-fill"
              style={{
                width: `${100 * priorityShipments / totalShipments}%`,
              }}
            />
          </div>
        </div>

        <div style={{ display: "grid", gap: "1rem", margin: "1.5rem 0" }}>
          <label>
            Detailed review time: {reviewMinutes} minutes
            <input
              type="range"
              min={5}
              max={120}
              step={5}
              value={reviewMinutes}
              onChange={(event) =>
                setReviewMinutes(Number(event.target.value))
              }
              style={{ display: "block", width: "100%" }}
            />
          </label>

          <label>
            Analyst hourly cost: {currency.format(hourlyCost)}
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={hourlyCost}
              onChange={(event) =>
                setHourlyCost(Number(event.target.value))
              }
              style={{ display: "block", width: "100%" }}
            />
          </label>
        </div>

        <div className="supply-metrics" aria-live="polite">
          {[
            ["Potential review reduction", "86.91%"],
            ["Positive deviations captured", "69.79%"],
            ["Conventional review hours", conventionalHours.toFixed(1)],
            ["Prioritized review hours", prioritizedHours.toFixed(1)],
            ["Potential hours released", releasedHours.toFixed(1)],
            ["Equivalent labor capacity", currency.format(laborCapacityValue)],
          ].map(([label, value]) => (
            <div className="supply-metric" key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        <p className="study-note">
          Illustrative assumptions, not measured savings.
          Approximately 30.21% of positive deviations
          remain outside the priority queue.
          Released labor capacity does not necessarily
          translate into cash savings.
        </p>

      </div>

      <p className="study-note">
        Results are precomputed from the audited evaluation
        reports. Positive deviations are investigation
        indicators, not confirmed losses or savings.
      </p>
    </section>
  );
}
