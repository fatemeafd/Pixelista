import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import { members } from "../data/members";
import { projects } from "../data/projects";
import "./Home.css";

const featuredProjects = projects.filter((project) => Boolean(project.image));

function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>ما Pixelista هستیم</h1>
          <p>
            ما یک تیم خلاق از طرحان و توسعه دهندگان هستیم که ایده های خود را با
            پروژه های جذاب تبدیل می کنیم
          </p>
        </div>
        <div className="hero-image">
          <img src="/members/pixelista.webp" alt="Pixelista Team" />
        </div>
      </section>

      <section className="team-section">
        <h2 className="home-section__title">اعضای تیم</h2>
        <div className="team-container">
          {members.map((member) => (
            <Link
              to={`/team/${member.slug}`}
              className={`team${member.image ? "" : " team--no-photo"}`}
              key={member.slug}
            >
              {member.image ? (
                <img src={member.image} alt={member.name} loading="lazy" />
              ) : null}
              <div className="info">
                <div className="name">{member.name}</div>
                {member.role ? (
                  <div className="title">{member.role}</div>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="projects">
        <h2 className="home-section__title">پروژه‌های منتخب</h2>

        <div className="projects-container">
          {featuredProjects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>

        <Link className="projects__all-link" to="/projects">
          همه پروژه‌ها
        </Link>
      </section>
    </main>
  );
}

export default Home;
