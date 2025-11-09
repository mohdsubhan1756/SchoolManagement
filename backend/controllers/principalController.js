import announcementModel from "../models/announcementSchema.js";
import phasesModel from "../models/phasesSchema.js";
import userModel from "../models/userSchema.js";
import scheduleModel from '../models/scheduleSchema.js'
import terminatedStudentsModel from "../models/terminatedStudentsSchema.js";
import terminatedTeachersModel from "../models/terminatedTeachersSchema.js";
import terminatedAccountantsModel from '../models/terminatedAccountantsSchema.js'
import bcrypt from 'bcrypt'
import attendanceModel from "../models/attendanceSchema.js";
import marksModel from '../models/marksSchema.js'

export const announcement = async (req, res) => {
    try {
        const { announcementTo, announcement } = req.body;
        await announcementModel.create({
            announcementBy: req.userId,
            announcementTo,
            announcement
        })
        return res.status(200).json({ message: "Announcement successful" })
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while announcemenBy principal` })
    }
}

export const getAllTeachers = async (req, res) => {
    try {
        const allTeachers = await userModel.find({ role: "teacher" }).select("-password")
        if (allTeachers.length === 0) {
            return res.status(404).json({ message: "No teachers found" })
        }
        // console.log("Teachers", allTeachers)
        return res.status(200).json({ success: true, allTeachers })
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while fetching teachers` })
    }
}

export const getStudents = async (req, res) => {
    try {
        const { clas } = req.body;
        const students = await userModel.find({ standard: clas }).select("-password -role");
        if (!students) {
            return res.status(404).json({ message: "Students Not found" })
        }
        students.sort((a, b) => a.rollNo - b.rollNo);
        return res.status(200).json({ success: true, students })
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while fetching students` })
    }
}

export const getStudent = async (req, res) => {
    try {
        const { id } = req.body
        const student = await userModel.findById(id)
        if (!student) {
            return res.status(404).json({ message: "Student not found" })
        }
        return res.status(200).json({ success: true, student })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal server error while fetching user" })
    }
}

// export const declareResult = async (req, res) => {
//     try {
//         const { selectedClasses, selectedExams } = req.body;

//         if (!selectedClasses || !selectedExams || !selectedClasses.length || !selectedExams.length) {
//             return res
//                 .status(400)
//                 .json({ success: false, message: "Classes and exams are required." });
//         }

//         for (const exam of selectedExams) {
//             let existingPhase = await phasesModel.findOne({ examName: exam });

//             if (existingPhase) {
//                 for (const cls of selectedClasses) {
//                     const classAlreadyDeclared = existingPhase.declaredClasses.some(
//                         (declaredClass) => declaredClass.standard === cls && declaredClass.isDeclared
//                     );

//                     if (classAlreadyDeclared) {
//                         return res.status(400).json({
//                             success: false,
//                             message: `Results for class ${cls} of exam ${exam} has already been declared.`,
//                         });
//                     }
//                 }

//                 selectedClasses.forEach((cls) => {
//                     existingPhase.declaredClasses.push({
//                         standard: cls,
//                         isDeclared: true,
//                         declaredDate: new Date(),
//                     });
//                 });

//                 await existingPhase.save();
//             } else {
//                 const newPhase = new phasesModel({
//                     examName: exam,
//                     declaredClasses: selectedClasses.map((cls) => ({
//                         standard: cls,
//                         isDeclared: true,
//                         declaredDate: new Date(),
//                     })),
//                 });
//                 await newPhase.save();
//             }
//         }

//         return res.status(200).json({ success: true, message: "Results declared successfully." });
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: `Internal server error while declaring results: ${error.message}`,
//         });
//     }
// };

export const declareResult = async (req, res) => {
    try {
        const { selectedClasses, selectedExams } = req.body;

        if (!selectedClasses || !selectedExams || !selectedClasses.length || !selectedExams.length) {
            return res
                .status(400)
                .json({ success: false, message: "Classes and exams are required." });
        }

        // Validation for Pre-Primary and Primary/Higher exam types
        const prePrimaryClasses = ['nursery', 'lkg', 'ukg'];
        const primaryHigherClasses = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

        const prePrimaryExams = ['ut1', 'ut2', 'ut3', 'ut4', 'term1', 'term2', 'term3', 'term4'];
        const primaryHigherExams = ['fa1', 'fa2', 'fa3', 'fa4', 'sa1', 'sa2', 'pre1', 'pre2'];

        // Check if any Pre-Primary class has selected incompatible exams
        if (selectedClasses.some(cls => prePrimaryClasses.includes(cls))) {
            if (!selectedExams.every(exam => prePrimaryExams.includes(exam))) {
                return res.status(400).json({
                    success: false,
                    message: "Only UT1-4 and TERM1-4 exams are allowed for Pre-Primary classes (Nursery, LKG, UKG).",
                });
            }
        }

        // Check if any Primary/Higher class has selected incompatible exams
        if (selectedClasses.some(cls => primaryHigherClasses.includes(cls))) {
            if (!selectedExams.every(exam => primaryHigherExams.includes(exam))) {
                return res.status(400).json({
                    success: false,
                    message: "Only FA1-4, SA1, SA2, Pre1, Pre2 exams are allowed for Primary and Higher classes (1-10).",
                });
            }
        }

        // Process the exams and classes
        for (const exam of selectedExams) {
            let existingPhase = await phasesModel.findOne({ examName: exam });

            if (existingPhase) {
                for (const cls of selectedClasses) {
                    const classAlreadyDeclared = existingPhase.declaredClasses.some(
                        (declaredClass) => declaredClass.standard === cls && declaredClass.isDeclared
                    );

                    if (classAlreadyDeclared) {
                        return res.status(400).json({
                            success: false,
                            message: `Results for class ${cls} of exam ${exam} have already been declared.`,
                        });
                    }
                }

                selectedClasses.forEach((cls) => {
                    existingPhase.declaredClasses.push({
                        standard: cls,
                        isDeclared: true,
                        declaredDate: new Date(),
                    });
                });

                await existingPhase.save();
            } else {
                const newPhase = new phasesModel({
                    examName: exam,
                    declaredClasses: selectedClasses.map((cls) => ({
                        standard: cls,
                        isDeclared: true,
                        declaredDate: new Date(),
                    })),
                });
                await newPhase.save();
            }
        }

        return res.status(200).json({ success: true, message: "Results declared successfully." });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while declaring results: ${error.message}`,
        });
    }
};


