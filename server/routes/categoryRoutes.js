// routes/categoryRoutes.js
import express from "express";
import { getCategories } from "../controller/categoriesController.js";

const router = express.Router();

router.get("/", getCategories);

export default router;
