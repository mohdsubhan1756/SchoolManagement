// import axios from 'axios'
// import React, { useContext, useState } from 'react'
// import toast from 'react-hot-toast'
// import { Link, useNavigate } from 'react-router-dom'
// import { FaBars, FaSchool } from "react-icons/fa6";
// import { CgProfile } from "react-icons/cg";
// import { IoSchool } from "react-icons/io5";
// import { IoMdMail } from "react-icons/io";
// import { IoLogInSharp } from "react-icons/io5";
// import { userContext } from '../App.jsx'
// import '../stylesheets/menu.css'

// const Menu = () => {
//     const { isAuthenticated, user, setIsAuthenticated, setUser } = useContext(userContext);
//     const navigate = useNavigate();
//     const [isMenuOpen, setIsMenuOpen] = useState(false);

//     const handleLogout = async () => {
//         try {
//             const response = await axios.get("http://localhost:3000/logout", { withCredentials: true });
//             toast.success(response.data.message);
//             setIsAuthenticated(false);
//             setUser(null);
//             navigate("/");
//         } catch (error) {
//             const errorMessage = error.response?.data?.message || error.message;
//             toast.error(errorMessage);
//         }
//     };

//     // Menu items grouped by roles
//     const roleBasedLinks = {
//         principal: [
//             { to: "/principal-dashboard", label: "Dashboard", icon: <FaSchool /> },
//             { to: "/principal-announce", label: "Make Announcements" },
//             { to: "/make-remark", label: "Make Remarks" },
//             { to: "/schedule", label: "Staff Schedule" },
//             { to: "/allstudents", label: "View All Students" },
//             { to: "/allteachers", label: "View All Teachers" },
//             { to: "/student-attendance", label: "Check Student's Attendance" },
//             { to: "/students-results", label: "Students Result" },
//             { to: "/school-phases", label: "School Phases" },
//             { to: "/manage-school", label: "Manage School" },
//             { to: "/students-fees", label: "Students Fees" },
//         ],
//         teacher: [
//             { to: "/teacher-dashboard", label: "Dashboard", icon: <FaSchool /> },
//             { to: "/sattendance", label: "Take Attendance" },
//             { to: "/upload-student-marks", label: "Upload Student Marks" },
//             { to: "/remarks", label: "Remarks" },
//             { to: "/assignments", label: "Assignments" },
//             { to: "/tviewannouncements", label: "View Announcements" },
//             { to: "/class-announcement", label: "Make Announcements" },
//             { to: "/manage-class", label: "Manage Class" },
//             { to: `/student-attendance/${user?.classTeacher}`, label: "View Class Attendance" },
//             { to: `/allstudents/${user?.classTeacher}`, label: "View Class Students" },
//             { to: `/students-results/${user?.classTeacher}`, label: "View Students Results" },
//         ],
//         student: [
//             { to: `/report/${user?._id}`, label: "Report" },
//             { to: `/attendance/${user?._id}`, label: "Attendance" },
//             { to: "/myremarks", label: "Remarks" },
//             { to: "/sviewannouncements", label: "View Announcements" },
//             { to: "/sviewassignments", label: "View Assignments" },
//             { to: "/my-fees", label: "My Fees" },
//         ],
//         accountant: [
//             { to: "/allstudents", label: "All Students" },
//             { to: "/allteachers", label: "All Teachers" },
//             { to: "/student-fees", label: "Manage Fees" },
//             { to: "/students-fees", label: "Check Fees" },
//             { to: "/accountant-manage-school", label: "Manage School" },
//         ],
//     };

//     // Common links
//     const commonLinks = isAuthenticated
//         ? [{ to: `/profile/${user?._id}`, label: "Profile", icon: <CgProfile /> }]
//         : [
//             { to: "/about", label: "About", icon: <IoSchool /> },
//             { to: "/contact", label: "Contact", icon: <IoMdMail /> },
//             { to: "/login", label: "Login", icon: <IoLogInSharp /> },
//         ];

//     const roleLinks = roleBasedLinks[user?.role] || [];

//     return (
//         <div>
//             {/* Hamburger Icon */}
//             <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//                 <FaBars />
//             </div>

//             {/* Sidebar Menu */}
//             <div className={`menu-container ${isMenuOpen ? "open" : ""}`}>
//                 <div className="menu-header">School Management</div>
//                 <menu>
//                     <ul>
//                         {roleLinks.map(({ to, label }, idx) => (
//                             <li key={idx}>
//                                 <Link to={to}>
//                                     <span>{label}</span>
//                                 </Link>
//                             </li>
//                         ))}
//                         {commonLinks.map(({ to, label }, idx) => (
//                             <li key={idx}>
//                                 <Link to={to}>
//                                     <span>{label}</span>
//                                 </Link>
//                             </li>
//                         ))}
//                         {isAuthenticated && (
//                             <li>
//                                 <button onClick={handleLogout}>Logout</button>
//                             </li>
//                         )}
//                     </ul>
//                 </menu>
//             </div>
//         </div>
//     );
// };

