import { profile } from "../../data/profile";
import SectionHeading from "../ui/SectionHeading";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <SectionHeading
          label="01 / About"
          title="An interdisciplinary approach to problem-solving."
        />

        <div className="body-copy">
          <p>{profile.about}</p>

          <p>
            My approach combines analytical thinking,
            mathematical rigor and software implementation.
            I am particularly interested in translating
            theoretical concepts into reliable, measurable
            and practical engineering solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
