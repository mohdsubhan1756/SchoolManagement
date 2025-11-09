import React, { useState } from 'react';
import '../stylesheets/content.css';
import axios from 'axios';
import toast from 'react-hot-toast';

const TerminateStudent = () => {
    const [rollNo, setRollNo] = useState('');
    const [standard, setStandard] = useState('');

    const terminateStudent = async (e) => {
        e.preventDefault();

        const userConfirmed = window.confirm(
            `Are you sure you want to terminate the student with Roll No: ${rollNo} from Standard: ${standard}?`
        );

        if (!userConfirmed) {
            toast.info("Termination cancelled.");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:3000/principal/terminatestudent",
                { rollNo, standard },
                { withCredentials: true }
            );
            if (response.data.success) {
                toast.success("Student terminated successfully");
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message;
            toast.error(errorMessage);
        }
    };

    return (
        <div className='main'>
            <form onSubmit={terminateStudent}>
                <div>
                    <label htmlFor="standard">Standard:</label>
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
                            <option key={i} value={(i + 1).toString()}>
                                {i + 1}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="rollNo">Roll No:</label>
                    <input
                        type="text"
                        id="rollNo"
                        name="rollNo"
                        value={rollNo}
                        placeholder="Enter roll number"
                        onChange={(e) => setRollNo(e.target.value)}
                    />
                </div>
                <input type="submit" value="Terminate student" />
            </form>
        </div>
    );
};

export default TerminateStudent;
