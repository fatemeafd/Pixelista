import type { Project } from "../types/project";

export type ProjectFilterValues = {
  q: string;
  member: string;
  tag: string;
};

export function filterProjects(
  projects: Project[],
  filters: ProjectFilterValues
): Project[] {
  const query = filters.q.trim().toLowerCase();

  return projects.filter((project) => {
    const searchableText = [
      project.title,
      project.description,
      ...project.tools,
      ...project.tags,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(query);

    const matchesMember =
      !filters.member || project.members.includes(filters.member);

    const matchesTag =
      !filters.tag || project.tags.includes(filters.tag);

    return matchesSearch && matchesMember && matchesTag;
  });
}