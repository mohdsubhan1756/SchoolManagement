import axios from 'axios';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

const PrincipalAnnounce = () => {
    const [announcementTo, setAnnouncementTo] = useState('');
    const [announcement, setAnnouncement] = useState('');

    const makeAnnouncement = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                "http://localhost:3000/principal/announcement",
                { announcementTo, announcement },
                { withCredentials: true }
            );
            toast.success(response.data.message);
            setAnnouncementTo('');
            setAnnouncement('');
        } catch (error) {
            const errorMessage =
                error.response && error.response.data
                    ? error.response.data.message
                    : error.message;
            toast.error(errorMessage);
        }
    };

    return (
        <div className="main loginForm-container">
            <form onSubmit={makeAnnouncement} className='login-form'>
                <h1 id='form-heading'>Make an announcement 📢!</h1>
                <div className='input-field'>
                    <label htmlFor="announcementTo">Announcement for:</label>
                    <select
                        name="announcementTo"
                        value={announcementTo}
                        onChange={(e) => setAnnouncementTo(e.target.value)}
                    >
                        <option value="">Announce to</option>
                        <option value="students">Students</option>
                        <option value="teachers">Teachers</option>
                        <option value="both">Students and Teachers</option>
                    </select>
                </div>
                <div className='input-field'>
                    <label htmlFor="announcement">Write Announcement:</label>
                    <textarea
                        name="announcement"
                        value={announcement}
                        onChange={(e) => setAnnouncement(e.target.value)}
                        placeholder="Write announcement here..."
                    />
                </div>
                <input type="submit" value="Announce" />
            </form>
        </div>
    );
};

export default PrincipalAnnounce;
