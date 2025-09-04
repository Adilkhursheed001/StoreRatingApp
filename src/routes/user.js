import express from "express";
import { getStores , submitRating } from "../controller/user.controller.js";
import authMiddleware from "../middlewares/auth.js";

const router = express.Router();



router.get("/stores", getStores);
router.post("/rate", authMiddleware, submitRating);

export default router;