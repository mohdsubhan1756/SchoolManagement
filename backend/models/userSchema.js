import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    role: {
        type: String,
        required: true,
        enum: ['principal', 'teacher', 'accountant', 'student'],
    },
    name: {
        type: String,
        required: true,
        minLength: [5, "Name should contain minimum 5 letters"],
        maxLength: [30, "Name cannot exceed 30 letters"],
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'],
    },
    password: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
        match: [/^\d{10}$/, 'Please fill a valid phone number'],
    },
    address: {
        type: String,
        required: true,
        minLength: [10, "Address should contain minimum 10 characters"],
        maxLength: [150, "Address cannot exceed 150 characters"]
    },
    rollNo: {
        type: Number,
        required: function () {
            return this.role === 'student';
        },
    },
    standard: {
        type: String,
        enum: ['nursery', 'lkg', 'ukg', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
        required: function () {
            return this.role === 'student';
        },
    },
    admissionNumber: {
        type: Number,
        required: function () {
            return this.role === 'student';
        },
    },
    dob: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        enum: ["male", "female", "other"]
    },
    academicYear: {
        type: String,
        required: function () {
            return this.role === "student"
        }
    },
    firstLanguage: {
        type: String,
    },
    // Teacher
    subject: {
        type: String,
        enum: ['english', 'maths', 'physics', 'biology', 'social', 'urdu', 'telugu', 'hindi', 'science', 'gk', 'computer', 'islamic', 'drawing', 'moralScience', 'rhymes'],
        required: function () {
            return this.role === 'teacher';
        },
    },
    classTeacher: {
        type: String,
        enum: ['nursery', 'lkg', 'ukg', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    },
    teacherType: {
        type: String,
        enum: ['pre-primary', 'primary', 'higher'],
        required: function () {
            return this.role === 'teacher';
        },
    },
    salary: {
        type: Number,
        required: function () {
            return this.role === 'teacher' || this.role === "accountant";
        }
    },
    teacherId: {
        type: String,
        required: function () {
            return this.role === 'teacher';
        }
    },
    // Accountant
    accountantId: {
        type: String,
        required: function () {
            return this.role === 'accountant';
        }
    }
}, {
    timestamps: true,
});

const userModel = mongoose.model('user', userSchema);

export default userModel;