import mongoose from 'mongoose';

const terminatedStudentsSchema = new mongoose.Schema({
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
        required: true
    },
    standard: {
        type: String,
        enum: ['nursery', 'lkg', 'ukg', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
        required: true
    },
    admissionNumber: {
        type: Number,
        required: true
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
        required: true
    },
    firstLanguage: {
        type: String,
    },
}, {
    timestamps: true,
});

const terminatedStudentsModel = mongoose.model('terminatedStudent', terminatedStudentsSchema);

export default terminatedStudentsModel;