import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { api } from "../api";
import useAuth from "../auth/useAuth";
import { CLASS_NAMES, GYM_NAME } from "../constants";
import ClassBooking from "./ClassBooking";
import BookingList from "./BookingList";
import ClassChart from "./ClassChart";
import "./Dashboard.css";

export default function Dashboard() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null); // the booking being edited, or null
  const [flash, setFlash] = useState(""); // success message after save

  // An expired or invalid token means the member has to log in again.
  const handleAuthError = useCallback(
    (err) => {
      if (err.status === 401) {
        logout();
        navigate("/login", { replace: true, state: { from: "/dashboard" } });
        return true;
      }
      return false;
    },
    [logout, navigate]
  );

  const fetchBookings = useCallback(async () => {
    try {
      const rows = await api("/bookings", { token });
      setBookings(rows);
      setError("");
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, handleAuthError]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  function handleSaved(message) {
    setFlash(message);
    setEditing(null);
    fetchBookings();
  }

  function handleEdit(booking) {
    setFlash("");
    setEditing(booking);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleCancelled(id) {
    if (editing?._id === id) setEditing(null);
    setFlash("Booking cancelled.");
    fetchBookings();
  }

  const mine = bookings.filter((b) => b.mine).length;
  const popular = CLASS_NAMES
    .map((name) => ({ name, count: bookings.filter((b) => b.classType === name).length }))
    .sort((a, b) => b.count - a.count)[0];

  return (
    <div className="dashboard">
      <div className="container">
        <header className="dashboardHeader" id="overview">
          <p className="eyebrow">{GYM_NAME} member area</p>
          <h1>Welcome back, {user?.name}</h1>
          <p>Book your next session and see who else is training.</p>
          <dl className="stats">
            <div><dt>Your classes</dt><dd>{mine}</dd></div>
            <div><dt>All bookings</dt><dd>{bookings.length}</dd></div>
            <div>
              <dt>Most popular</dt>
              <dd className="statText">{popular && popular.count > 0 ? popular.name : "None yet"}</dd>
            </div>
          </dl>
          <nav className="dashNav" aria-label="Dashboard sections">
            <a href="#overview">Overview</a>
            <a href="#book">{editing ? "Edit booking" : "Book a class"}</a>
            <a href="#roster">Roster</a>
          </nav>
        </header>

        {flash && <p className="alert alert-ok flash" role="status">{flash}</p>}

        <ClassBooking
          key={editing?._id ?? "new"}
          token={token}
          editing={editing}
          onSaved={handleSaved}
          onCancelEdit={() => setEditing(null)}
          onAuthError={handleAuthError}
        />

        {loading ? (
          <div className="panel">Loading class roster...</div>
        ) : error ? (
          <div className="panel alert-error" role="alert">{error}</div>
        ) : (
          <>
            <ClassChart bookings={bookings} />
            <BookingList
              bookings={bookings}
              token={token}
              editingId={editing?._id}
              onEdit={handleEdit}
              onCancelled={handleCancelled}
              onAuthError={handleAuthError}
            />
          </>
        )}
      </div>
    </div>
  );
}
