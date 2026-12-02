import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectFilters from "../components/ProjectFilters";
import { projects } from "../data/projects";
import {
  filterProjects,
  type ProjectFilterValues,
} from "../utils/filterProjects";
import "./Projects.css";

const tags = [...new Set(projects.flatMap((project) => project.tags))].sort();

function Projects() {
  const [filters, setFilters] = useState<ProjectFilterValues>({
    q: "",
    member: "",
    tag: "",
  });

  const results = filterProjects(projects, filters);

  return (
    <main className="projects-page" dir="rtl">
      <h1>پروژه‌ها</h1>
      <p className="projects-page__intro">
        با پروژه‌ها و نمونه‌کارهای اعضای تیم پیکسلستا آشنا شوید.
      </p>

      <ProjectFilters
        filters={filters}
        tags={tags}
        onChange={setFilters}
      />

      <p className="projects-page__count" role="status">
        {results.length} پروژه از {projects.length} پروژه
      </p>

      {results.length === 0 ? (
        <div className="projects-page__empty">
          <h2>پروژه‌ای یافت نشد</h2>
          <p>عبارت جستجو یا فیلترها را تغییر دهید.</p>
          <button
            type="button"
            onClick={() => setFilters({ q: "", member: "", tag: "" })}
          >
            پاک کردن فیلترها
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {results.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Projects;