export const createSchedule = async (req, res) => {
    try {
        const { schedule } = req.body;

        if (!schedule || !Array.isArray(schedule)) {
            return res.status(400).json({
                success: false,
                message: "Invalid schedule data. Expected an array of schedule entries.",
            });
        }

        const classCount = 13; // Total number of classes (columns)
        const prePrimaryClasses = [0, 1, 2]; // Pre-primary (Nursery, LKG, UKG)
        const primaryClasses = [3, 4, 5, 6, 7]; // Primary (1st to 5th)
        const higherClasses = [8, 9, 10, 11, 12]; // Higher classes (6th to 10th)

        // A map to track subject assignments for each category
        const subjectMap = {
            prePrimary: {}, // For pre-primary classes
            primary: {},    // For primary classes
            higher: {}      // For higher classes
        };

        // Iterate through each row in the schedule
        for (let rowIndex = 0; rowIndex < schedule.length; rowIndex++) {
            const row = schedule[rowIndex];

            // Check for valid time format
            if (!row.time || typeof row.time.start !== "string" || typeof row.time.end !== "string") {
                return res.status(400).json({
                    success: false,
                    message: `Invalid time format at time range ${row.time.start} to ${row.time.end}. Both start and end times are required.`,
                });
            }

            const startTime = new Date(`1970-01-01T${row.time.start}:00`);
            const endTime = new Date(`1970-01-01T${row.time.end}:00`);

            if (endTime <= startTime) {
                return res.status(400).json({
                    success: false,
                    message: `Invalid time range: ${row.time.start} to ${row.time.end}. End time must be after start time.`,
                });
            }

            // Validate that each row has the correct number of classes
            if (!Array.isArray(row.schedule) || row.schedule.length !== classCount) {
                return res.status(400).json({
                    success: false,
                    message: `Invalid schedule format at time range ${row.time.start} to ${row.time.end}. Each row must have ${classCount} schedule entries.`,
                });
            }

            // Loop through each class in this row
            for (let classIndex = 0; classIndex < row.schedule.length; classIndex++) {
                const subject = row.schedule[classIndex];

                if (!subject) continue; // Skip empty slots

                // If this subject is assembly, lunch, or interval, allow it to be scheduled at the same time for all classes
                if (["assembly", "lunch", "interval"].includes(subject.toLowerCase())) {
                    continue; // These subjects are allowed to overlap in all classes
                }

                // Check which category the class belongs to (pre-primary, primary, or higher)
                let classCategory = null;
                if (higherClasses.includes(classIndex)) {
                    classCategory = "higher";
                } else if (prePrimaryClasses.includes(classIndex)) {
                    classCategory = "prePrimary";
                } else if (primaryClasses.includes(classIndex)) {
                    classCategory = "primary";
                }

                // Now, we validate that the subject is not assigned to another class in the same category at the same time
                if (classCategory) {
                    if (subjectMap[classCategory][subject] && subjectMap[classCategory][subject].includes(row.time.start)) {
                        return res.status(400).json({
                            success: false,
                            message: `${subject} is already scheduled at the same time (${row.time.start} to ${row.time.end}) for another ${classCategory} class.`,
                        });
                    }

                    // Mark the subject as assigned to this category at the current time
                    if (!subjectMap[classCategory][subject]) {
                        subjectMap[classCategory][subject] = [];
                    }
                    subjectMap[classCategory][subject].push(row.time.start);
                }
            }
        }

        // If no errors are found, save the schedule
        await scheduleModel.create({ schedule });

        return res.status(201).json({
            success: true,
            message: "Schedule created successfully.",
        });

    } catch (error) {
        console.error("Error creating schedule:", error);
        return res.status(500).json({
            success: false,
            message: `Internal server error: ${error.message}`,
        });
    }
};

