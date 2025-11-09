import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { getUser } from "../controllers/authControllers.js";

const router = express.Router()

router.get("/getuser", isAuthenticated, getUser)

export default router