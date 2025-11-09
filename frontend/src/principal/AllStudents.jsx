import React from 'react'
import '../stylesheets/content.css'
import StudentsList from '../components/StudentsList'

const AllStudents = () => {
    return (
        <div className='main'>
            <StudentsList path="allstudents" />
        </div>
    )
}

export default AllStudents