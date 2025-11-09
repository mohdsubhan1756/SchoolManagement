// import React, { useEffect, useState } from 'react'
// import axios from 'axios'
// import { toast } from 'react-hot-toast';
// import '../stylesheets/content.css'
// import TodoList from '../components/TodoList';

// // Helper function to convert 24-hour time format to 12-hour format with AM/PM
// const convertTo12HourFormat = (time) => {
//     const [hours, minutes] = time.split(':');
//     const hour = parseInt(hours, 10);
//     const ampm = hour >= 12 ? 'PM' : 'AM';
//     const adjustedHour = hour % 12 || 12; // Converts 0 to 12 for midnight
//     return `${adjustedHour}:${minutes} ${ampm}`;
// };

// const PrincipalDashboard = () => {
//     const [schedule, setSchedule] = useState([])
//     const [loading, setLoading] = useState(true)

//     useEffect(() => {
//         const fetchSchedule = async () => {
//             try {
//                 const response = await axios.get("http://localhost:3000/principal/getschedule", { withCredentials: true })
//                 setSchedule(response.data.schedule)
//             } catch (error) {
//                 const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
//                 toast.error(errorMessage);
//             } finally {
//                 setLoading(false);
//             }
//         }
//         fetchSchedule()
//     }, [])

//     if (loading) {
//         return (
//             <div className="loading-container main">
//                 <div className="spinner"></div>
//                 <p>Loading...</p>
//             </div>
//         );
//     }

//     return (
//         <div style={{ overflowX: "auto" }} className='main'>
//             <TodoList />
//             {schedule.length === 0 ? (
//                 <h1>Schedule Not Created</h1>
//             ) : (
//                 <table className="schedule-table" border={"2px solid black"}>
//                     <thead>
//                         <tr>
//                             <th>Time</th>
//                             <th>Nursery</th>
//                             <th>LKG</th>
//                             <th>UKG</th>
//                             <th>1</th>
//                             <th>2</th>
//                             <th>3</th>
//                             <th>4</th>
//                             <th>5</th>
//                             <th>6</th>
//                             <th>7</th>
//                             <th>8</th>
//                             <th>9</th>
//                             <th>10</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {schedule.map((row, index) => (
//                             <tr key={index}>
//                                 <td>{convertTo12HourFormat(row.time.start)} to {convertTo12HourFormat(row.time.end)}</td>
//                                 {row.schedule.map((subject, subIndex) => (
//                                     <td key={subIndex}>{subject || "-"}</td>
//                                 ))}
//                                 {Array.from({ length: 13 - row.schedule.length }).map((_, i) => (
//                                     <td key={`empty-${i}`}>-</td>
//                                 ))}
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             )}
//         </div>
//     )
// }

// export default PrincipalDashboard


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import '../stylesheets/content.css';
import TodoList from '../components/TodoList';

// Helper function to convert 24-hour time format to 12-hour format with AM/PM
const convertTo12HourFormat = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const adjustedHour = hour % 12 || 12; // Converts 0 to 12 for midnight
    return `${adjustedHour}:${minutes} ${ampm}`;
};

const PrincipalDashboard = () => {
    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const response = await axios.get("http://localhost:3000/principal/getschedule", { withCredentials: true });
                setSchedule(response.data.schedule);
            } catch (error) {
                const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
                toast.error(errorMessage);
            } finally {
                setLoading(false);
            }
        };
        fetchSchedule();
    }, []);

    if (loading) {
        return (
            <div className="loading-container main">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="principal-dashboard main">
            <TodoList />
            {schedule.length === 0 ? (
                <h1>No Schedule Created</h1>
            ) : (
                <div className="schedule-container">
                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>Nursery</th>
                                <th>LKG</th>
                                <th>UKG</th>
                                <th>1</th>
                                <th>2</th>
                                <th>3</th>
                                <th>4</th>
                                <th>5</th>
                                <th>6</th>
                                <th>7</th>
                                <th>8</th>
                                <th>9</th>
                                <th>10</th>
                            </tr>
                        </thead>
                        <tbody>
                            {schedule.map((row, index) => (
                                <tr key={index}>
                                    <td>{convertTo12HourFormat(row.time.start)} to {convertTo12HourFormat(row.time.end)}</td>
                                    {row.schedule.map((subject, subIndex) => (
                                        <td key={subIndex}>{subject || "-"}</td>
                                    ))}
                                    {Array.from({ length: 13 - row.schedule.length }).map((_, i) => (
                                        <td key={`empty-${i}`}>-</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default PrincipalDashboard;
