
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import CommandPalette from "./CommandPalette";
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
          <img src="/svg/logo.svg" alt="Pixelista" width="40" height="40" />
          <span>Pixelista</span>
        </Link>

        <div className="header__actions">
          <CommandPalette />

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
      </div>

      <nav className={open ? "nav nav--open" : "nav"}>
        <NavLink to="/" end onClick={closeMenu}>
          خانه
        </NavLink>
        <NavLink to="/team" onClick={closeMenu}>
          اعضا
        </NavLink>
        <NavLink to="/projects" onClick={closeMenu}>
          پروژه‌ها
        </NavLink>
        <NavLink to="/blog" onClick={closeMenu}>
          وبلاگ
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
