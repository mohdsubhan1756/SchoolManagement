import React, { useState, useEffect } from "react";
import "../stylesheets/content.css";
import ScheduleRow from "./components/ScheduleRow.jsx";
import axios from "axios";
import toast from "react-hot-toast";

const Schedule = () => {
    const standards = ["Nursery", "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

    const [loading, setLoading] = useState(true);

    const subjectOptions = {
        Nursery: ["assembly", "english", "drawing", "rhymes", "maths", "telugu", "hindi", "science", "gk", "lunch", "interval"],
        LKG: ["assembly", "english", "maths", "drawing", "rhymes", "science", "hindi", "telugu", "lunch", "interval"],
        UKG: ["assembly", "english", "maths", "drawing", "rhymes", "science", "hindi", "telugu", "lunch", "interval"],
        Default: ["assembly", "english", "maths", "physics", "biology", "social", "urdu", "telugu", "hindi", "science", "gk", "computer", "drawing", "lunch", "interval"],
    };

    const [schedule, setSchedule] = useState(
        Array(10).fill({
            time: { start: "", end: "" },
            schedule: Array(standards.length).fill(""),
        })
    );

    const handleScheduleChange = (rowIndex, fieldKey, value) => {
        const updatedSchedule = schedule.map((row, index) => {
            if (index === rowIndex) {
                if (fieldKey === "time") {
                    return {
                        ...row,
                        time: { ...row.time, ...value },
                    };
                } else {
                    const updatedStandardSchedule = [...row.schedule];
                    updatedStandardSchedule[fieldKey] = value;
                    return {
                        ...row,
                        schedule: updatedStandardSchedule,
                    };
                }
            }
            return row;
        });
        setSchedule(updatedSchedule);
    };

    const fetchSchedule = async () => {
        try {
            const response = await axios.get(
                "http://localhost:3000/principal/getschedule",
                { withCredentials: true }
            );
            setSchedule(response.data.schedule || schedule); // Fallback if response is empty
        } catch (error) {
            const errorMessage =
                error.response && error.response.data
                    ? error.response.data.message
                    : error.message;
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSchedule();
    }, []);

    const submitSchedule = async () => {
        try {
            const response1 = await axios.get(
                "http://localhost:3000/principal/checkscheduleexist",
                { withCredentials: true }
            );

            if (response1.data.exists) {
                const response2 = await axios.post(
                    "http://localhost:3000/principal/updateschedule",
                    { schedule },
                    { withCredentials: true }
                );
                if (response2.data.success) {
                    toast.success("Schedule updated successfully");
                }
            } else {
                const response2 = await axios.post(
                    "http://localhost:3000/principal/createschedule",
                    { schedule },
                    { withCredentials: true }
                );
                if (response2.data.success) {
                    toast.success("Schedule created successfully!");
                }
            }
        } catch (error) {
            const errorMessage =
                error.response && error.response.data
                    ? error.response.data.message
                    : error.message;
            toast.error(errorMessage);
        }
    };

    if (loading) {
        return (
            <div className="loading-container main">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="main">
            <h1>Schedule Planner</h1>
            <table border="1">
                <thead>
                    <tr>
                        <th>Time</th>
                        {standards.map((standard, index) => (
                            <th key={index}>{standard}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {schedule.map((row, rowIndex) => (
                        <ScheduleRow
                            key={rowIndex}
                            rowIndex={rowIndex}
                            rowData={row}
                            standards={standards}
                            subjectOptions={subjectOptions}
                            onChange={handleScheduleChange}
                        />
                    ))}
                </tbody>
            </table>
            <button onClick={submitSchedule} className="submit-btn">
                Save
            </button>
        </div>
    );
};

export default Schedule;
