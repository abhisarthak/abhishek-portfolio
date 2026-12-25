import {
  FileText,
  Download,
  ArrowUpRight,
} from "lucide-react";

import { resumes } from "../../data/resumes";
import styles from "./CompactSections.module.css";

export default function Resumes() {
  return (
    <section
      id="resumes"
      className={styles.section}
      aria-labelledby="resumes-title"
    >
      <h2 id="resumes-title">
        Professional résumés
      </h2>

      <p className={styles.intro}>
        Three targeted professional profiles.
        Choose the one relevant to your requirements.
      </p>

      <div className={styles.list}>
        {resumes.map((resume) => {
          const pdfUrl = `/resumes/${resume.file}`;

          return (
            <article
              key={resume.id}
              className={styles.resumeRow}
            >
              <div className={styles.fileIcon}>
                <FileText
                  size={21}
                  aria-hidden="true"
                />
              </div>

              <div className={styles.resumeContent}>
                <h3>{resume.title}</h3>

                <p>{resume.description}</p>

                <span className={styles.meta}>
                  PDF · 1 page
                </span>
              </div>

              <div className={styles.actions}>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Preview ${resume.title} resume`}
                >
                  View
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={pdfUrl}
                  download={resume.file}
                  aria-label={`Download ${resume.title} resume`}
                >
                  <Download
                    size={16}
                    aria-hidden="true"
                  />
                  Download
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
