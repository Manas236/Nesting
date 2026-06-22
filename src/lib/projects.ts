import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

/** All projects, sorted by their `order` field. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection("projects");
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Projects grouped into ongoing / completed, each pre-sorted by `order`. */
export async function getGroupedProjects() {
  const all = await getProjects();
  return {
    ongoing: all.filter((p) => p.data.status === "ongoing"),
    completed: all.filter((p) => p.data.status === "completed"),
  };
}

/** Drop the repeated "Nesting Tree – " prefix for compact display. */
export function shortName(name: string): string {
  return name.replace(/^Nesting Tree\s*[–-]\s*/, "");
}
