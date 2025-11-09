import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/userSchema.js';
import feesModel from '../models/feeSchema.js';
import userModel from '../models/userSchema.js';
import nodemailer from 'nodemailer'


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'subhanmohammed984@gmail.com',
        pass: 'alhf yhas ydtp phvs',
    },
});

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000)
}

let user;
let otpStore = {}

export const sendOtp = async (req, res) => {
    try {
        const { role, name, email, password, phone, salary, address, rollNo, standard, subject, classTeacher, fees: totalFees, firstLanguage, teacherType, dob, admissionNumber, gender } = req.body;

        if (!role || !name || !email || !password || !phone || !address) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        if (role === "teacher") {
            if (!subject || !classTeacher || !salary || !teacherType) {
                return res.status(400).json({ success: false, message: "All fields are required salary" });
            }
        } else if (role === "student") {
            if (standard >= 6) {
                if (!firstLanguage) {
                    return res.status(400).json({ success: false, message: "All fields are required salary" });
                }
            }
            if (!standard || !rollNo || !totalFees) {
                return res.status(400).json({ success: false, message: "All fields are required" });
            }
        }

        const doesUserExist = await User.exists({ email });
        if (doesUserExist) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        try {
            user = await User.create({
                role,
                name,
                email,
                password: hashedPassword,
                phone,
                address,
                dob,
                gender,
                academicYear: role === "student" ? `${new Date().getFullYear()}-${new Date().getFullYear() + 1}` : undefined,
                admissionNumber: role === "student" ? admissionNumber : undefined,
                firstLanguage: role === "student" ? firstLanguage : undefined,
                rollNo: role === "student" ? rollNo : undefined,
                standard: role === "student" ? standard : undefined,
                subject: role === "teacher" ? subject : undefined,
                classTeacher: role === "teacher" ? classTeacher : undefined,
                salary: role === "teacher" || role === "accountant" ? salary : undefined,
                teacherType: role === "teacher" ? teacherType : undefined,
                teacherId: role === "teacher" ? `T-${Math.floor(Math.random() * 100)}${Date.now().toString().slice(-4)}${Math.floor(Math.random() * 100)}` : undefined,
                accountantId: role === "accountant" ? `A-${Math.floor(Math.random() * 100)}${Date.now().toString().slice(-4)}${Math.floor(Math.random() * 100)}` : undefined,
            });
            if (role === "student") {
                await feesModel.create({ student: user._id, totalFees })
            }
        } catch (error) {
            if (error.name === "ValidationError") {
                const messages = Object.values(error.errors).map(err => err.message);
                return res.status(400).json({ success: false, message: messages.join(", ") });
            }
            return res.status(500).json({ success: false, message: `Internal server error while creating user: ${error.message}` });
        }

        const otp = generateOTP();
        // const otp = otpStore[email] && otpStore[email].expires > Date.now()
        //     ? otpStore[email].otp
        //     : generateOTP();

        otpStore[email] = { otp, expires: Date.now() + 300000 };

        console.log("OTP is sendOtp:", otp)
        console.log("OTP STore in SendOtp:", otpStore)

        await transporter.sendMail({
            from: 'subhanmohammed984@gmail.com',
            to: email,
            subject: 'Your OTP Code',
            text: `Your OTP code is ${otp}. It is valid for 5 minutes.`,
        });

        return res.status(200).json({ success: true })
    } catch (error) {
        await userModel.findOneAndDelete({ email })
        return res.status(500).json({ success: false, message: `Internal server error while sending OTP ${error}` });
    }
}

export const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const storedOtp = otpStore[email];
        console.log("OTP Store", otpStore)
        console.log("Sent OTP:", storedOtp.otp)
        console.log("Entered OTP:", otp)
        if (!storedOtp || storedOtp.expires < Date.now()) {
            return res.status(400).json({ success: false })
        }
        if (storedOtp.otp == otp) {
            delete otpStore[email];
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
            res.cookie("token", token, { maxAge: 24 * 60 * 60 * 1000, httpOnly: true, secure: false, sameSite: 'Lax' });
            return res.status(200).json({ success: true })
        } else {
            // await userModel.findOneAndDelete({ email })
            return res.status(200).json({ success: false })
        }
    } catch (error) {
        return res.status(500).json({ success: false, message: `Internal server error while verifying OTP ${error}` });
    }
}

// export const register = async (req, res) => {
//     try {
//         const { role, name, email, password, phone, salary, address, rollNo, standard, subject, classTeacher, fees: totalFees, firstLanguage, teacherType, dob, admissionNumber, gender } = req.body;