export const getSchedule = async (req, res) => {
    try {
        const schedule = await scheduleModel.findOne().select("schedule createdAt updatedAt -_id")
        if (!schedule) {
            return res.status(404).json({ success: false, message: "No schedule found" })
        }
        return res.status(200).json({ schedule: schedule.schedule })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while Fetching schedule: ${error.message}`,
        });
    }
}

export const startExamPhase = async (req, res) => {
    try {
        const { selectedClasses, selectedExams } = req.body;

        if (!selectedClasses || !selectedExams || !selectedClasses.length || !selectedExams.length) {
            return res
                .status(400)
                .json({ success: false, message: "Classes and exams are required." });
        }

        for (const exam of selectedExams) {
            let existingPhase = await phasesModel.findOne({ examPhase: exam });

            if (existingPhase) {
                for (const cls of selectedClasses) {
                    const classAlreadyStarted = existingPhase.examClasses.some(
                        (examClass) => examClass.standard === cls
                    );

                    if (classAlreadyStarted) {
                        return res.status(400).json({
                            success: false,
                            message: `Phase for ${cls} of exam ${exam} has already been started.`,
                        });
                    }
                }

                selectedClasses.forEach((cls) => {
                    existingPhase.examClasses.push({
                        standard: cls,
                        phaseStart: new Date(),
                    });
                });

                await existingPhase.save();
            } else {
                const newPhase = new phasesModel({
                    examPhase: exam,
                    examClasses: selectedClasses.map((cls) => ({
                        standard: cls,
                        phaseStart: new Date(),
                    })),
                });
                await newPhase.save();
            }
        }

        return res.status(200).json({ success: true, message: "Exam phase started successfully." });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while starting exam phase: ${error.message}`,
        });
    }
}

