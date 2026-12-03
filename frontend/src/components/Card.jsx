import { useState } from "react";
import "./Card.css";

export default function Card({ image, title, blurb, description }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className="card">
      <img src={image} alt="" className="cardImage" />
      <div className="cardContent">
        <h3>{title}</h3>
        <p className="cardBlurb">{blurb}</p>
        {showDetails && <p className="cardDetails">{description}</p>}
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          aria-expanded={showDetails}
          onClick={() => setShowDetails((v) => !v)}
        >
          {showDetails ? "Show less" : "Show more"}
        </button>
      </div>
    </article>
  );
}
