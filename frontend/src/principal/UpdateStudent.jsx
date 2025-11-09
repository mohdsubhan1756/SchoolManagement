import React, { useEffect, useState } from 'react';
import '../stylesheets/content.css';
import axios from 'axios';
import toast from 'react-hot-toast';

const UpdateStudents = () => {
    const [currentStandard, setCurrentStandard] = useState('');
    const [currentRollNo, setCurrentRollNo] = useState('');
    const [currentData, setCurrentData] = useState({});

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [dob, setDob] = useState('');
    const [address, setAddress] = useState('');
    const [gender, setGender] = useState('')
    const [academicYear, setAcademicYear] = useState('')
    const [rollNo, setRollNo] = useState('');
    const [standard, setStandard] = useState('');
    const [admissionNumber, setAdmissionNumber] = useState('');
    const [fees, setFees] = useState('');
    const [firstLanguage, setFirstLanguage] = useState('');

    useEffect(() => {
        if (currentData) {
            setName(currentData.name || '');
            setEmail(currentData.email || '');
            setPassword(currentData.password || '');
            setPhone(currentData.phone || '');
            setDob(currentData.dob || '');
            setAddress(currentData.address || '');
            setRollNo(currentData.rollNo || '');
            setStandard(currentData.standard || '');
            setAdmissionNumber(currentData.admissionNumber || '');
            setFees(currentData.fees || '');
            setFirstLanguage(currentData.firstLanguage || '');
            setGender(currentData.gender || '');
            setAcademicYear(currentData.academicYear || '');
        }
    }, [currentData]);

    useEffect(() => {
        if (currentStandard && currentRollNo) {
            const fetchStudentData = async () => {
                try {
                    const response = await axios.post(
                        "http://localhost:3000/principal/getstudentdata",
                        { currentStandard, currentRollNo },
                        { withCredentials: true }
                    );
                    setCurrentData(response.data.student || {});
                } catch (error) {
                    const errorMessage = error.response?.data?.message || error.message;
                    toast.error(errorMessage);
                }
            };
            fetchStudentData();
        }
    }, [currentStandard, currentRollNo]);

    const updateStudentData = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:3000/principal/updatestudent",
                { name, email, password, phone, dob, address, rollNo, standard, admissionNumber, fees, firstLanguage, currentStandard, currentRollNo, gender, academicYear },
                { withCredentials: true }
            );
            if (response.data.success) {
                toast.success("Student data updated");
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message;
            toast.error(errorMessage);
        }
    };

    return (
        <div className='main'>
            <form onSubmit={updateStudentData}>
                <div>
                    <label htmlFor="currentStandard">Current Standard:</label>
                    <select id="currentStandard" value={currentStandard} onChange={(e) => setCurrentStandard(e.target.value)}>
                        <option value="">Select Standard</option>
                        {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                            <option key={num} value={num.toString()}>{num}</option>
                        ))}
                        <option value="nursery">Nursery</option>
                        <option value="lkg">LKG</option>
                        <option value="ukg">UKG</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="currentRollNo">Current Roll No:</label>
                    <input
                        type="text"
                        id="currentRollNo"
                        value={currentRollNo}
                        placeholder="Enter roll number"
                        onChange={(e) => setCurrentRollNo(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        placeholder="Enter name"
                        onChange={(e) => setName(e.target.value)}
                    />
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
                    <label htmlFor="academicYear">Academic Year:</label>
                    <input type="text" id='academicYear' name='academicYear' value={academicYear} placeholder='yyyy-yyy' onChange={(e) => setAcademicYear(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="address">Address:</label>
                    <textarea id='address' name='address' value={address} placeholder='Enter address' onChange={(e) => setAddress(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="rollNo">Roll No</label>
                    <input type="text" id='rollNo' name='rollNo' value={rollNo} placeholder='Enter roll number' onChange={(e) => setRollNo(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="standard">Standard</label>
                    <select name='standard' value={standard} onChange={(e) => setStandard(e.target.value)}>
                        <option value="">Select Standard</option>
                        <option value="nursery">Nursery</option>
                        <option value="lkg">LKG</option>
                        <option value="ukg">UKG</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="admissionNumber">Admission Number:</label>
                    <input type="number" name="admissionNumber" id="admissionNumber" value={admissionNumber} placeholder='Enter admission number' onChange={(e) => setAdmissionNumber(e.target.value)} />
                </div>
                <div>
                    <label htmlFor="firstLanguage">First Language:</label>
                    <select
                        id="firstLanguage"
                        value={firstLanguage}
                        onChange={(e) => setFirstLanguage(e.target.value)}
                        disabled={standard <= 5 || standard === "nursery" || standard === "lkg" || standard === "ukg"}
                    >
                        <option value="">Select First Language</option>
                        <option value="hindi">Hindi</option>
                        <option value="urdu">Urdu</option>
                    </select>
                </div>
                <input type="submit" value="Update Student Data" />
            </form>
        </div>
    );
};

export default UpdateStudents;
