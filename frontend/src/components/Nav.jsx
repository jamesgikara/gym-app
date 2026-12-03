import { Link, NavLink, useNavigate } from "react-router";
import logo from "../assets/logo.jpeg";
import useAuth from "../auth/useAuth";
import { GYM_NAME } from "../constants";
import "./Nav.css";

export default function Nav() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <header className="navBar">
      <div className="container navInner">
        <Link to="/" className="brand" aria-label={`${GYM_NAME} home`}>
          <img src={logo} alt="" className="logo" />
          <span>{GYM_NAME}</span>
        </Link>

        <nav aria-label="Main">
          <ul className="topMenu">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/classes">Classes</NavLink></li>
            {token ? (
              <>
                <li><NavLink to="/dashboard">Dashboard</NavLink></li>
                <li className="navUser">Hi, {user?.name?.split(" ")[0]}</li>
                <li>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={handleLogout}>
                    Log out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li><NavLink to="/login">Log in</NavLink></li>
                <li>
                  <Link to="/signup" className="btn btn-primary btn-sm">Join now</Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
