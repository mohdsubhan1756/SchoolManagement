import axios from 'axios';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import '../stylesheets/content.css'

const StudentAttendance = () => {
    const [quantity, setQuantity] = useState(0);
    const [buttonStates, setButtonStates] = useState([]);
    const [presentees, setPresentees] = useState([]);
    const [absentees, setAbsentees] = useState([]);

    useEffect(() => {
        const getQuantity = async () => {
            try {
                const response = await axios.get("http://localhost:3000/teacher/totalstudents", { withCredentials: true });
                setQuantity(response.data.quantity);
                setButtonStates(Array(response.data.quantity).fill(false));
            } catch (error) {
                const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
                toast.error(errorMessage);
            }
        };

        getQuantity();

        const savedPresentees = JSON.parse(localStorage.getItem('presentees'));
        const savedAbsentees = JSON.parse(localStorage.getItem('absentees'));

        if (savedPresentees) setPresentees(savedPresentees);
        if (savedAbsentees) setAbsentees(savedAbsentees);
    }, []);

    useEffect(() => {
        localStorage.setItem('presentees', JSON.stringify(presentees));
        localStorage.setItem('absentees', JSON.stringify(absentees));
    }, [presentees, absentees]);

    const toggleAttendance = (index) => {
        const newButtonStates = [...buttonStates];
        newButtonStates[index] = !newButtonStates[index];
        setButtonStates(newButtonStates);

        const newPresentees = [];
        const newAbsentees = [];

        newButtonStates.forEach((isPresent, i) => {
            if (isPresent) {
                newPresentees.push(i + 1);
            } else {
                newAbsentees.push(i + 1);
            }
        });

        setPresentees(newPresentees);
        setAbsentees(newAbsentees);
    };

    const submitAttendance = () => {
        axios.post("http://localhost:3000/teacher/postattendance", { presentees, absentees }, { withCredentials: true })
            .then(response => {
                toast.success(response.data.message);
                localStorage.removeItem('presentees');
                localStorage.removeItem('absentees');
            })
            .catch(error => {
                const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
                toast.error(errorMessage);
            });
    };

    return (
        <div className='main'>
            <h1>Student Attendance</h1>
            <div>
                <h2>Presentees</h2>
                <ul>
                    {presentees.length > 0 ? (
                        presentees.map((rollNo) => (
                            <li key={rollNo}>{rollNo}</li>
                        ))
                    ) : (
                        <li>No presentees</li>
                    )}
                </ul>
                <h2>Absentees</h2>
                <ul>
                    {absentees.length > 0 ? (
                        absentees.map((rollNo) => (
                            <li key={rollNo}>{rollNo}</li>
                        ))
                    ) : (
                        <li>No absentees</li>
                    )}
                </ul>
                <h2>Mark Attendance</h2>
                {Array.from({ length: quantity }).map((_, index) => (
                    <button key={index} onClick={() => toggleAttendance(index)} className={buttonStates[index] ? 'present' : ''}>{index + 1}</button>
                ))}
                <button onClick={submitAttendance}>Submit</button>
            </div>
        </div>
    );
};

export default StudentAttendance;
