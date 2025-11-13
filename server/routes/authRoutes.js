import express from "express";
import { login } from "../controller/authController.js";

const router = express.Router();

// POST /api/auth
router.post("/", login);

export default router;
