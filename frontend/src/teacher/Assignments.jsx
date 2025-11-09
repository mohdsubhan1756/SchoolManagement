import React, { useContext, useState } from 'react'
import '../stylesheets/content.css'
import axios from 'axios'
import toast from 'react-hot-toast'
import { userContext } from '../App'

const Assignments = () => {

    const { user } = useContext(userContext)

    const [title, setTitle] = useState('')
    const [assignmentTo, setAssignmentTo] = useState('')
    const [assignment, setAssignment] = useState('')
    const [submissionDate, setSubmissionDate] = useState('')
    const [subject, setSubject] = useState(user?.subject || '')

    const postAssignment = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post("http://localhost:3000/teacher/postassignment", { title, assignmentTo, assignment, submissionDate, subject }, { withCredentials: true })
            if (response.data.success) {
                toast.success(response.data.message)
            }
            setTitle('')
            setAssignment('')
            setSubject('')
            setSubmissionDate('')
            setAssignmentTo('')
        } catch (error) {
            const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
            toast.error(errorMessage);
        }
    }

    return (
        <div className='main'>
            <form onSubmit={postAssignment}>
                <h1>Post Assignment</h1>
                <label htmlFor="assignment">Class:</label>
                <select name="standard" value={assignmentTo} onChange={(e) => setAssignmentTo(e.target.value)}>
                    <option value="">Select Class</option>
                    <option value="nursery">Nursery</option>
                    <option value="lkg">LKG</option>
                    <option value="ukg">UKG</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>

                <label htmlFor="subject">Subject</label>
                <select name='subject' value={subject} onChange={(e) => setSubject(e.target.value)}>
                    <option value="">Select Subject</option>
                    <option value="maths">Maths</option>
                    <option value="physics">Physics</option>
                    <option value="biology">Biology</option>
                    <option value="hindi">Hindi</option>
                    <option value="urdu">Urdu</option>
                    <option value="english">English</option>
                    <option value="science">Science</option>
                    <option value="social">Social</option>
                    <option value="telugu">Telugu</option>
                    <option value="islamic">Islamic</option>
                    <option value="gk">General knowledge</option>
                    <option value="computer">Computer</option>
                    <option value="rhymes">Rhymes</option>
                    <option value="drawing">Drawing</option>
                    <option value="moralScience">Moral science</option>
                </select>

                <label htmlFor="title">Title:</label>
                <input type="text" id='title' name='title' placeholder="Enter assignment's title" value={title} onChange={(e) => setTitle(e.target.value)} />

                <label htmlFor="assignment">Assignment:</label>
                <textarea id='assignment' name='assignment' placeholder="Enter assignment" value={assignment} onChange={(e) => setAssignment(e.target.value)} />

                <label htmlFor="submissionDate">Submission Date:</label>
                <input type="date" id='submissionDate' name="submissionDate" value={submissionDate} onChange={(e) => setSubmissionDate(e.target.value)} />

                <input type="submit" value="Post Assignment" />
            </form>
        </div>
    )
}

export default Assignments
