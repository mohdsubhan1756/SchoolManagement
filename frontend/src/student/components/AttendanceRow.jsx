import React from 'react';

const AttendanceRow = ({ month, monthIndex, attendanceData }) => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear(); // Dynamically fetch the current year
    const currentMonth = currentDate.getMonth(); // Dynamically fetch the current zero-based month index

    const correctedMonthIndex = monthIndex - 1; // Ensure zero-based month index (June is 0)

    const days = Array(31).fill("-"); // Default all days to "-"

    let presentCount = 0;
    let absentCount = 0;
    let totalCount = 0;


    // Mark Sundays as holidays ('H')
    for (let i = 0; i < 31; i++) {
        const date = new Date(currentYear, correctedMonthIndex, i + 1); // Correct date calculation
        if (date.getMonth() === correctedMonthIndex && date.getDay() === 0) {
            days[i] = "H"; // Mark Sundays as holidays
        }
    }

    // Process attendance data for the current month and year
    attendanceData
        .filter((entry) => {
            const entryDate = new Date(entry.date); // Parse the date
            const isSameYear = entryDate.getUTCFullYear() === currentYear; // Match the year
            const isSameMonth = entryDate.getUTCMonth() === correctedMonthIndex; // Match the month
            return isSameYear && isSameMonth; // Filter only this month's data
        })
        .forEach((entry) => {
            const entryDate = new Date(entry.date);
            const dayIndex = entryDate.getUTCDate() - 1; // Get zero-based day index
            if (dayIndex >= 0 && dayIndex < 31) {
                days[dayIndex] = entry.status; // Update the attendance status for that day
                if (entry.status === "P") presentCount++; // Count present days
                if (entry.status === "A") absentCount++; // Count absent days
                if (entry.status !== "H") totalCount++; // Count total days excluding holidays
            }
        });

    const attendancePercentage = totalCount > 0 ? ((presentCount / totalCount) * 100).toFixed(2) : 0;

    // Check if the month is in the future compared to the current month
    const isFutureMonth = correctedMonthIndex > currentMonth;

    return (
        <tr>
            <td>{month}</td>
            {days.map((status, index) => (
                <td key={index} style={{ textAlign: "center" }}>
                    {status}
                </td>
            ))}
            {isFutureMonth ? (
                <>
                    <td>-</td> {/* Placeholder for future months */}
                    <td>-</td> {/* Placeholder for No. of Days Present */}
                    <td>-</td> {/* Placeholder for No. of Days Absent */}
                </>
            ) : (
                <>
                    <td>{attendancePercentage}%</td> {/* Display the calculated attendance percentage */}
                    <td>{presentCount}</td> {/* Display the number of present days */}
                    <td>{absentCount}</td> {/* Display the number of absent days */}
                </>
            )}
        </tr>
    );
};

export default AttendanceRow;