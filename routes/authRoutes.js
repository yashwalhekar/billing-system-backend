import express from "express";
import {
  registerUser,
  logoutUser,
  loginUser,
  createAdminUser,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/admin/create-user", createAdminUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

export default router;
