import styles from "./CompactSections.module.css";

export default function Education() {
  return (
    <section
      id="education"
      className={styles.section}
      aria-labelledby="education-title"
    >
      <h2 id="education-title">
        Education
      </h2>

      <div className={styles.list}>
        <article className={styles.educationRow}>
          <div>
            <h3>
              Indian Institute of Technology Kharagpur
            </h3>

            <p>
              M.Tech — Operations Research and Data Analytics
            </p>

            <span className={styles.highlight}>
              CGPA: 7.86 / 10
            </span>

            <span className={styles.meta}>
              {" · After Semester 3"}
            </span>
          </div>

          <span className={styles.date}>
            2025 — 2027
          </span>
        </article>

        <article className={styles.educationRow}>
          <div>
            <h3>Academy of Technology</h3>

            <p>
              B.Tech — Mechanical Engineering
            </p>

            <span className={styles.highlight}>
              CGPA: 8.55 / 10
            </span>
          </div>

          <span className={styles.date}>
            2018 — 2022
          </span>
        </article>

        <article className={styles.educationRow}>
          <div>
            <h3>
              GATE 2025 — Mechanical Engineering
            </h3>

            <p>
              All India Rank 1,690 among 62,015 candidates
            </p>

            <span className={styles.meta}>
              Score: 646 / 1000 · Marks: 64.33 / 100
            </span>
          </div>

          <strong className={styles.highlight}>
            Top 2.73%
          </strong>
        </article>
      </div>
    </section>
  );
}
