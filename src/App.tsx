import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import MemberPage from "./pages/MemberPage";
import Team from "./pages/Team";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import CommandPalette from "./components/CommandPalette";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <CommandPalette />
      <Routes>
        <Route path="/team" element={<Team />} />
        <Route path="/team/:slug" element={<Member />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
      <Footer />
      <div className="app">
        <Header />
        <div className="app__content">
          <Routes>
            <Route path="/team" element={<Team />} />
            <Route path="/team/:slug" element={<MemberPage />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
