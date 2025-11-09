import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import '../stylesheets/content.css';
import '../stylesheets/profile.css';

const Profile = () => {
    const [profile, setProfile] = useState({});
    const [loading, setLoading] = useState(true);

    const { id } = useParams();

    useEffect(() => {
        const getProfile = async () => {
            try {
                setLoading(true);
                const response = await axios.post(
                    `http://localhost:3000/getprofile`,
                    { id },
                    { withCredentials: true }
                );
                setProfile(response.data?.profile || {});
            } catch (error) {
                const errorMessage =
                    error.response && error.response.data
                        ? error.response.data.message
                        : error.message;
                toast.error(errorMessage);
            } finally {
                setLoading(false);
            }
        };
        getProfile();
    }, [id]);

    if (loading) {
        return (
            <div className="loading-container main">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="profile-container main">
            <div className="profile-card">
                <h1 className="profile-name">{profile.name}</h1>
                <h2 className="profile-email"><span style={{ color: "#2f3d7e" }}>Email: </span>{profile.email}</h2>
                <h2 className="profile-phone"><span style={{ color: "#2f3d7e" }}>Phone: </span>{profile.phone}</h2>
                <h2 className="profile-address"><span style={{ color: "#2f3d7e" }}>Address: </span>{profile.address}</h2>
                {profile.role === "student" ? (
                    <>
                        <h2 className="profile-rollno">Roll Number: {profile.rollNo}</h2>
                        <h2 className="profile-standard">Class: {profile.standard}</h2>
                        {profile.standard >= 6 && (
                            <h2 className="profile-firstlanguage">First Language: {profile.firstLanguage}</h2>
                        )}
                    </>
                ) : profile.role === "teacher" ? (
                    <>
                        <h3 className="profile-teacherId"><span style={{ color: "#2f3d7e" }}>Teacher ID:</span> {profile.teacherId || "No teacher ID"} </h3>
                        <h2 className="profile-subject"><span style={{ color: "#2f3d7e" }}>Subject:</span> {profile.subject}</h2>
                        <h2 className="profile-classTeacher"><span style={{ color: "#2f3d7e" }}>Class Teacher: </span>{profile.classTeacher}</h2>
                        <h2 className="profile-salary"><span style={{ color: "#2f3d7e" }}>Salary: </span>{profile.salary}</h2>
                    </>
                ) : null}
            </div>
        </div >
    );
};

export default Profile;
