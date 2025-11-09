import express from 'express';
import isAuthenticated from '../middlewares/isAuthenticated.js';
import { deleteAssignment, deleteRemark, getAnnouncements, getMyMadeAssignments, getMyMadeRemarks, getSchedule, getStudentsQuantity, postAssignment, postClassAnnouncement, postMarks, postRemark, takeAttendance } from '../controllers/teacherController.js';

const router = express.Router();

router.post("/postattendance", isAuthenticated, takeAttendance)
router.post("/postassignment", isAuthenticated, postAssignment)
router.post("/postremark", isAuthenticated, postRemark)
router.get("/totalstudents", isAuthenticated, getStudentsQuantity)
router.post("/postmarks", isAuthenticated, postMarks)
router.get("/getannouncements", isAuthenticated, getAnnouncements)
router.post("/classannouncement", isAuthenticated, postClassAnnouncement)
router.post("/getschedule", isAuthenticated, getSchedule)
router.get("/mymaderemarks", isAuthenticated, getMyMadeRemarks)
router.get("/mymadeassignments", isAuthenticated, getMyMadeAssignments)
router.delete("/deleteremark/:remarkId", isAuthenticated, deleteRemark)
router.delete('/deleteassignment/:assignmentId', isAuthenticated, deleteAssignment);

export default router;
