import type { Project } from "../types/project";
import { members } from "../data/members";
import { normalizeText } from "./normalizeText";

export type ProjectFilterValues = {
  q: string;
  member: string;
  tag: string;
};

export function filterProjects(
  projects: Project[],
  filters: ProjectFilterValues
): Project[] {
  const query = normalizeText(filters.q);
  const words = query.split(" ").filter(Boolean);

  return projects.filter((project) => {
    const builders = members.filter((member) =>
      project.members.includes(member.slug)
    );

    const searchableText = normalizeText(
      [
        project.title,
        project.description,
        project.problem,
        project.solution,
        project.lessonsLearned,
        ...project.tools,
        ...project.tags,
        ...project.members,
        ...builders.map((member) => member.name),
      ].join(" ")
    );

    const compactText = searchableText.replace(/\s/g, "");
    const compactQuery = query.replace(/\s/g, "");

    const matchesSearch =
      words.every((word) => searchableText.includes(word)) ||
      compactText.includes(compactQuery);

    const matchesMember =
      !filters.member || project.members.includes(filters.member);

    const matchesTag =
      !filters.tag || project.tags.includes(filters.tag);

    return matchesSearch && matchesMember && matchesTag;
  });
}