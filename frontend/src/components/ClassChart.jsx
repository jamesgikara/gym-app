import { CLASS_NAMES } from "../constants";

// Bar chart of bookings per class, drawn with plain HTML/CSS (no chart library).
export default function ClassChart({ bookings }) {
  const counts = CLASS_NAMES.map((name) => ({
    name,
    count: bookings.filter((b) => b.classType === name).length
  }));
  const max = Math.max(1, ...counts.map((c) => c.count));

  return (
    <section className="panel">
      <h2>Popularity by class</h2>
      <p className="muted">Number of members booked into each class.</p>
      <ul className="chart">
        {counts.map((c) => (
          <li key={c.name}>
            <span className="chartLabel">{c.name}</span>
            <span className="chartTrack" aria-hidden="true">
              <span className="chartBar" style={{ width: `${(c.count / max) * 100}%` }} />
            </span>
            <span className="chartValue">{c.count}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
