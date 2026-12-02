import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header>
      <Link to="/" className="brand">
        <img src="/logo.svg" alt="Pixelista" width="40" height="40" />
        <span>Pixelista</span>
      </Link>
      <nav>
        <Link to="/">خانه</Link>
        <Link to="/team">اعضا</Link>
        <Link to="/projects">پروژه‌ها</Link>
        <Link to="/blog">وبلاگ</Link>
      </nav>
    </header>
  );
}

export default Header;
