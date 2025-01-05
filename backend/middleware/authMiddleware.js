const jwt = require("jsonwebtoken");
const User = require("../models/users");
const jwtConfig = require("../config/jwtConfig");
const { isTokenBlacklisted } = require("../blacklisting/blacklist.js");
const createLogger = require("../utils/logger.js");
const logger = createLogger("Auth_Middleware");

const authMiddleware = {
  verifyToken: async (req, res, next) => {
    try {
      const token = req.headers["authorization"];
      if (!token) {
        return res.status(403).json({ message: "No token provided" });
      }
      const blackListCheck = await isTokenBlacklisted(token);

      if (blackListCheck) {
        return res
          .status(401)
          .json({ message: "Token is blacklisted. Please log in again." });
      }

      jwt.verify(token, jwtConfig.secret, (err, decoded) => {
        if (err) {
          console.error("JWT verification error:", err.message);
          return res
            .status(401)
            .json({ message: "Unauthorized", error: err.message });
        }
        // console.log("Decoded JWT:", decoded);
        req.userId = decoded.id;
        req.userRole = decoded.role;
        req.name = decoded.name;
        next();
      });
    } catch (error) {
      logger.error("jwt verification middleware error", error.message);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  isAdmin: async (req, res, next) => {
    try {
      const user = await User.findById(req.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.role !== "admin") {
        return res.status(403).json({ message: "Require Admin Role!" });
      }
      next();
    } catch (error) {
      console.error("Error in admin middleware:", error.message);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
};

module.exports = authMiddleware;
