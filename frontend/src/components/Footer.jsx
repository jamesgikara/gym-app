import { Link } from "react-router";
import { GYM_NAME } from "../constants";
import "./Footer.css";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerContent">
        <p className="footerText">&copy; {year} {GYM_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
}
