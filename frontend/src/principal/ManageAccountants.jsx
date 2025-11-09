import React from 'react'
import { Link } from 'react-router-dom'
import '../stylesheets/content.css'

const ManageAccountants = () => {
    return (
        <div className='main'>
            <ul>
                <li><Link to={'/update-accountant'}>Update Accountant data</Link></li>
                <li><Link to={'/terminate-accountant'}>Terminate Accountant</Link></li>
            </ul>
        </div>
    )
}

export default ManageAccountants