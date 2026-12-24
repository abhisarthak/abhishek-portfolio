"use client";

import { useState } from "react";
import Image from "next/image";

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


const policies = [
  { name: "P0 - No recovery", delay: 20.9226823345, tail: 32.6025, recovery: 0 },
  { name: "P1 - Fixed 6 hours", delay: 10.2501374, tail: 21.2639, recovery: 3000 },
  { name: "P2 - Fixed 12 hours", delay: 4.8580616, tail: 12.9511, recovery: 7000 },
  { name: "P3 - Proportional 25%", delay: 11.060247967530822, tail: 21.47162484707525, recovery: 2000 },
  { name: "P4 - Proportional 50%", delay: 5.7014942, tail: 13.4400, recovery: 5000 },
];

const currency = (value: number) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

function EconomicDecisionExplorer() {
  const [delayCost, setDelayCost] = useState(500);
  const [budget, setBudget] = useState(10000);
  const [riskLimit, setRiskLimit] = useState(35);
  const [riskWeight, setRiskWeight] = useState(0);

  const results = policies.map((policy) => {
    const cost = policy.delay * delayCost + policy.recovery;
    const tailCost = policy.tail * delayCost + policy.recovery;

    return {
      ...policy,
      cost,
      score: (1 - riskWeight) * cost + riskWeight * tailCost,
      feasible: policy.recovery <= budget && policy.tail <= riskLimit,
    };
  }).sort((a, b) => a.score - b.score);

  const best = results.find((policy) => policy.feasible);
  const baseline = policies[0].delay * delayCost;
  const benefit = best ? baseline - best.cost : 0;
  const maximum = Math.max(1, ...results.map((item) => item.score));

  return (
    <section className="study-section">
      <p className="eyebrow">Interactive business decision support</p>
      <h2>Recovery economics and risk explorer</h2>

      <p>
        Compare recovery strategies using precomputed stochastic results
        for 25% disruption exposure and a 24-hour central shock.
      </p>

      <div className="supply-metrics">
        <div className="supply-metric">
          <label htmlFor="maritime-delay-cost">
            Delay cost per hour: {currency(delayCost)}
          </label>
          <input
            id="maritime-delay-cost"
            type="range"
            min={0}
            max={2000}
            step={50}
            value={delayCost}
            onChange={(event) => setDelayCost(Number(event.target.value))}
            style={{ width: "100%" }}
          />
        </div>

        <div className="supply-metric">
          <label htmlFor="maritime-budget">
            Recovery budget: {currency(budget)}
          </label>
          <input
            id="maritime-budget"
            type="range"
            min={0}
            max={10000}
            step={500}
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
            style={{ width: "100%" }}
          />
        </div>

        <div className="supply-metric">
          <label htmlFor="maritime-risk">
            Maximum CVaR95 delay: {riskLimit} h
          </label>
          <input
            id="maritime-risk"
            type="range"
            min={5}
            max={50}
            step={1}
            value={riskLimit}
            onChange={(event) => setRiskLimit(Number(event.target.value))}
            style={{ width: "100%" }}
          />
        </div>

        <div className="supply-metric">
          <label htmlFor="maritime-weight">
            Tail-risk weighting: {riskWeight.toFixed(2)}
          </label>
          <input
            id="maritime-weight"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={riskWeight}
            onChange={(event) => setRiskWeight(Number(event.target.value))}
            style={{ width: "100%" }}
          />
        </div>
      </div>

      <div className="audit-panel" aria-live="polite">
        <h3>{best ? best.name : "No feasible recovery policy"}</h3>

        {best ? (
          <div className="supply-metrics">
            <div className="supply-metric">
              <small>Expected modeled cost</small>
              <strong>{currency(best.cost)}</strong>
            </div>
            <div className="supply-metric">
              <small>Expected modeled benefit</small>
              <strong>{currency(benefit)}</strong>
            </div>
            <div className="supply-metric">
              <small>Expected residual delay</small>
              <strong>{best.delay.toFixed(2)} h</strong>
            </div>
            <div className="supply-metric">
              <small>CVaR95 mean delay</small>
              <strong>{best.tail.toFixed(2)} h</strong>
            </div>
          </div>
        ) : (
          <p>
            None of the five policies satisfies both constraints.
            Review the recovery budget or risk tolerance.
          </p>
        )}
      </div>

      <h3>Risk-adjusted policy comparison</h3>

      {results.map((item) => (
        <div className="audit-bar-row" key={item.name}>
          <div className="audit-bar-label">
            <span>
              {item.name} — {item.feasible ? "Feasible" : "Infeasible"}
            </span>
            <strong>{currency(item.score)}</strong>
          </div>
          <div className="audit-track">
            <div
              className="audit-fill"
              style={{
                width: `${item.score / maximum * 100}%`,
                opacity: item.feasible ? 1 : 0.3,
              }}
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        className="button button-secondary"
        onClick={() => {
          setDelayCost(500);
          setBudget(10000);
          setRiskLimit(35);
          setRiskWeight(0);
        }}
      >
        Reset reference scenario
      </button>

      <p className="study-note">
        This browser-based explorer uses rounded, precomputed stochastic
        results. It does not rerun the Monte Carlo simulation. Financial
        assumptions are hypothetical USD per assessed port-call outcome.
        Modeled benefits are not realized savings.
      </p>

      <div className="study-actions">
        <a
          href="https://strait-of-hormuz-dashboard-srsgjc8tsgemy2tjaxnaag.streamlit.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="button button-primary"
        >
          Launch live application ↗
        </a>

        <a
          href="https://github.com/abhisarthak/strait-of-hormuz-dashboard/tree/v2.0.1/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="button button-secondary"
        >
          Engineering documentation ↗
        </a>
      </div>

      <p className="study-note">
        The structured workspace is API-independent.
        Live AI access is restricted to authorized demonstrations.
      </p>
    </section>
  );
}


const applicationScreenshots = [
  {
    file: "dashboard-overview.png",
    title: "Manager-operated decision workspace",
    description:
      "Configure disruption exposure, recovery budgets, delay costs and risk constraints without writing code.",
    width: 1306,
    height: 1044,
  },
  {
    file: "business-results.png",
    title: "Economic decisions and business value",
    description:
      "Compare five recovery policies using expected modeled costs, financial benefits and downside risk.",
    width: 1378,
    height: 1390,
  },
  {
    file: "ai-assistant.png",
    title: "Agentic AI management assistant",
    description:
      "Translate natural-language business questions into structured analytical requests through restricted AI demonstration access.",
    width: 1366,
    height: 1076,
  },
];

function MaritimeApplicationGallery() {
  return (
    <section className="study-section">
      <p className="eyebrow">Deployed application</p>
      <h2>Maritime decision intelligence in action</h2>

      <p>
        A manager-operated research prototype connecting disruption
        scenarios, economic analysis and research-grounded AI.
      </p>

      {applicationScreenshots.map((item) => (
        <figure
          key={item.file}
          style={{
            margin: "32px 0",
            breakInside: "avoid",
          }}
        >
          <h3>{item.title}</h3>
          <p>{item.description}</p>

          <Image
            src={`/images/projects/strait-of-hormuz/${item.file}`}
            alt={item.title}
            width={item.width}
            height={item.height}
            loading="eager"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: "12px",
              border: "1px solid #dbe3e8",
            }}
          />
        </figure>
      ))}

      <p className="study-note">
        Screenshots from release v2.0.1. Financial results are
        hypothetical modeled benefits, not realized savings.
        Live AI access is restricted to authorized demonstrations.
      </p>

      <div className="study-actions">
        <a
          href="https://strait-of-hormuz-dashboard-srsgjc8tsgemy2tjaxnaag.streamlit.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="button button-primary"
        >
          Launch live application ↗
        </a>
      </div>
    </section>
  );
}

export default function HormuzAnalytics() {
  const [selected, setSelected] = useState(0);
  const experiment = experiments[selected];

  return (
    <>
    <MaritimeApplicationGallery />
    <EconomicDecisionExplorer />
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
    </>
  );
}
