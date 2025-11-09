import React, { useContext, useEffect, useState } from 'react'
import { userContext } from "../App"
import '../stylesheets/content.css'
import axios from 'axios'
import TodoList from '../components/TodoList'

const convertTo12HourFormat = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const adjustedHour = hour % 12 || 12;
    return `${adjustedHour}:${minutes} ${ampm}`;
};

const StudentDashboard = () => {

    const { user } = useContext(userContext)

    const [schedule, setSchedule] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const response = await axios.post("http://localhost:3000/student/getschedule", { standard: user.standard }, { withCredentials: true })
                setSchedule(response.data.schedule)
            } catch (error) {
                const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
                toast.error(errorMessage);
            } finally {
                setLoading(false)
            }
        }
        fetchSchedule()
    }, [user.standard])

    if (loading) {
        return <h1 className='main'>Schedule not created by principal</h1>
    }

    if (schedule) {
        console.log("Schedule", schedule)
    }

    return (
        <div className='main'>
            <TodoList />
            <hr />
            <h1>Class Schedule</h1>
            <table className='schedule-table' border={"2px solid black"}>
                <thead>
                    <tr>
                        <th>Time</th>
                        <th>Session</th>
                    </tr>
                </thead>
                <tbody>
                    {schedule.map((item, index) => (
                        <tr key={index}>
                            <td>{convertTo12HourFormat(item.time.start)} to {convertTo12HourFormat(item.time.end)}</td>
                            <td>{item.session}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default StudentDashboard
