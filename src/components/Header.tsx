import "./Header.css";

function Header() {
  return (
    <header>
      <a href="/" className="brand">
        <img src="/logo.svg" alt="Pixelista" width="40" height="40" />
        <span>Pixelista</span>
      </a>
      <nav>
        <a href="/">خانه</a>
        <a href="/team">اعضا</a>
        <a href="/projects">پروژه‌ها</a>
        <a href="/blog">وبلاگ</a>
      </nav>
    </header>
  );
}

export default Header;
