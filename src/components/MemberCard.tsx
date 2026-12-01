import type { Member } from "../types/member";
import "./MemberCard.css";

type MemberCardProps = {
  member: Member;
};

function MemberCard({ member }: MemberCardProps) {
  return (
    <article className="member-card">
      <img className="member-avatar" src={member.image} alt={member.name} />
      <h2>{member.name}</h2>
      <p className="member-role">{member.role}</p>
      <ul className="member-skills">
        {member.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <a className="member-link" href={`/team/${member.slug}`}>
        رزومه ←
      </a>
    </article>
  );
}

export default MemberCard;
