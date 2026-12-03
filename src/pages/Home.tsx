import photoTeam from "../assets/images/Pixel-Art Portrait of Four Friends.png.jpeg"
import Elena from "../assets/images/Elena1.jpg"
import Fatemeh from "../assets/images/fatemeh1.jpg"
import Kimia from "../assets/images/kimia.jpg"
import Vania from "../assets/images/vania3.jpeg"
import project1 from "../assets/images/portfolio1.jpg";
import project2 from "../assets/images/portfolio2.jpg";
import project3 from "../assets/images/portfolio3.jpg";
import project4 from "../assets/images/portfolio4.jpg";
import "./Home.css";

function Home() {

  const members = [
    { name: "Fatemeh Ahmadi-Fard", job: "SEO", image: Fatemeh },
    { name: "Elena Momeni", job: "SEO", image: Elena },
    { name: "Kimia Rakei", job: "SEO", image: Kimia },
    { name: "Vania Ghorbani", job: "SEO", image: Vania },
  ];
  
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
    <main>
      <section className="hero">
        <div className="hero-content">
           <h1>ما پیکسلیست ها هستیم</h1>
           <p>
            ما یک تیم خلاق از طرحان و توسعه دهندگان هستیم <br /> که ایده های خود را با پروژه های جذاب تبدیل می کنیم
           </p>
        </div>
        <div className="hero-image">
           <img src={photoTeam} alt="Pixelistas Team" />
        </div>
      </section>
         
         <h2>اعضای تیم</h2>
      <section className="team-container">
        
        {members.map((member) => (
           <div className="team" key={member.name}>
  <img src={member.image} alt={member.name} />

  <div className="info">
    <div className="name">{member.name}</div>
    <div className="title">{member.job}</div>

    <div className="social">
      <a href="#">
        <i className="fa-brands fa-github"></i>
      </a>

      <a href="#">
        <i className="fa-brands fa-telegram"></i>
      </a>
    </div>
  </div>
</div>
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