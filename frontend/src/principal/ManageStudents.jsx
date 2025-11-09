import React from 'react'
import { Link } from 'react-router-dom'
import '../stylesheets/content.css'

const ManageStudents = () => {
    return (
        <div className='main'>
            <ul>
                <li><Link to={'/update-student'}>Update Student data</Link></li>
                <li><Link to={'/terminate-student'}>Terminate Student</Link></li>
                <li><Link to={'/update/student-attendance'}>Update Attendance</Link></li>
                <li><Link to={'/update/student-marks'}>Update Marks</Link></li>
            </ul>
        </div>
    )
}

export default ManageStudents