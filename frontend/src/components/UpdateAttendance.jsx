// import React, { useEffect, useState } from 'react';
// import UpdateAttendanceRow from './UpdateAttendanceRow';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import '../stylesheets/content.css';

// const UpdateAttendance = () => {
//     const [standard, setStandard] = useState('');
//     const [rollNo, setRollNo] = useState('');
//     const [attendanceData, setAttendanceData] = useState([]);
//     const [updatedAttendanceData, setUpdatedAttendanceData] = useState(attendanceData);
//     const [loading, setLoading] = useState(true);

//     const months = [
//         "January", "February", "March", "April", "May", "June",
//         "July", "August", "September", "October", "November", "December"
//     ];

//     useEffect(() => {
//         const fetchAttendance = async () => {
//             try {
//                 setLoading(true);
//                 const response = await axios.post(
//                     "http://localhost:3000/principal/getstudentattendance",
//                     { rollNo, standard },
//                     { withCredentials: true }
//                 );
//                 if (response.data.success) {
//                     const fetchedAttendance = response.data.studentAttendance?.attendance || [];
//                     setAttendanceData(fetchedAttendance);
//                     setUpdatedAttendanceData(
//                         fetchedAttendance.reduce((acc, curr) => {
//                             acc[curr.date] = curr.status;
//                             return acc;
//                         }, {})
//                     );
//                 }
//             } catch (error) {
//                 console.error("Error fetching attendance:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         if (standard && rollNo) {
//             fetchAttendance();
//         } else {
//             setAttendanceData([]);
//             setUpdatedAttendanceData({});
//             setLoading(false);
//         }
//     }, [standard, rollNo]);

//     const updateAttendanceData = async () => {
//         try {
//             const response = await axios.post(
//                 "http://localhost:3000/principal/updatestudentattendance",
//                 { standard, rollNo, updatedAttendanceData },
//                 { withCredentials: true }
//             );
//             if (response.data.success) {
//                 toast.success("Attendance updated successfully");
//             }
//         } catch (error) {
//             const errorMessage = error.response?.data?.message || error.message;
//             toast.error(errorMessage);
//         }
//     };

//     const handleAttendanceUpdate = ({ date, status }) => {
//         setUpdatedAttendanceData((prevState) => {
//             const updatedState = { ...prevState };
//             delete updatedState[date];

//             updatedState[date] = status;
//             return updatedState;
//         });
//     };

//     if (attendanceData) {
//         console.log("Attendance data", attendanceData)
//     }

//     if (updatedAttendanceData) {
//         console.log("Updated Data", updatedAttendanceData)
//     }

//     if (loading) {
//         return <div>Loading...</div>;
//     }

//     return (
//         <div className="main">
//             <div>
//                 <label htmlFor="standard">Standard</label>
//                 <select
//                     name="standard"
//                     value={standard}
//                     onChange={(e) => setStandard(e.target.value)}
//                 >
//                     <option value="">Select Standard</option>
//                     <option value="nursery">Nursery</option>
//                     <option value="lkg">LKG</option>
//                     <option value="ukg">UKG</option>
//                     {Array.from({ length: 10 }, (_, i) => (
//                         <option key={i} value={i + 1}>{i + 1}</option>
//                     ))}
//                 </select>
//             </div>
//             <div>
//                 <label htmlFor="rollNo">Roll No</label>
//                 <input
//                     type="text"
//                     id="rollNo"
//                     name="rollNo"
//                     value={rollNo}
//                     placeholder="Enter roll number"
//                     onChange={(e) => setRollNo(e.target.value)}
//                 />
//             </div>

//             {(standard && rollNo) && (
//                 <table border="2px solid black">
//                     <thead>
//                         <tr>
//                             <th>Month</th>
//                             {Array.from({ length: 31 }, (_, i) => (
//                                 <th key={i}>{i + 1}</th>
//                             ))}
//                             <th>Attendance Report</th>
//                             <th>No. of Days Present</th>
//                             <th>No. of Days Absent</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {months.map((month, index) => (
//                             <UpdateAttendanceRow
//                                 key={index}
//                                 month={month}
//                                 monthIndex={index + 1}
//                                 attendanceData={attendanceData}
//                                 updateAttendance={handleAttendanceUpdate}
//                             />
//                         ))}
//                     </tbody>
//                 </table>
//             )}
//             <button onClick={updateAttendanceData}>Save Attendance</button>
//         </div>
//     );
// };

// export default UpdateAttendance;


