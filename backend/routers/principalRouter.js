import express from 'express';
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { announcement, createSchedule, declareResult, deleteAnnouncement, doesScheduleExist, getAccountantData, getAllTeachers, getMyMadeAnnouncements, getSchedule, getStudent, getStudentAttendance, getStudentData, getStudentMarks, getStudents, getTeacherData, startExamPhase, startNextAcademicYear, terminateAccountant, terminateStudent, terminateTeacher, updateAccountantData, updateSchedule, updateStudentAttendanceData, updateStudentData, updateStudentMarks, updateTeacherData } from '../controllers/principalController.js';

const router = express.Router();

router.post("/announcement", isAuthenticated, announcement)
router.get("/allteachers", isAuthenticated, getAllTeachers)
router.post("/getstudents", isAuthenticated, getStudents)
router.post("/getstudent", isAuthenticated, getStudent)
router.post("/createschedule", isAuthenticated, createSchedule)
router.get("/getschedule", isAuthenticated, getSchedule)
router.post("/declareresult", isAuthenticated, declareResult)
router.post("/startexamphase", isAuthenticated, startExamPhase)
router.post("/getstudentdata", isAuthenticated, getStudentData)
router.post("/getteacherdata", isAuthenticated, getTeacherData)
router.post("/getaccountantdata", isAuthenticated, getAccountantData)
router.post("/updatestudent", isAuthenticated, updateStudentData)
router.post("/updateteacher", isAuthenticated, updateTeacherData)
router.post("/updateaccountant", isAuthenticated, updateAccountantData)
router.post("/terminatestudent", isAuthenticated, terminateStudent)
router.post("/terminateteacher", isAuthenticated, terminateTeacher)
router.post("/terminateaccountant", isAuthenticated, terminateAccountant)
router.post("/getstudentattendance", isAuthenticated, getStudentAttendance)
router.post("/updatestudentattendance", isAuthenticated, updateStudentAttendanceData)
router.post("/getstudentmarks", isAuthenticated, getStudentMarks)
router.post("/updatestudentmarks", isAuthenticated, updateStudentMarks)
router.get("/principalmadeannouncements", isAuthenticated, getMyMadeAnnouncements)
router.delete("/deleteannouncement/:announcementId", isAuthenticated, deleteAnnouncement)
router.get("/checkscheduleexist", isAuthenticated, doesScheduleExist)
router.post("/updateschedule", isAuthenticated, updateSchedule)
router.get("/startnextacademicyear", isAuthenticated, startNextAcademicYear)

export default router;
