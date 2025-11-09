// import mongoose from 'mongoose';

// const attendanceSchema = new mongoose.Schema(
//     {
//         rollNo: {
//             type: Number,
//             required: true
//         },
//         standard: {
//             type: String,
//             required: true
//         },
//         attendance: {
//             date: {
//                 type: String,
//                 required: true
//             },
//             status: {
//                 type: String,
//                 required: true
//             }

//         }
//     },
//     {
//         timestamps: true
//     }
// );

// const attendanceModel = mongoose.model('attendance', attendanceSchema);

// export default attendanceModel;


import mongoose from "mongoose";
const attendanceSchema = new mongoose.Schema(
    {
        rollNo: {
            type: Number,
            required: true
        },
        standard: {
            type: String,
            required: true
        },
        attendance: [{
            date: {
                type: String,
                required: true
            },
            status: {
                type: String,
                required: true
            }
        }]
    },
    {
        timestamps: true
    }
);

const attendanceModel = mongoose.model('attendance', attendanceSchema);

export default attendanceModel;