import React, { useEffect, useState, useCallback, useContext } from 'react';
import UpdateAttendanceRow from './UpdateAttendanceRow';
import axios from 'axios';
import toast from 'react-hot-toast';
import '../stylesheets/content.css';
import { userContext } from '../App';

const UpdateAttendance = () => {

    const { user } = useContext(userContext)

    const [standard, setStandard] = useState('');
    const [rollNo, setRollNo] = useState('');
    const [attendanceData, setAttendanceData] = useState([]);
    const [updatedAttendanceData, setUpdatedAttendanceData] = useState({});
    const [loading, setLoading] = useState(false);
    // const [error, setError] = useState('');  // Add error state for user feedback

    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const fetchAttendance = useCallback(async () => {
        if (!standard || !rollNo) return;

        try {
            setLoading(true);
            const { data } = await axios.post(
                "http://localhost:3000/principal/getstudentattendance",
                { rollNo, standard },
                { withCredentials: true }
            );

            if (data.success) {
                const fetchedAttendance = data.studentAttendance?.attendance || [];
                setAttendanceData(fetchedAttendance);

                const updatedData = fetchedAttendance.reduce((acc, { date, status }) => {
                    acc[date] = status;
                    return acc;
                }, {});
                setUpdatedAttendanceData(updatedData);
            } else {
                toast.error('No attendance data available.');  // Handle error if no data is available
            }
        } catch (error) {
            const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
            toast.error(errorMessage);
        } finally {
            setLoading(false); // Ensure loading state is set to false only here
        }
    }, [rollNo, standard]);

    useEffect(() => {
        fetchAttendance();
        if (user && user.role === "teacher") {
            setStandard(user.classTeacher)
        }
    }, [fetchAttendance]);

    const handleAttendanceUpdate = (date, status) => {
        setUpdatedAttendanceData((prevState) => {
            const newState = { ...prevState, [date]: status || prevState[date] };
            return newState;
        });
    };

    // Function to convert updatedAttendanceData object back to array format for submission
    const convertUpdatedDataToArray = (updatedData) => {
        return Object.entries(updatedData).map(([date, status]) => ({ date, status }));
    };

    const updateAttendanceData = async () => {
        try {
            const attendanceArray = convertUpdatedDataToArray(updatedAttendanceData);
            const { data } = await axios.post(
                "http://localhost:3000/principal/updatestudentattendance",
                { standard, rollNo, attendance: attendanceArray },
                { withCredentials: true }
            );
            if (data.success) {
                toast.success("Attendance updated successfully");
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message;
            toast.error(errorMessage);
        }
    };

    if (loading) {
        return <div className='main'>Loading...</div>;
    }

    if (attendanceData) {
        console.log("Attendance data", attendanceData)
    }

    if (updatedAttendanceData) {
        console.log("Updated attendance data", updatedAttendanceData)
    }

    return (
        <div className="main">
            {
                user.role !== "teacher" &&
                <div>
                    <label htmlFor="standard">Standard</label>
                    <select
                        name="standard"
                        value={standard}
                        onChange={(e) => setStandard(e.target.value)}
                    >
                        <option value="">Select Standard</option>
                        <option value="nursery">Nursery</option>
                        <option value="lkg">LKG</option>
                        <option value="ukg">UKG</option>
                        {Array.from({ length: 10 }, (_, i) => (
                            <option key={i} value={i + 1}>{i + 1}</option>
                        ))}
                    </select>
                </div>
            }
            <div>
                <label htmlFor="rollNo">Roll No</label>
                <input
                    type="text"
                    id="rollNo"
                    name="rollNo"
                    value={rollNo}
                    placeholder="Enter roll number"
                    onChange={(e) => setRollNo(e.target.value)}
                />
            </div>

            {/* Show error message if there's any */}
            {/* {error && <div style={{ color: 'red' }}>{error}</div>} */}

            {(standard && rollNo) && (
                <table border="2px solid black">
                    <thead>
                        <tr>
                            <th>Month</th>
                            {Array.from({ length: 31 }, (_, i) => (
                                <th key={i}>{i + 1}</th>
                            ))}
                            <th>Attendance Report</th>
                            <th>No. of Days Present</th>
                            <th>No. of Days Absent</th>
                        </tr>
                    </thead>
                    <tbody>
                        {months.map((month, index) => (
                            <UpdateAttendanceRow
                                key={index}
                                month={month}
                                monthIndex={index + 1}
                                attendanceData={attendanceData}
                                updateAttendance={handleAttendanceUpdate}
                            />
                        ))}
                    </tbody>
                </table>
            )}
            <button onClick={updateAttendanceData}>Save Attendance</button>
        </div>
    );
};

export default UpdateAttendance;
