import React, { useContext, useState } from 'react'
import '../stylesheets/content.css'
import axios from 'axios'
import toast from 'react-hot-toast'
import { userContext } from '../App'

const ClassAnnouncement = () => {

    const { user } = useContext(userContext)

    const [announcement, setAnnouncement] = useState('')

    const postAnnouncement = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post("http://localhost:3000/teacher/classannouncement", { announcement, announcementTo: user.classTeacher }, { withCredentials: true })
            if (response.data.success) {
                toast.success(response.data.message)
            }
            setAnnouncement('')
        } catch (error) {
            const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
            toast.error(errorMessage);
        }
    }

    return (
        <div className='main'>
            <form onSubmit={postAnnouncement}>
                <h1>Announce to class {user.classTeacher}</h1>
                <label htmlFor="announcement">Announcement:</label>
                <textarea id='announcement' name='announcement' placeholder="Make announcement" value={announcement} onChange={(e) => setAnnouncement(e.target.value)} />
                <input type="submit" value="Announce" />
            </form>
        </div>
    )
}

export default ClassAnnouncement
