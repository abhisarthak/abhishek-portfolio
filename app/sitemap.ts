import type { MetadataRoute } from "next";
import { projects } from "../data/projects";

const base = "https://abhishek-portfolio-sepia.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base },
    ...projects.map((project) => ({
      url: `${base}/projects/${project.id}`,
    })),
  ];
}
