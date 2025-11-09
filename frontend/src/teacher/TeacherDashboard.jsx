import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { userContext } from '../App';

const classNames = [
    "Nursery", "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"
];

const formatTime = (time24) => {
    const [hour, minute] = time24.split(':').map(Number);
    const period = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minute.toString().padStart(2, '0')} ${period}`;
};

const TeacherDashboard = () => {
    const { user } = useContext(userContext);
    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const response = await axios.post(
                    "http://localhost:3000/teacher/getschedule",
                    {
                        classTeacher: user.classTeacher,
                        subject: user.subject,
                        teacherType: user.teacherType
                    },
                    { withCredentials: true }
                );
                setSchedule(response.data.schedule);
            } catch (error) {
                const errorMessage = error.response?.data?.message || error.message;
                console.error("Error fetching schedule:", errorMessage);
            } finally {
                setLoading(false);
            }
        };
        fetchSchedule();
    }, [user]);

    if (loading) {
        return <h1>Loading...</h1>;
    }

    return (
        <div className="main">
            <h2>Teacher Schedule</h2>
            <table border={"2px solid black"}>
                <thead>
                    <tr>
                        <th>Start Time</th>
                        <th>End Time</th>
                        <th>Class</th>
                        <th>Subject</th>
                    </tr>
                </thead>
                <tbody>
                    {schedule.map((session, idx) => (
                        session.classes.map((cls, index) => (
                            <tr key={`${idx}-${index}`}>
                                <td>{formatTime(session.time.start)}</td>
                                <td>{formatTime(session.time.end)}</td>
                                <td>{classNames[cls.class]}</td>
                                <td>{cls.subject}</td>
                            </tr>
                        ))
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TeacherDashboard;
