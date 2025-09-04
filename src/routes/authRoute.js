import express from "express";
import { signup, login , changePassword} from "../controller/auth.controller.js";
import authMiddleware from "../middlewares/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/change-password", authMiddleware, changePassword);


export default router;