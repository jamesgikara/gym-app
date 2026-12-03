const express = require("express");
const { ObjectId } = require("mongodb");
const requireAuth = require("../middleware/auth");
const { CLASS_TYPES, MEMBERSHIP_PLANS } = require("../constants");

const router = express.Router();

// Every bookings route needs a logged-in member.
router.use(requireAuth);

const bookings = (req) => req.app.locals.db.collection("bookings");

// Shared by create and edit. Returns { error } or { value } with cleaned fields.
function validateBooking(body) {
  const { memberId, membershipPlan, classType } = body ?? {};

  if (typeof memberId !== "string" || !memberId.trim()) {
    return { error: "Member ID is required." };
  }
  const cleanMemberId = memberId.trim().toUpperCase();
  if (!/^[A-Z0-9-]{3,20}$/.test(cleanMemberId)) {
    return { error: "Member ID must be 3-20 letters, numbers or dashes." };
  }
  if (!MEMBERSHIP_PLANS.includes(membershipPlan)) {
    return { error: "Choose a valid membership plan." };
  }
  if (!CLASS_TYPES.includes(classType)) {
    return { error: "Choose a valid class." };
  }
  return { value: { memberId: cleanMemberId, membershipPlan, classType } };
}

// Book a class
router.post("/", async (req, res) => {
  const { error, value } = validateBooking(req.body);
  if (error) return res.status(400).json({ message: error });

  try {
    const result = await bookings(req).insertOne({
      userId: req.user.sub,
      name: req.user.name,
      ...value,
      createdAt: new Date()
    });
    return res.status(201).json({ message: "Class booked. See you there!", id: result.insertedId });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "You have already booked that class." });
    }
    console.error("Booking error:", err);
    return res.status(500).json({ message: "Failed to save booking." });
  }
});

// Class roster: everyone's bookings. Member IDs are only shown on your own rows.
router.get("/", async (req, res) => {
  try {
    const rows = await bookings(req)
      .find({})
      .sort({ createdAt: -1 })
      .limit(200)
      .toArray();

    return res.status(200).json(
      rows.map(({ userId, memberId, ...row }) =>
        userId === req.user.sub ? { ...row, memberId, mine: true } : { ...row, mine: false }
      )
    );
  } catch (err) {
    console.error("Roster error:", err);
    return res.status(500).json({ message: "Failed to retrieve bookings." });
  }
});

// Edit one of your own bookings
router.put("/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid booking id." });
  }
  const { error, value } = validateBooking(req.body);
  if (error) return res.status(400).json({ message: error });

  try {
    const result = await bookings(req).updateOne(
      { _id: new ObjectId(req.params.id), userId: req.user.sub },
      { $set: { ...value, updatedAt: new Date() } }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Booking not found." });
    }
    return res.status(200).json({ message: "Booking updated." });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "You have already booked that class." });
    }
    console.error("Update error:", err);
    return res.status(500).json({ message: "Failed to update booking." });
  }
});

// Cancel one of your own bookings
router.delete("/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid booking id." });
  }
  try {
    const result = await bookings(req).deleteOne({
      _id: new ObjectId(req.params.id),
      userId: req.user.sub
    });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Booking not found." });
    }
    return res.status(200).json({ message: "Booking cancelled." });
  } catch (err) {
    console.error("Cancel error:", err);
    return res.status(500).json({ message: "Failed to cancel booking." });
  }
});

module.exports = router;
