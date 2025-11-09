import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../stylesheets/content.css';

const ClassesList = () => {

    const classList = [
        "Nursery", "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",
    ];

    const location = useLocation()
    const currentPath = location.pathname

    return (
        <ul className="class-list main">
            <h1>Select a Class</h1>
            {classList.map((cls, index) => (
                <Link to={`${currentPath}/${cls.toLowerCase()}`} key={index}>
                    <li>Class {cls}</li>
                </Link>
            ))}
        </ul>
    );
};

export default ClassesList;
