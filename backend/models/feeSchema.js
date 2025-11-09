import mongoose from 'mongoose';

const feeSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        totalFees: {
            type: Number,
            required: true,
        },
        payments: {
            type: [Number],
            validate: {
                validator: function (value) {
                    return value.length === 12;
                },
                message: 'Payments array must have exactly 12 elements.',
            },
            default: Array(12).fill(0)
        },
        paymentDates: {
            type: [String],
        }
    },
    {
        timestamps: true,
    }
);

const feesModel = mongoose.model('fee', feeSchema);

export default feesModel;
