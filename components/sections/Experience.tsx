import { BriefcaseBusiness } from "lucide-react";
import { experience } from "../../data/experience";
import SectionHeading from "../ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          label="03 / Professional Experience"
          title="Bridging research and industry."
          description="Applying analytical methods and engineering principles to real operational challenges."
        />

        <div className="experience-timeline">
          {experience.map((item) => (
            <article
              className="experience-card"
              key={item.id}
            >
              <div className="timeline-icon">
                <BriefcaseBusiness size={21} />
              </div>

              <div className="experience-header">
                <div>
                  <p className="eyebrow">
                    {item.domain}
                  </p>

                  <h3>{item.role}</h3>

                  <h4>{item.organization}</h4>
                </div>

                <span className="experience-date">
                  {item.duration}
                </span>
              </div>

              <p className="experience-summary">
                {item.summary}
              </p>

              {item.metrics.length > 0 && (
                <div className="experience-metrics">
                  {item.metrics.map((metric) => (
                    <div
                      className="experience-metric"
                      key={metric.label}
                    >
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <ul className="experience-contributions">
                {item.contributions.map((contribution) => (
                  <li key={contribution}>
                    {contribution}
                  </li>
                ))}
              </ul>

              <div className="tags">
                {item.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
