import React from 'react'
import { Link } from 'react-router-dom'
import '../stylesheets/content.css'

const ManageClass = () => {
    return (
        <div className='main'>
            <ul>
                <li><Link to={'/update/student-attendance'}>Update Attendance</Link></li>
                <li><Link to={'/update/student-marks'}>Update Student's Marks</Link></li>
                <li><Link to={'/mymaderemarks'}>View and Delete Remarks</Link></li>
                <li><Link to={'/my-made-announcements'}>View and Delete Announcements</Link></li>
                <li><Link to={'/my-made-assignments'}>View and Delete Assignments</Link></li>
            </ul>
        </div>
    )
}

export default ManageClass