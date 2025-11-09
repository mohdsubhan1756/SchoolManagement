// import axios from 'axios';
// import React, { useState, useEffect, useContext } from 'react';
// import toast from 'react-hot-toast';
// import { Link, useNavigate } from 'react-router-dom';
// import { userContext } from '../App';
// import '../stylesheets/content.css'

// const Register = () => {
//     const { setUser, setIsAuthenticated } = useContext(userContext);
//     const navigate = useNavigate();

//     const [role, setRole] = useState('');
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [phone, setPhone] = useState('');
//     const [dob, setDob] = useState('')
//     const [gender, setGender] = useState('')
//     const [address, setAddress] = useState('');

//     const [rollNo, setRollNo] = useState('');
//     const [standard, setStandard] = useState('');
//     const [admissionNumber, setAdmissionNumber] = useState('')
//     const [fees, setFees] = useState('');
//     const [firstLanguage, setFirstLanguage] = useState('')

//     const [subject, setSubject] = useState('');
//     const [classTeacher, setClassTeacher] = useState('');
//     const [salary, setSalary] = useState('')
//     const [teacherType, setTeacherType] = useState('')


//     const handleRegister = async (e) => {
//         e.preventDefault();
//         try {
//             const response = await axios.post("http://localhost:3000/register", { role, name, email, password, phone, address, rollNo, standard, subject, classTeacher, fees, firstLanguage, salary, teacherType, dob, admissionNumber, gender }, { withCredentials: true });
//             toast.success(response.data.message);
//             const userResponse = await axios.get('http://localhost:3000/auth/getuser', { withCredentials: true });
//             setUser(userResponse.data.user);
//             setIsAuthenticated(true);

//             // Remove this Login in Future
//             if (userResponse.data.user.role === "principal") {
//                 navigate("/principal-dashboard");
//             } else if (userResponse.data.user.role === "teacher") {
//                 navigate("/teacher-dashboard");
//             } else if (userResponse.data.user.role === "accountant") {
//                 navigate("/accountant-dashboard");
//             } else {
//                 navigate("/student-dashboard");
//             }
//         } catch (error) {
//             const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
//             toast.error(errorMessage);
//         }
//     };

//     return (
//         <div className='main'>
//             <form onSubmit={handleRegister}>
//                 <div>
//                     <select name='role' value={role} onChange={(e) => setRole(e.target.value)}>
//                         <option value="">Select role</option>
//                         <option value="principal">Principal</option>
//                         <option value="teacher">Teacher</option>
//                         <option value="accountant">Accountant</option>
//                         <option value="student">Student</option>
//                     </select>
//                 </div>
//                 <div>
//                     <label htmlFor="name">Name</label>
//                     <input type="text" id='name' name='name' value={name} placeholder='Enter name' onChange={(e) => setName(e.target.value)} />
//                 </div>
//                 <div>
//                     <label htmlFor="email">Email</label>
//                     <input type="email" id='email' name='email' value={email} placeholder='Enter email' onChange={(e) => setEmail(e.target.value)} />
//                 </div>
//                 <div>
//                     <label htmlFor="password">Password:</label>
//                     <input type="password" id='password' name='password' value={password} placeholder='Enter password' onChange={(e) => setPassword(e.target.value)} />
//                 </div>
//                 <div>
//                     <label>Gender:</label>
//                     <label htmlFor="male">Male:</label>
//                     <input type="radio" name="gender" id="male" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} />
//                     <label htmlFor="female">Female:</label>
//                     <input type="radio" name="gender" id="female" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} />
//                     <label htmlFor="other">Other:</label>
//                     <input type="radio" name="gender" id="other" value="other" checked={gender === "other"} onChange={(e) => setGender(e.target.value)} />
//                 </div>
//                 <div>
//                     <label htmlFor="phone">Phone:</label>
//                     <input type="number" id='phone' name='phone' value={phone} placeholder='Enter phone' onChange={(e) => setPhone(e.target.value)} />
//                 </div>
//                 <div>
//                     <label htmlFor="dob">Date of Birth:</label>
//                     <input type="date" id="dob" name="dob" value={dob} onChange={(e) => setDob(e.target.value)} />
//                 </div>
//                 <div>
//                     <label htmlFor="address">Address:</label>
//                     <textarea id='address' name='address' value={address} placeholder='Enter address' onChange={(e) => setAddress(e.target.value)} />
//                 </div>
//                 {role === "student" && (
//                     <>
//                         <div>
//                             <label htmlFor="rollNo">Roll No</label>
//                             <input type="text" id='rollNo' name='rollNo' value={rollNo} placeholder='Enter roll number' onChange={(e) => setRollNo(e.target.value)} />
//                         </div>

