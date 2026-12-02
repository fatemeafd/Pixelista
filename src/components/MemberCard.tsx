import { Link } from "react-router-dom";
import type { Member } from "../types/member";
import "./MemberCard.css";

type MemberCardProps = {
  member: Member;
};

function MemberCard({ member }: MemberCardProps) {
  return (
    <article className="member-card">
      <Link to={`/team/${member.slug}`} className="member-card__identity">
        <img className="member-avatar" src={member.image} alt={member.name} />
        <h2>{member.name}</h2>
      </Link>

      <p className="member-role">{member.role}</p>

      <ul className="member-skills">
        {member.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <Link className="member-link" to={`/team/${member.slug}`}>
        رزومه
      </Link>

      <p className="member-card__links">
        <a
          href={member.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <img src="/svg/github.svg" alt="" width="28" height="28" />
        </a>
        <a
          href={member.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <img src="/svg/linkedin.svg" alt="" width="28" height="28" />
        </a>
      </p>
    </article>
  );
}

export default MemberCard;
