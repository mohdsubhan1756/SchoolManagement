import mongoose from "mongoose";

const MAX_DOCUMENTS = 1; // Maximum number of documents allowed

const ScheduleSchema = new mongoose.Schema(
    {
        time: {
            start: { type: String, required: true },
            end: { type: String, required: true },
        },
        schedule: {
            type: [String],
            required: true,
            validate: {
                validator: function (arr) {
                    return arr.length === 13; // Ensure schedule has 13 items (e.g., Nursery to 10th)
                },
                message: "Schedule must contain 13 items for each standard.",
            },
        },
    },
    { _id: false }
);

const MainScheduleSchema = new mongoose.Schema(
    {
        schedule: {
            type: [ScheduleSchema],
            required: true,
            // validate: {
            //     validator: function (arr) {
            //         return arr.length === 10; // Ensure there are 10 periods (rows)
            //     },
            //     message: "Schedule must contain 10 rows for each period.",
            // },
        },
    },
    { timestamps: true }
);

// Add the pre-save middleware to check document count
MainScheduleSchema.pre("save", async function (next) {
    const count = await mongoose.model("schedule").countDocuments(); // Count documents in the collection
    if (count >= MAX_DOCUMENTS) {
        return next(new Error(`Cannot create more than ${MAX_DOCUMENTS} schedule`));
    }
    next();
});

// Register the model after schema is fully defined
const scheduleModel = mongoose.model("schedule", MainScheduleSchema);

export default scheduleModel;
