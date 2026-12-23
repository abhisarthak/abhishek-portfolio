import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.id === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="section">
      <div className="container">
        <Link href="/#projects" className="project-link">
          ← Back to projects
        </Link>

        <div className="case-study-header">
          <p className="eyebrow">
            {project.category} / {project.industry}
          </p>

          <h1>{project.title}</h1>

          <p>{project.description}</p>

          <div className="tags">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>

        <div className="body-copy">
          <h2>Project overview</h2>
          <p>{project.description}</p>

          <p>
            Detailed methodology, system architecture,
            experimental evaluation and technical
            documentation will be added in the next
            portfolio update.
          </p>

          {project.github && (
            <a
              href={project.github}
              className="button button-primary"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub repository
            </a>
          )}
        </div>
      </div>
    </main>
  );
}
