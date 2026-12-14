import { Router } from "express";
import {
  currentUser,
  loginUser,
  logoutUser,
  refreshTokens,
  registerUser,
} from "../controllers/auth.controller";
import { authenticate } from "../middleware/authenticate";

export const authRoutes = Router();

authRoutes.post("/register", registerUser);
authRoutes.post("/login", loginUser);
authRoutes.post("/refresh", refreshTokens);
authRoutes.post("/logout", logoutUser);
authRoutes.get("/me", authenticate, currentUser);
