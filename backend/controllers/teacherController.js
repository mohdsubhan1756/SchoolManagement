import userModel from "../models/userSchema.js";
import attendanceModel from "../models/attendanceSchema.js";
import marksModel from "../models/marksSchema.js";
import announcementModel from "../models/announcementSchema.js";
import assignmentModel from "../models/assignmentsSchema.js";
import remarkModel from "../models/remarkSchema.js";
import scheduleModel from '../models/scheduleSchema.js'

export const getStudentsQuantity = async (req, res) => {
    try {
        const teacher = await userModel.findById(req.userId);
        if (!teacher) {
            return res.status(404).json({ message: 'Teacher not found' });
        }
        const quantity = await userModel.countDocuments({ role: 'student', standard: teacher.classTeacher });
        res.status(200).json({ quantity, success: true });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const takeAttendance = async (req, res) => {
    try {
        const teacher = await userModel.findById(req.userId);
        if (!teacher) {
            return res.status(404).json({ message: 'Teacher not found' });
        }

        const { absentees, presentees } = req.body;
        const clas = teacher.classTeacher;

        // Iterate over all roll numbers to either update or create new attendance documents
        const attendancePromises = [];
        const currentDate = new Date().toISOString().split('T')[0];
        // Handle presentees (students who are present)
        presentees.forEach((rollNo) => {
            attendancePromises.push(
                attendanceModel.findOneAndUpdate(
                    { rollNo, standard: clas }, // Match the student by rollNo and class
                    {
                        $push: {
                            attendance: { date: currentDate, status: 'P' }, // Push the new attendance record
                        },
                    },
                    { upsert: true, new: true } // If no record found, create one
                )
            );
        });

        // Handle absentees (students who are absent)
        absentees.forEach((rollNo) => {
            attendancePromises.push(
                attendanceModel.findOneAndUpdate(
                    { rollNo, standard: clas }, // Match the student by rollNo and class
                    {
                        $push: {
                            attendance: { date: currentDate, status: 'A' }, // Push the new attendance record
                        },
                    },
                    { upsert: true, new: true } // If no record found, create one
                )
            );
        });

        // Wait for all attendance updates to complete
        await Promise.all(attendancePromises);

        return res.status(200).json({ success: true, message: "Attendance saved successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while saving attendance: ${error}` });
    }
};

// export const postMarks = async (req, res) => {
//     try {
//         const {
//             rollNo, examType, standard, english, maths, coloring, rhymes, social, gk, telugu, hindi, urdu, evs,
//             science, computer, islamic, moralScience, physics, biology, firstLanguage
//         } = req.body;

//         const student = await userModel.findOne({ standard, rollNo })
//         const objectId = await student._id

//         // MAke validations here

//         // nlu
//         // [assignment, unit test]

//         // 1 to 10
//         // [cpr, wb, pw, st, exam]

//         // if (examType.includes("ut")) {
//         //     if ((maths.length < 2) || (english.length < 2) || (coloring.length < 2) || (rhymes.length < 2) || (gk.length < 2) || (telugu.length < 2) || (hindi.length < 2) || (evs.length < 2)) {
//         //         return res.status(400).json({ message: "Al fields are required" })
//         //     }
//         // }

//         // else if (examType.includes("term")) {
//         //     if ((maths.length < 1) || (english.length < 1) || (coloring.length < 1) || (rhymes.length < 1) || (gk.length < 1) || (telugu.length < 1) || (hindi.length < 1) || (evs.length < 1)) {
//         //         return res.status(400).json({ message: "Al fields are required" })
//         //     }
//         // }

//         // else if (examType.includes("fa")) {
//         //     if ((maths.length < 1) || (english.length < 1) || (coloring.length < 1) || (rhymes.length < 1) || (gk.length < 1) || (telugu.length < 1) || (hindi.length < 1) || (evs.length < 1)) {
//         //         return res.status(400).json({ message: "Al fields are required" })
//         //     }

//         // }



//         // ut
//         // 2

//         // term
//         // 1

//         // fa
//         // 5

//         // sa
//         // 2

//         // pre
//         // 2


//         let fieldsToSave = { rollNo, examType, standard, objectId };

//         switch (standard) {
//             case "nursery":
//                 fieldsToSave = { ...fieldsToSave, english, maths, coloring, rhymes, gk };
//                 break;
//             case "lkg":
//             case "ukg":
//                 fieldsToSave = { ...fieldsToSave, english, maths, coloring, rhymes, gk, telugu, hindi, evs };
//                 break;
//             case "1":
//             case "2":
//             case "3":
//             case "4":
//             case "5":
//                 fieldsToSave = { ...fieldsToSave, hindi, urdu, telugu, english, maths, evs, gk, computer, islamic, social, moralScience };
//                 break;
//             case "6":
//             case "7":
//                 fieldsToSave = { ...fieldsToSave, firstLanguage, telugu, english, maths, science, gk, computer, islamic, social };
//                 break;
//             case "8":
//             case "9":
//                 fieldsToSave = { ...fieldsToSave, firstLanguage, telugu, english, maths, physics, biology, gk, computer, islamic, social };
//                 break;
//             case "10":
//                 fieldsToSave = { ...fieldsToSave, firstLanguage, telugu, english, maths, physics, biology, social };
//                 break;
//             default:
//                 return res.status(400).json({ success: false, message: 'Invalid standard provided.' });
//         }


//         const newMarks = new marksModel(fieldsToSave);
//         await newMarks.save();

//         return res.status(201).json({ success: true, message: 'Marks added successfully.' });
//     } catch (error) {
//         if (error.name === "ValidationError") {
//             const messages = Object.values(error.errors).map(err => err.message);
//             return res.status(400).json({ success: false, message: messages.join(", ") });
//         }
//         return res.status(500).json({ success: false, message: `Internal server error: ${error.message}` });
//     }
// };


export const postMarks = async (req, res) => {
    try {
        const {
            rollNo, examType, standard, comment, english, maths, coloring, rhymes, social, gk, telugu, hindi, urdu, evs,
            science, computer, islamic, moralScience, physics, biology, firstLanguage
        } = req.body;
        // console.log("Marks", req.body)
        const student = await userModel.findOne({ standard, rollNo });
        if (!student) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }

        const isResultAlreadyPresent = await marksModel.exists({ standard, rollNo, examType })
        if (isResultAlreadyPresent) {
            return res.status(400).json({ success: false, message: `Marks for roll number ${rollNo} is already present, try to update` })
        }

        const objectId = student._id;

        const validateMarksArray = (subjectArray, requiredLength) => {
            return subjectArray && subjectArray.length >= requiredLength;
        };

        if (examType.includes("ut") && !validateMarksArray(maths, 2)) {
            return res.status(400).json({ success: false, message: "All fields required" });
        } else if (examType.includes("term") && !validateMarksArray(maths, 1)) {
            return res.status(400).json({ success: false, message: "All fields required" });
        } else if (examType.includes("fa") && !validateMarksArray(maths, 1)) {
            return res.status(400).json({ success: false, message: "All fields required" });
        } else if ((examType.includes("sa") || examType.includes("pre")) && !validateMarksArray(maths, 2)) {
            return res.status(400).json({ success: false, message: "All fields required" });
        }

        let fieldsToSave = { rollNo, examType, standard, student: objectId, comment };

        switch (standard) {
            case "nursery":
                fieldsToSave = { ...fieldsToSave, english, maths, coloring, rhymes, gk };
                break;
            case "lkg":
            case "ukg":
                fieldsToSave = { ...fieldsToSave, english, maths, coloring, rhymes, gk, telugu, hindi, evs };
                break;
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
                fieldsToSave = { ...fieldsToSave, hindi, urdu, telugu, english, maths, evs, gk, computer, islamic, social, moralScience };
                break;
            case "6":
            case "7":
                fieldsToSave = { ...fieldsToSave, firstLanguage, telugu, english, maths, science, gk, computer, islamic, social };
                break;
            case "8":
            case "9":
                fieldsToSave = { ...fieldsToSave, firstLanguage, telugu, english, maths, physics, biology, gk, computer, islamic, social };
                break;
            case "10":
                fieldsToSave = { ...fieldsToSave, firstLanguage, telugu, english, maths, physics, biology, social };
                break;
            default:
                return res.status(400).json({ success: false, message: 'Invalid standard provided.' });
        }

        const newMarks = new marksModel(fieldsToSave);
        await newMarks.save();

        return res.status(201).json({ success: true, message: 'Marks added successfully.' });
    } catch (error) {
        if (error.name === "ValidationError") {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ success: false, message: messages.join(", ") });
        }
        return res.status(500).json({ success: false, message: `Internal server error: ${error.message}` });
    }
};

export const getAnnouncements = async (req, res) => {
    try {
        const fetchedAnnouncements = await announcementModel.find({
            announcementTo: { $in: ["teachers", "both"] }
        }).populate("announcementBy");

        return res.status(200).json({ announcements: fetchedAnnouncements });
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while fetching announcements: ${error}` });
    }
}

export const postAssignment = async (req, res) => {
    try {
        const { title, assignmentTo, assignment, submissionDate, subject } = req.body;

        if (!title || !assignmentTo || !assignment || !submissionDate || !subject) {
            return res.status(400).json({
                success: false,
                message: "All fields (title, class, assignment, submission date, subject) are required."
            });
        }

        await assignmentModel.create({
            assignmentBy: req.userId,
            assignmentTo,
            title,
            subject,
            assignment,
            submissionDate,
        });

        return res.status(200).json({ success: true, message: "Assignment posted successfully." });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while posting assignment: ${error.message}`
        });
    }
};