//                         <div>
//                             <label htmlFor="standard">Standard</label>
//                             <select name='standard' value={standard} onChange={(e) => setStandard(e.target.value)}>
//                                 <option value="">Select Standard</option>
//                                 <option value="nursery">Nursery</option>
//                                 <option value="lkg">LKG</option>
//                                 <option value="ukg">UKG</option>
//                                 <option value="1">1</option>
//                                 <option value="2">2</option>
//                                 <option value="3">3</option>
//                                 <option value="4">4</option>
//                                 <option value="5">5</option>
//                                 <option value="6">6</option>
//                                 <option value="7">7</option>
//                                 <option value="8">8</option>
//                                 <option value="9">9</option>
//                                 <option value="10">10</option>
//                             </select>
//                         </div>
//                         <div>
//                             <label htmlFor="admissionNumber">Admission Number:</label>
//                             <input type="number" name="admissionNumber" id="admissionNumber" value={admissionNumber} placeholder='Enter admission number' onChange={(e) => setAdmissionNumber(e.target.value)} />
//                         </div>
//                         {
//                             standard > 5
//                                 ?
//                                 <div>
//                                     <select name="firstLanguage" value={firstLanguage} onChange={(e) => setFirstLanguage(e.target.value)}>
//                                         <option value="">Select First Language</option>
//                                         <option value="hindi">Hindi</option>
//                                         <option value="urdu">Urdu</option>
//                                     </select>
//                                 </div>
//                                 :
//                                 <></>
//                         }

//                         <div>
//                             <label htmlFor="fees">Fees</label>
//                             <input type='number' name='fees' value={fees} onChange={(e) => setFees(e.target.value)} placeholder="Enter student's fees" />
//                         </div>
//                     </>
//                 )}
//                 {role === "teacher" && (
//                     <>
//                         <div>
//                             <label htmlFor="subject">Subject</label>
//                             <select name='subject' value={subject} onChange={(e) => setSubject(e.target.value)}>
//                                 <option value="">Select Subject</option>
//                                 <option value="maths">Maths</option>
//                                 <option value="physics">Physics</option>
//                                 <option value="biology">Biology</option>
//                                 <option value="hindi">Hindi</option>
//                                 <option value="urdu">Urdu</option>
//                                 <option value="english">English</option>
//                                 <option value="science">Science</option>
//                                 <option value="social">Social</option>
//                                 <option value="telugu">Telugu</option>
//                                 <option value="islamic">Islamic</option>
//                                 <option value="gk">General knowledge</option>
//                                 <option value="computer">Computer</option>
//                                 <option value="rhymes">Rhymes</option>
//                                 <option value="drawing">Drawing</option>
//                                 <option value="moralScience">Moral science</option>
//                             </select>
//                         </div>
//                         <div>
//                             <label>Class Teacher</label>
//                             <select name='classTeacher' value={classTeacher} onChange={(e) => setClassTeacher(e.target.value)}>
//                                 <option value="">Select Cass</option>
//                                 <option value="nursery">Nursery</option>
//                                 <option value="lkg">LKG</option>
//                                 <option value="ukg">UKG</option>
//                                 <option value="1">1</option>
//                                 <option value="2">2</option>
//                                 <option value="3">3</option>
//                                 <option value="4">4</option>
//                                 <option value="5">5</option>
//                                 <option value="6">6</option>
//                                 <option value="7">7</option>
//                                 <option value="8">8</option>
//                                 <option value="9">9</option>
//                                 <option value="10">10</option>
//                             </select>
//                         </div>
//                         <div>
//                             <label>Teacher Type</label>
//                             <select name="teacherType" value={teacherType} onChange={(e) => setTeacherType(e.target.value)}>
//                                 <option value="">Select Teacher type</option>
//                                 <option value="pre-primary">Pre Primary</option>
//                                 <option value="primary">Primary (1 to 5)</option>
//                                 <option value="higher">Higher (6 to 10)</option>
//                             </select>
//                         </div>
//                     </>
//                 )}
//                 {(role === "teacher" || role === "accountant") &&
//                     < div>
//                         <label htmlFor="salary">Salary:</label>
//                         <input type="number" name='salary' placeholder='Enter salary' value={salary} onChange={(e) => setSalary(e.target.value)} />
//                     </div>

