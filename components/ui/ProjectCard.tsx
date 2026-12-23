import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../data/projects";

type Project = (typeof projects)[number];

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-category">
          {project.category}
        </span>
        <span className="project-number">
          {project.number}
        </span>
      </div>

      <p className="industry">{project.industry}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      <div className="tags">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <Link
        href={`/projects/${project.id}`}
        className="project-link"
      >
        Explore project
        <ArrowUpRight size={17} />
      </Link>
    </article>
  );
}
