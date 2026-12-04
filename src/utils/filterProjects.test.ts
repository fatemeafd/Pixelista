import { describe, expect, it } from "vitest";
import type { Project } from "../types/project";
import { filterProjects, type ProjectFilterValues } from "./filterProjects";

const baseProject: Project = {
  id: "",
  title: "",
  description: "",
  problem: "",
  solution: "",
  tools: [],
  tags: [],
  lessonsLearned: "",
  members: [],
};

const projects: Project[] = [
  {
    ...baseProject,
    id: "portfolio",
    title: "React Portfolio",
    description: "وب‌سایت معرفی اعضای تیم",
    tools: ["React", "TypeScript"],
    tags: ["Frontend", "React"],
    members: ["Fateme", "Elena"],
  },
  {
    ...baseProject,
    id: "dashboard",
    title: "Management Dashboard",
    description: "داشبورد مدیریت",
    tools: ["TypeScript", "CSS"],
    tags: ["Frontend", "Dashboard"],
    members: ["Kimia", "Vania"],
  },
  {
    ...baseProject,
    id: "testing",
    title: "Automated Testing",
    description: "آزمایش نرم‌افزار",
    tools: ["Playwright", "TypeScript"],
    tags: ["Testing"],
    members: ["Fateme"],
  },
];

const emptyFilters: ProjectFilterValues = {
  q: "",
  member: "",
  tag: "",
};

function search(filters: Partial<ProjectFilterValues>) {
  return filterProjects(projects, { ...emptyFilters, ...filters }).map(
    (project) => project.id,
  );
}

describe("filterProjects", () => {
  it("returns all projects without filters", () => {
    expect(search({})).toHaveLength(3);
  });

  it("searches without case sensitivity", () => {
    expect(search({ q: "REACT" })).toEqual(["portfolio"]);
  });

  it("searches by technology", () => {
    expect(search({ q: "typescript" })).toHaveLength(3);
  });

  it("searches Persian descriptions", () => {
    expect(search({ q: "داشبورد" })).toEqual(["dashboard"]);
  });

  it("matches words without half-spaces", () => {
    expect(search({ q: "وبسایت" })).toEqual(["portfolio"]);
  });

  it("matches words with normal spaces", () => {
    expect(search({ q: "نرم افزار" })).toEqual(["testing"]);
  });

  it("searches by member slug", () => {
    expect(search({ q: "Fateme" })).toEqual(["portfolio", "testing"]);
  });

  it("searches by Persian member name", () => {
    expect(search({ q: "فاطمه" })).toEqual(["portfolio", "testing"]);
  });

  it("normalizes Arabic characters in member searches", () => {
    expect(search({ q: "كيميا" })).toEqual(["dashboard"]);
  });

  it("filters by member", () => {
    expect(search({ member: "Fateme" })).toEqual(["portfolio", "testing"]);
  });

  it("filters by tag", () => {
    expect(search({ tag: "Frontend" })).toEqual(["portfolio", "dashboard"]);
  });

  it("combines all three filters", () => {
    expect(
      search({
        q: "React",
        member: "Fateme",
        tag: "Frontend",
      }),
    ).toEqual(["portfolio"]);
  });

  it("supports multiple search words", () => {
    expect(search({ q: "React فاطمه" })).toEqual(["portfolio"]);
  });

  it("returns no results for unknown search terms", () => {
    expect(search({ q: "banana" })).toEqual([]);
  });

  it("returns no results for invalid tags", () => {
    expect(search({ tag: "banana" })).toEqual([]);
  });

  it("returns no results for invalid members", () => {
    expect(search({ member: "unknown" })).toEqual([]);
  });

  it("returns no results for incompatible filters", () => {
    expect(search({ member: "Kimia", tag: "Testing" })).toEqual([]);
  });

  it("ignores whitespace-only searches", () => {
    expect(search({ q: "   " })).toHaveLength(3);
  });

  it("handles an empty project array", () => {
    expect(filterProjects([], emptyFilters)).toEqual([]);
  });

  it("does not mutate the original projects", () => {
    const original = JSON.stringify(projects);
    search({ tag: "Frontend" });
    expect(JSON.stringify(projects)).toBe(original);
  });
});
