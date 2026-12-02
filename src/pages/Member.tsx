import { useParams } from "react-router-dom";
import { members } from "../data/members";

function Member() {
  const { slug } = useParams();
  const member = members.find((item) => item.slug === slug);

  if (!member) {
    return (
      <main>
        <h1>۴۰۴</h1>
        <p>این صفحه پیدا نشد.</p>
      </main>
    );
  }

  return (
    <main>
      <h1>{member.name}</h1>
      <p>{member.role}</p>
    </main>
  );
}

export default Member;
