// import mongoose from 'mongoose';

// const phaseSchema = new mongoose.Schema(
//     {
//         examName: {
//             type: String,
//             // required: true, // You can add this validation if needed
//         },
//         declaredClasses: [
//             {
//                 standard: {
//                     type: String,
//                     // required: true, // You can add this validation if needed
//                 },
//                 isDeclared: {
//                     type: Boolean,
//                     default: true,
//                 },
//                 declaredDate: {
//                     type: Date,
//                     default: Date.now,
//                 },
//             },
//         ],
//         examPhase: {
//             type: String,
//             // required:true
//         },
//         examClasses: [
//             {
//                 standard: {
//                     type: String,
//                     // required:true
//                 },
//                 phaseStart: {
//                     type: Date,
//                     default: Date.now
//                 }
//             }
//         ]
//     },
//     {
//         timestamps: true,
//         minimize: true
//     }
// );

// const Phase = mongoose.model('Phase', phaseSchema);

// export default Phase;


import mongoose from 'mongoose';

const phaseSchema = new mongoose.Schema(
    {
        examName: {
            type: String,
        },
        declaredClasses: [
            {
                standard: String,
                isDeclared: {
                    type: Boolean,
                    default: true,
                },
                declaredDate: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],
        examPhase: {
            type: String,
        },
        examClasses: [
            {
                standard: String,
                isStarted: {
                    type: Boolean,
                    default: true
                },
                phaseStartDate: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],
    },
    {
        timestamps: true,
        minimize: true
    }
);

// Middleware to remove empty arrays
phaseSchema.pre('save', function (next) {
    if (Array.isArray(this.declaredClasses) && this.declaredClasses.length === 0) {
        this.declaredClasses = undefined;
    }
    if (Array.isArray(this.examClasses) && this.examClasses.length === 0) {
        this.examClasses = undefined;
    }
    next();
});

const phasesModel = mongoose.model('Phase', phaseSchema);

export default phasesModel;