export const getStudentData = async (req, res) => {
    try {
        const { currentStandard, currentRollNo } = req.body;
        const student = await userModel.findOne({ standard: currentStandard, rollNo: currentRollNo })
        if (!student) {
            return res.status(404).json({ message: `Student with standard: ${currentStandard} and roll number ${currentRollNo} not found` })
        }
        return res.status(200).json({ student })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error while updating student's data",
        });
    }
}

export const getTeacherData = async (req, res) => {
    try {
        const { teacherId } = req.body;
        const teacher = await userModel.findOne({ teacherId })
        if (!teacher) {
            return res.status(404).json({ message: `Teacher with ID: ${teacherId} not found` })
        }
        return res.status(200).json({ teacher })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error while updating teacher's data",
        });
    }
}

export const getAccountantData = async (req, res) => {
    try {
        const { accountantId } = req.body;
        const accountant = await userModel.findOne({ accountantId })
        if (!accountant) {
            return res.status(404).json({ message: `Accountant with ID: ${accountantId} not found` })
        }
        return res.status(200).json({ accountant })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error while updating accountant's data",
        });
    }
}

export const updateStudentData = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            dob,
            address,
            rollNo,
            standard,
            admissionNumber,
            gender,
            academicYear,
            fees,
            firstLanguage,
            currentStandard,
            currentRollNo,
        } = req.body;

        if (!currentStandard || !currentRollNo) {
            return res.status(400).json({ success: false, message: "Current standard and roll number are required" });
        }

        const updateData = {
            name,
            email,
            phone,
            dob,
            address,
            rollNo,
            standard,
            gender,
            academicYear,
            admissionNumber,
            fees,
            firstLanguage,
        };

        if (password) {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(password, salt);
        }

        const student = await userModel.findOneAndUpdate(
            { standard: currentStandard, rollNo: currentRollNo },
            updateData,
            { new: true }
        );

        if (!student) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }

        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Error updating student data:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while updating student's data",
        });
    }
};

export const updateTeacherData = async (req, res) => {
    try {
        const { name, email, password, phone, dob, address, gender, subject, classTeacher, salary, teacherType, teacherId } = req.body;

        if (!teacherId) {
            return res.status(400).json({ success: false, message: "Teacher ID required" });
        }

        const updateData = { name, email, phone, dob, address, gender, subject, classTeacher, salary, teacherType };

        if (password) {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(password, salt);
        }

        const teacher = await userModel.findOneAndUpdate({ teacherId }, updateData, { new: true });

        if (!teacher) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }
        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Error updating teacher's data:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while updating teacher's data",
        });
    }
};

export const updateAccountantData = async (req, res) => {
    try {
        const { name, email, password, phone, dob, address, gender, salary, accountantId } = req.body;

        if (!accountantId) {
            return res.status(400).json({ success: false, message: "Accountant ID required" });
        }

        const updateData = { name, email, phone, dob, address, gender, salary };

        if (password) {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(password, salt);
        }

        const accountant = await userModel.findOneAndUpdate({ accountantId }, updateData, { new: true });

        if (!accountant) {
            return res.status(404).json({ success: false, message: "Accountant not found" });
        }
        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Error updating accountant's data:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while updating accountant's data",
        });
    }
};

export const terminateStudent = async (req, res) => {
    try {
        const { rollNo, standard } = req.body;

        if (!rollNo || !standard) {
            return res.status(400).json({
                success: false,
                message: "Roll number and standard are required",
            });
        }

        const student = await userModel
            .findOneAndDelete({ rollNo, standard })
            .select("-role -password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found",
            });
        }

        const terminatedStudentData = {
            name: student.name,
            email: student.email,
            phone: student.phone,
            address: student.address,
            rollNo: student.rollNo,
            standard: student.standard,
            admissionNumber: student.admissionNumber,
            dob: student.dob,
            gender: student.gender,
            academicYear: student.academicYear,
            firstLanguage: student.firstLanguage,
        };

        await terminatedStudentsModel.create(terminatedStudentData);

        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Error terminating student:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while terminating student",
        });
    }
};

