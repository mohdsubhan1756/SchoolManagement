import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { userContext } from '../App';
import { useParams } from 'react-router-dom';
import jsPDF from 'jspdf';

const MyFees = () => {
    const [fees, setFees] = useState({});
    const [loading, setLoading] = useState(true);

    const { user } = useContext(userContext);
    const { id } = useParams();

    useEffect(() => {
        fetchFees();
    }, []);

    const fetchFees = async () => {
        try {
            if (user?.role !== "student") {
                const response = await axios.post('http://localhost:3000/student/getstudentfees', { studentId: id }, { withCredentials: true });
                setFees(response.data.fees);
                setLoading(false);
            } else {
                const response = await axios.get('http://localhost:3000/student/getmyfees', { withCredentials: true });
                setFees(response.data.fees);
                setLoading(false);
            }
        } catch (error) {
            const errorMessage =
                error.response && error.response.data
                    ? error.response.data.message
                    : error.message;
            toast.error(errorMessage);
            setLoading(true);
        }
    };

    const downloadFeeCard = () => {
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.setTextColor(40, 40, 150);
        doc.text("Sri Gayatri Techno School", 105, 20, null, null, "center");
        doc.setFontSize(12);
        doc.text("Shama Colony. Mailardevpally", 105, 30, null, null, "center");
        doc.text("Ranga Reddy, Telangana", 105, 38, null, null, "center");

        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text(`Total Fees: ${fees.totalFees || 'N/A'}`, 20, 50);
        doc.text(`Fee Paid: ${fees.payments.reduce((sum, num) => sum + num, 0) || 'N/A'}`, 20, 58);
        doc.text(`Fee Due: ${fees.totalFees - fees.payments.reduce((sum, num) => sum + num, 0) || 'N/A'}`, 20, 66);

        const tableData = [
            ["Term", "Month", "Payment", "Payment Date"],
            ["Term 1", "June", fees.payments[5] || '', fees.paymentDates[5] || ''],
            ["", "July", fees.payments[6] || '', fees.paymentDates[6] || ''],
            ["", "August", fees.payments[7] || '', fees.paymentDates[7] || ''],
            ["Term 2", "September", fees.payments[8] || '', fees.paymentDates[8] || ''],
            ["", "October", fees.payments[9] || '', fees.paymentDates[9] || ''],
            ["", "November", fees.payments[10] || '', fees.paymentDates[10] || ''],
            ["Term 3", "December", fees.payments[11] || '', fees.paymentDates[11] || ''],
            ["", "January", fees.payments[0] || '', fees.paymentDates[0] || ''],
            ["", "February", fees.payments[1] || '', fees.paymentDates[1] || ''],
            ["Term 4", "March", fees.payments[2] || '', fees.paymentDates[2] || ''],
            ["", "April", fees.payments[3] || '', fees.paymentDates[3] || ''],
            ["", "May", fees.payments[4] || '', fees.paymentDates[4] || '']
        ];

        let startY = 80;
        doc.setFontSize(10);
        tableData.forEach((row, rowIndex) => {
            let startX = 20;
            row.forEach((cell, colIndex) => {
                doc.rect(startX, startY, 40, 10);
                doc.text(cell.toString(), startX + 5, startY + 7);
                startX += 40;
            });
            startY += 10;
        });

        doc.setFontSize(12);
        doc.text("Receiver's Signature: _______________________", 20, startY + 20);

        doc.save('FeeCard.pdf');
    };



    if (loading) {
        return (
            <div className="loading-container main">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (fees) {
        console.log("Fees Payment dates", fees)
    }

    return (
        <div className="main">
            <button onClick={downloadFeeCard} className="download-button">
                Download Fee Card
            </button>
            <table border={"2px solid black"}>
                <thead>
                    <tr>
                        <th>Term</th>
                        <th>Total Fees</th>
                        <th>Term Fee</th>
                        <th>Month</th>
                        <th>Payment</th>
                        <th>Payment Date</th>
                        <th>Paid Till Now</th>
                        <th>Fee Yet to Be Paid</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td rowSpan={3}>Term 1</td>
                        <td rowSpan={12}>{fees.totalFees}</td>
                        <td rowSpan={3}>{fees.totalFees / 4}</td>
                        <td>June</td>
                        <td>
                            {fees.payments[5] || ''}
                        </td>
                        <td>{fees.paymentDates[5] || ''}</td>
                        <td rowSpan={12}>
                            {fees.payments.reduce((sum, num) => sum + num, 0)}
                        </td>
                        <td rowSpan={12}>
                            {fees.totalFees - fees.payments.reduce((sum, num) => sum + num, 0)}
                        </td>
                    </tr>
                    <tr>
                        <td>July</td>
                        <td>
                            {fees.payments[6] || ''}
                        </td>
                        <td>{fees.paymentDates[6] || ''}</td>
                    </tr>
                    <tr>
                        <td>August</td>
                        <td>
                            {fees.payments[7] || ''}
                        </td>
                        <td>{fees.paymentDates[7] || ''}</td>
                    </tr>
                    <tr>
                        <td rowSpan={3}>Term 2</td>
                        <td rowSpan={3}>{fees.totalFees / 4}</td>
                        <td>September</td>
                        <td>
                            {fees.payments[8] || ''}
                        </td>
                        <td>{fees.paymentDates[8] || ''}</td>
                    </tr>
                    <tr>
                        <td>October</td>
                        <td>
                            {fees.payments[9] || ''}
                        </td>
                        <td>{fees.paymentDates[9] || ''}</td>
                    </tr>
                    <tr>
                        <td>November</td>
                        <td>
                            {fees.payments[10] || ''}
                        </td>
                        <td>{fees.paymentDates[10] || ''}</td>
                    </tr>
                    <tr>
                        <td rowSpan={3}>Term 3</td>
                        <td rowSpan={3}>{fees.totalFees / 4}</td>
                        <td>December</td>
                        <td>
                            {fees.payments[11] || ''}
                        </td>
                        <td>{fees.paymentDates[11] || ''}</td>
                    </tr>
                    <tr>
                        <td>January</td>
                        <td>
                            {fees.payments[0] || ''}
                        </td>
                        <td>{fees.paymentDates[0] || ''}</td>
                    </tr>
                    <tr>
                        <td>February</td>
                        <td>
                            {fees.payments[1] || ''}
                        </td>
                        <td>{fees.paymentDates[1] || ''}</td>
                    </tr>
                    <tr>
                        <td rowSpan={3}>Term 4</td>
                        <td rowSpan={3}>{fees.totalFees / 4}</td>
                        <td>March</td>
                        <td>
                            {fees.payments[2] || ''}
                        </td>
                        <td>{fees.paymentDates[2] || ''}</td>
                    </tr>
                    <tr>
                        <td>April</td>
                        <td>
                            {fees.payments[3] || ''}
                        </td>
                        <td>{fees.paymentDates[3] || ''}</td>
                    </tr>
                    <tr>
                        <td>May</td>
                        <td>
                            {fees.payments[4] || ''}
                        </td>
                        <td>{fees.paymentDates[4] || ''}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default MyFees;
