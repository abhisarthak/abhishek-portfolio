import { certificationGroups } from "../../data/certifications";
import styles from "./Certifications.module.css";

export default function Certifications() {
  const total = certificationGroups.reduce(
    (sum, group) => sum + group.courses.length,
    0
  );

  return (
    <section
      id="certifications"
      className={styles.section}
      aria-labelledby="certifications-heading"
    >
      <div className={styles.header}>
        <p className={styles.eyebrow}>CONTINUOUS LEARNING</p>

        <h2 id="certifications-heading">
          Certifications
        </h2>

        <p className={styles.description}>
          Structured learning across machine learning,
          data science, databases and programming.
        </p>

        <p className={styles.summary}>
          {total} course certificates
          {" · "}
          {certificationGroups.length} institution groups
        </p>
      </div>

      <div className={styles.groups}>
        {certificationGroups.map((group) => (
          <div
            key={group.institution}
            className={styles.group}
          >
            <div className={styles.institution}>
              <h3>{group.institution}</h3>
              <span>{group.platform}</span>
            </div>

            <div className={styles.courses}>
              {group.courses.map((course) => (
                <article
                  key={course.credentialId}
                  className={styles.course}
                >
                  <div className={styles.courseHeader}>
                    <h4>{course.title}</h4>
                    <span className={styles.date}>
                      {course.issued}
                    </span>
                  </div>

                  <div className={styles.skills}>
                    {course.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <a
                    className={styles.credential}
                    href={course.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View credential for ${course.title}`}
                  >
                    View credential
                    <span aria-hidden="true"> ↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
