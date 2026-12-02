import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MemberPage from "./pages/MemberPage";
import Team from "./pages/Team";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <div className="app__content">
          <Routes>
            <Route path="/team" element={<Team />} />
            <Route path="/team/:slug" element={<MemberPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
