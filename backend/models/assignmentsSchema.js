import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema({
    assignmentBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    assignmentTo: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        enum: ["maths", "physics", "biology", "hindi", "urdu", "english", "science", "social", "telugu", "islamic", "gk", "computer", "rhymes", "drawing", "moralSciences"]
    },
    title: {
        type: String,
        required: [true, "Assignment's title is required"]
    },
    assignment: {
        type: String,
        required: [true, "Assignment is required"]
    },
    submissionDate: {
        type: Date,
        required: [true, "Submission date is required"]
    }
}, {
    timestamps: true,
});

const assignmentModel = mongoose.model('assignment', assignmentSchema);

export default assignmentModel;
