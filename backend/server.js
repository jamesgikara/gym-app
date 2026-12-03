const crypto = require("crypto");
const { MongoClient } = require("mongodb");
const createApp = require("./app");

const PORT = Number(process.env.PORT) || 3000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "gym_app";
const CLIENT_ORIGIN = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

let jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  if (process.env.NODE_ENV === "production") {
    console.error("JWT_SECRET must be set in production.");
    process.exit(1);
  }
  jwtSecret = crypto.randomBytes(32).toString("hex");
  console.warn("JWT_SECRET not set: using a temporary secret (logins reset on restart).");
}

async function start() {
  const client = new MongoClient(MONGO_URL);
  await client.connect();
  const db = client.db(DB_NAME);

  // Database-level guarantees: no duplicate usernames, no double-booking a class.
  await db.collection("users").createIndex({ username: 1 }, { unique: true });
  await db.collection("bookings").createIndex({ userId: 1, classType: 1 }, { unique: true });
  await db.collection("bookings").createIndex({ createdAt: -1 });

  createApp({ db, jwtSecret, clientOrigin: CLIENT_ORIGIN }).listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start:", error);
  process.exit(1);
});
