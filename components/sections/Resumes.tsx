import {
  FileText,
  Eye,
  Download,
  ArrowUpRight,
} from "lucide-react";

import SectionHeading from "../ui/SectionHeading";
import { resumes } from "../../data/resumes";

export default function Resumes() {
  return (
    <section id="resumes" className="section resume-section">
      <div className="container">
        <SectionHeading
          label="06 / Professional Profiles"
          title="Explore my professional profiles."
          description="Targeted resumes reflecting my expertise across data science, mathematical optimization and applied artificial intelligence."
        />

        <div className="resume-grid">
          {resumes.map((resume) => {
            const pdfUrl = `/resumes/${resume.file}`;

            return (
              <article
                key={resume.id}
                className="resume-card"
              >
                <div className="resume-card-header">
                  <p className="eyebrow">
                    Profile {resume.number}
                  </p>

                  <FileText
                    size={26}
                    aria-hidden="true"
                  />
                </div>

                <h3>{resume.title}</h3>

                <p className="resume-description">
                  {resume.description}
                </p>

                <div className="resume-skills">
                  {resume.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="resume-projects">
                  <h4>Featured projects</h4>

                  <ul>
                    {resume.projects.map((project) => (
                      <li key={project}>{project}</li>
                    ))}
                  </ul>
                </div>

                <div className="resume-actions">
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-primary"
                    aria-label={`Preview ${resume.title} resume`}
                  >
                    <Eye size={17} aria-hidden="true" />
                    Preview PDF
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={pdfUrl}
                    download={resume.file}
                    className="button button-secondary"
                    aria-label={`Download ${resume.title} resume`}
                  >
                    <Download
                      size={17}
                      aria-hidden="true"
                    />
                    Download
                  </a>
                </div>

                <p className="resume-file-info">
                  PDF · 1 page
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
