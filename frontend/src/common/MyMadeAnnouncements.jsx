// import axios from 'axios';
// import React, { useState, useEffect } from 'react';
// import toast from 'react-hot-toast';
// import '../stylesheets/content.css';

// const MyMadeAnnouncements = () => {
//     const [announcements, setAnnouncements] = useState([]);
//     const [announcementTos, setAnnouncementTos] = useState([]);
//     const [announcementDates, setAnnouncementDates] = useState([]);

//     const fetchMyAnnouncements = async () => {
//         try {
//             const response = await axios.get("http://localhost:3000/principal/principalmadeannouncements", { withCredentials: true });
//             setAnnouncements(response.data.announcements);
//             setAnnouncementTos(response.data.announcementTos);
//             setAnnouncementDates(response.data.announcementDates);
//         } catch (error) {
//             const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
//             toast.error(errorMessage);
//         }
//     };

//     useEffect(() => {
//         fetchMyAnnouncements();
//     }, []);

//     return (
//         <div className="main">
//             {
//                 announcements.length !== 0 && announcementTos.length !== 0 && announcementDates.length !== 0 ?
//                     <table border="2px solid black">
//                         <thead>
//                             <tr>
//                                 <th>Sno</th>
//                                 <th>Announcement To</th>
//                                 <th>Announcement</th>
//                                 <th>Date</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {
//                                 announcements.map((announcement, index) => (
//                                     <tr key={index}>
//                                         <td>{index + 1}</td>
//                                         <td>{announcementTos[index]}</td>
//                                         <td>{announcement}</td>
//                                         <td>{new Date(announcementDates[index]).toLocaleDateString()}</td>
//                                     </tr>
//                                 ))
//                             }
//                         </tbody>
//                     </table> :
//                     <h1>No announcements made</h1>
//             }
//         </div>
//     );
// };

// export default MyMadeAnnouncements;


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FaTrash } from 'react-icons/fa';
import '../stylesheets/content.css';

const MyMadeAnnouncements = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [announcementTos, setAnnouncementTos] = useState([]);
    const [announcementDates, setAnnouncementDates] = useState([]);
    const [announcementIds, setAnnouncementIds] = useState([])

    const fetchMyAnnouncements = async () => {
        try {
            const response = await axios.get("http://localhost:3000/principal/principalmadeannouncements", { withCredentials: true });
            setAnnouncements(response.data.announcements);
            setAnnouncementTos(response.data.announcementTos);
            setAnnouncementDates(response.data.announcementDates);
            setAnnouncementIds(response.data.announcementIds)
        } catch (error) {
            toast.error(error.response?.data.message || error.message);
        }
    };

    const handleDelete = async (announcementId) => {
        try {
            await axios.delete(`http://localhost:3000/principal/deleteannouncement/${announcementId}`, { withCredentials: true });
            toast.success("Announcement deleted successfully");
            fetchMyAnnouncements();
        } catch (error) {
            toast.error(error.response?.data.message || error.message);
        }
    };

    useEffect(() => {
        fetchMyAnnouncements();
    }, []);

    return (
        <div className="main">
            {announcements.length !== 0 ? (
                <table border="2px solid black">
                    <thead>
                        <tr>
                            <th>Sno</th>
                            <th>Announcement to</th>
                            <th>Announcement</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {announcements.map((announcement, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{announcementTos[index]}</td>
                                <td>{announcement}</td>
                                <td>{announcementDates[index]}</td>
                                <td>
                                    {/* <FaEdit onClick={() => handleUpdate(announcement._id)} style={{ cursor: 'pointer', marginRight: '10px' }} /> */}
                                    <FaTrash onClick={() => handleDelete(announcementIds[index])} style={{ cursor: 'pointer' }} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <h1>No announcements made</h1>
            )}
        </div>
    );
};

export default MyMadeAnnouncements;
