import SectionHeading from "../ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section section-muted">
      <div className="container">
        <SectionHeading
          label="05 / Education"
          title="Academic foundation."
          description="An interdisciplinary foundation in mechanical engineering, operations research and data analytics."
        />

        <div className="education-grid">
          <article className="education-card">
            <p className="eyebrow">2025 — 2027</p>

            <h3>
              Indian Institute of Technology Kharagpur
            </h3>

            <p>
              M.Tech — Operations Research and Data Analytics
            </p>

            <strong>CGPA: 7.86 / 10</strong>

            <p className="education-note">
              After completion of Semester 3
            </p>
          </article>

          <article className="education-card">
            <p className="eyebrow">2018 — 2022</p>

            <h3>Academy of Technology</h3>

            <p>B.Tech — Mechanical Engineering</p>

            <strong>CGPA: 8.55 / 10</strong>
          </article>

          <article className="education-card">
            <p className="eyebrow">
              Academic Achievement
            </p>

            <h3>GATE 2025</h3>

            <p>Mechanical Engineering (ME)</p>

            <strong>All India Rank: 1,690</strong>

            <div className="gate-details">
              <p>Top 2.73% among 62,015 candidates</p>
              <p>GATE Score: 646 / 1000</p>
              <p>Marks: 64.33 / 100</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
