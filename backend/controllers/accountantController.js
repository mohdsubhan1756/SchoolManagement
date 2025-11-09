import feesModel from '../models/feeSchema.js';
import userModel from '../models/userSchema.js'

export const getStudentFees = async (req, res) => {
    try {
        const { standard, rollNo } = req.body
        const student = await userModel.findOne({ standard, rollNo });
        // const studentId = await userModel.findOne({ standard, rollNo }).select("_id");
        const studentFees = await feesModel.findOne({ student: student._id }).select("-_id")

        if (!studentFees) {
            return res.status(404).json({ message: "Student fees not found." });
        }

        // console.log("Student", studentId)
        // console.log("Fetched Student Fees:", studentFees);

        return res.status(200).json({ studentFees, student });
    } catch (error) {
        console.error("Error fetching student fees:", error.message);
        return res.status(500).json({ message: `Internal server error while fetching student's fee: ${error.message}` });
    }
};
export const payFees = async (req, res) => {
    try {
        const { standard, rollNo, payments, paymentDates } = req.body;

        console.log("Body", req.body)

        if (!standard || !rollNo || !Array.isArray(payments) || payments.length === 0) {
            return res.status(400).json({ message: "Standard, Roll No, and payments are required, and payments must be a non-empty array." });
        }

        const student = await userModel.findOne({ standard, rollNo }).select("_id");

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        const updatedFees = await feesModel.findOneAndUpdate(
            { student: student._id },
            { $set: { payments, paymentDates } },
            { new: true }
        );

        if (!updatedFees) {
            return res.status(404).json({ message: "Fees record not found for the student" });
        }

        return res.status(200).json({ message: "Fee paid successfully", data: updatedFees });
    } catch (error) {
        return res.status(500).json({
            message: `Internal server error while processing fee payment: ${error.message}`,
        });
    }
};
