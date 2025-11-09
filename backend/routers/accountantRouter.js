import express from 'express'
import isAuthenticated from '../middlewares/isAuthenticated.js'
import { getStudentFees, payFees } from '../controllers/accountantController.js'

const router = express.Router()

router.post("/getstudentfees", isAuthenticated, getStudentFees)
router.post("/feepayment", isAuthenticated, payFees)

export default router