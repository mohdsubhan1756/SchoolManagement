import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { userContext } from '../App';
import '../stylesheets/login.css'

const Login = () => {
    const { setUser, setIsAuthenticated } = useContext(userContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:3000/login', { email, password }, { withCredentials: true });
            toast.success(response.data.message);
            const userResponse = await axios.get('http://localhost:3000/auth/getuser', { withCredentials: true });
            setUser(userResponse.data.user);
            setIsAuthenticated(true);

            if (userResponse.data.user.role === "principal") {
                navigate("/principal-dashboard");
            } else if (userResponse.data.user.role === "teacher") {
                navigate("/teacher-dashboard");
            } else if (userResponse.data.user.role === "accountant") {
                navigate("/accountant-dashboard");
            } else {
                navigate("/student-dashboard");
            }
        } catch (error) {
            const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
            toast.error(errorMessage);
        }
    };

    return (
        <div className='main loginForm-container'>
            <form onSubmit={handleLogin} className='login-form'>
                <h1>Login to Your Account</h1>
                <div className='input-field'>
                    <label htmlFor="email">Email</label>
                    <input type="email" id='email' name='email' value={email} placeholder='Enter email' onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className='input-field'>
                    <label htmlFor="password">Password</label>
                    <input type="password" id='password' name='password' value={password} placeholder='Enter password' onChange={(e) => setPassword(e.target.value)} />
                </div>
                <input type="submit" value="Login" />
            </form>
        </div>
    );
};

export default Login;
