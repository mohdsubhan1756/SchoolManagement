import axios from 'axios';
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const ExamPhase = ({ type }) => {
    const examTypes = [
        "FA1", "FA2", "SA1", "FA3", "FA4", "Pre1", "Pre2", "SA2",
        "UT1", "UT2", "UT3", "UT4", "TERM1", "TERM2", "TERM3", "TERM4"
    ];

    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedExams, setSelectedExams] = useState([]);
    const [availableExams, setAvailableExams] = useState(examTypes);

    const classGroups = {
        "Pre-Primary": ["nursery", "lkg", "ukg"],
        "Primary": ["1", "2", "3", "4", "5"],
        "Higher": ["6", "7", "8", "9", "10"],
    };

    const handleClassSelection = (e) => {
        const { value, checked } = e.target;
        setSelectedClasses((prev) =>
            checked ? [...prev, value] : prev.filter((cls) => cls !== value)
        );
    };

    const handleExamSelection = (e) => {
        const { value, checked } = e.target;
        setSelectedExams((prev) =>
            checked ? [...prev, value] : prev.filter((exam) => exam !== value)
        );
    };

    const handleGroupSelection = (group) => {
        const groupClasses = classGroups[group];
        setSelectedClasses((prev) => {
            const isGroupSelected = groupClasses.every((cls) => prev.includes(cls));
            if (isGroupSelected) {
                return prev.filter((cls) => !groupClasses.includes(cls));
            }
            return [...new Set([...prev, ...groupClasses])];
        });
    };

    useEffect(() => {
        if (selectedClasses.some(cls => ['nursery', 'lkg', 'ukg'].includes(cls))) {
            setAvailableExams(examTypes.filter(exam =>
                ['TERM1', 'TERM2', 'TERM3', 'TERM4', 'UT1', 'UT2', 'UT3', 'UT4'].includes(exam)
            ));
        } else if (selectedClasses.some(cls => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].includes(cls))) {
            setAvailableExams(examTypes.filter(exam =>
                ['FA1', 'FA2', 'FA3', 'FA4', 'SA1', 'SA2', 'Pre1', 'Pre2'].includes(exam)
            ));
        } else {
            setAvailableExams(examTypes);
        }
    }, [selectedClasses]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedClasses.length || !selectedExams.length) {
            toast.error("Please select at least one class and one exam.");
            return;
        }
        try {
            if (type === "exam") {
                const response = await axios.post("http://localhost:3000/principal/startexamphase", { selectedClasses, selectedExams }, { withCredentials: true });
                toast.success(response.data.message);
            } else if (type === "result") {
                const response = await axios.post("http://localhost:3000/principal/declareresult", { selectedClasses, selectedExams }, { withCredentials: true });
                toast.success(response.data.message);
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || "An error occurred while declaring results.";
            toast.error(errorMessage);
        }
    };

    const classList = [
        "Nursery", "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",
    ];

    return (
        <div className="main">
            <form onSubmit={handleSubmit}>
                <h1>{type === "result" ? "Declare Results" : type === "exam" ? "Start exam Phase" : ""}</h1>

                <h3>Classes</h3>
                {classList.map((cls) => (
                    <div key={cls}>
                        <label htmlFor={cls.toLowerCase()}>{cls}</label>
                        <input
                            type="checkbox"
                            value={cls.toLowerCase()}
                            id={cls.toLowerCase()}
                            checked={selectedClasses.includes(cls.toLowerCase())}
                            onChange={handleClassSelection}
                        />
                    </div>
                ))}

                {Object.entries(classGroups).map(([group, members]) => (
                    <div key={group}>
                        <label htmlFor={group.toLowerCase()}>{`${group} (${members.join(", ")})`}</label>
                        <input
                            type="checkbox"
                            id={group.toLowerCase()}
                            onChange={() => handleGroupSelection(group)}
                            checked={members.every((cls) => selectedClasses.includes(cls))}
                        />
                    </div>
                ))}

                <h3>Exams</h3>
                {availableExams.map((exam) => (
                    <div key={exam}>
                        <label htmlFor={exam.toLowerCase()}>{exam}</label>
                        <input
                            type="checkbox"
                            value={exam.toLowerCase()}
                            id={exam.toLowerCase()}
                            checked={selectedExams.includes(exam.toLowerCase())}
                            onChange={handleExamSelection}
                        />
                    </div>
                ))}

                <button type="submit">Declare Result</button>
            </form>
        </div>
    );
};

export default ExamPhase;
