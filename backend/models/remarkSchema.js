import mongoose from 'mongoose';

const remarkSchema = new mongoose.Schema({
    remarkBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    standard: {
        type: String,
        required: true
    },
    rollNo: {
        type: Number,
        required: true
    },
    remark: {
        type: String,
        required: [true, "Remark is required"]
    },
}, {
    timestamps: true,
});

const remarkModel = mongoose.model('remark', remarkSchema);

export default remarkModel;
