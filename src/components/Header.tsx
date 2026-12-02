import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header>
      <div className="header__top">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src="/logo.svg" alt="Pixelista" width="40" height="40" />
          <span>Pixelista</span>
        </Link>

        <button
          className="menu-btn"
          type="button"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      <nav className={open ? "nav nav--open" : "nav"}>
        <Link to="/" onClick={closeMenu}>
          خانه
        </Link>
        <Link to="/team" onClick={closeMenu}>
          اعضا
        </Link>
        <Link to="/projects" onClick={closeMenu}>
          پروژه‌ها
        </Link>
        <Link to="/blog" onClick={closeMenu}>
          وبلاگ
        </Link>
      </nav>
    </header>
  );
}

export default Header;
