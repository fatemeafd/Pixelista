import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import "./Projects.css";

function Projects() {
  return (
    <main className="projects-page" dir="rtl">
      <h1>پروژه‌ها</h1>

      <p className="projects-page__intro">
        با پروژه‌ها و نمونه‌کارهای اعضای تیم پیکسلستا آشنا شوید.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </main>
  );
}

export default Projects;