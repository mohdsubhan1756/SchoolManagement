import React, { useState } from 'react';
import '../stylesheets/content.css';
import axios from 'axios';
import toast from 'react-hot-toast';

const StudentFees = () => {
    const [standard, setStandard] = useState('');
    const [rollNo, setRollNo] = useState('');

    const [display, setDisplay] = useState(false);

    const [fees, setFees] = useState({});
    const [student, setStudent] = useState({})

    const [feePaid, setFeePaid] = useState(Array(12).fill(0));
    const [previousPayments, setPreviousPayments] = useState([])

    const [paymentDates, setPaymentDates] = useState(Array(12).fill(''));
    // const [previousDates, setPreviousDates] = useState(Array(12).fill(''))

    const fetchFees = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(
                'http://localhost:3000/accountant/getstudentfees',
                { standard, rollNo },
                { withCredentials: true }
            );
            setFees(response.data.studentFees);
            setFeePaid(response.data.studentFees.payments)
            setPreviousPayments(response.data.studentFees.payments)
            setPaymentDates(response.data.studentFees.paymentDates)
            setStudent(response.data.student)
            // setPreviousDates(response.data.studentFees.paymentDates)
            setDisplay(true);
        } catch (error) {
            const errorMessage =
                error.response && error.response.data
                    ? error.response.data.message
                    : error.message;
            setDisplay(false);
            toast.error(errorMessage);
        }
    };

    const feePayment = async () => {
        try {
            const response = await axios.post(
                'http://localhost:3000/accountant/feepayment',
                { standard, rollNo, payments: feePaid, paymentDates },
                { withCredentials: true }
            );
            toast.success(response.data.message);
        } catch (error) {
            const errorMessage =
                error.response && error.response.data
                    ? error.response.data.message
                    : error.message;
            toast.error(errorMessage);
        }
    };

    const handleFeeChange = (monthIndex, value) => {
        setFeePaid((prev) => {
            const updatedFees = [...prev];
            updatedFees[monthIndex] = parseInt(value, 10) || 0;
            return updatedFees;
        });
    };

    const handleDateChange = (dateIndex, value) => {
        setPaymentDates((prev) => {
            const updatedDates = [...prev];
            updatedDates[dateIndex] = value;
            return updatedDates;
        });
    };

    return (
        <div className="main">
            <form onSubmit={fetchFees}>
                <div>
                    <label htmlFor="">Standard:</label>
                    <select
                        name="standard"
                        value={standard}
                        onChange={(e) => setStandard(e.target.value)}
                    >
                        <option value="">Select Standard</option>
                        <option value="nursery">Nursery</option>
                        <option value="lkg">LKG</option>
                        <option value="ukg">UKG</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="">Roll No:</label>
                    <input
                        type="text"
                        name="rollNo"
                        value={rollNo}
                        onChange={(e) => setRollNo(e.target.value)}
                        placeholder="Enter student's roll number"
                    />
                </div>
                <input type="submit" value="submit" />
            </form>
            {display ? (
                <div>
                    <div>
                        <h1>Name: {student?.name}</h1>
                        <h2>Class:{student?.standard}</h2>
                        <h2>Roll number:{student?.rollNo}</h2>
                        <h2>Address:{student?.address}</h2>
                        <h2>Email:{student?.email}</h2>
                        <h2>Phone:{student?.phone}</h2>
                    </div>
                    <table border={"2px solid black"}>
                        <thead>
                            <tr>
                                <th>Term</th>
                                <th>Total Fees</th>
                                <th>Term fee</th>
                                <th>Month</th>
                                <th>Payment</th>
                                <th>Payment date</th>
                                <th>Paid till now</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td rowSpan={3}>Term 1</td>
                                <td rowSpan={12}>{fees.totalFees}</td>
                                <td rowSpan={3}>{fees.totalFees / 4}</td>
                                <td>June</td>
                                <td>
                                    <input
                                        type="number"
                                        name="june-fees"
                                        value={feePaid[5] || ''}
                                        placeholder={`Paid ${previousPayments[5]}`}
                                        onChange={(e) => handleFeeChange(5, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="june-date" value={paymentDates[5] || ''} onChange={(e) => handleDateChange(5, e.target.value)} /></td>
                                <td rowSpan={12}>
                                    {fees.payments.reduce((sum, num) => sum + num, 0)}
                                </td>
                            </tr>
                            <tr>
                                <td>July</td>
                                <td>
                                    <input
                                        type="number"
                                        name="july-fees"
                                        value={feePaid[6] || ''}
                                        placeholder={`Paid ${previousPayments[6]}`}
                                        onChange={(e) => handleFeeChange(6, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="july-date" value={paymentDates[6] || ''} onChange={(e) => handleDateChange(6, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td>August</td>
                                <td>
                                    <input
                                        type="number"
                                        name="august-fees"
                                        value={feePaid[7] || ''}
                                        placeholder={`Paid ${previousPayments[7]}`}
                                        onChange={(e) => handleFeeChange(7, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="august-date" value={paymentDates[7] || ''} onChange={(e) => handleDateChange(7, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td rowSpan={3}>Term 2</td>
                                <td rowSpan={3}>{fees.totalFees / 4}</td>
                                <td>September</td>
                                <td>
                                    <input
                                        type="number"
                                        name="september-fees"
                                        value={feePaid[8] || ''}
                                        placeholder={`Paid ${previousPayments[8]}`}
                                        onChange={(e) => handleFeeChange(8, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="september-date" value={paymentDates[8] || ''} onChange={(e) => handleDateChange(8, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td>October</td>
                                <td>
                                    <input
                                        type="number"
                                        name="october-fees"
                                        value={feePaid[9] || ''}
                                        placeholder={`Paid ${previousPayments[9]}`}
                                        onChange={(e) => handleFeeChange(9, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="october-date" value={paymentDates[9] || ''} onChange={(e) => handleDateChange(9, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td>November</td>
                                <td>
                                    <input
                                        type="number"
                                        name="november-fees"
                                        value={feePaid[10] || ''}
                                        placeholder={`Paid ${previousPayments[10]}`}
                                        onChange={(e) => handleFeeChange(10, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="november-date" value={paymentDates[10] || ''} onChange={(e) => handleDateChange(10, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td rowSpan={3}>Term 3</td>
                                <td rowSpan={3}>{fees.totalFees / 4}</td>
                                <td>December</td>
                                <td>
                                    <input
                                        type="number"
                                        name="december-fees"
                                        value={feePaid[11] || ''}
                                        placeholder={`Paid ${previousPayments[11]}`}
                                        onChange={(e) => handleFeeChange(11, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="december-date" value={paymentDates[11] || ''} onChange={(e) => handleDateChange(11, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td>January</td>
                                <td>
                                    <input
                                        type="number"
                                        name="january-fees"
                                        value={feePaid[0] || ''}
                                        placeholder={`Paid ${previousPayments[0]}`}
                                        onChange={(e) => handleFeeChange(0, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="january-date" value={paymentDates[0] || ''} onChange={(e) => handleDateChange(0, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td>February</td>
                                <td>
                                    <input
                                        type="number"
                                        name="february-fees"
                                        value={feePaid[1] || ''}
                                        placeholder={`Paid ${previousPayments[1]}`}
                                        onChange={(e) => handleFeeChange(1, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="february-date" value={paymentDates[1] || ''} onChange={(e) => handleDateChange(1, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td rowSpan={3}>Term 4</td>
                                <td rowSpan={3}>{fees.totalFees / 4}</td>
                                <td>March</td>
                                <td>
                                    <input
                                        type="number"
                                        name="march-fees"
                                        value={feePaid[2] || ''}
                                        placeholder={`Paid ${previousPayments[2]}`}
                                        onChange={(e) => handleFeeChange(2, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="march-date" value={paymentDates[2] || ''} onChange={(e) => handleDateChange(2, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td>April</td>
                                <td>
                                    <input
                                        type="number"
                                        name="april-fees"
                                        value={feePaid[3] || ''}
                                        placeholder={`Paid ${previousPayments[3]}`}
                                        onChange={(e) => handleFeeChange(3, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="april-date" value={paymentDates[3] || ''} onChange={(e) => handleDateChange(3, e.target.value)} /></td>
                            </tr>
                            <tr>
                                <td>May</td>
                                <td>
                                    <input
                                        type="number"
                                        name="may-fees"
                                        value={feePaid[4] || ''}
                                        placeholder={`Paid ${previousPayments[4]}`}
                                        onChange={(e) => handleFeeChange(4, e.target.value)}
                                    />
                                </td>
                                <td><input type="date" name="may-date" value={paymentDates[4] || ''} onChange={(e) => handleDateChange(4, e.target.value)} /></td>
                            </tr>
                        </tbody>

                    </table>
                    <button onClick={feePayment}>Submit</button>
                </div>
            ) : (
                <div></div>
            )}
        </div>
    );
};

export default StudentFees;