// export default Menu;


import axios from 'axios'
import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import { FaBars, FaSchool } from "react-icons/fa6";
import { FaTimes } from 'react-icons/fa';
import { CgProfile } from "react-icons/cg";
import { IoSchool } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import { IoLogInSharp } from "react-icons/io5";
import { userContext } from '../App.jsx'

const Menu = () => {
    const { isAuthenticated, user, setIsAuthenticated, setUser } = useContext(userContext);
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = async () => {
        try {
            const response = await axios.get("http://localhost:3000/logout", { withCredentials: true });
            toast.success(response.data.message);
            setIsAuthenticated(false);
            setUser(null);
            navigate("/");
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message;
            toast.error(errorMessage);
        }
    };

    // Menu items grouped by roles
    const roleBasedLinks = {
        principal: [
            { to: "/principal-dashboard", label: "Dashboard", icon: <FaSchool /> },
            { to: "/principal-announce", label: "Make Announcements" },
            { to: "/make-remark", label: "Make Remarks" },
            { to: "/schedule", label: "Staff Schedule" },
            { to: "/allstudents", label: "View All Students" },
            { to: "/allteachers", label: "View All Teachers" },
            { to: "/student-attendance", label: "Check Student's Attendance" },
            { to: "/students-results", label: "Students Result" },
            { to: "/school-phases", label: "School Phases" },
            { to: "/manage-school", label: "Manage School" },
            { to: "/students-fees", label: "Students Fees" },
        ],
        teacher: [
            { to: "/teacher-dashboard", label: "Dashboard", icon: <FaSchool /> },
            { to: "/sattendance", label: "Take Attendance" },
            { to: "/upload-student-marks", label: "Upload Student Marks" },
            { to: "/remarks", label: "Remarks" },
            { to: "/assignments", label: "Assignments" },
            { to: "/tviewannouncements", label: "View Announcements" },
            { to: "/class-announcement", label: "Make Announcements" },
            { to: "/manage-class", label: "Manage Class" },
            { to: `/student-attendance/${user?.classTeacher}`, label: "View Class Attendance" },
            { to: `/allstudents/${user?.classTeacher}`, label: "View Class Students" },
            { to: `/students-results/${user?.classTeacher}`, label: "View Students Results" },
        ],
        student: [
            { to: `/report/${user?._id}`, label: "Report" },
            { to: `/attendance/${user?._id}`, label: "Attendance" },
            { to: "/myremarks", label: "Remarks" },
            { to: "/sviewannouncements", label: "View Announcements" },
            { to: "/sviewassignments", label: "View Assignments" },
            { to: "/my-fees", label: "My Fees" },
        ],
        accountant: [
            { to: "/allstudents", label: "All Students" },
            { to: "/allteachers", label: "All Teachers" },
            { to: "/student-fees", label: "Manage Fees" },
            { to: "/students-fees", label: "Check Fees" },
            { to: "/accountant-manage-school", label: "Manage School" },
        ],
    };

    // Common links
    const commonLinks = isAuthenticated
        ? [{ to: `/profile/${user?._id}`, label: "Profile", icon: <CgProfile /> }]
        : [
            { to: "/about", label: "About", icon: <IoSchool /> },
            { to: "/contact", label: "Contact", icon: <IoMdMail /> },
            { to: "/login", label: "Login", icon: <IoLogInSharp /> },
        ];

    const roleLinks = roleBasedLinks[user?.role] || [];

    return (
        <div>
            {/* Hamburger/Close Icon */}
            <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <FaTimes /> : <FaBars />}
            </div>

            {/* Sidebar Menu */}
            <div className={`menu-container ${isMenuOpen ? "open" : ""}`}>
                <div className="menu-header">School Management</div>
                <menu>
                    <ul>
                        {roleLinks.map(({ to, label }, idx) => (
                            <li key={idx}>
                                <Link to={to}>
                                    <span>{label}</span>
                                </Link>
                            </li>
                        ))}
                        {commonLinks.map(({ to, label }, idx) => (
                            <li key={idx}>
                                <Link to={to}>
                                    <span>{label}</span>
                                </Link>
                            </li>
                        ))}
                        {isAuthenticated && (
                            // <li>
                            <button onClick={handleLogout} className='logout-btn'>Logout</button>
                            // </li>
                        )}
                    </ul>
                </menu>
            </div>
        </div>
    );
};

export default Menu;

