const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, (error, user) => {
    if (error) {
      return res.status(401).json({ message: "Please log in" });
    }
    req.user = user;
    next();
  });
};

const providerOnly = (req, res, next) => {
    if (req.user.role !== "provider" && req.user.role !== "admin") {
    return res.status(403).json({ message: "Stylists only" });
  }
  next();
};

module.exports = { protect, providerOnly };