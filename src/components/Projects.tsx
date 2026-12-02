
import portfolio1 from "../assets/projects/portfolio1.jpg";
import portfolio2 from "../assets/projects/portfolio2.jpg";
import portfolio3 from "../assets/projects/portfolio3.jpg";
import portfolio4 from "../assets/projects/portfolio4.jpg";
import "./Projects.css";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Project One",
      technology: "HTML / CSS / JavaScript",
      image: portfolio1,
    },
    {
      id: 2,
      title: "Project Two",
      technology: "React / JavaScript",
      image: portfolio2,
    },
    {
      id: 3,
      title: "Project Three",
      technology: "HTML / CSS",
      image: portfolio3,
    },
    {
      id: 4,
      title: "Project Four",
      technology: "React / CSS",
      image: portfolio4,
    },
  ];

  return (
    <main className="projects-page">
      <section className="projects">
        <div className="projects-header">
          <span>نمونه کارها</span>
          <h1>پروژه‌های منتخب</h1>
          <p>نگاهی به پروژه‌های انجام‌شده توسط اعضای تیم ما</p>
        </div>

        <div className="projects-container">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <img src={project.image} alt={project.title} />

              <div className="project-info">
                <h2>{project.title}</h2>
                <p>{project.technology}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Projects;
