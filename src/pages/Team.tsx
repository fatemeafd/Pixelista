import MemberCard from "../components/MemberCard";
import { members } from "../data/members";
import "./Team.css";

function Team() {
  return (
    <main className="team-page">
      <h1>اعضای تیم</h1>
      <div className="team-grid">
        {members.map((member) => (
          <MemberCard key={member.slug} member={member} />
        ))}
      </div>
    </main>
  );
}

export default Team;
