import { Link } from "react-router";
import "./Auth.css";

export default function NotFound() {
  return (
    <div className="authPage">
      <div className="panel authCard notFound">
        <p className="eyebrow">404</p>
        <h2>Page not found</h2>
        <p className="muted">That page skipped leg day. Let's get you back on track.</p>
        <Link to="/" className="btn btn-primary">Back to home</Link>
      </div>
    </div>
  );
}
