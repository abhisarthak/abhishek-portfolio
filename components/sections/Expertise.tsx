import {
  ChartNoAxesCombined,
  Network,
  BrainCircuit,
} from "lucide-react";

import { expertise } from "../../data/profile";
import SectionHeading from "../ui/SectionHeading";

const icons = [
  ChartNoAxesCombined,
  Network,
  BrainCircuit,
];

export default function Expertise() {
  return (
    <section id="expertise" className="section section-muted">
      <div className="container">
        <SectionHeading
          label="02 / Expertise"
          title="Three complementary disciplines."
          description="Connecting predictive intelligence, optimization and applied artificial intelligence."
        />

        <div className="expertise-grid">
          {expertise.map((item, index) => {
            const Icon = icons[index];

            return (
              <article
                key={item.title}
                className="expertise-card"
              >
                <div className="card-top">
                  <Icon size={30} />
                  <span>{item.number}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="tags">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
