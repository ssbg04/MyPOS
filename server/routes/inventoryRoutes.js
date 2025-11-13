import express from "express";
import { getInventoryLogs, createInventoryLog } from "../controller/inventoryController.js";

const router = express.Router();

// GET all logs (optional product filter)
router.get("/", getInventoryLogs);

// POST new log
router.post("/", createInventoryLog);



export default router;
