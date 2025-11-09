const MarksRow = ({ marks, examType, subject }) => {
    // console.log("marks are", marks);

    // Check if the subject is "Urdu" or "Hindi", then access marks[firstLanguage]
    const subjectMarks = (subject === "urdu" || subject === "hindi")
        ? marks?.firstLanguage
        : marks?.[subject.toLowerCase()];

    return (
        <tr>
            <td>{subject}</td>
            {
                examType.includes("ut") ? (
                    <>
                        <td>{subjectMarks?.[0]}</td>
                        <td>{subjectMarks?.[1]}</td>
                        <td>{(subjectMarks?.[0] || 0) + (subjectMarks?.[1] || 0)}</td>
                    </>
                ) : examType.includes("term") ? (
                    <>
                        <td>{subjectMarks?.[0]}</td>
                    </>
                ) : examType.includes("fa") ? (
                    <>
                        <td>{subjectMarks?.[0]}</td>
                        <td>{subjectMarks?.[1]}</td>
                        <td>{subjectMarks?.[2]}</td>
                        <td>{subjectMarks?.[3]}</td>
                        <td>{subjectMarks?.[4]}</td>
                        <td>{(subjectMarks?.[0] || 0) + (subjectMarks?.[1] || 0) + (subjectMarks?.[2] || 0) + (subjectMarks?.[3] || 0) + (subjectMarks?.[4] || 0)}</td>
                        <td>Grade</td>
                    </>
                ) : (
                    <>
                        <td>{subjectMarks?.[0]}</td>
                        <td>Fas Marks</td>
                        <td>Total 100</td>
                        <td>Grade</td>
                    </>
                )
            }
        </tr>
    );
};

export default MarksRow;