export const postRemark = async (req, res) => {
    try {
        const { standard, rollNo, remark } = req.body;
        if (!standard || !rollNo || !remark) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }
        await remarkModel.create({ standard, rollNo, remark, remarkBy: req.userId })
        return res.status(200).json({ success: true, message: "Remark posted Successfully" })
    } catch (error) {

    }
}

export const postClassAnnouncement = async (req, res) => {
    try {
        const { announcement, announcementTo } = req.body;
        await announcementModel.create({
            announcementBy: req.userId,
            announcementTo,
            announcement
        })
        return res.status(200).json({ success: true, message: "Announced successfully" })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while posting assignment: ${error.message}`
        });
    }
}

// export const getSchedule = async (req, res) => {
//     try {
//         const { subject, classTeacher, teacherType } = req.body
//         if (!subject || !classTeacher || !teacherType) {
//             return res.status(400).json({ message: "Teacher details are required" })
//         }

//         const schedule = await scheduleModel.findOne().select("schedule createdAt updatedAt -_id")

//         // const teacherSchedule = schedule.

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: `Internal server error while fetching schedule: ${error.message}`
//         });
//     }
// }

export const getSchedule = async (req, res) => {
    try {
        const { subject, classTeacher, teacherType } = req.body;

        if (!subject || !classTeacher || !teacherType) {
            return res.status(400).json({ message: "Teacher details are required" });
        }

        const schedule = await scheduleModel.findOne().select("schedule createdAt updatedAt -_id");

        const schoolSchedule = schedule.schedule; // Assuming `scheduleModel` stores the raw schedule array.

        const teacherTypeMapping = {
            'pre-primary': { start: 0, end: 2 }, // nursery to ukg
            'primary': { start: 3, end: 7 },    // 1 to 5
            'higher': { start: 8, end: 12 }    // 6 to 10
        };

        const classIndexRange = teacherTypeMapping[teacherType];
        if (!classIndexRange) {
            return res.status(400).json({ message: "Invalid teacher type" });
        }

        const filteredSchedule = schoolSchedule.map((session) => {
            const { start, end } = session.time;

            return {
                time: { start, end },
                classes: session.schedule.slice(classIndexRange.start, classIndexRange.end + 1)
                    .map((cls, index) => ({
                        class: index + classIndexRange.start,
                        subject: cls
                    }))
                    .filter((cls) => cls.subject === subject || cls.class === classTeacher)
            };
        });

        const teacherSchedule = filteredSchedule.filter((session) => session.classes.length > 0);

        return res.status(200).json({ schedule: teacherSchedule });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching schedule: ${error.message}`
        });
    }
};

