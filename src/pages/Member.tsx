import { Link, useParams } from "react-router-dom";
import { members } from "../data/members";
import "./Member.css";

function Member() {
  const { slug } = useParams();
  const member = members.find((item) => item.slug === slug);

  if (!member) {
    return (
      <main className="member-page">
        <h1>۴۰۴</h1>
        <p>این صفحه پیدا نشد.</p>
        <Link to="/team">بازگشت به اعضای تیم</Link>
      </main>
    );
  }

  return (
    <main className="member-page">
      <img
        className="member-page__avatar"
        src={member.image}
        alt={member.name}
      />
      <h1>{member.name}</h1>
      <p className="member-page__role">{member.role}</p>

      <a className="member-page__resume" href={member.resume} download>
        دانلود رزومه (PDF) ⬇
      </a>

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

      <section>
        <h2>مهارت‌ها</h2>
        <ul className="member-page__skills">
          {member.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>تحصیلات و سوابق</h2>
        <ul className="member-page__education">
          {member.education.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Member;
