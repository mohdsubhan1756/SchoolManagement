import React, { useContext, useEffect, useState } from 'react';
import AttendanceRow from './components/AttendanceRow';
import axios from 'axios';
import '../stylesheets/content.css';
import { useParams } from 'react-router-dom';
import { userContext } from '../App';

const Attendance = () => {

    const { user } = useContext(userContext)
    const { id } = useParams()

    const [attendanceData, setAttendanceData] = useState([]);
    const [loading, setLoading] = useState(true)

    console.log("Attendance Data", attendanceData);

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                setLoading(true)
                const response = await axios.post("http://localhost:3000/student/attendance", { id }, { withCredentials: true });
                if (response.data.success) {
                    setAttendanceData(response.data.studentAttendance?.attendance || []);
                }
            } catch (error) {
                console.error("Error fetching attendance:", error);
            } finally {
                setLoading(false)
            }
        };
        fetchAttendance();
    }, []);

    if (loading) {
        return <div>Loading...</div>
    }

    return (
        <div className='main'>
            {user.role === "student" && user._id !== id ?
                <h1>Cannot Access</h1>
                :
                attendanceData.length === 0 ?
                    <h1>No Attendance Found</h1> :
                    <table border={'2px solid black'}>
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
                                <AttendanceRow
                                    key={index}
                                    month={month}
                                    monthIndex={index + 1}
                                    attendanceData={attendanceData}
                                />
                            ))}
                        </tbody>
                    </table>
            }
        </div>
    );
};

export default Attendance;
