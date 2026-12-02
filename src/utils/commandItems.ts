import { projects } from "../data/projects";
import { members } from "../data/members";
import { normalizeText } from "./normalizeText";

export type CommandItem = {
  id: string;
  title: string;
  category: string;
  path: string;
  keywords: string[];
};

export const commandItems: CommandItem[] = [
  {
    id: "page-projects",
    title: "پروژه‌ها",
    category: "صفحه",
    path: "/projects",
    keywords: ["projects", "نمونه کار"],
  },
  {
    id: "page-team",
    title: "اعضای تیم",
    category: "صفحه",
    path: "/team",
    keywords: ["team", "members", "اعضا"],
  },
  ...projects.map((project) => ({
    id: `project-${project.id}`,
    title: project.title,
    category: "پروژه",
    path: `/projects/${project.id}`,
    keywords: [
      project.description,
      ...project.tags,
      ...project.tools,
    ],
  })),
  ...members.map((member) => ({
    id: `member-${member.slug}`,
    title: member.name,
    category: "عضو تیم",
    path: `/team/${member.slug}`,
    keywords: [member.slug, member.role, ...member.skills],
  })),
];

export function searchCommands(query: string): CommandItem[] {
  const normalized = normalizeText(query);
  const words = normalized.split(" ").filter(Boolean);

  return commandItems.filter((item) => {
    const text = normalizeText(
      [item.title, item.category, ...item.keywords].join(" ")
    );

    return (
      words.every((word) => text.includes(word)) ||
      text.replace(/\s/g, "").includes(normalized.replace(/\s/g, ""))
    );
  });
}