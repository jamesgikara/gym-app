import { Link } from "react-router";
import Banner from "./Banner";
import Services from "./Services";
import hero from "../assets/hero.png";
import { MEMBERSHIP_PLANS } from "../constants";
import "./Home.css";

export default function Home() {
  return (
    <>
      <Banner />
      <Services />
      <section className="section membership">
        <div className="container membershipGrid">
          <img src={hero} alt="" className="membershipArt" />
          <div>
            <p className="eyebrow">Membership</p>
            <h2>Find the plan that fits your training</h2>
            <p className="lead">
              Choose from {MEMBERSHIP_PLANS.slice(0, -1).join(", ")} or Student when you book
              your first class. Create a free account to see the live class roster and
              reserve your spot.
            </p>
            <Link to="/signup" className="btn btn-primary">Create your account</Link>
          </div>
        </div>
      </section>
    </>
  );
}
