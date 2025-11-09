// import React from "react";

// const ScheduleRow = ({ rowIndex, rowData, standards, subjectOptions, onChange }) => {
//     const handleTimeChange = (e, type) => {
//         const updatedTime = { [type]: e.target.value };
//         onChange(rowIndex, "time", updatedTime);
//     };

//     const handleStandardChange = (standardIndex, value) => {
//         onChange(rowIndex, standardIndex, value);
//     };

//     return (
//         <tr>
//             <td>
//                 <input
//                     type="time"
//                     value={rowData.time.start || ""}
//                     onChange={(e) => handleTimeChange(e, "start")}
//                 />{" "}
//                 to{" "}
//                 <input
//                     type="time"
//                     value={rowData.time.end || ""}
//                     onChange={(e) => handleTimeChange(e, "end")}
//                 />
//             </td>
//             {standards.map((standard, index) => {
//                 const subjects = subjectOptions[standard] || subjectOptions.Default;
//                 return (
//                     <td key={index}>
//                         <select
//                             value={rowData.schedule[index] || ""}
//                             onChange={(e) => handleStandardChange(index, e.target.value)}
//                         >
//                             <option value="">Select</option>
//                             {subjects.map((subject, idx) => (
//                                 <option key={idx} value={subject}>
//                                     {subject}
//                                 </option>
//                             ))}
//                         </select>
//                     </td>
//                 );
//             })}
//         </tr>
//     );
// };

// export default ScheduleRow;


import React from "react";

const ScheduleRow = ({ rowIndex, rowData, standards, subjectOptions, onChange }) => {
    const handleTimeChange = (e, type) => {
        const updatedTime = { [type]: e.target.value };
        onChange(rowIndex, "time", updatedTime);
    };

    const handleStandardChange = (standardIndex, value) => {
        onChange(rowIndex, standardIndex, value);
    };

    return (
        <tr>
            <td>
                <input
                    type="time"
                    value={rowData.time.start || ""}
                    onChange={(e) => handleTimeChange(e, "start")}
                />{" "}
                to{" "}
                <input
                    type="time"
                    value={rowData.time.end || ""}
                    onChange={(e) => handleTimeChange(e, "end")}
                />
            </td>
            {standards.map((standard, index) => {
                const subjects = subjectOptions[standard] || subjectOptions.Default;
                return (
                    <td key={index}>
                        <select
                            value={rowData.schedule[index] || ""}
                            onChange={(e) => handleStandardChange(index, e.target.value)}
                        >
                            <option value="">Select</option>
                            {subjects.map((subject, idx) => (
                                <option key={idx} value={subject}>
                                    {subject}
                                </option>
                            ))}
                        </select>
                    </td>
                );
            })}
        </tr>
    );
};

export default ScheduleRow;
