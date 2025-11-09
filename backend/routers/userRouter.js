import express from 'express';
import { getProfile, login, logout, sendOtp, verifyOTP } from '../controllers/userControllers.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';

const router = express.Router();

router.post("/sendotp", sendOtp)
router.post("/verifyotp", verifyOTP)

// router.post('/register', register);
router.post('/login', login)
router.get("/logout", isAuthenticated, logout)
router.post("/getprofile", isAuthenticated, getProfile)


export default router;
