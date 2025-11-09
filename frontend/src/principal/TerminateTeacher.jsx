import React, { useState } from 'react';
import '../stylesheets/content.css';
import axios from 'axios';
import toast from 'react-hot-toast';

const TerminateTeacher = () => {
    const [teacherId, setTeacherId] = useState('');

    const terminateTeacher = async (e) => {
        e.preventDefault();

        const userConfirmed = window.confirm(`Are you sure you want to terminate the teacher with ID: ${teacherId}`);

        if (!userConfirmed) {
            toast.info("Termination cancelled.");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:3000/principal/terminateteacher",
                { teacherId },
                { withCredentials: true }
            );
            if (response.data.success) {
                toast.success("teacher terminated successfully");
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message;
            toast.error(errorMessage);
        }
    };

    return (
        <div className='main'>
            <form onSubmit={terminateTeacher}>
                <div>
                    <label htmlFor="teacherId">Teacher ID:</label>
                    <input
                        type="text"
                        id="teacherId"
                        name="teacherId"
                        value={teacherId}
                        placeholder="Enter Teacher ID"
                        onChange={(e) => setTeacherId(e.target.value)}
                    />
                </div>
                <input type="submit" value="Terminate teacher" />
            </form>
        </div>
    );
};

export default TerminateTeacher;
