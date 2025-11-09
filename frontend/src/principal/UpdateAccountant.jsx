import React, { useEffect, useState } from 'react';
import '../stylesheets/content.css';
import axios from 'axios';
import toast from 'react-hot-toast';

const UpdateAccountant = () => {
    const [accountantId, setAccountantId] = useState('');
    const [currentData, setCurrentData] = useState({});

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('');
    const [address, setAddress] = useState('');
    const [salary, setSalary] = useState('')

    useEffect(() => {
        if (currentData) {
            setName(currentData.name || '');
            setEmail(currentData.email || '');
            setPassword(currentData.password || '');
            setPhone(currentData.phone || '');
            setDob(currentData.dob || '');
            setAddress(currentData.address || '');
            setGender(currentData.gender || '');
            setSalary(currentData.salary || '')
        }
    }, [currentData]);

    useEffect(() => {
        if (accountantId) {
            const fetchAccountantData = async () => {
                try {
                    const response = await axios.post(
                        "http://localhost:3000/principal/getaccountantdata",
                        { accountantId },
                        { withCredentials: true }
                    );
                    setCurrentData(response.data.accountant || {});
                } catch (error) {
                    const errorMessage = error.response?.data?.message || error.message;
                    toast.error(errorMessage);
                }
            };
            fetchAccountantData();
        }
    }, [accountantId]);  // Make sure accountantId is not empty


    const updateAccountantData = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:3000/principal/updateaccountant",
                { name, email, password, phone, dob, address, gender, salary, accountantId },
                { withCredentials: true }
            );
            if (response.data.success) {
                toast.success("Teacher data updated");
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message;
            toast.error(errorMessage);
        }
    };

    return (
        <div className='main'>
            <form onSubmit={updateAccountantData}>
                <div>
                    <label htmlFor="accountantId">Accountant ID:</label>
                    <input type="text" id="accountantId" value={accountantId} placeholder="Enter Accountant ID" onChange={(e) => setAccountantId(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input type="text" id="name" value={name} placeholder="Enter name" onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="email">Email</label>
                    <input type="email" id='email' name='email' value={email} placeholder='Enter email' onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id='password' name='password' value={password} placeholder='Enter password' onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="phone">Phone:</label>
                    <input type="number" id='phone' name='phone' value={phone} placeholder='Enter phone' onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="dob">Date of Birth:</label>
                    <input type="date" id="dob" name="dob" value={dob} onChange={(e) => setDob(e.target.value)} />
                </div>
                <div>
                    <label>Gender:</label>
                    <label htmlFor="male">Male:</label>
                    <input type="radio" name="gender" id="male" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} />
                    <label htmlFor="female">Female:</label>
                    <input type="radio" name="gender" id="female" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} />
                    <label htmlFor="other">Other:</label>
                    <input type="radio" name="gender" id="other" value="other" checked={gender === "other"} onChange={(e) => setGender(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="address">Address:</label>
                    <textarea id='address' name='address' value={address} placeholder='Enter address' onChange={(e) => setAddress(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="salary">Salary:</label>
                    <input type="number" name='salary' placeholder='Enter salary' value={salary} onChange={(e) => setSalary(e.target.value)} />
                </div>
                <input type="submit" value="Update Accountant Data" />
            </form>
        </div>
    );
};

export default UpdateAccountant;