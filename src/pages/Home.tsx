import { Link } from "react-router-dom";
import photoTeam from "../assets/images/Pixel-Art Portrait of Four Friends.png.jpeg";
import project1 from "../assets/images/portfolio1.jpg";
import project2 from "../assets/images/portfolio2.jpg";
import project3 from "../assets/images/portfolio3.jpg";
import project4 from "../assets/images/portfolio4.jpg";
import { members } from "../data/members";
import "./Home.css";

function Home() {
  const projects = [
    {
      title: "Project One",
      description: "HTML / CSS / JavaScript",
      image: project1,
    },
    {
      title: "Project Two",
      description: "HTML / CSS",
      image: project2,
    },
    {
      title: "Project Three",
      description: "HTML / CSS",
      image: project3,
    },
    {
      title: "Project Four",
      description: "HTML / CSS",
      image: project4,
    },
  ];
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>ما Pixelista هستیم</h1>
          <p>
            ما یک تیم خلاق از طرحان و توسعه دهندگان هستیم <br /> که ایده های خود
            را با پروژه های جذاب تبدیل می کنیم
          </p>
        </div>
        <div className="hero-image">
          <img src={photoTeam} alt="Pixelista Team" />
        </div>
      </section>

      <h2>اعضای تیم</h2>
      <section className="team-container">
        {members.map((member) => (
          <Link to={`/team/${member.slug}`} className="team" key={member.slug}>
            <img src={member.image} alt={member.name} />

            <div className="info">
              <div className="name">{member.name}</div>
              <div className="title">{member.role}</div>
            </div>
          </Link>
        ))}
      </section>
      <section className="projects">
        <h2>Selected Projects</h2>

        <div className="projects-container">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
