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

import { profile, expertise } from "../../data/profile";
import { experience } from "../../data/experience";
import { projects } from "../../data/projects";
import {
  projectPreviews,
  type PreviewScreen,
} from "../../data/project-previews";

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
      "174 evaluated recording-based maintenance candidates · ML, SHAP and optimization",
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

const showcasePreviews: Record<string, readonly PreviewScreen[]> =
  projectPreviews;

const liveDemos: Record<string, string> = {
  "door-schedule-ai":
    "https://door-schedule-ai.streamlit.app/",
  "circular-supply-chain":
    "https://circular-supply-chain-intelligence.streamlit.app/",
  "shipment-cost-prediction":
    "https://logistics-cost-intelligence.streamlit.app/",
  "strait-of-hormuz":
    "https://strait-of-hormuz-dashboard-srsgjc8tsgemy2tjaxnaag.streamlit.app/",
};

function ProjectThumbnail({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const screens = showcasePreviews[id] ?? [];

  const preferred =
    (id === "door-schedule-ai" || id === "strait-of-hormuz")
      ? screens[0]
      : screens[1] ?? screens[0];

  const screen = [preferred, ...screens].find(
    (item) =>
      item && existsSync(
        join(process.cwd(), "public", item.src)
      )
  );

  return (
    <div className={styles.showcaseFrame}>
      <div className={styles.showcaseToolbar}>
        <span>{screen?.label ?? "Application preview"}</span>
        <ArrowUpRight size={14} aria-hidden="true" />
      </div>

      <div className={styles.showcaseViewport}>
        {screen ? (
          <Image
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            sizes="(max-width: 700px) 90vw, 390px"
            className={styles.showcaseImage}
          />
        ) : (
          <span className={styles.showcasePlaceholder}>
            {title}
          </span>
        )}
      </div>
    </div>
  );
}

const capabilityProof: Record<
  string,
  {
    description: string;
    href: string;
    label: string;
  }
> = {
  "Data Science & Machine Learning": {
    description:
      "Predict costs, evaluate equipment conditions and identify operational risks using validated statistical and machine learning models.",
    href: "/projects/shipment-cost-prediction",
    label: "Explore logistics intelligence",
  },
  "Operations Research & Optimization": {
    description:
      "Translate business objectives and resource constraints into mathematically grounded decisions through optimization and simulation.",
    href: "/projects/circular-supply-chain",
    label: "Explore recovery optimization",
  },
  "Applied Artificial Intelligence": {
    description:
      "Build practical AI pipelines that transform complex documents and unstructured information into reviewable business outputs.",
    href: "/projects/door-schedule-ai",
    label: "Explore document intelligence",
  },
};

const deliveryApproach = [
  {
    title: "Understand",
    description:
      "Identify the business problem, decision requirements, available data and operational constraints.",
  },
  {
    title: "Build & validate",
    description:
      "Develop models, evaluate benchmarks, examine limitations and establish reproducible evidence.",
  },
  {
    title: "Intelligent decisions",
    description:
      "Translate analytical insights into actionable recommendations using optimization, simulation or structured review.",
  },
  {
    title: "Deliver",
    description:
      "Make results accessible through interactive applications, reports and technical documentation.",
  },
];

export default function PortfolioHome() {
  const hasPortrait = existsSync(
    join(process.cwd(), "public", portrait)
  );

  return (
    <main className={styles.page}>
      <section
        id="home"
        className={styles.brandHero}
        aria-labelledby="portfolio-name"
      >
        <div className={styles.brandLayout}>
          <div className={styles.brandContent}>
            <div id="about" className={styles.brandIdentity}>
              <p className={styles.brandName}>
                {profile.name}
              </p>

              <p className={styles.brandInstitution}>
                M.Tech · IIT Kharagpur · Class of 2027
              </p>
            </div>

            <p className={styles.brandPositioning}>
              AI &amp; Decision Intelligence
            </p>

            <h1 id="portfolio-name" className={styles.brandHeadline}>
              From complex data to{" "}
              <span>better decisions.</span>
            </h1>

            <p className={styles.brandDescription}>
              I build end-to-end intelligent systems that combine
              machine learning, mathematical optimization and
              applied AI to solve complex industrial and business
              problems.
            </p>

            <div className={styles.brandAvailability}>
              <span aria-hidden="true" />
              Open to full-time opportunities
            </div>

            <div className={styles.brandActions}>
              <a
                href="#projects"
                className={styles.brandPrimary}
              >
                Explore my work
                <ArrowUpRight size={17} />
              </a>

              <a
                href="#resumes"
                className={styles.brandSecondary}
              >
                <FileText size={17} />
                View résumés
              </a>
            </div>

            <div className={styles.brandSocials}>
              <a href={`mailto:${profile.email}`}>
                <Mail size={15} />
                Email
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight size={13} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className={styles.brandPortraitColumn}>
            <div className={styles.brandPortrait}>
              {hasPortrait ? (
                <Image
                  src={portrait}
                  alt="Abhishek Kumar"
                  fill
                  sizes="(max-width: 600px) 110px, 200px"
                  priority
                  className={styles.brandPortraitImage}
                />
              ) : (
                <span>{profile.initials}</span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.brandProof}>
          <div>
            <strong>{projects.length}</strong>
            <span>End-to-end projects</span>
          </div>

          <div>
            <strong>IIT Kharagpur</strong>
            <span>M.Tech · Operations Research &amp; Data Analytics</span>
          </div>

          <div>
            <strong>DRDO – IIT KGP</strong>
            <span>Industrial research experience</span>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className={`${styles.section} ${styles.showcaseSection}`}
        aria-labelledby="projects-title"
      >
        <div className={styles.showcaseHeading}>
          <h2 id="projects-title">Selected work</h2>
          <span>{projects.length} engineering applications</span>
        </div>

        <p className={styles.showcaseIntro}>
          From business problems to validated models,
          intelligent decisions and working applications.
        </p>

        <div className={styles.showcaseGrid}>
          {projects.map((project) => {
            const summary = projectSummaries[project.id];
            const demoUrl = liveDemos[project.id];

            return (
              <article
                key={project.id}
                className={styles.showcaseCard}
              >
                <Link
                  href={`/projects/${project.id}`}
                  className={styles.showcaseMedia}
                  aria-label={`Explore ${project.title}`}
                >
                  <ProjectThumbnail
                    id={project.id}
                    title={project.title}
                  />
                </Link>

                <div className={styles.showcaseContent}>
                  <p className={styles.showcaseCategory}>
                    {project.category}
                  </p>

                  <h3>{project.title}</h3>

                  <p className={styles.showcaseDescription}>
                    {project.description}
                  </p>

                  {summary?.evidence && (
                    <div className={styles.showcaseEvidence}>
                      {summary.evidence}
                    </div>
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

                  <div className={styles.showcaseActions}>
                    <Link
                      href={`/projects/${project.id}`}
                      className={styles.showcasePrimary}
                    >
                      View case study
                      <ArrowUpRight size={14} />
                    </Link>

                    {demoUrl ? (
                      <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.showcaseSecondary}
                      >
                        Launch application
                        <ArrowUpRight size={14} />
                      </a>
                    ) : project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.showcaseSecondary}
                      >
                        Source code
                        <ArrowUpRight size={14} />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="expertise"
        className={styles.section}
        aria-labelledby="expertise-title"
      >
        <h2 id="expertise-title">Professional capabilities</h2>

        <p className={styles.sectionIntro}>
          Combining analytical intelligence, mathematical
          decision-making and application engineering to solve
          practical business and industrial problems.
        </p>

        <div className={styles.capabilityGrid}>
          {expertise.map((item) => {
            const proof = capabilityProof[item.title];

            return (
              <article
                className={styles.capabilityCard}
                key={item.title}
              >
                <h3>{item.title}</h3>

                <p>
                  {proof?.description ?? item.description}
                </p>

                <div className={styles.tags}>
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                {proof && (
                  <Link
                    href={proof.href}
                    className={styles.capabilityLink}
                  >
                    {proof.label}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </article>
            );
          })}
        </div>

        <div className={styles.deliveryPanel}>
          <div className={styles.deliveryHeader}>
            <h3>From business problems to working applications</h3>

            <p>
              My approach connects research and engineering
              with practical decision-support systems.
            </p>
          </div>

          <div className={styles.deliveryGrid}>
            {deliveryApproach.map((step) => (
              <article
                className={styles.deliveryStep}
                key={step.title}
              >
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className={styles.section}
        aria-labelledby="experience-title"
      >
        <h2 id="experience-title">
          Research &amp; industry experience
        </h2>

        <p className={styles.sectionIntro}>
          My background in mechanical engineering and
          manufacturing quality informs how I approach
          industrial reliability, mathematical optimization
          and intelligent decision-support systems.
        </p>

        <div className={styles.experienceStoryList}>
          {experience.map((item) => (
            <article
              key={item.id}
              className={styles.experienceStoryCard}
            >
              <div className={styles.experienceStoryHeader}>
                <div>
                  <h3>{item.organization}</h3>

                  <p className={styles.experienceStoryRole}>
                    {item.role}
                  </p>
                </div>

                <span className={styles.experienceStoryDate}>
                  {item.duration}
                </span>
              </div>

              <p className={styles.experienceStorySummary}>
                {item.summary}
              </p>

              {item.metrics.length > 0 && (
                <div className={styles.experienceStoryMetrics}>
                  {item.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className={styles.experienceStoryMetric}
                    >
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {item.contributions.length > 0 && (
                <div className={styles.experienceStoryContributions}>
                  <h4>Selected contributions</h4>

                  <ul>
                    {item.contributions.map((contribution) => (
                      <li key={contribution}>
                        {contribution}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <div className={styles.embeddedSection}>
        <Resumes />
      </div>



      <div className={styles.embeddedSection}>
        <Certifications />
      <Education />
      </div>


    </main>
  );
}
