import mongoose from 'mongoose';

const announcementSchema = new mongoose.Schema({

    announcementBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    announcementTo: {
        type: String,
        enum: ["students", "teachers", "both", "nursery", "lkg", "ukg", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
    },
    announcement: {
        type: String,
        required: true
    }

}, {
    timestamps: true,
});

const announcementModel = mongoose.model('announcement', announcementSchema);

export default announcementModel;
