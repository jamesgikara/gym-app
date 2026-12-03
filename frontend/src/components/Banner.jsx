import { Link } from "react-router";
import useAuth from "../auth/useAuth";
import { GYM_NAME } from "../constants";
import "./Banner.css";

export default function Banner() {
  const { token } = useAuth();

  return (
    <section className="banner">
      <div className="container bannerContent">
        <p className="eyebrow">{GYM_NAME}</p>
        <h1>Train hard.<br />Show up.<br /><span>Repeat.</span></h1>
        <p className="bannerSub">
          Coach-led classes, serious equipment and a crew that pushes you
          to your next personal best.
        </p>
        <div className="bannerActions">
          {token ? (
            <Link to="/dashboard" className="btn btn-primary">Book a class</Link>
          ) : (
            <Link to="/signup" className="btn btn-primary">Join now</Link>
          )}
          <Link to="/classes" className="btn btn-ghost">See the classes</Link>
        </div>
      </div>
    </section>
  );
}
