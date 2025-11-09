import announcementModel from "../models/announcementSchema.js"
import assignmentModel from "../models/assignmentsSchema.js";
import attendanceModel from "../models/attendanceSchema.js"
import marksModel from "../models/marksSchema.js"
import remarkModel from "../models/remarkSchema.js";
import userModel from "../models/userSchema.js"
import phasesModel from "../models/phasesSchema.js"
import feesModel from '../models/feeSchema.js'
import scheduleModel from "../models/scheduleSchema.js"

export const attendance = async (req, res) => {
    try {
        const { id } = req.body;

        const userDetails = await userModel.findById(id).select('rollNo standard -_id');

        if (!userDetails) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        const studentAttendance = await attendanceModel.findOne(userDetails).select('attendance -_id')
        if (!studentAttendance) {
            return res.status(400).json({ success: false, message: "No Attendance found" })
        }
        // console.log("Attendance:", studentAttendance)

        return res.status(200).json({ success: true, studentAttendance });
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error: ${error}` });
    }
};

export const getMarks = async (req, res) => {
    try {
        const { examType, standard, rollNo } = req.body;

        const marks = await marksModel.findOne({ examType, rollNo, standard });

        if (!marks) {
            return res.status(404).json({ message: "Marks not found" });
        }

        const filteredMarks = Object.keys(marks.toObject()).reduce((acc, key) => {
            if (Array.isArray(marks[key]) && marks[key].length > 0) {
                acc[key] = marks[key];
            }
            return acc;
        }, {});

        return res.status(200).json({ marks: filteredMarks });

    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while fetching marks: ${error}` });
    }
};

export const getAnnouncements = async (req, res) => {
    try {
        const { standard } = req.body;

        // Validate input
        if (!standard) {
            return res.status(400).json({ success: false, message: "Standard is required." });
        }

        // Query announcements
        const announcements = await announcementModel
            .find({
                $or: [
                    { announcementTo: { $in: ["students", "both"] } }, // General announcements
                    { announcementTo: standard }                       // Specific to the standard
                ]
            })
            .populate({
                path: "announcementBy",
                select: "name -_id" // Select only the 'name' field from the populated 'announcementBy'
            })
            .select("announcement -_id"); // Select only the 'announcement' field from the main model

        // console.log("Announcements", announcements);

        return res.status(200).json({ success: true, announcements });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching announcements: ${error.message}`
        });
    }
};


export const getAssignments = async (req, res) => {
    try {
        const { standard } = req.body;

        // Fetch specific fields using select for both the assignment and the populated 'assignmentBy' fields
        const assignments = await assignmentModel
            .find({ assignmentTo: standard })
            .select('subject title assignment submissionDate createdAt -_id') // Select fields from the assignment document
            .populate('assignmentBy', 'name -_id') // Select only 'name' field from 'assignmentBy' reference
            || [];

        // console.log("Assignments", assignments);

        if (assignments.length === 0) {
            return res.status(404).json({ success: false, message: "No Assignments found", assignments: [] });
        }

        return res.status(200).json({ success: true, assignments });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching assignments: ${error.message}`,
            assignments: [] // Include fallback to prevent errors on the frontend
        });
    }
};

export const getRemarks = async (req, res) => {
    try {
        const { standard, rollNo } = req.body;

        const remarks = await remarkModel
            .find({ rollNo, standard })
            .select('remark createdAt')
            .populate('remarkBy', 'name -_id')
            || [];


        if (remarks.length === 0) {
            return res.status(404).json({ success: false, message: "No Remarks found", remarks: [] });
        }

        console.log("Remarks", remarks)

        return res.status(200).json({ success: true, remarks });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching remarks: ${error.message}`,
            remarks: []
        });
    }
};

// export const checkDeclaration = async (req, res) => {
//     try {
//         const { examType, standard } = req.body;

//         // Check if the results are declared for the given examType and standard
//         const isDeclared = await phasesModel.exists({
//             examName: examType, // Check if the `standard` is in the declared standards
//             declaredClasses.  // Ensure the specific `examType` is checked
//         });

//         if (isDeclared) {
//             return res.status(200).json({ message: "Results are declared.", isDeclared });
//         } else {
//             return res.status(404).json({ message: "Results not declared for the given standard and exam type." });
//         }
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: `Internal server error while checking declaration: ${error.message}`
//         });
//     }
// };

export const checkDeclaration = async (req, res) => {
    try {
        const { examType, standard } = req.body;

        // Validate input
        if (!examType || !standard) {
            return res.status(400).json({
                isDeclared: false,
                message: "Exam type and standard are required.",
            });
        }

        // Check if the results are declared for the given examType and standard
        const isDeclared = await phasesModel.exists({
            examName: examType,
            declaredClasses: {
                $elemMatch: {
                    standard: standard, // Match the class name
                    isDeclared: true,   // Ensure result is declared
                },
            },
        });

        if (isDeclared) {
            return res.status(200).json({
                message: "Results are declared.",
                isDeclared
            });
        } else {
            return res.status(404).json({
                isDeclared,
                message: "Results not declared for the given standard and exam type.",
            });
        }
    } catch (error) {
        return res.status(500).json({
            isDeclared,
            message: `Internal server error while checking declaration: ${error.message}`,
        });
    }
};


export const getSchedule = async (req, res) => {
    try {
        const { standard } = req.body;
        const classMapping = { "nursery": 0, "lkg": 1, "ukg": 2, "1": 3, "2": 4, "3": 5, "4": 6, "5": 7, "6": 8, "7": 9, "8": 10, "9": 11, "10": 12 }
        const schedule = await scheduleModel.findOne()

        const classSchedule = schedule.schedule.map((entry) => ({
            time: entry.time,
            session: entry.schedule[classMapping[standard]] ?? null
        }))

        return res.status(200).json({ success: true, schedule: classSchedule })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching schedule: ${error.message}`,
        });
    }
}

export const getStudentFees = async (req, res) => {
    try {
        const { studentId } = req.body
        const fees = await feesModel.findOne({ student: studentId }).select("-_id")
        if (!fees) {
            return res.status(400).json({ message: "Fees Not found" })
        }
        return res.status(200).json({ fees })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching fees: ${error.message}`,
        });
    }
}

export const getMyFees = async (req, res) => {
    try {
        const fees = await feesModel.findOne({ student: req.userId }).select("-_id")
        if (!fees) {
            return res.status(400).json({ message: `Fees Not found` })
        }
        return res.status(200).json({ fees })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching fees: ${error.message}`,
        });
    }
}

export const checkStarted = async (req, res) => {
    try {
        const { examType, standard } = req.body;

        // Validate input
        if (!examType || !standard) {
            return res.status(400).json({
                isStarted: false,
                message: "Exam type is required.",
            });
        }

        // Check if the results are declared for the given examType and standard
        const isStarted = await phasesModel.exists({
            examPhase: examType,
            examClasses: {
                $elemMatch: {
                    standard: standard, // Match the class name
                    isStarted: true,   // Ensure result is declared
                },
            },
        });

        if (isStarted) {
            return res.status(200).json({
                message: "Phase is started.",
                isStarted
            });
        } else {
            return res.status(404).json({
                isStarted,
                message: "Phase for the selected exam is not started yet",
            });
        }
    } catch (error) {
        return res.status(500).json({
            isStarted,
            message: `Internal server error while checking phase start: ${error.message}`,
        });
    }
}