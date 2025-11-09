import axios from "axios";
import React, { useEffect, useState, useMemo, useContext } from "react";
import toast from "react-hot-toast";
import "../../stylesheets/content.css";
import { useParams, useNavigate, Link } from "react-router-dom";
import * as XLSX from "xlsx";
import { userContext } from "../../App";
import '../../stylesheets/class-students.css'

const Class = ({ type }) => {
    const { user } = useContext(userContext);
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hoveredRow, setHoveredRow] = useState(null);
    const { clas } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStudents = async () => {
            setLoading(true);
            try {
                const response = await axios.post(
                    "http://localhost:3000/principal/getstudents",
                    { clas },
                    { withCredentials: true }
                );
                setStudents(response.data.students || []);
            } catch (error) {
                const errorMessage =
                    error.response?.data?.message || error.message;
                toast.error(errorMessage);
            } finally {
                setLoading(false);
            }
        };
        fetchStudents();
    }, [clas]);

    const filteredStudents = useMemo(() => {
        return students.map((student) => ({
            Name: student.name,
            Email: student.email,
            Phone: student.phone,
            Address: student.address,
            Class: student.standard,
            Roll_Number: student.rollNo,
        }));
    }, [students]);

    const downloadExcel = () => {
        if (filteredStudents.length === 0) {
            toast.error("No students to download.");
            return;
        }

        const ws = XLSX.utils.json_to_sheet(filteredStudents);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Students");
        XLSX.writeFile(wb, `students_${clas}.xlsx`);
    };

    if (loading) {
        return <h1>Loading...</h1>;
    }

    return (
        <div className="main">
            {user.role === "teacher" && user.classTeacher !== clas ? (
                <h1>Cannot Access</h1>
            ) : (
                <>
                    {students.length > 0 ? (
                        <table className="students-table">
                            <thead>
                                <tr>
                                    <th>Roll Number</th>
                                    <th>Name</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((student, index) => (
                                    <React.Fragment key={index}>
                                        {hoveredRow === index ? (
                                            <tr
                                                className="hover-row"
                                                onMouseLeave={() =>
                                                    setHoveredRow(null)
                                                }
                                            >
                                                <td
                                                    colSpan={2}
                                                    style={{
                                                        textAlign: "center",
                                                        backgroundColor:
                                                            "#2f3d7e",
                                                        transitionDuration:
                                                            "0.5s",
                                                    }}
                                                >
                                                    <Link
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            navigate(
                                                                type ===
                                                                    "profile"
                                                                    ? `/profile/${student._id}`
                                                                    : type ===
                                                                        "result"
                                                                        ? `/report/${student._id}`
                                                                        : type ===
                                                                            "attendance"
                                                                            ? `/attendance/${student._id}`
                                                                            : type === "fees" ? `/fees/${student._id}` : ""
                                                            );
                                                        }}
                                                        style={{
                                                            textDecoration:
                                                                "none",
                                                            fontWeight: "bold",
                                                            color: "black",
                                                        }}
                                                    >
                                                        {type === "profile"
                                                            ? "View Profile"
                                                            : type === "result"
                                                                ? "View Result"
                                                                : type ===
                                                                    "attendance"
                                                                    ? "View Attendance"
                                                                    : type === "fees" ? "View Fees" : ""}
                                                    </Link>
                                                </td>
                                            </tr>
                                        ) : (
                                            <tr
                                                onMouseEnter={() =>
                                                    setHoveredRow(index)
                                                }
                                            >
                                                <td>{student.rollNo}</td>
                                                <td>{student.name}</td>
                                            </tr>
                                        )}
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </table>

                    ) : (
                        <h1>No Students Found</h1>
                    )}
                    {type === "profile" && students.length > 0 && (
                        <div className="download-button">
                            <button onClick={downloadExcel}>Download Students Data</button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Class;
