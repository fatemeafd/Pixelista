import { useState } from "react";
import { Link } from "react-router-dom";
import type { Member } from "../types/member";
import "./MemberCard.css";
import Toast from "./Toast";

type MemberCardProps = {
  member: Member;
};

function MemberCard({ member }: MemberCardProps) {
  const [emailMessage, setEmailMessage] = useState("");

  async function copyEmail() {
    if (!member.email) {
      setEmailMessage("ایمیل ندارد");
      setTimeout(() => setEmailMessage(""), 2000);
      return;
    }

    await navigator.clipboard.writeText(member.email);
    setEmailMessage("ایمیل کپی شد");
    setTimeout(() => setEmailMessage(""), 2000);
  }

  return (
    <article className="member-card">
      <Link to={`/team/${member.slug}`} className="member-card__identity">
        <img
          className="member-avatar"
          src={member.image}
          alt={member.name}
          loading="lazy"
        />
        <h2>{member.name}</h2>
      </Link>

      <p className="member-role">{member.role}</p>

      <ul className="member-skills">
        {member.skills.map((skill) => (
          <li key={skill} dir="auto">
            {skill}
          </li>
        ))}
      </ul>

      <Link className="member-link" to={`/team/${member.slug}`}>
        رزومه
      </Link>

      <p className="member-card__links">
        <button type="button" onClick={copyEmail} aria-label="کپی ایمیل">
          <img src="/svg/email.svg" alt="" width="28" height="28" />
        </button>
        <a
          href={member.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <img src="/svg/linkedin.svg" alt="" width="28" height="28" />
        </a>
        <a
          href={member.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <img src="/svg/github.svg" alt="" width="28" height="28" />
        </a>
      </p>

      <Toast message={emailMessage} />
    </article>
  );
}

export default MemberCard;
