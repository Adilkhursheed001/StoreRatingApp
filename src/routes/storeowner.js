import express from "express";
import {getStoreOwnerRatings} from "../controller/storeowner.controller.js";
import authMiddleware from "../middlewares/auth.js";
import { authorizeRoles } from "../middlewares/role.js";

const router = express.Router();


router.get("/my-stores", authMiddleware, authorizeRoles("STORE_OWNER"), getStoreOwnerRatings);



export default router;