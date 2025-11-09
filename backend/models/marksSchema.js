import mongoose from 'mongoose';

const marksSchema = new mongoose.Schema({
    declared: {
        type: Boolean,
        default: false
    },
    standard: {
        type: String,
        enum: ['nursery', 'lkg', 'ukg', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
    },
    rollNo: {
        type: Number,
        required: [true, "Roll No is required"]
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    examType: {
        type: String,
        enum: ["fa1", "fa2", "fa3", "fa4", "sa1", "sa2", "pre1", "pre2", "ut1", "ut2", "ut3", "ut4", "term1", "term2", "term3", "term4"]
    },
    comment: {
        type: String,
        required: [true, "Comment on Student's progress"]
    },
    english: [Number],
    maths: [Number],
    coloring: [Number],
    rhymes: [Number],
    social: [Number],
    gk: [Number],
    telugu: [Number],
    hindi: [Number],
    urdu: [Number],
    evs: [Number],
    science: [Number],
    computer: [Number],
    islamic: [Number],
    moralScience: [Number],
    physics: [Number],
    biology: [Number],
    firstLanguage: [Number]
}, {
    timestamps: true,
});

marksSchema.pre('save', function (next) {
    for (let key in this.toObject()) {
        if (Array.isArray(this[key]) && this[key].length === 0) {
            this[key] = undefined;
        }
    }
    next();
});

const marksModel = mongoose.model('marks', marksSchema);

export default marksModel;
