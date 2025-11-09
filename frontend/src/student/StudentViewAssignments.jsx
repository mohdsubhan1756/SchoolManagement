import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import '../stylesheets/content.css'
import { userContext } from '../App'

const StudentViewAssignments = () => {
    const { user } = useContext(userContext)
    const [assignments, setAssignments] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const response = await axios.post(
                    `http://localhost:3000/student/getassignments`,
                    { standard: user?.standard },
                    { withCredentials: true }
                )

                // Ensure assignments is always an array
                setAssignments(response.data?.assignments || [])
            } catch (error) {
                const errorMessage = error.response?.data?.message || error.message;
                toast.error(errorMessage);
                setAssignments([]); // Fallback to an empty array
            } finally {
                setLoading(false);
            }
        }

        if (user?.standard) {
            fetchAssignments()
        } else {
            toast.error("User standard not found!")
            setLoading(false)
        }
    }, [user])

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' }
        return new Date(dateString).toLocaleDateString(undefined, options)
    }

    return (
        <div className='main'>
            {loading ? (
                <h1>Loading assignments...</h1>
            ) : assignments.length === 0 ? (
                <div>
                    <h1>No Assignments Found</h1>
                </div>
            ) : (
                <div>
                    {assignments.map((assignment, index) => (
                        <div key={index} className="assignment-card">
                            <h2>By: {assignment.assignmentBy?.name || "Teacher Not Found"}</h2>
                            <h3>Subject: {assignment.subject}</h3>
                            <h3>Title: {assignment.title}</h3>
                            <p>Assignment: {assignment.assignment}</p>
                            <h5>Given on: {formatDate(assignment.createdAt)}</h5>
                            <p>
                                <strong>Submission Date:</strong> {formatDate(assignment.submissionDate)}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default StudentViewAssignments
