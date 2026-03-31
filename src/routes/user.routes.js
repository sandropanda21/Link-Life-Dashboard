import express from "express";
import {
  registerUser,
  loginUser,
  createUserRequest,
  getPublicRequests,
  getMyRequests,
} from "../controllers/user.controller.js";

import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/requests", createUserRequest);

router.get("/requests/public", authMiddleware, getPublicRequests);
router.get("/requests/me/:user_id", authMiddleware, getMyRequests);

export default router;