//         console.log("Body", req.body)

//         let user, uid;

//         if (!role || !name || !email || !password || !phone || !address) {
//             return res.status(400).json({ success: false, message: "All fields are required" });
//         }

//         if (role === "teacher") {
//             if (!subject || !classTeacher || !salary || !teacherType) {
//                 return res.status(400).json({ success: false, message: "All fields are required salary" });
//             }
//         } else if (role === "student") {
//             if (standard >= 6) {
//                 if (!firstLanguage) {
//                     return res.status(400).json({ success: false, message: "All fields are required salary" });
//                 }
//             }
//             if (!standard || !rollNo || !totalFees) {
//                 return res.status(400).json({ success: false, message: "All fields are required" });
//             }
//             // const currentYear = new Date().getFullYear();
//             // const lastTwoDigits = currentYear.toString().slice(-2);

//             // let clas;
//             // if (standard === "nursery") {
//             //     clas = "n";
//             // } else if (standard === "lkg") {
//             //     clas = "l";
//             // } else if (standard === "ukg") {
//             //     clas = "u";
//             // } else {
//             //     clas = standard.toString().padStart(2, '0');
//             // }

//             // const roll = rollNo.toString().padStart(3, '0');

//             // const uid = `${lastTwoDigits}${clas}${roll}`;

//             // console.log("uid", uid)
//         }

//         const doesUserExist = await User.exists({ email });
//         if (doesUserExist) {
//             return res.status(400).json({ message: 'User already exists' });
//         }

//         const hashedPassword = await bcrypt.hash(password, 10);
//         try {
//             user = await User.create({
//                 role,
//                 name,
//                 email,
//                 password: hashedPassword,
//                 phone,
//                 address,
//                 dob,
//                 gender,
//                 academicYear: role === "student" ? `${new Date().getFullYear()}-${new Date().getFullYear() + 1}` : undefined,
//                 admissionNumber: role === "student" ? admissionNumber : undefined,
//                 firstLanguage: role === "student" ? firstLanguage : undefined,
//                 rollNo: role === "student" ? rollNo : undefined,
//                 standard: role === "student" ? standard : undefined,
//                 subject: role === "teacher" ? subject : undefined,
//                 classTeacher: role === "teacher" ? classTeacher : undefined,
//                 salary: role === "teacher" || role === "accountant" ? salary : undefined,
//                 teacherType: role === "teacher" ? teacherType : undefined,
//                 teacherId: role === "teacher" ? `T-${Math.floor(Math.random() * 100)}${Date.now().toString().slice(-4)}${Math.floor(Math.random() * 100)}` : undefined,
//                 accountantId: role === "accountant" ? `A-${Math.floor(Math.random() * 100)}${Date.now().toString().slice(-4)}${Math.floor(Math.random() * 100)}` : undefined,
//             });
//             if (role === "student") {
//                 await feesModel.create({ student: user._id, totalFees })
//             }
//         } catch (error) {
//             if (error.name === "ValidationError") {
//                 const messages = Object.values(error.errors).map(err => err.message);
//                 return res.status(400).json({ success: false, message: messages.join(", ") });
//             }
//             return res.status(500).json({ success: false, message: `Internal server error while creating user: ${error.message}` });
//         }


//         const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

//         res.cookie("token", token, { maxAge: 24 * 60 * 60 * 1000, httpOnly: true, secure: false, sameSite: 'Lax' });

//         return res.status(201).json({ success: true, message: 'User registered successfully', user });
//     } catch (error) {
//         console.error("Error:", error);
//         return res.status(500).json({ message: 'Server error', error });
//     }
// };

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000,
            secure: false, sameSite: 'Lax'
        });

        return res.status(200).json({ message: 'Login successful', user });
    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({ success: true, message: 'Server error', error });
    }
};

export const logout = (req, res) => {
    try {
        res.cookie('token', '', {
            httpOnly: true,
            maxAge: 0
        });

        return res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
        console.error("Error:", error);
        return res.status(500).json({ message: 'Server error', error });
    }
};

export const getProfile = async (req, res) => {
    try {
        const { id } = req.body;
        const profile = await userModel.findById(id).select("-_id -password")
        if (!profile) {
            return res.status(404).json({ message: "User not found" })
        }
        return res.status(200).json({ profile })
    } catch (error) {
        return res.status(500).json({ success: true, message: 'Server error', error });
    }
}
