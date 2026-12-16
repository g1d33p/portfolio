import type { MetadataRoute } from "next";
import { getAllProjects } from "../lib/projects";
import { origin } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects", ...getAllProjects().map(p => "/projects/" + p.slug)]
    .map(path => ({ url: origin + path }));
}
