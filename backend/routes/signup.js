const express = require("express");
const bcrypt = require("bcryptjs");

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, username, password } = req.body ?? {};

  // Only plain strings are accepted (blocks objects like {"$ne": null}).
  if (![name, username, password].every((v) => typeof v === "string")) {
    return res.status(400).json({ message: "Fill in all fields." });
  }

  const cleanName = name.trim();
  const cleanUsername = username.trim().toLowerCase();

  if (!cleanName || !cleanUsername || !password) {
    return res.status(400).json({ message: "Fill in all fields." });
  }
  if (cleanName.length > 60) {
    return res.status(400).json({ message: "Name must be 60 characters or fewer." });
  }
  if (!/^[a-z0-9_]{3,30}$/.test(cleanUsername)) {
    return res.status(400).json({
      message: "Username must be 3-30 characters: letters, numbers or underscores."
    });
  }
  // bcrypt only uses the first 72 bytes of a password.
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({
      message: "Password must be at least 8 characters (72 bytes max)."
    });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);
    await req.app.locals.users.insertOne({
      name: cleanName,
      username: cleanUsername,
      passwordHash,
      createdAt: new Date()
    });
    return res.status(201).json({ message: "Welcome to the gym! Account created." });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "That username is already taken." });
    }
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Unable to create account." });
  }
});

module.exports = router;
