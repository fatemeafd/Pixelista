import { Link, useLocation } from "react-router-dom";
import { members } from "../data/members";
import type { Project } from "../types/project";
import "./ProjectCard.css";

type ProjectCardProps = {
  project: Project;
};

const MAX_VISIBLE_TAGS = 2;

function ProjectCard({ project }: ProjectCardProps) {
  const builders = members.filter((member) =>
    project.members.includes(member.slug),
  );
  const location = useLocation();
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS);
  const hiddenTags = project.tags.slice(MAX_VISIBLE_TAGS);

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

      <h2 title={project.title}>{project.title}</h2>
      <p className="project-card__description" title={project.description}>
        {project.description}
      </p>

      <ul className="project-card__tags" aria-label="برچسب‌ها">
        {visibleTags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
        {hiddenTags.length > 0 && (
          <li
            className="project-card__tags-more"
            title={hiddenTags.join("، ")}
          >
            +{hiddenTags.length}
          </li>
        )}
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
