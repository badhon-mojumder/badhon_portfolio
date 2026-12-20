import type { MetadataRoute } from "next";
import { projects } from "@/features/projects/projects";
import { site } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map(project => "/projects/" + project.slug)]
    .map(path => ({ url: new URL("." + path, site).href }));
}