//                 }
//                 <input type="submit" value="Send OTP" />
//             </form>
//         </div >
//     );
// };

// export default Register;



import axios from 'axios';
// import React, { useState, useContext } from 'react';
import React, { useState, useContext } from 'react';
import toast from 'react-hot-toast';
import { userContext } from '../App';
import { useNavigate } from 'react-router-dom'


const Register = () => {
    const { setUser, setIsAuthenticated } = useContext(userContext);
    const navigate = useNavigate()

    const [role, setRole] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [dob, setDob] = useState('')
    const [gender, setGender] = useState('')
    const [address, setAddress] = useState('');

    const [rollNo, setRollNo] = useState('');
    const [standard, setStandard] = useState('');
    const [admissionNumber, setAdmissionNumber] = useState('')
    const [fees, setFees] = useState('');
    const [firstLanguage, setFirstLanguage] = useState('')

    const [subject, setSubject] = useState('');
    const [classTeacher, setClassTeacher] = useState('');
    const [salary, setSalary] = useState('')
    const [teacherType, setTeacherType] = useState('')

    const [otp, setOtp] = useState('')
    const [otpSent, setOtpSent] = useState(false)
    // const [otpMatched, setOtpMatched] = useState(false)


    const sendOtp = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post("http://localhost:3000/sendotp", { role, name, email, password, phone, address, rollNo, standard, subject, classTeacher, fees, firstLanguage, salary, teacherType, dob, admissionNumber, gender }, { withCredentials: true });
            if (response.data.success) {
                setOtpSent(true)
                toast.success("OTP sent, hurry up!");
            }
            const userResponse = await axios.get('http://localhost:3000/auth/getuser', { withCredentials: true });
            setUser(userResponse.data.user);
            setIsAuthenticated(true);
        } catch (error) {
            const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
            toast.error(errorMessage);
        }
    };

    const verifyOTP = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post("http://localhost:3000/verifyotp", { email, otp }, { withCredentials: true })
            if (response.data.success) {
                // setOtpMatched(true)
                toast.success("OTP Verified")
                navigate("/")
            } else {
                // setOtpMatched(false)
                toast.error("OTP expired or invalid!")
            }
        } catch (error) {
            const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
            toast.error(errorMessage);
        }
    }

    return (
        <div className='main loginForm-container'>
            <form onSubmit={sendOtp} className='login-form'>
                <h1>Register a new user</h1>
                {!otpSent &&
                    <div>
                        <div className='input-field'>
                            <label htmlFor="role">Role</label>
                            <select name='role' id='role' value={role} onChange={(e) => setRole(e.target.value)}>
                                <option value="">Select role</option>
                                <option value="principal">Principal</option>
                                <option value="teacher">Teacher</option>
                                <option value="accountant">Accountant</option>
                                <option value="student">Student</option>
                            </select>
                        </div>
                        <div className='input-field'>
                            <label htmlFor="email">Email</label>
                            <input type="email" id='email' name='email' value={email} placeholder='Enter email' onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className='input-field'>
                            <label htmlFor="name">Name</label>
                            <input type="text" id='name' name='name' value={name} placeholder='Enter name' onChange={(e) => setName(e.target.value)} />
                        </div>
                        <div className='input-field'>
                            <label htmlFor="password">Password:</label>
                            <input type="password" id='password' name='password' value={password} placeholder='Enter password' onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <div className='gender-field'>
                            <label>Gender:</label>
                            <div className="gender-input">
                                <label htmlFor="male">Male:</label>
                                <input type="radio" name="gender" id="male" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} />
                            </div>
                            <div className="gender-input">
                                <label htmlFor="female">Female:</label>
                                <input type="radio" name="gender" id="female" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} />
                            </div>
                            <div className="gender-input">
                                <label htmlFor="other">Other:</label>
                                <input type="radio" name="gender" id="other" value="other" checked={gender === "other"} onChange={(e) => setGender(e.target.value)} />
                            </div>
                        </div>

                        <div className='input-field'>
                            <label htmlFor="phone">Phone:</label>
                            <input type="number" id='phone' name='phone' value={phone} placeholder='Enter phone' onChange={(e) => setPhone(e.target.value)} />
                        </div>
                        <div className='input-field'>
                            <label htmlFor="dob">Date of Birth:</label>
                            <input type="date" id="dob" name="dob" value={dob} onChange={(e) => setDob(e.target.value)} />
                        </div>
                        <div className='input-field'>
                            <label htmlFor="address">Address:</label>
                            <textarea id='address' name='address' value={address} placeholder='Enter address' onChange={(e) => setAddress(e.target.value)} />
                        </div>
                        {role === "student" && (
                            <>
                                <div className='input-field'>
                                    <label htmlFor="rollNo">Roll No</label>
                                    <input type="text" id='rollNo' name='rollNo' value={rollNo} placeholder='Enter roll number' onChange={(e) => setRollNo(e.target.value)} />
                                </div>

                                <div className='input-field'>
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
                                <div className='input-field'>
                                    <label htmlFor="admissionNumber">Admission Number:</label>
                                    <input type="number" name="admissionNumber" id="admissionNumber" value={admissionNumber} placeholder='Enter admission number' onChange={(e) => setAdmissionNumber(e.target.value)} />
                                </div>
                                {
                                    standard > 5
                                        ?
                                        <div className='input-field'>
                                            <select name="firstLanguage" value={firstLanguage} onChange={(e) => setFirstLanguage(e.target.value)}>
                                                <option value="">Select First Language</option>
                                                <option value="hindi">Hindi</option>
                                                <option value="urdu">Urdu</option>
                                            </select>
                                        </div>
                                        :
                                        <></>
                                }

                                <div className='input-field'>
                                    <label htmlFor="fees">Fees</label>
                                    <input type='number' name='fees' value={fees} onChange={(e) => setFees(e.target.value)} placeholder="Enter student's fees" />
                                </div>
                            </>
                        )}
                        {role === "teacher" && (
                            <>
                                <div className='input-field'>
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
                                <div className='input-field'>
                                    <label>Class Teacher</label>
                                    <select name='classTeacher' value={classTeacher} onChange={(e) => setClassTeacher(e.target.value)}>
                                        <option value="">Select Cass</option>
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
                                <div className='input-field'>
                                    <label>Teacher Type</label>
                                    <select name="teacherType" value={teacherType} onChange={(e) => setTeacherType(e.target.value)}>
                                        <option value="">Select Teacher type</option>
                                        <option value="pre-primary">Pre Primary</option>
                                        <option value="primary">Primary (1 to 5)</option>
                                        <option value="higher">Higher (6 to 10)</option>
                                    </select>
                                </div>
                            </>
                        )}
                        {(role === "teacher" || role === "accountant") &&
                            <div className='input-field'>
                                <label htmlFor="salary">Salary:</label>
                                <input type="number" name='salary' placeholder='Enter salary' value={salary} onChange={(e) => setSalary(e.target.value)} />
                            </div>

                        }
                    </div>
                }
                <input type="submit" value="Send OTP" />
            </form>
            <form onSubmit={verifyOTP}>
                {otpSent &&
                    <div className='input-field'>
                        <label htmlFor="otp">OTP:</label>
                        <input type="number" placeholder='Enter OTP' id='otp' name='otp' value={otp} onChange={(e) => setOtp(e.target.value)} />
                        <input type="submit" value="Verify OTP" />
                    </div>
                }
            </form>
        </div >
    );
};

export default Register;
