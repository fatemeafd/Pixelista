import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__main">
          <div className="footer-brand">
            <h2>Pixelista</h2>
            <p>ما یک تیم خلاق از طراحان و توسعه‌دهندگان هستیم.</p>
          </div>

          <div className="footer-links">
            <h3>دسترسی سریع</h3>
            <nav className="footer-links__list" aria-label="دسترسی سریع">
              <Link to="/">خانه</Link>
              <Link to="/team">اعضا</Link>
              <Link to="/projects">پروژه‌ها</Link>
              <Link to="/blog">وبلاگ</Link>
            </nav>
          </div>

          <div className="footer-social">
            <h3>ما را دنبال کنید</h3>
            <a
              href="https://github.com/fatemeafd/Pixelista"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom__meta">
            <span>Pixelista © ۱۴۰۵</span>
            <span className="footer-bottom__tagline" dir="ltr">
              Creative minds, creative projects.
            </span>
          </p>
          <Link to="/team">تیم کامل</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
