import React from 'react'
import { Link } from 'react-router-dom'
import '../stylesheets/phase-list.css'

const SchoolPhases = () => {
    return (
        <div className='main phase-list-container'>
            <div>
                <h1>Manage School Phases</h1>
                <ul className='phase-list'>
                    <l1 className='phase-item'><Link to={'/result-phase'}>Manag Results status</Link></l1>
                    <l1 className='phase-item'><Link to={'/exam-phase'}>Manage Exam Phase</Link></l1>
                </ul>
            </div>
        </div>
    )
}

export default SchoolPhases