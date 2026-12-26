import Certifications from "../sections/Certifications";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  FileText,
} from "lucide-react";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { profile, credentials, expertise } from "../../data/profile";
import { experience } from "../../data/experience";
import { projects } from "../../data/projects";

import Resumes from "../sections/Resumes";
import Education from "../sections/Education";

import styles from "./PortfolioHome.module.css";

const portrait = "/images/profile/abhishek-kumar.png";

const projectSummaries: Record<
  string,
  { description: string; evidence: string }
> = {
  "predictive-maintenance": {
    description:
      "Acoustic condition monitoring and economically optimized maintenance decisions.",
    evidence:
      "174 evaluated maintenance candidates · ML, SHAP and optimization",
  },
  "circular-supply-chain": {
    description:
      "Predictive analytics and mathematical optimization for circular supply chains.",
    evidence:
      "Five disposal-cap scenarios · MILP and capacity sensitivity",
  },
  "shipment-cost-prediction": {
    description:
      "Shipment cost prediction, explainability and logistics risk intelligence.",
    evidence:
      "52.8% lower MAE versus median baseline for the direct XGBoost benchmark",
  },
  "door-schedule-ai": {
    description:
      "Transforming architectural door schedules into structured, reviewable data.",
    evidence:
      "OCR · Document intelligence · Human-in-the-loop validation",
  },
  "strait-of-hormuz": {
    description:
      "Evaluating maritime disruption and adaptive response policies.",
    evidence:
      "Simulation · Risk modelling · Agentic decision support",
  },
};

function ProjectThumbnail({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const assetFolders: Record<string, string> = {
    "predictive-maintenance": "industrial-maintenance",
  };

  const folder = assetFolders[id] ?? id;
  const src = `/images/projects/${folder}/dashboard-overview.png`;

  const available = existsSync(
    join(process.cwd(), "public", src)
  );

  return (
    <div className={styles.thumbnail}>
      <div className={styles.thumbnailCanvas}>
        {available ? (
          <Image
            src={src}
            alt={`${title} application preview`}
            fill
            sizes="(max-width: 600px) 90vw, 220px"
            className={styles.thumbnailImage}
          />
        ) : (
          <span className={styles.thumbnailFallback}>
            {title}
          </span>
        )}
      </div>
    </div>
  );
}

export default function PortfolioHome() {
  const hasPortrait = existsSync(
    join(process.cwd(), "public", portrait)
  );

  return (
    <main className={styles.page}>
      <section
        id="home"
        className={styles.hero}
        aria-labelledby="portfolio-name"
      >
        <div id="about" className={styles.identity}>
          <div className={styles.avatar}>
            {hasPortrait ? (
              <Image
                src={portrait}
                alt="Abhishek Kumar"
                fill
                sizes="88px"
                priority
                className={styles.avatarImage}
              />
            ) : (
              <span>{profile.initials}</span>
            )}
          </div>

          <div>
            <h1 id="portfolio-name">{profile.name}</h1>
            <p className={styles.role}>
              AI &amp; Decision Intelligence
            </p>
            <p className={styles.institution}>
              M.Tech · IIT Kharagpur · Class of 2027
            </p>
          </div>
        </div>

        <p className={styles.introduction}>
          I build intelligent decision systems that combine
          machine learning, mathematical optimization and
          applied AI to solve industrial and business problems.
        </p>

        <p className={styles.secondaryIntro}>
          My work connects predictive analytics with practical
          decisions across maintenance, supply chains,
          logistics, document intelligence and maritime risk.
        </p>

        <div className={styles.availability}>
          <span aria-hidden="true" />
          Open to full-time opportunities
        </div>

        <div className={styles.actions}>
          <a
            href={`mailto:${profile.email}`}
            className={styles.primaryAction}
          >
            <Mail size={15} />
            Email
          </a>

          <a href="#resumes">
            <FileText size={15} />
            Résumés
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <ArrowUpRight size={14} />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>

        <div className={styles.credentials}>
          {credentials.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className={styles.section}
        aria-labelledby="experience-title"
      >
        <h2 id="experience-title">Experience</h2>

        <div className={styles.experienceList}>
          {experience.map((item) => (
            <article
              key={item.id}
              className={styles.experienceItem}
            >
              <div className={styles.experienceHeader}>
                <div>
                  <h3>{item.organization}</h3>
                  <p className={styles.jobRole}>
                    {item.role}
                  </p>
                </div>
                <span className={styles.date}>
                  {item.duration}
                </span>
              </div>

              <p>{item.summary}</p>

              {item.metrics.length > 0 && (
                <div className={styles.metrics}>
                  {item.metrics.map((metric) => (
                    <div key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <details className={styles.details}>
                <summary>Responsibilities and contributions</summary>
                <ul>
                  {item.contributions.map((contribution) => (
                    <li key={contribution}>
                      {contribution}
                    </li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>
      </section>

      <section
        id="projects"
        className={styles.section}
        aria-labelledby="projects-title"
      >
        <div className={styles.sectionHeader}>
          <h2 id="projects-title">Selected work</h2>
          <span>{projects.length} projects</span>
        </div>

        <p className={styles.sectionIntro}>
          End-to-end applications connecting data,
          intelligent models and business decisions.
        </p>

        <div className={styles.projectList}>
          {projects.map((project) => {
            const summary = projectSummaries[project.id];

            return (
              <article
                key={project.id}
                className={styles.project}
              >
                <Link
                  href={`/projects/${project.id}`}
                  className={styles.previewLink}
                  aria-label={`View ${project.title} case study`}
                >
                  <ProjectThumbnail
                    id={project.id}
                    title={project.title}
                  />
                </Link>

                <div className={styles.projectContent}>
                  <p className={styles.category}>
                    {project.category}
                  </p>

                  <h3>
                    <Link href={`/projects/${project.id}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p>
                    {summary?.description ??
                      project.description}
                  </p>

                  {summary?.evidence && (
                    <p className={styles.evidence}>
                      {summary.evidence}
                    </p>
                  )}

                  <div className={styles.tags}>
                    {project.technologies.slice(0, 4).map(
                      (technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      )
                    )}
                  </div>

                  <Link
                    href={`/projects/${project.id}`}
                    className={styles.caseLink}
                  >
                    Case study &amp; live application
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className={styles.embeddedSection}>
        <Resumes />
      </div>

      <section
        id="expertise"
        className={styles.section}
        aria-labelledby="expertise-title"
      >
        <h2 id="expertise-title">Technical expertise</h2>

        <div className={styles.expertiseList}>
          {expertise.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className={styles.tags}>
                {item.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className={styles.embeddedSection}>
        <Certifications />
      <Education />
      </div>


    </main>
  );
}
