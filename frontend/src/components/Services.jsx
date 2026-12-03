import Card from "./Card";
import hiit from "../assets/classes/hiit.jpg";
import strength from "../assets/classes/strength.jpg";
import weightlifting from "../assets/classes/weightlifting.jpg";
import cardio from "../assets/classes/cardio.jpg";
import openGym from "../assets/classes/opengym.jpg";
import { CLASSES } from "../constants";
import "./Services.css";

// One photo per class, keyed by class name (see CLASSES in constants.js).
// To swap a photo, replace the file in src/assets/classes/ (keep the file name).
const IMAGES = {
  "HIIT Circuit": hiit,
  "Strength & Conditioning": strength,
  "Weightlifting Basics": weightlifting,
  "Cardio Burn": cardio,
  "Open Gym": openGym
};

export default function Services() {
  return (
    <section className="section services">
      <div className="container">
        <p className="eyebrow">What we teach</p>
        <h2>Classes</h2>
        <div className="cardContainer">
          {CLASSES.map((c) => (
            <Card
              key={c.name}
              image={IMAGES[c.name]}
              title={c.name}
              blurb={c.blurb}
              description={c.details}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
