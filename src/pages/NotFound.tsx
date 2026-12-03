import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found__code">۴۰۴</p>
      <h1>این صفحه پیدا نشد</h1>
      <p className="not-found__text">
        آدرس اشتباه است یا این عضو، پروژه یا نوشته وجود ندارد.
      </p>
      <div className="not-found__actions">
        <Link className="not-found__btn not-found__btn--primary" to="/">
          بازگشت به خانه
        </Link>
        <Link className="not-found__btn not-found__btn--ghost" to="/team">
          اعضای تیم
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
