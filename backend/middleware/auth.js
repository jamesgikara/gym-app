const jwt = require("jsonwebtoken");

// Requires "Authorization: Bearer <token>" and puts { sub, username, name } on req.user.
module.exports = function requireAuth(req, res, next) {
  const [scheme, token] = (req.get("Authorization") || "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Please log in to continue." });
  }

  try {
    req.user = jwt.verify(token, req.app.locals.jwtSecret);
    next();
  } catch {
    return res
      .status(401)
      .json({ message: "Your session has expired. Please log in again." });
  }
};
