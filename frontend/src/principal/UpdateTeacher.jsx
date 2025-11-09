import React, { useEffect, useState } from 'react';
import '../stylesheets/content.css';
import axios from 'axios';
import toast from 'react-hot-toast';

const UpdateTeacher = () => {
    const [teacherId, setTeacherId] = useState('');
    const [currentData, setCurrentData] = useState({});

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('');
    const [address, setAddress] = useState('');

    const [subject, setSubject] = useState('');
    const [classTeacher, setClassTeacher] = useState('');
    const [salary, setSalary] = useState('')
    const [teacherType, setTeacherType] = useState('')

    useEffect(() => {
        if (currentData) {
            setName(currentData.name || '');
            setEmail(currentData.email || '');
            setPassword(currentData.password || '');
            setPhone(currentData.phone || '');
            setDob(currentData.dob || '');
            setAddress(currentData.address || '');
            setGender(currentData.gender || '');

            setSubject(currentData.subject || '');
            setClassTeacher(currentData.classTeacher || '');
            setSalary(currentData.salary || '');
            setTeacherType(currentData.teacherType || '');
        }
    }, [currentData]);

    useEffect(() => {
        if (teacherId) {
            const fetchTeacherData = async () => {
                try {
                    const response = await axios.post(
                        "http://localhost:3000/principal/getteacherdata",
                        { teacherId },
                        { withCredentials: true }
                    );
                    setCurrentData(response.data.teacher || {});
                } catch (error) {
                    const errorMessage = error.response?.data?.message || error.message;
                    toast.error(errorMessage);
                }
            };
            fetchTeacherData();
        }
    }, [teacherId]);

    const updateTeacherData = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:3000/principal/updateteacher",
                { name, email, password, phone, dob, address, gender, subject, classTeacher, salary, teacherType, teacherId },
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
            <form onSubmit={updateTeacherData}>
                <div>
                    <label htmlFor="teacherId">Teacher ID:</label>
                    <input type="text" id="teacherId" value={teacherId} placeholder="Enter Teacher ID" onChange={(e) => setTeacherId(e.target.value)} />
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
                    <label htmlFor="classTeacher">Class Teacher</label>
                    <select name='classTeacher' value={classTeacher} onChange={(e) => setClassTeacher(e.target.value)}>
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
                    <label htmlFor="subject">Subject</label>
                    <select name='subject' value={subject} onChange={(e) => setSubject(e.target.value)}>
                        <option value="">Select Subject</option>
                        <option value="maths">Maths</option>
                        <option value="physics">Physics</option>
                        <option value="biology">Biology</option>
                        <option value="hindi">Hindi</option>
                        <option value="urdu">Urdu</option>
                        <option value="english">English</option>
                        <option value="science">Science</option>
                        <option value="social">Social</option>
                        <option value="telugu">Telugu</option>
                        <option value="islamic">Islamic</option>
                        <option value="gk">General knowledge</option>
                        <option value="computer">Computer</option>
                        <option value="rhymes">Rhymes</option>
                        <option value="drawing">Drawing</option>
                        <option value="moralScience">Moral science</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="salary">Salary:</label>
                    <input type="number" name='salary' placeholder='Enter salary' value={salary} onChange={(e) => setSalary(e.target.value)} />
                </div>
                <div>
                    <label>Teacher Type</label>
                    <select name="teacherType" value={teacherType} onChange={(e) => setTeacherType(e.target.value)}>
                        <option value="">Select Teacher type</option>
                        <option value="pre-primary">Pre Primary</option>
                        <option value="primary">Primary (1 to 5)</option>
                        <option value="higher">Higher (6 to 10)</option>
                    </select>
                </div>
                <input type="submit" value="Update Student Data" />
            </form>
        </div>
    );
};

export default UpdateTeacher;
