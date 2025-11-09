import React, { useEffect, useState } from 'react';
import '../stylesheets/content.css';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FaTrash } from 'react-icons/fa';

const MyMadeRemarks = () => {
    const [remarks, setRemarks] = useState([]);
    const [remarksTo, setRemarksTo] = useState([]);
    const [remarkDates, setRemarkDates] = useState([]);
    const [remarksId, setRemarksId] = useState([])

    const fetchMyRemarks = async () => {
        try {
            const response = await axios.get("http://localhost:3000/teacher/mymaderemarks", { withCredentials: true });
            setRemarks(response.data.remarks);
            setRemarksTo(response.data.remarksTo);
            setRemarkDates(response.data.remarksDates);
            setRemarksId(response.data.remarksId)
        } catch (error) {
            const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
            toast.error(errorMessage);
        }
    };

    const handleDelete = async (remarkId) => {
        try {
            await axios.delete(`http://localhost:3000/teacher/deleteremark/${remarkId}`, { withCredentials: true });
            toast.success("Remark deleted successfully");
            fetchMyRemarks(); // Refresh remarks list
        } catch (error) {
            toast.error(error.response?.data.message || error.message);
        }
    };

    useEffect(() => {
        fetchMyRemarks();
    }, []);

    // if (remarks) {
    //     console.log("Remarks", remarks)
    // }

    // if (remarksTo) {
    //     console.log("REmarks to", remarksTo)
    // }

    // if (remarkDates) {
    //     console.log("Remark dates", remarkDates)
    // }

    // if (remarksId) {
    //     console.log("Remarks Ids", remarksId)
    // }


    return (
        <div className='main'>
            {remarks.length !== 0 && remarksTo.length !== 0 && remarkDates.length !== 0 ? (
                <table border="2px solid black">
                    <thead>
                        <tr>
                            <th>Sno</th>
                            <th>Remark to</th>
                            <th>Remark</th>
                            <th>Date</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {remarks.map((remark, index) => (
                            <tr key={index} >
                                <td>{index + 1}</td>
                                <td>{remarksTo[index]?.name || 'N/A'}</td>
                                <td>{remark}</td>
                                <td>{new Date(remarkDates[index]).toLocaleDateString()}</td>
                                <td>
                                    <FaTrash onClick={() => handleDelete(remarksId[index])} style={{ cursor: 'pointer' }} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <h1>No remarks made</h1>
            )
            }
        </div >
    );
};

export default MyMadeRemarks;


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import { FaEdit, FaTrash } from 'react-icons/fa';
// import '../stylesheets/content.css';

// const MyMadeRemarks = () => {
//     const [remarks, setRemarks] = useState([]);
//     const [remarksTo, setRemarksTo] = useState([]);
//     const [remarkDates, setRemarkDates] = useState([]);

//     const fetchMyRemarks = async () => {
//         try {
//             const response = await axios.get("http://localhost:3000/teacher/mymaderemarks", { withCredentials: true });
//             setRemarks(response.data.remarks);
//             setRemarksTo(response.data.remarksTo);
//             setRemarkDates(response.data.remarksDates);
//         } catch (error) {
//             toast.error(error.response?.data.message || error.message);
//         }
//     };

//     const handleDelete = async (remarkId) => {
//         try {
//             await axios.delete(`http://localhost:3000/teacher/deleteremark/${remarkId}`, { withCredentials: true });
//             toast.success("Remark deleted successfully");
//             fetchMyRemarks(); // Refresh remarks list
//         } catch (error) {
//             toast.error(error.response?.data.message || error.message);
//         }
//     };

//     const handleUpdate = async (remarkId) => {
//         // Open a form or modal to edit the remark
//         console.log('Update remark', remarkId);
//     };

//     useEffect(() => {
//         fetchMyRemarks();
//     }, []);

//     return (
//         <div className="main">
//             {remarks.length !== 0 ? (
//                 <table border="2px solid black">
//                     <thead>
//                         <tr>
//                             <th>Sno</th>
//                             <th>Remark to</th>
//                             <th>Remark</th>
//                             <th>Date</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {remarks.map((remark, index) => (
//                             <tr key={index}>
//                                 <td>{index + 1}</td>
//                                 <td>{remarksTo[index]}</td>
//                                 <td>{remark}</td>
//                                 <td>{remarkDates[index]}</td>
//                                 <td>
//                                     <FaEdit onClick={() => handleUpdate(remark._id)} style={{ cursor: 'pointer', marginRight: '10px' }} />
//                                     <FaTrash onClick={() => handleDelete(remark._id)} style={{ cursor: 'pointer' }} />
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             ) : (
//                 <h1>No remarks made</h1>
//             )}
//         </div>
//     );
// };

// export default MyMadeRemarks;
