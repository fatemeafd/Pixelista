import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Member from "./pages/Member";
import Team from "./pages/Team";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/team" element={<Team />} />
        <Route path="/team/:slug" element={<Member />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
