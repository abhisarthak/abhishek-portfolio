export const instant = false;

import SupplyChainCaseStudy from "../../../components/projects/SupplyChainCaseStudy";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projects } from "../../../data/projects";
import { caseStudies } from "../../../data/case-studies";
import CaseStudy from "../../../components/projects/CaseStudy";
import PumpAnalytics from "../../../components/projects/PumpAnalytics";
import ShipmentAnalytics from "../../../components/projects/ShipmentAnalytics";
import HormuzAnalytics from "../../../components/projects/HormuzAnalytics";
import DoorAnalytics from "../../../components/projects/DoorAnalytics";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;


  const project = projects.find(
    (item) => item.id === slug
  );

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
    },
    openGraph: {
      url: `/projects/${slug}`,
      siteName: "Abhishek Kumar",
      title: project.title,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps) {
  const { slug } = await params;

  if (slug === "circular-supply-chain") {
    return <SupplyChainCaseStudy />;
  }


  const projectIndex = projects.findIndex(
    (item) => item.id === slug
  );

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const study = caseStudies[slug];

  const previous = projects[projectIndex - 1];
  const next = projects[projectIndex + 1];

  return (
    <main className="section">
      <div className="container">
        <Link
          href="/#projects"
          className="project-link"
        >
          ← Back to projects
        </Link>

        <header className="case-study-header">
          <p className="eyebrow">
            {project.category} / {project.industry}
          </p>

          <h1>{project.title}</h1>

          <p>
            {study?.subtitle ?? project.description}
          </p>

          <div className="tags">
            {project.technologies.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>
        </header>

        {study ? (
          <CaseStudy
            study={study}
            analytics={
              slug === "door-schedule-ai"
                ? <DoorAnalytics />
                : slug === "predictive-maintenance"
                  ? <PumpAnalytics />
                : slug === "shipment-cost-prediction"
                  ? <ShipmentAnalytics />
                  : slug === "strait-of-hormuz"
                    ? <HormuzAnalytics />
                    : undefined
            }
          />
        ) : (
          <div className="body-copy">
            <h2>Project overview</h2>
            <p>{project.description}</p>

            <p>
              Detailed technical documentation
              is being prepared.
            </p>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                Source code
              </a>
            )}
          </div>
        )}

        <nav
          className="study-navigation"
          aria-label="Project navigation"
        >
          <div>
            {previous && (
              <Link href={`/projects/${previous.id}`}>
                <small>← Previous project</small>
                <strong>{previous.title}</strong>
              </Link>
            )}
          </div>

          <div>
            {next && (
              <Link href={`/projects/${next.id}`}>
                <small>Next project →</small>
                <strong>{next.title}</strong>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </main>
  );
}
