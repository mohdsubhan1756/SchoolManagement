import express from 'express';
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { attendance, checkDeclaration, checkStarted, getAnnouncements, getAssignments, getMarks, getMyFees, getRemarks, getSchedule, getStudentFees } from '../controllers/studentController.js';

const router = express.Router();

router.post("/attendance", isAuthenticated, attendance)
router.post("/getassignments", isAuthenticated, getAssignments)
router.post("/getremarks", isAuthenticated, getRemarks)
router.post("/getmarks", isAuthenticated, getMarks)
router.post("/getannouncements", isAuthenticated, getAnnouncements)
router.post("/checkdeclaration", isAuthenticated, checkDeclaration)
router.post("/getschedule", isAuthenticated, getSchedule)
router.post("/getstudentfees", isAuthenticated, getStudentFees)
router.get("/getmyfees", isAuthenticated, getMyFees)
router.post("/checkstart", isAuthenticated, checkStarted)
// router.post("/checkexamdeclaration", isAuthenticated, checkExamDeclaration)

export default router;
