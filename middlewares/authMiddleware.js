import jwt from "jsonwebtoken";
import User from "../models/user.js";
import Staff from "../models/staff.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 🔍 First check User collection
      let user = await User.findById(decoded.id).select("-password");

      // ❌ Not found => check Staff collection
      if (!user) {
        user = await Staff.findById(decoded.id).select("-password");
      }

      if (!user) {
        return res.status(404).json({ message: "User no longer exists" });
      }

      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  } else {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin only" });
  }
  next();
};
