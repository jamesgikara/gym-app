import { useState } from "react";
import { api } from "../api";
import { CLASS_NAMES, MEMBERSHIP_PLANS } from "../constants";

// Creates a booking, or edits one when `editing` is set.
// The parent gives this a `key` per booking, so state resets when you switch.
export default function ClassBooking({ token, editing, onSaved, onCancelEdit, onAuthError }) {
  const isEdit = Boolean(editing);
  const [memberId, setMemberId] = useState(editing?.memberId ?? "");
  const [membershipPlan, setMembershipPlan] = useState(editing?.membershipPlan ?? "");
  const [classType, setClassType] = useState(editing?.classType ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const data = await api(isEdit ? `/bookings/${editing._id}` : "/bookings", {
        method: isEdit ? "PUT" : "POST",
        token,
        body: { memberId, membershipPlan, classType }
      });
      if (!isEdit) setClassType("");
      onSaved(data.message);
    } catch (err) {
      if (!onAuthError(err)) setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className={`panel${isEdit ? " editing" : ""}`} id="book">
      <h2>{isEdit ? "Edit booking" : "Book a class"}</h2>
      <p className="muted">
        {isEdit
          ? `Updating your ${editing.classType} booking. Save to confirm the changes.`
          : "Pick your plan and the class you want to join."}
      </p>
      <form className="bookingForm" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="memberId">Member ID</label>
          <input id="memberId" type="text" value={memberId} maxLength={20}
            placeholder="e.g. IY-1042"
            onChange={(e) => setMemberId(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="plan">Membership plan</label>
          <select id="plan" value={membershipPlan}
            onChange={(e) => setMembershipPlan(e.target.value)} required>
            <option value="">Select plan</option>
            {MEMBERSHIP_PLANS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="classType">Class</label>
          <select id="classType" value={classType}
            onChange={(e) => setClassType(e.target.value)} required>
            <option value="">Select class</option>
            {CLASS_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="formActions">
          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Save changes" : "Book class"}
          </button>
          {isEdit && (
            <button type="button" className="btn btn-ghost" onClick={onCancelEdit} disabled={saving}>
              Discard
            </button>
          )}
        </div>
      </form>
      {error && <p className="alert alert-error" role="alert">{error}</p>}
    </section>
  );
}