export const terminateTeacher = async (req, res) => {
    try {
        const { teacherId } = req.body;

        if (!teacherId) {
            return res.status(400).json({ success: false, message: "Teacher ID required", });
        }

        const teacher = await userModel
            .findOneAndDelete({ teacherId })
            .select("-role -password");

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: "Teacher not found",
            });
        }

        const terminatedTeacherData = {
            name: teacher.name,
            email: teacher.email,
            phone: teacher.phone,
            address: teacher.address,
            dob: teacher.dob,
            gender: teacher.gender,
            subject: teacher.subject,
            classTeacher: teacher.classTeacher,
            teacherType: teacher.teacherType,
            salary: teacher.salary
        };

        await terminatedTeachersModel.create(terminatedTeacherData);

        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Error terminating student:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error while terminating teacher",
        });
    }
};

export const terminateAccountant = async (req, res) => {
    try {
        const { accountantId } = req.body;

        if (!accountantId) {
            return res.status(400).json({ success: false, message: "Accountant ID required", });
        }

        const accountant = await userModel
            .findOneAndDelete({ accountantId })
            .select("-role -password");

        if (!accountant) {
            return res.status(404).json({ success: false, message: "Accountant not found", });
        }

        const terminatedAccountantData = {
            name: accountant.name,
            email: accountant.email,
            phone: accountant.phone,
            address: accountant.address,
            dob: accountant.dob,
            gender: accountant.gender,
            salary: accountant.salary
        };

        await terminatedAccountantsModel.create(terminatedAccountantData);

        return res.status(200).json({ success: true });
    } catch (error) {
        console.error("Error terminating Accountant:", error);
        return res.status(500).json({ success: false, message: "Internal server error while terminating accountant", });
    }
};

export const getStudentAttendance = async (req, res) => {
    try {
        const { standard, rollNo } = req.body;

        const studentAttendance = await attendanceModel.findOne({ standard, rollNo }).select('attendance -_id')
        console.log("Attendance:", studentAttendance)
        if (!studentAttendance) {
            return res.status(404).json({ success: false, message: "No Attendance found" })
        }

        return res.status(200).json({ success: true, studentAttendance });
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error: ${error}` });
    }
}

export const updateStudentAttendanceData = async (req, res) => {
    const { standard, rollNo, attendance } = req.body;
    console.log("Updated attendance data", attendance);

    try {
        const updatedAttendance = await attendanceModel.findOneAndUpdate(
            { standard, rollNo },
            { attendance },
            { new: true } // This option ensures the updated document is returned
        );
        if (updatedAttendance) {
            return res.status(200).json({ success: true, attendance: updatedAttendance });
        } else {
            return res.status(404).json({ success: false, message: "Attendance record not found" });
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while updating attendance: ${error.message}`
        });
    }
};

