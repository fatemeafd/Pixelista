
import { Link, useLocation } from "react-router-dom";
import type { Project } from "../types/project";
import { members } from "../data/members";
import "./ProjectCard.css";

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  const builders = members.filter((member) =>
    project.members.includes(member.slug)
  );
  const location = useLocation();

  return (
    <article className="project-card">
      {project.image && (
        <img
          className="project-card__image"
          src={project.image}
          alt={project.title}
          loading="lazy"
        />
      )}

      <h2 dir="auto">{project.title}</h2>
      <p className="project-card__description">
        {project.description}
      </p>

      <ul className="project-card__tags" aria-label="برچسب‌ها">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      {builders.length > 0 && (
        <p className="project-card__members">
          اعضا:{" "}
          {builders.map((member, index) => (
            <span key={member.slug}>
              {index > 0 && "، "}
              <Link
                className="project-card__member-link"
                to={`/team/${member.slug}`}
              >
                {member.name}
              </Link>
            </span>
          ))}
        </p>
      )}

      <Link
        className="project-card__link"
        to={`/projects/${project.id}${location.search}`}
        aria-label={`مشاهده جزئیات ${project.title}`}
      >
        مشاهده جزئیات
      </Link>
    </article>
  );
}

export default ProjectCard;
