import React, { useEffect, useMemo, useState } from 'react'
import '../stylesheets/content.css'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Link } from 'react-router-dom'
import * as XLSX from "xlsx";

const AllTeachers = () => {

    const [allTeachers, setAllTeachers] = useState([])
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllTeachers = async () => {
            try {
                setLoading(true)
                const response = await axios.get("http://localhost:3000/principal/allteachers", { withCredentials: true });
                setAllTeachers(response.data.allTeachers || []);
            } catch (error) {
                const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
                toast.error(errorMessage);
            } finally {
                setLoading(false);
            }
        }
        fetchAllTeachers()
    }, [])

    const filteredTeachersData = useMemo(() => {
        return allTeachers.map((teacher) => ({
            Name: teacher.name,
            Email: teacher.email,
            Phone: teacher.phone,
            Address: teacher.address,
            Subject: teacher.subject,
            class_teacher: teacher.classTeacher,
            Salary: teacher.salary
        }))
    }, [allTeachers])

    const downloadExcel = () => {
        if (filteredTeachersData.length === 0) {
            toast.error("No Teacher to download")
            return;
        }
        const ws = XLSX.utils.json_to_sheet(filteredTeachersData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Teachers");
        XLSX.writeFile(wb, "Teachers_data.xlsx")
    }

    if (loading) {
        return <div className='main'>Loading...</div>
    } else {
        console.log("All Teachers", allTeachers)
    }
    return (
        <div className='main'>
            <ul className='class-list'>
                {
                    allTeachers.map((teacher, index) => (
                        <Link key={index} to={`/profile/${teacher._id}`}>
                            <li>{teacher.name}</li>
                        </Link>
                    ))
                }
            </ul>
            <div className='download-button'>
                <button onClick={downloadExcel}>Download Teacher Data</button>
            </div>
        </div>
    )
}

export default AllTeachers