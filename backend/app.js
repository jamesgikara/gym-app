const express = require("express");
const cors = require("cors");
const signupRoute = require("./routes/signup");
const loginRoute = require("./routes/login");
const bookingRoutes = require("./routes/bookings");

// Builds the Express app. The database is passed in so it can be swapped in tests.
function createApp({ db, jwtSecret, clientOrigin }) {
  const app = express();

  app.use(cors({ origin: clientOrigin }));
  app.use(express.json({ limit: "10kb" }));

  app.locals.db = db;
  app.locals.users = db.collection("users");
  app.locals.jwtSecret = jwtSecret;

  app.get("/health", (req, res) => res.json({ ok: true }));
  app.use("/signup", signupRoute);
  app.use("/login", loginRoute);
  app.use("/bookings", bookingRoutes);

  app.use((req, res) => res.status(404).json({ message: "Not found." }));

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
      return res.status(400).json({ message: "Invalid JSON body." });
    }
    console.error(err);
    res.status(500).json({ message: "Server error." });
  });

  return app;
}

module.exports = createApp;
