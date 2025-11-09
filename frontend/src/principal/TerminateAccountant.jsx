import React, { useState } from 'react';
import '../stylesheets/content.css';
import axios from 'axios';
import toast from 'react-hot-toast';

const TerminateAccountant = () => {
    const [accountantId, setAccountantId] = useState('');

    const terminateAccountant = async (e) => {
        e.preventDefault();

        const userConfirmed = window.confirm(`Are you sure you want to terminate the accountant with ID: ${accountantId}`);

        if (!userConfirmed) {
            toast.info("Termination cancelled.");
            return;
        }

        try {
            const response = await axios.post(
                "http://localhost:3000/principal/terminateaccountant",
                { accountantId },
                { withCredentials: true }
            );
            if (response.data.success) {
                toast.success("Accountant terminated successfully");
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message;
            toast.error(errorMessage);
        }
    };

    return (
        <div className='main'>
            <form onSubmit={terminateAccountant}>
                <div>
                    <label htmlFor="teacherId">Accountant ID:</label>
                    <input
                        type="text"
                        id="accountantId"
                        name="accountantId"
                        value={accountantId}
                        placeholder="Enter Accountant ID"
                        onChange={(e) => setAccountantId(e.target.value)}
                    />
                </div>
                <input type="submit" value="Terminate accountant" />
            </form>
        </div>
    );
};

export default TerminateAccountant;
