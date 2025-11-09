import React, { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const MakeRemarks = () => {

    const [standard, setStandard] = useState('')
    const [rollNo, setRollNo] = useState('')
    const [remark, setRemark] = useState('')

    const postRemark = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post("http://localhost:3000/teacher/postremark", { standard, rollNo, remark }, { withCredentials: true })
            if (response.data.success) {
                toast.success(response.data.message)
            }
            setRollNo('')
            setStandard('')
            setRemark('')
        } catch (error) {
            const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
            toast.error(errorMessage);
        }
    }

    return (
        <div className='main loginForm-container'>
            <form onSubmit={postRemark} className='login-form'>
                <h1 id='form-heading'>Remark a student 💬</h1>
                <div className="input-field">
                    <label htmlFor="remark">Class:</label>
                    <select name="standard" value={standard} onChange={(e) => setStandard(e.target.value)}>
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
                </div>
                <div className="input-field">
                    <label htmlFor="rollNo">Roll Number:</label>
                    <input type="number" name="rollNo" id="rollNo" placeholder='Enter roll Number' value={rollNo} onChange={(e) => setRollNo(e.target.value)} />
                </div>
                <div className="input-field">
                    <label htmlFor="remark">Remark:</label>
                    <textarea id='remark' name='remark' placeholder="Enter Remark" value={remark} onChange={(e) => setRemark(e.target.value)} />
                </div>
                <input type="submit" value="Post Remark" />
            </form>
        </div>
    )
}

export default MakeRemarks
