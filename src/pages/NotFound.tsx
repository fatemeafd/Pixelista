import { Link } from "react-router-dom";
import "./NotFound.css";

type NotFoundProps = {
  title?: string;
  text?: string;
  backTo?: string;
  backLabel?: string;
  secondaryTo?: string;
  secondaryLabel?: string;
};

function NotFound({
  title = "این صفحه پیدا نشد",
  text = "آدرس اشتباه است یا این عضو، پروژه یا نوشته وجود ندارد.",
  backTo = "/",
  backLabel = "بازگشت به خانه",
  secondaryTo = "/team",
  secondaryLabel = "اعضای تیم",
}: NotFoundProps) {
  return (
    <main className="not-found">
      <p className="not-found__code">۴۰۴</p>
      <h1>{title}</h1>
      <p className="not-found__text">{text}</p>
      <div className="not-found__actions">
        <Link className="not-found__btn not-found__btn--primary" to={backTo}>
          {backLabel}
        </Link>
        <Link
          className="not-found__btn not-found__btn--ghost"
          to={secondaryTo}
        >
          {secondaryLabel}
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
