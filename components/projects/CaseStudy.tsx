import type { ReactNode } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import type { CaseStudy as CaseStudyData } from "../../data/case-studies";

export default function CaseStudy({
  study,
  analytics,
}: {
  study: CaseStudyData;
  analytics?: ReactNode;
}) {
  return (
    <div className="case-study-content">
      <div className="case-study-intro">
        <span className="study-status">
          {study.status}
        </span>

        <h2>Executive summary</h2>
        <p>{study.summary}</p>

        <div className="study-actions">
          {study.liveApplication && (
            <a
              href={study.liveApplication}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              Launch live application
              <ArrowUpRight size={16} />
            </a>
          )}

          {study.github && (
            <a
              href={study.github}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              Source code
              <ArrowUpRight size={16} />
            </a>
          )}

          {study.documentation && (
            <a
              href={study.documentation}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              Documentation
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>

      <div className="study-metrics">
        {study.metrics.map((metric) => (
          <article
            key={metric.label}
            className="study-metric"
          >
            <strong>{metric.value}</strong>
            <h3>{metric.label}</h3>
            <p>{metric.context}</p>
          </article>
        ))}
      </div>

      <section className="study-section">
        <p className="eyebrow">Engineering pipeline</p>
        <h2>System architecture</h2>

        <div className="architecture-pipeline">
          {study.architecture.map((step, index) => (
            <div
              key={step}
              className="architecture-stage"
            >
              <div className="architecture-node">
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong>{step}</strong>
              </div>

              {index < study.architecture.length - 1 && (
                <ArrowDown
                  size={19}
                  className="architecture-arrow"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </section>

      {study.benchmarks &&
        study.benchmarks.length > 0 && (
          <section className="study-section">
            <p className="eyebrow">
              Quantitative evidence
            </p>

            <h2>Extraction benchmarks</h2>

            <div className="benchmark-chart">
              {study.benchmarks.map((benchmark) => {
                const accuracy =
                  (benchmark.correct /
                    benchmark.total) *
                  100;

                return (
                  <div
                    key={`${benchmark.dataset}-${benchmark.environment}`}
                    className="benchmark-row"
                  >
                    <div className="benchmark-label">
                      <span>
                        {benchmark.dataset} —{" "}
                        {benchmark.environment}
                      </span>

                      <strong>
                        {benchmark.correct}/
                        {benchmark.total} ·{" "}
                        {accuracy.toFixed(2)}%
                      </strong>
                    </div>

                    <div className="benchmark-track">
                      <div
                        className="benchmark-fill"
                        style={{
                          width: `${accuracy}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="study-note">
              Selected development-region benchmarks.
              These results should not be interpreted
              as population-wide extraction accuracy.
            </p>
          </section>
        )}

      {analytics}

      {study.sections.map((section, index) => (
        <section
          key={section.title}
          className="study-section"
        >
          <p className="eyebrow">
            {String(index + 1).padStart(2, "0")} /
            Technical case study
          </p>

          <h2>{section.title}</h2>

          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {section.bullets && (
            <ul>
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
