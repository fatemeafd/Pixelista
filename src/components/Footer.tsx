import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer>
      <div className="footer-brand">
        <h2>Pixelista</h2>
        <p>Creative minds, creative projects.</p>
        <p>ما یک تیم خلاق از طراحان و توسعه‌دهندگان هستیم.</p>
      </div>

      <div className="footer-links">
        <h3>دسترسی سریع</h3>

        <Link to="/">خانه</Link>
        <Link to="/team">اعضا</Link>
        <Link to="/projects">پروژه‌ها</Link>
        <Link to="/blog">وبلاگ</Link>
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

      <div className="footer-bottom">
        <p>Pixelista © ۱۴۰۵</p>
        <Link to="/team">تیم کامل</Link>
      </div>
    </footer>
  );
}

export default Footer;
