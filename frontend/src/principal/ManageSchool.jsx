import React from 'react'
import '../stylesheets/content.css'
import { Link } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const ManageSchool = () => {

    const startNewAcademicYear = async () => {
        try {
            const response = await axios.get("http://localhost:3000/principal/startnextacademicyear", { withCredentials: true })
            if (response.data.success) {
                toast.success("Next academic year started!");
            } else {
                toast.error("Next academic year cannot be started!")
            }
        } catch (error) {
            const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
            toast.error(errorMessage);
        }
    }

    return (
        <div className='main'>
            <ul>
                <li><Link to={'/manage-students'}>Manage Students</Link></li>
                <li><Link to={'/manage-teachers'}>Manage Teachers</Link></li>
                <li><Link to={'/manage-accountant'}>Manage Accountant</Link></li>
                <li><Link to={'/mymaderemarks'}>View or Delete Remarks</Link></li>
                <li><Link to={'/my-made-announcements'}>View or Delete Announcements</Link></li>

                {/* <li><Link to={'/manage-academic-year'}>Manage Academic year</Link></li> */}
                <button onClick={startNewAcademicYear}>Start next Academic Year</button>
            </ul>

        </div>
    )
}

export default ManageSchool