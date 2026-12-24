"use client";

import { useState } from "react";
import Image from "next/image";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const recognition = [
  { name: "Original OCR baseline", correct: 181 },
  { name: "Identifier normalization", correct: 233 },
  { name: "Multi-source recognition", correct: 258 },
];

const scenarios = [
  { name: "Conservative", manual: 15, assisted: 10 },
  { name: "Base case", manual: 20, assisted: 6 },
  { name: "Optimistic", manual: 30, assisted: 5 },
];

export default function DoorAnalytics() {
  const [volume, setVolume] = useState(100);
  const [manual, setManual] = useState(20);
  const [assisted, setAssisted] = useState(6);
  const [wage, setWage] = useState(25);
  const [operating, setOperating] = useState(50);
  const [investment, setInvestment] = useState(1000);

  const hours = volume * (manual - assisted) / 60;
  const gross = hours * wage;
  const net = gross - operating;
  const annual = net * 12;
  const firstYear = annual - investment;
  const roi = firstYear / investment * 100;
  const payback = net > 0 ? investment / net : null;

  const controls = [
    { label: "Monthly schedules", value: volume, min: 10, max: 500, step: 10, setter: setVolume },
    { label: "Manual minutes per schedule", value: manual, min: 5, max: 60, step: 1, setter: setManual },
    { label: "Assisted minutes per schedule", value: assisted, min: 1, max: 60, step: 1, setter: setAssisted },
    { label: "Hourly labor cost (USD)", value: wage, min: 5, max: 100, step: 5, setter: setWage },
    { label: "Monthly operating cost (USD)", value: operating, min: 0, max: 500, step: 10, setter: setOperating },
    { label: "Implementation investment (USD)", value: investment, min: 100, max: 10000, step: 100, setter: setInvestment },
  ];

  return (
    <section className="study-section">

      <p className="eyebrow">Working application</p>
      <h2>Cloud-hosted business workflow</h2>

      <p>
        Actual application captures from the controlled
        v1.1.0 cloud acceptance demonstration.
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
        gap: "1.5rem",
        alignItems: "start",
        margin: "1.5rem 0 2.5rem",
      }}>
        <figure style={{ margin: 0 }}>
          <Image
            src="/images/projects/door-schedule-ai/dashboard-overview.png"
            alt="Multi-source extraction summary and engineering review workspace"
            width={882}
            height={1206}
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "10px",
            }}
          />
          <figcaption className="study-note">
            Multi-source recognition and human verification:
            48 extracted records, 123 source agreements,
            nine conflicts and three unresolved fields.
          </figcaption>
        </figure>

        <figure style={{ margin: 0 }}>
          <Image
            src="/images/projects/door-schedule-ai/business-results.png"
            alt="Commercial estimation dashboard showing synthetic benchmark pricing"
            width={1308}
            height={714}
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "10px",
            }}
          />
          <figcaption className="study-note">
            Controlled commercial estimation: USD 1,000
            benchmark subtotal, two priced openings and
            47 pending items. Synthetic pricing only.
          </figcaption>
        </figure>
      </div>

      <p className="eyebrow">Interactive analytical evidence</p>
      <h2>Recognition performance</h2>

      {recognition.map((item) => (
        <div className="audit-bar-row" key={item.name}>
          <div className="audit-bar-label">
            <span>{item.name}</span>
            <strong>{(item.correct / 264 * 100).toFixed(2)}%</strong>
          </div>
          <div className="audit-track">
            <div
              className="audit-fill"
              style={{ width: `${item.correct / 264 * 100}%` }}
            />
          </div>
          <p className="study-note">
            {item.correct} / 264 correct fields
          </p>
        </div>
      ))}

      <p className="study-note">
        Development results only. A difficult held-out drawing
        achieved 0% exact-match core-field accuracy.
      </p>

      <h3>Cloud-validated business workflow</h3>

      <div className="supply-metrics">
        {[
          ["Extracted records", "48"],
          ["Source agreements", "123"],
          ["Source conflicts", "9"],
          ["Unresolved fields", "3"],
          ["Benchmark subtotal", "USD 1,000"],
          ["Priced openings", "2"],
          ["Pending records", "47"],
        ].map(([label, value]) => (
          <div className="supply-metric" key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <p className="study-note">
        Controlled cloud demonstration using synthetic commercial inputs.
        The subtotal is not a supplier quotation or realized saving.
      </p>

      <p className="eyebrow">Business impact simulator</p>
      <h2>Construction estimation ROI calculator</h2>

      <p>
        Explore the potential value of assisted schedule processing
        under configurable operational and financial assumptions.
      </p>

      <div className="audit-controls">
        {scenarios.map((scenario) => {
          const active =
            volume === 100 &&
            manual === scenario.manual &&
            assisted === scenario.assisted &&
            wage === 25 &&
            operating === 50 &&
            investment === 1000;

          return (
            <button
              key={scenario.name}
              type="button"
              className={`audit-option ${active ? "active" : ""}`}
              aria-pressed={active}
              onClick={() => {
                setVolume(100);
                setManual(scenario.manual);
                setAssisted(scenario.assisted);
                setWage(25);
                setOperating(50);
                setInvestment(1000);
              }}
            >
              {scenario.name}
            </button>
          );
        })}
      </div>

      <div className="audit-panel">
        <div style={{ display: "grid", gap: "1rem", margin: "1.5rem 0" }}>
          {controls.map((control) => (
            <label key={control.label}>
              {control.label}: {control.value.toLocaleString()}
              <input
                type="range"
                min={control.min}
                max={control.max}
                step={control.step}
                value={control.value}
                onChange={(event) =>
                  control.setter(Number(event.target.value))
                }
                style={{ display: "block", width: "100%" }}
              />
            </label>
          ))}
        </div>

        <div className="supply-metrics" aria-live="polite">
          {[
            ["Processing time reduction", `${(100 * (manual - assisted) / manual).toFixed(2)}%`],
            ["Monthly net hours released", hours.toFixed(2)],
            ["Monthly labor capacity value", currency.format(gross)],
            ["Monthly net modeled benefit", currency.format(net)],
            ["Annual recurring net benefit", currency.format(annual)],
            ["First-year net benefit", currency.format(firstYear)],
            ["First-year modeled ROI", `${roi.toFixed(2)}%`],
            ["Payback period", payback === null ? "No payback" : `${payback.toFixed(2)} months`],
          ].map(([label, value]) => (
            <div className="supply-metric" key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>

        <p className="study-note">
          Illustrative assumptions, not measured productivity or
          realized financial savings. Released labor capacity may
          not translate into cash savings. Negative hours indicate
          additional workload; negative net benefit indicates an
          economically unfavorable scenario.
        </p>
      </div>
    </section>
  );
}