export const getStudentMarks = async (req, res) => {
    try {
        const { standard, rollNo, examType } = req.body
        console.log("Body", req.body)
        const marks = await marksModel.findOne({ standard, rollNo, examType }).select("-_id -student -examType -rollNo -standard -createdAt -updatedAt")
        console.log("Marks", marks)
        if (!marks) {
            return res.status(404).json({ message: "Marks not found" })
        }
        return res.status(200).json({ success: true, marks })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while getting marks: ${error.message}`
        });
    }
}

export const updateStudentMarks = async (req, res) => {
    try {
        const {
            rollNo, examType, standard, comment, english, maths, coloring, rhymes, social, gk, telugu, hindi, urdu, evs, science, computer, islamic, moralScience, physics, biology, firstLanguage
        } = req.body;

        console.log("marks body", req.body)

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

        let fieldsToUpdate = {};

        switch (standard) {
            case "nursery":
                fieldsToUpdate = { english, maths, coloring, rhymes, gk, comment };
                break;
            case "lkg":
            case "ukg":
                fieldsToUpdate = { english, maths, coloring, rhymes, gk, telugu, hindi, evs, comment };
                break;
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
                fieldsToUpdate = { hindi, urdu, telugu, english, maths, evs, gk, computer, islamic, social, moralScience, comment };
                break;
            case "6":
            case "7":
                fieldsToUpdate = { firstLanguage, telugu, english, maths, science, gk, computer, islamic, social, comment };
                break;
            case "8":
            case "9":
                fieldsToUpdate = { firstLanguage, telugu, english, maths, physics, biology, gk, computer, islamic, social, comment };
                break;
            case "10":
                fieldsToUpdate = { firstLanguage, telugu, english, maths, physics, biology, social, comment };
                break;
            default:
                return res.status(400).json({ success: false, message: 'Invalid standard provided.' });
        }

        // const newMarks = new marksModel(fieldsToSave);
        // await newMarks.save();

        await marksModel.findOneAndUpdate({ standard, rollNo, examType }, fieldsToUpdate, { new: true })

        return res.status(201).json({ success: true, message: 'Marks updated successfully.' });
    } catch (error) {
        if (error.name === "ValidationError") {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ success: false, message: messages.join(", ") });
        }
        return res.status(500).json({ success: false, message: `Internal server error: ${error.message}` });
    }
}

export const getMyMadeAnnouncements = async (req, res) => {
    try {
        const announcementsData = await announcementModel.find({ announcementBy: req.userId })
        let announcements = [];
        let announcementTos = [];
        let announcementDates = [];
        let announcementIds = [];

        await Promise.all(announcementsData.map(async (announcement) => {
            announcements.push(announcement.announcement);
            announcementTos.push(announcement.announcementTo);
            announcementDates.push(announcement.createdAt);
            announcementIds.push(announcement._id)
        }));

        return res.status(200).json({ announcements, announcementTos, announcementDates, announcementIds });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: `Internal server error while fetching announcements: ${error.message}`,
        });
    }
};

export const deleteAnnouncement = async (req, res) => {
    try {
        const { announcementId } = req.params;
        const announcement = await announcementModel.findByIdAndDelete(announcementId);
        if (!announcement) {
            return res.status(404).json({ success: false, message: 'Announcement not found' });
        }
        return res.status(200).json({ success: true, message: 'Announcement deleted successfully' });
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while deleting announcement: ${error.message}` });
    }
};

// export const doesScheduleExist = async (req, res) => {
//     try {
//         const count = await scheduleModel.countDocuments()
//         if (count === 1) {
//             return res.status(400).json({ exists: true })
//         }
//         return res.status(200).json({ exists: false })
//     } catch (error) {
//         return res.status(500).json({ success: false, message: `Internal server error while counting schedules: ${error.message}` });
//     }
// }

export const doesScheduleExist = async (req, res) => {
    try {
        const count = await scheduleModel.countDocuments();
        return res.status(200).json({ exists: count === 1 });
    } catch (error) {
        return res.status(500).json({ success: false, message: `Error checking schedule: ${error.message}` });
    }
};

// Update Schedule without validations
// export const updateSchedule = async (req, res) => {
//     try {
//         const { schedule } = req.body;

//         if (!schedule || !Array.isArray(schedule)) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid schedule data. Expected an array of schedule entries.",
//             });
//         }

//         const updated = await scheduleModel.findOneAndUpdate(
//             {}, // Since only one document exists
//             { $set: { schedule } },
//             { new: true }
//         );

//         if (updated) {
//             return res.status(200).json({
//                 success: true,
//                 message: "Schedule updated successfully.",
//             });
//         } else {
//             return res.status(404).json({
//                 success: false,
//                 message: "Schedule not found for updating.",
//             });
//         }
//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: `Internal server error: ${error.message}`,
//         });
//     }
// };


