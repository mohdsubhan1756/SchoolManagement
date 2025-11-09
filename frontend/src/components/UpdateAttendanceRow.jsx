// import React from 'react';

// const UpdateAttendanceRow = ({ month, monthIndex, attendanceData, updateAttendance }) => {
//     const currentDate = new Date();
//     const currentYear = currentDate.getFullYear();
//     const correctedMonthIndex = monthIndex - 1;

//     const days = Array.from({ length: 31 }, (_, i) => {
//         const date = new Date(currentYear, correctedMonthIndex, i + 1);
//         if (date.getDay() === 0) return 'H';
//         return '-';
//     });

//     attendanceData
//         .filter((entry) => {
//             const entryDate = new Date(entry.date);
//             return (
//                 entryDate.getUTCFullYear() === currentYear &&
//                 entryDate.getUTCMonth() === correctedMonthIndex
//             );
//         })
//         .forEach((entry) => {
//             const dayIndex = new Date(entry.date).getUTCDate() - 1;
//             days[dayIndex] = entry.status;
//         });

//     // const handleInputChange = (index, value) => {
//     //     const sanitizedValue = value.toUpperCase().trim();
//     //     const date = new Date(currentYear, correctedMonthIndex, index + 2).toISOString().split('T')[0];

//     //     if (['P', 'A', '-', ''].includes(sanitizedValue)) {
//     //         updateAttendance({
//     //             date,
//     //             status: sanitizedValue === '-' || sanitizedValue === '' ? null : sanitizedValue,
//     //         });

//     //         // Update local `days` array for immediate feedback
//     //         days[index] = sanitizedValue;
//     //     }
//     // };

//     const handleInputChange = (index, value) => {
//         const sanitizedValue = value.toUpperCase().trim();
//         const date = new Date(currentYear, correctedMonthIndex, index + 2).toISOString().split('T')[0];

//         if (['P', 'A', '-', ''].includes(sanitizedValue)) {
//             // If the user clears the input (backspace or delete), revert to the original value from attendanceData
//             if (sanitizedValue === '' || sanitizedValue === '-') {
//                 // Restore the original value from attendanceData if available
//                 const originalStatus = attendanceData.find(entry => entry.date === date)?.status || null;
//                 updateAttendance({
//                     date,
//                     status: originalStatus,
//                 });
//             } else {
//                 updateAttendance({
//                     date,
//                     status: sanitizedValue,
//                 });
//             }

//             // Update local `days` array for immediate feedback
//             days[index] = sanitizedValue;
//         }
//     };



//     let presentCount = 0;
//     let absentCount = 0;

//     days.forEach((status) => {
//         if (status === 'P') presentCount++;
//         if (status === 'A') absentCount++;
//     });

//     const attendancePercentage =
//         (presentCount + absentCount) > 0
//             ? ((presentCount / (presentCount + absentCount)) * 100).toFixed(2)
//             : 0;

//     return (
//         <tr>
//             <td>{month}</td>
//             {days.map((status, index) => (
//                 <td key={index} style={{ textAlign: 'center' }}>
//                     {status === 'H' ? (
//                         'H'
//                     ) : (
//                         <input
//                             type="text"
//                             maxLength={1}
//                             style={{ textAlign: 'center', width: '20px' }}
//                             placeholder={status === '-' ? '' : status}
//                             onChange={(e) => handleInputChange(index, e.target.value)}
//                         />
//                     )}
//                 </td>
//             ))}
//             <td>{attendancePercentage}%</td>
//             <td>{presentCount}</td>
//             <td>{absentCount}</td>
//         </tr>
//     );
// };

// export default UpdateAttendanceRow;



import React, { useMemo } from 'react';

const UpdateAttendanceRow = ({ month, monthIndex, attendanceData, updateAttendance }) => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const correctedMonthIndex = monthIndex - 1;

    const days = useMemo(() => {
        const dayStatus = Array.from({ length: 31 }, (_, i) => {
            const date = new Date(currentYear, correctedMonthIndex, i + 1);
            if (date.getDay() === 0) return 'H';
            return '-';
        });

        attendanceData
            .filter((entry) => {
                const entryDate = new Date(entry.date);
                return entryDate.getUTCFullYear() === currentYear &&
                    entryDate.getUTCMonth() === correctedMonthIndex;
            })
            .forEach((entry) => {
                const dayIndex = new Date(entry.date).getUTCDate() - 1;
                dayStatus[dayIndex] = entry.status;
            });

        return dayStatus;
    }, [attendanceData, currentYear, correctedMonthIndex]);

    const handleInputChange = (index, value) => {
        const sanitizedValue = value.toUpperCase().trim();
        const date = new Date(currentYear, correctedMonthIndex, index + 2).toISOString().split('T')[0];

        if (['P', 'A', '-', ''].includes(sanitizedValue)) {
            updateAttendance(date, sanitizedValue === '' || sanitizedValue === '-' ? null : sanitizedValue);
        }
    };

    const presentCount = days.filter(status => status === 'P').length;
    const absentCount = days.filter(status => status === 'A').length;
    const attendancePercentage = (presentCount + absentCount) > 0
        ? ((presentCount / (presentCount + absentCount)) * 100).toFixed(2)
        : 0;

    return (
        <tr>
            <td>{month}</td>
            {days.map((status, index) => (
                <td key={index} style={{ textAlign: 'center' }}>
                    {status === 'H' ? (
                        'H'
                    ) : (
                        <input
                            type="text"
                            maxLength={1}
                            style={{ textAlign: 'center', width: '20px' }}
                            placeholder={status === '-' ? '' : status}
                            onChange={(e) => handleInputChange(index, e.target.value)}
                        />
                    )}
                </td>
            ))}
            <td>{attendancePercentage}%</td>
            <td>{presentCount}</td>
            <td>{absentCount}</td>
        </tr>
    );
};

export default UpdateAttendanceRow;
