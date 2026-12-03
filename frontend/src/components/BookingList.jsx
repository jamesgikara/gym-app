import { useMemo, useState } from "react";
import { api } from "../api";
import { CLASS_NAMES } from "../constants";

export default function BookingList({
  bookings, token, editingId, onEdit, onCancelled, onAuthError
}) {
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [mineOnly, setMineOnly] = useState(false);
  const [error, setError] = useState("");

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter(
      (b) =>
        (!q || b.name.toLowerCase().includes(q)) &&
        (!classFilter || b.classType === classFilter) &&
        (!mineOnly || b.mine)
    );
  }, [bookings, search, classFilter, mineOnly]);

  const filtering = search || classFilter || mineOnly;

  function clearFilters() {
    setSearch("");
    setClassFilter("");
    setMineOnly(false);
  }

  async function cancel(id) {
    setError("");
    try {
      await api(`/bookings/${id}`, { method: "DELETE", token });
      onCancelled(id);
    } catch (err) {
      if (!onAuthError(err)) setError(err.message);
    }
  }

  return (
    <section className="panel" id="roster">
      <h2>Class roster</h2>
      <p className="muted">Members booked into upcoming classes.</p>

      <div className="filters" role="search">
        <div className="field">
          <label htmlFor="search">Search by member name</label>
          <input id="search" type="search" value={search} placeholder="Start typing..."
            onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="classFilter">Class</label>
          <select id="classFilter" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
            <option value="">All classes</option>
            {CLASS_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <label className="check">
          <input type="checkbox" checked={mineOnly} onChange={(e) => setMineOnly(e.target.checked)} />
          My bookings only
        </label>
        {filtering && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {error && <p className="alert alert-error" role="alert">{error}</p>}

      {bookings.length === 0 ? (
        <p className="empty">No bookings yet. Be the first to book a class.</p>
      ) : visible.length === 0 ? (
        <p className="empty">No bookings match your filters.</p>
      ) : (
        <>
          <p className="resultCount" aria-live="polite">
            Showing {visible.length} of {bookings.length}
          </p>
          <div className="tableWrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Plan</th>
                  <th>Class</th>
                  <th>Booked</th>
                  <th><span className="srOnly">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((b) => (
                  <tr
                    key={b._id}
                    className={[b.mine && "mine", b._id === editingId && "beingEdited"].filter(Boolean).join(" ") || undefined}
                  >
                    <td>{b.name}{b.mine && <span className="tag">You</span>}</td>
                    <td>{b.membershipPlan}</td>
                    <td>{b.classType}</td>
                    <td>{new Date(b.createdAt).toLocaleDateString()}</td>
                    <td className="rowActions">
                      {b.mine && (
                        <>
                          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onEdit(b)}>
                            Edit
                          </button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => cancel(b._id)}>
                            Cancel
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
