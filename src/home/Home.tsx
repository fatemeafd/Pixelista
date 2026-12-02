import Navbar from "./components/Navbar1.jsx";
import Team from "./components/Team.jsx";
import Projects from "./components/Projects.jsx";
import Footer from "./components/Footer.jsx";
import "./style.css";

function Home() {
  return (
    <div className="home-page">
      <Navbar />
      <Team />
      <Projects />
      <Footer />
    </div>
  );
}

export default Home;