// Update Schedule with validations:
export const updateSchedule = async (req, res) => {
    try {
        const { schedule } = req.body;

        if (!schedule || !Array.isArray(schedule)) {
            return res.status(400).json({
                success: false,
                message: "Invalid schedule data. Expected an array of schedule entries.",
            });
        }

        const classCount = 13; // Total number of classes (columns)
        const prePrimaryClasses = [0, 1, 2]; // Pre-primary (Nursery, LKG, UKG)
        const primaryClasses = [3, 4, 5, 6, 7]; // Primary (1st to 5th)
        const higherClasses = [8, 9, 10, 11, 12]; // Higher classes (6th to 10th)

        const subjectMap = {
            prePrimary: {}, // For pre-primary classes
            primary: {},    // For primary classes
            higher: {}      // For higher classes
        };

        for (let rowIndex = 0; rowIndex < schedule.length; rowIndex++) {
            const row = schedule[rowIndex];

            // Validate time format
            if (!row.time || typeof row.time.start !== "string" || typeof row.time.end !== "string") {
                return res.status(400).json({
                    success: false,
                    message: `Invalid time format at time range ${row.time.start} to ${row.time.end}. Both start and end times are required.`,
                });
            }

            const startTime = new Date(`1970-01-01T${row.time.start}:00`);
            const endTime = new Date(`1970-01-01T${row.time.end}:00`);

            if (endTime <= startTime) {
                return res.status(400).json({
                    success: false,
                    message: `Invalid time range: ${row.time.start} to ${row.time.end}. End time must be after start time.`,
                });
            }

            // Validate number of schedule entries per row
            if (!Array.isArray(row.schedule) || row.schedule.length !== classCount) {
                return res.status(400).json({
                    success: false,
                    message: `Invalid schedule format at time range ${row.time.start} to ${row.time.end}. Each row must have ${classCount} schedule entries.`,
                });
            }

            for (let classIndex = 0; classIndex < row.schedule.length; classIndex++) {
                const subject = row.schedule[classIndex];

                if (!subject) continue; // Skip empty slots

                // Allow overlapping for common events
                if (["assembly", "lunch", "interval"].includes(subject.toLowerCase())) {
                    continue;
                }

                // Determine the class category
                let classCategory = null;
                if (higherClasses.includes(classIndex)) {
                    classCategory = "higher";
                } else if (prePrimaryClasses.includes(classIndex)) {
                    classCategory = "prePrimary";
                } else if (primaryClasses.includes(classIndex)) {
                    classCategory = "primary";
                }

                if (classCategory) {
                    if (
                        subjectMap[classCategory][subject] &&
                        subjectMap[classCategory][subject].includes(row.time.start)
                    ) {
                        return res.status(400).json({
                            success: false,
                            message: `${subject} is already scheduled at the same time (${row.time.start} to ${row.time.end}) for another ${classCategory} class.`,
                        });
                    }

                    if (!subjectMap[classCategory][subject]) {
                        subjectMap[classCategory][subject] = [];
                    }
                    subjectMap[classCategory][subject].push(row.time.start);
                }
            }
        }

        const updated = await scheduleModel.findOneAndUpdate(
            {}, // Assuming a single document exists
            { $set: { schedule } },
            { new: true }
        );

        if (updated) {
            return res.status(200).json({
                success: true,
                message: "Schedule updated successfully.",
            });
        } else {
            return res.status(404).json({
                success: false,
                message: "Schedule not found for updating.",
            });
        }
    } catch (error) {
        console.error("Error updating schedule:", error);
        return res.status(500).json({
            success: false,
            message: `Internal server error: ${error.message}`,
        });
    }
};

export const startNextAcademicYear = async (req, res) => {
    try {
        let academicYear = `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`
        let [startYear, endYear] = academicYear.split('-').map(Number);

        await userModel.updateMany({ academicYear }, { $set: { academicYear: `${startYear += 1}-${endYear += 1}` } });

        return res.status(200).json({ success: true })
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while starting next academic year: ${error}` })
    }
}