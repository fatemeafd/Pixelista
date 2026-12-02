import { BrowserRouter, Route, Routes, Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Member from "./pages/Member";
import Team from "./pages/Team";
import Home from "./home/Home";

function GroupLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route element={<GroupLayout />}>
          <Route path="/team" element={<Team />} />
          <Route path="/team/:slug" element={<Member />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
