import React from 'react'
import { Link } from 'react-router-dom'
import '../stylesheets/content.css'

const ManageTeachers = () => {
    return (
        <div className='main'>
            <ul>
                <li><Link to={'/update-teacher'}>Update Teachers data</Link></li>
                <li><Link to={'/terminate-teacher'}>Terminate Teachers</Link></li>
            </ul>
        </div>
    )
}

export default ManageTeachers