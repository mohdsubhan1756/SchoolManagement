import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import '../stylesheets/content.css'
import { userContext } from '../App'

const StudentViewAssignments = () => {
    const { user } = useContext(userContext)
    const [announcements, setAnnouncements] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchAnnouncement = async () => {
            try {
                const response = await axios.post(
                    `http://localhost:3000/student/getannouncements`,
                    { standard: user.standard },
                    { withCredentials: true }
                )

                setAnnouncements(response.data?.announcements || [])
            } catch (error) {
                const errorMessage = error.response?.data?.message || error.message;
                toast.error(`Error fetching announcements: ${errorMessage}`);
                setAnnouncements([]); // Fallback to an empty array
            } finally {
                setLoading(false);
            }
        }

        if (user?.standard) {
            fetchAnnouncement()
        } else {
            toast.error("User standard not found!")
            setLoading(false)
        }
    }, [user])

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' }
        return new Date(dateString).toLocaleDateString(undefined, options)
    }

    // console.log("Announcements", announcements)

    return (
        <div className='main'>
            {loading ? (
                <h1>Loading announcements...</h1>
            ) : announcements.length === 0 ? (
                <div>
                    <h1>No Announcements Found</h1>
                </div>
            ) : (
                <div>
                    {announcements.map((announcement, index) => (
                        <div key={index} className="announcement-card">
                            <h1>{announcement.announcementBy?.name || "Teacher Not Found"}</h1>
                            <h3>{announcement.announcement}</h3>
                            <h3>Announced on: {formatDate(announcement.createdAt)}</h3>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default StudentViewAssignments
