import axios from 'axios'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import '../stylesheets/content.css'

const ViewAnnouncements = () => {

    const [announcements, setAnnouncements] = useState([])

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/teacher/getannouncements`, { withCredentials: true })
                setAnnouncements(response.data.announcements)
            } catch (error) {
                const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
                toast.error(errorMessage)
            }
        }
        fetchAnnouncements()
    }, [])

    return (
        <div className='main'>
            {
                announcements.length === 0
                    ?
                    <div>
                        <h1>No Announcements found</h1>
                    </div>
                    :
                    <div>
                        {
                            announcements.map((announcement, index) => (
                                <div key={index}>
                                    <h1>By, {announcement.announcementBy?.name}</h1>
                                    <h3>{announcement.announcement}</h3>
                                </div>
                            ))
                        }
                    </div>
            }
        </div>
    )
}

export default ViewAnnouncements