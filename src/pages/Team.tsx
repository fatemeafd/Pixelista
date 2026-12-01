import { members } from "../data/members";

function Team() {
  return (
    <main>
      <h1>اعضای تیم</h1>
      <ul>
        {members.map((member) => (
          <li key={member.slug}>
            <h2>{member.name}</h2>
            <p>{member.role}</p>
            <p>{member.skills.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Team;