export const getMyMadeRemarks = async (req, res) => {
    try {
        const remarksData = await remarkModel.find({ remarkBy: req.userId })

        let remarks = [];
        let remarksTo = [];
        let remarksDates = [];
        let remarksId = [];

        // Use Promise.all to handle async operations inside map
        const studentPromises = remarksData.map(async (remark) => {
            const student = await userModel.findOne({ standard: remark.standard, rollNo: remark.rollNo });

            // Push to arrays once the async operations are done
            remarks.push(remark.remark);
            remarksTo.push(student);
            remarksDates.push(remark.createdAt);
            remarksId.push(remark._id)
        });

        // Wait for all promises to resolve
        await Promise.all(studentPromises);

        // Now that all promises are resolved, return the response
        return res.status(200).json({ remarks, remarksTo, remarksDates, remarksId });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching remarks: ${error.message}`
        });
    }
};

export const getMyMadeAssignments = async (req, res) => {
    try {
        const assignmentsData = await assignmentModel.find({ assignmentBy: req.userId });
        let assignments = [];
        let assignmentTos = [];
        let assignmentDates = [];
        let assignmentIds = [];
        let subjects = [];
        let titles = [];

        await Promise.all(assignmentsData.map(async (assignment) => {
            assignments.push(assignment.assignment);
            assignmentTos.push(assignment.assignmentTo);  // The target class/group
            assignmentDates.push(assignment.submissionDate); // Submission date
            assignmentIds.push(assignment._id)
            subjects.push(assignment.subject);  // The subject for the assignment
            titles.push(assignment.title);  // The title of the assignment
        }));

        return res.status(200).json({ assignments, assignmentTos, assignmentDates, assignmentIds, subjects, titles });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching assignments: ${error.message}`,
        });
    }
};

export const deleteRemark = async (req, res) => {
    try {
        console.log("Params", req.params)
        const { remarkId } = req.params;
        const remark = await remarkModel.findByIdAndDelete(remarkId);
        if (!remark) {
            return res.status(404).json({ success: false, message: 'Remark not found' });
        }
        return res.status(200).json({ success: true, message: 'Remark deleted successfully' });
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while deleting remark: ${error.message}` });
    }
};

export const deleteAssignment = async (req, res) => {
    try {
        const { assignmentId } = req.params; // This accesses the `assignmentId` from the URL
        // console.log("params", req.params)
        if (!assignmentId) {
            return res.status(400).json({ success: false, message: 'Assignment ID is required' });
        }

        const assignment = await assignmentModel.findByIdAndDelete(assignmentId);
        if (!assignment) {
            return res.status(404).json({ success: false, message: 'Assignment not found' });
        }

        return res.status(200).json({ success: true, message: 'Assignment deleted successfully' });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while deleting assignment: ${error.message}`
        });
    }
};

