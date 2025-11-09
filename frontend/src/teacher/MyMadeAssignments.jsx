// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import '../stylesheets/content.css';

// const MyMadeAssignments = () => {
//     const [assignments, setAssignments] = useState([]);
//     const [assignmentTos, setAssignmentTos] = useState([]);
//     const [assignmentDates, setAssignmentDates] = useState([]);
//     const [subjects, setSubjects] = useState([]);
//     const [titles, setTitles] = useState([]);

//     const fetchMyAssignments = async () => {
//         try {
//             const response = await axios.get("http://localhost:3000/teacher/mymadeassignments", { withCredentials: true });
//             setAssignments(response.data.assignments);
//             setAssignmentTos(response.data.assignmentTos);
//             setAssignmentDates(response.data.assignmentDates);
//             setSubjects(response.data.subjects);
//             setTitles(response.data.titles);
//         } catch (error) {
//             const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
//             toast.error(errorMessage);
//         }
//     };

//     useEffect(() => {
//         fetchMyAssignments();
//     }, []);

//     return (
//         <div className="main">
//             {
//                 assignments.length !== 0 && assignmentTos.length !== 0 && assignmentDates.length !== 0 ?
//                     <table border="2px solid black">
//                         <thead>
//                             <tr>
//                                 <th>Sno</th>
//                                 <th>Class</th>
//                                 <th>Subject</th>
//                                 <th>Title</th>
//                                 <th>Assignment</th>
//                                 <th>Submission Date</th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             {
//                                 assignments.map((assignment, index) => (
//                                     <tr key={index}>
//                                         <td>{index + 1}</td>
//                                         <td>{assignmentTos[index]}</td>
//                                         <td>{subjects[index]}</td>
//                                         <td>{titles[index]}</td>
//                                         <td>{assignment}</td>
//                                         <td>{new Date(assignmentDates[index]).toLocaleDateString()}</td>
//                                     </tr>
//                                 ))
//                             }
//                         </tbody>
//                     </table> :
//                     <h1>No assignments made</h1>
//             }
//         </div>
//     );
// };

// export default MyMadeAssignments;


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash } from 'react-icons/fa'; // For edit and delete icons
import '../stylesheets/content.css';

const MyMadeAssignments = () => {
    const [assignments, setAssignments] = useState([]);
    const [assignmentTos, setAssignmentTos] = useState([]);
    const [assignmentDates, setAssignmentDates] = useState([]);
    const [assignmentIds, setAssignmentIds] = useState([])

    const [subjects, setSubjects] = useState([]);
    const [titles, setTitles] = useState([]);

    const fetchMyAssignments = async () => {
        try {
            const response = await axios.get("http://localhost:3000/teacher/mymadeassignments", { withCredentials: true });
            setAssignments(response.data.assignments);
            setAssignmentTos(response.data.assignmentTos);
            setAssignmentDates(response.data.assignmentDates);
            setAssignmentIds(response.data.assignmentIds)
            setSubjects(response.data.subjects);
            setTitles(response.data.titles);
        } catch (error) {
            toast.error(error.response?.data.message || error.message);
        }
    };

    const handleDelete = async (assignmentId) => {
        try {
            if (!assignmentId) {
                throw new Error("Assignment ID is required");
            }
            await axios.delete(`http://localhost:3000/teacher/deleteassignment/${assignmentId}`, { withCredentials: true });
            toast.success("Assignment deleted successfully");
            fetchMyAssignments(); // Refresh assignments list
        } catch (error) {
            toast.error(error.response?.data.message || error.message);
        }
    };

    useEffect(() => {
        fetchMyAssignments();
    }, []);

    return (
        <div className="main">
            {assignments.length !== 0 ? (
                <table border="2px solid black">
                    <thead>
                        <tr>
                            <th>Sno</th>
                            <th>Class</th>
                            <th>Subject</th>
                            <th>Title</th>
                            <th>Assignment</th>
                            <th>Submission Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {assignments.map((assignment, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{assignmentTos[index]}</td>
                                <td>{subjects[index]}</td>
                                <td>{titles[index]}</td>
                                <td>{assignment}</td>
                                <td>{new Date(assignmentDates[index]).toLocaleDateString()}</td>
                                <td>
                                    {/* <FaEdit onClick={() => handleUpdate(assignment._id)} style={{ cursor: 'pointer', marginRight: '10px' }} /> */}
                                    <FaTrash onClick={() => handleDelete(assignmentIds[index])} style={{ cursor: 'pointer' }} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <h1>No assignments made</h1>
            )}
        </div>
    );
};

export default MyMadeAssignments;
