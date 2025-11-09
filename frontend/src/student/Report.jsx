// import React, { useContext, useEffect, useState } from 'react';
// // import { userContext } from '../App';
// import { IoMdArrowRoundBack } from "react-icons/io";
// import axios from 'axios';
// import toast from 'react-hot-toast';
// import MarksRow from './components/MarksRow';
// import '../stylesheets/content.css'
// import { useParams } from 'react-router-dom';

// const Report = () => {
//     // const { user } = useContext(userContext);
//     const [user, setUser] = useState({})
//     const { id } = useParams()
//     const [examType, setExamType] = useState(undefined);
//     const [marks, setMarks] = useState([]);

//     const [isDeclared, setIsDeclared] = useState(false)

//     useEffect(() => {
//         const getStudent = async () => {
//             try {
//                 const response = await axios.post("http://localhost:3000/principal/getstudent", { id }, { withCredentials: true })
//                 setUser(response.data?.student)
//             } catch (error) {
//                 const errorMessage = error.response?.data?.message || error.message;
//                 toast.error(`Error fetching announcements: ${errorMessage}`);
//             }
//         }

//         const checkDeclaration = async () => {
//             try {
//                 const response = await axios.post("http://localhost:3000/student/checkdeclaration", { examType, standard: user.standard }, { withCredentials: true })
//                 if (response.data.isDeclared) {
//                     setIsDeclared(true)
//                 }
//             } catch (error) {
//                 setIsDeclared(false)
//                 const errorMessage = error.response?.data?.message || error.message;
//                 toast.error(`Error fetching announcements: ${errorMessage}`);
//             }
//         }

//         const getMarks = async () => {
//             try {
//                 const response = await axios.post(
//                     "http://localhost:3000/student/getmarks",
//                     { examType: examType, standard: user.standard, rollNo: user.rollNo },
//                     { withCredentials: true }
//                 );
//                 console.log("response", response);
//                 setMarks(response.data.marks);
//             } catch (error) {
//                 const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
//                 setMarks([])
//                 toast.error(errorMessage);
//             }
//         };

//         if (examType !== undefined) {
//             checkDeclaration();
//             getMarks();
//         }
//         getStudent()
//     }, [examType]);

//     if (!user) {
//         return <div className='main'>Loading...</div>;
//     }

//     if (!isDeclared) {
//         return <h1 className='main'>Result for this exam is not declared yet</h1>
//     }

//     return (

//         <div className='main'>
//             {
//                 !examType
//                 && (

//                     (user.standard === "nursery" || user.standard === "lkg" || user.standard === "ukg")
//                         ?
//                         <>
//                             <button onClick={() => setExamType("ut1")}>Unit Test 1</button> <br />
//                             <button onClick={() => setExamType("ut2")}>Unit Test 2</button> <br />
//                             <button onClick={() => setExamType("term1")}>Quaterly</button> <br />
//                             <button onClick={() => setExamType("ut3")}>Unit Test 3</button> <br />
//                             <button onClick={() => setExamType("term2")}>Half yearly Examination</button> <br />
//                             <button onClick={() => setExamType("ut4")}>Unit Test 4</button> <br />
//                             <button onClick={() => setExamType("term3")}>Annual Examination</button> <br />
//                         </>
//                         :
//                         <>
//                             <button onClick={() => setExamType("fa1")}>Formative Assessment 1</button> <br />
//                             <button onClick={() => setExamType("fa2")}>Formative Assessment 2</button> <br />
//                             <button onClick={() => setExamType("sa1")}>Summative Assessment 1</button> <br />
//                             <button onClick={() => setExamType("fa3")}>Formative Assessment 3</button> <br />
//                             <button onClick={() => setExamType("fa4")}>Formative Assessment 4</button> <br />
//                             <button onClick={() => setExamType("pre1")}>Pre Final 1</button> <br />
//                             <button onClick={() => setExamType("pre2")}>Pre Final 2</button> <br />
//                             <button onClick={() => setExamType("sa2")}>Summative Assessment 2</button> <br />
//                         </>
//                 )

//             }

//             {
//                 (examType && marks.length !== 0) ?
//                     <>
//                         <button onClick={() => setExamType(undefined)}><IoMdArrowRoundBack /></button>
//                         <table border={"2ps solid black"}>
//                             <thead>
//                                 <tr>
//                                     <th>Subject</th>
//                                     {
//                                         examType.includes("ut")
//                                             ?
//                                             <>
//                                                 <th>Assignment (25)</th>
//                                                 <th>Unit Test (25)</th>
//                                                 <th>Total (25)</th>
//                                             </>
//                                             :
//                                             examType.includes("term")
//                                                 ?
//                                                 <>
//                                                     <th>Maximum Marks (100)</th>
//                                                 </>
//                                                 : examType.includes("fa")
//                                                     ?
//                                                     <>
//                                                         <th>Child's Participation response (5)</th>
//                                                         <th>Written Book (5)</th>
//                                                         <th>Project Work (5)</th>
//                                                         <th>Slip Test (5)</th>
//                                                         <th>Exam (30)</th>
//                                                         <th>Total (50)</th>
//                                                         <th>Grade</th>
//                                                     </>
//                                                     :
//                                                     <>
//                                                         <th>Exam (80)</th>
//                                                         <th>Fa1 + Fa2 (20)</th>
//                                                         <th>Total (100)</th>
//                                                         <th>Grade</th>
//                                                     </>
//                                     }
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {
//                                     user.standard === "nursery"
//                                         ?
//                                         <>
//                                             <MarksRow marks={marks} examType={examType} subject="English" />
//                                             <MarksRow marks={marks} examType={examType} subject="Maths" />
//                                             <MarksRow marks={marks} examType={examType} subject="Coloring" />
//                                             <MarksRow marks={marks} examType={examType} subject="Rhymes" />
//                                             <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
//                                         </>
//                                         : user.standard === "lkg" || user.standard === "ukg"
//                                             ?
//                                             <>
//                                                 <MarksRow marks={marks} examType={examType} subject="Telugu" />
//                                                 <MarksRow marks={marks} examType={examType} subject="Hindi" />
//                                                 <MarksRow marks={marks} examType={examType} subject="English" />
//                                                 <MarksRow marks={marks} examType={examType} subject="Maths" />
//                                                 <MarksRow marks={marks} examType={examType} subject="EVS" />
//                                                 <MarksRow marks={marks} examType={examType} subject="Coloring" />
//                                                 <MarksRow marks={marks} examType={examType} subject="Rhymes" />
//                                                 <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
//                                             </>
//                                             : user.standard >= 1 && user.standard <= 5
//                                                 ?
//                                                 <>
//                                                     <MarksRow marks={marks} examType={examType} subject="Hindi" />
//                                                     <MarksRow marks={marks} examType={examType} subject="Urdu" />
//                                                     <MarksRow marks={marks} examType={examType} subject="Telugu" />
//                                                     <MarksRow marks={marks} examType={examType} subject="English" />
//                                                     <MarksRow marks={marks} examType={examType} subject="Maths" />
//                                                     <MarksRow marks={marks} examType={examType} subject="EVS" />
//                                                     <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
//                                                     <MarksRow marks={marks} examType={examType} subject="Computer" />
//                                                     <MarksRow marks={marks} examType={examType} subject="Islamic" />
//                                                     <MarksRow marks={marks} examType={examType} subject="Social" />
//                                                     <MarksRow marks={marks} examType={examType} subject="Moral Science" />
//                                                 </>
//                                                 : user.standard == 6 || user.standard == 7
//                                                     ?
//                                                     <>
//                                                         <MarksRow marks={marks} examType={examType} subject={user.firstLanguage} />
//                                                         <MarksRow marks={marks} examType={examType} subject="Telugu" />
//                                                         <MarksRow marks={marks} examType={examType} subject="English" />
//                                                         <MarksRow marks={marks} examType={examType} subject="Maths" />
//                                                         <MarksRow marks={marks} examType={examType} subject="Science" />
//                                                         <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
//                                                         <MarksRow marks={marks} examType={examType} subject="Computer" />
//                                                         <MarksRow marks={marks} examType={examType} subject="Islamic" />
//                                                         <MarksRow marks={marks} examType={examType} subject="Social" />
//                                                     </>
//                                                     : user.standard >= 8 && user.standard <= 9
//                                                         ?
//                                                         <>
//                                                             <MarksRow marks={marks} examType={examType} subject={user.firstLanguage} />
//                                                             <MarksRow marks={marks} examType={examType} subject="Telugu" />
//                                                             <MarksRow marks={marks} examType={examType} subject="English" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Maths" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Physics" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Biology" />
//                                                             <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Computer" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Islamic" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Social" />
//                                                         </>
//                                                         :
//                                                         <>
//                                                             <MarksRow marks={marks} examType={examType} subject={user.firstLanguage} />
//                                                             <MarksRow marks={marks} examType={examType} subject="Telugu" />
//                                                             <MarksRow marks={marks} examType={examType} subject="English" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Maths" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Physics" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Biology" />
//                                                             <MarksRow marks={marks} examType={examType} subject="Social" />
//                                                         </>
//                                 }
//                             </tbody>
//                         </table>
//                     </>
//                     : examType &&
//                     <div>
//                         <button onClick={() => setExamType(undefined)}><IoMdArrowRoundBack /></button>
//                         <h1>No result found</h1>
//                     </div>

//             }

//         </div >
//     );
// };

// export default Report;










import React, { useContext, useEffect, useState } from 'react';
// import { userContext } from '../App';
import { IoMdArrowRoundBack } from "react-icons/io";
import axios from 'axios';
import toast from 'react-hot-toast';
import MarksRow from './components/MarksRow';
import '../stylesheets/content.css'
import { useParams } from 'react-router-dom';

const Report = () => {
    // const { user } = useContext(userContext);
    const [user, setUser] = useState({})
    const { id } = useParams()
    const [examType, setExamType] = useState(undefined);
    const [marks, setMarks] = useState([]);

    const [isDeclared, setIsDeclared] = useState(true)

    useEffect(() => {
        const getStudent = async () => {
            try {
                const response = await axios.post("http://localhost:3000/principal/getstudent", { id }, { withCredentials: true })
                setUser(response.data?.student)
            } catch (error) {
                const errorMessage = error.response?.data?.message || error.message;
                toast.error(errorMessage);
            }
        }

        const checkDeclaration = async () => {
            try {
                const response = await axios.post("http://localhost:3000/student/checkdeclaration", { examType, standard: user.standard }, { withCredentials: true })
                if (response.data.isDeclared) {
                    setIsDeclared(true)
                }
            } catch (error) {
                setIsDeclared(false)
                const errorMessage = error.response?.data?.message || error.message;
                toast.error(errorMessage);
            }
        }

        const getMarks = async () => {
            try {
                const response = await axios.post(
                    "http://localhost:3000/student/getmarks",
                    { examType: examType, standard: user.standard, rollNo: user.rollNo },
                    { withCredentials: true }
                );
                console.log("response", response);
                setMarks(response.data.marks);
            } catch (error) {
                const errorMessage = error.response && error.response.data ? error.response.data.message : error.message;
                setMarks([])
                toast.error(errorMessage);
            }
        };

        if (examType !== undefined) {
            checkDeclaration();
            getMarks();
        }
        getStudent()
    }, [examType]);

    if (!user) {
        return <div className='main'>Loading...</div>;
    }

    if (!isDeclared) {
        return <h1 className='main'>Result for this exam is not declared yet</h1>
    }

    return (

        <div className='main'>
            {
                !examType
                && (

                    (user.standard === "nursery" || user.standard === "lkg" || user.standard === "ukg")
                        ?
                        <>
                            <button onClick={() => setExamType("ut1")}>Unit Test 1</button> <br />
                            <button onClick={() => setExamType("ut2")}>Unit Test 2</button> <br />
                            <button onClick={() => setExamType("term1")}>Quaterly</button> <br />
                            <button onClick={() => setExamType("ut3")}>Unit Test 3</button> <br />
                            <button onClick={() => setExamType("term2")}>Half yearly Examination</button> <br />
                            <button onClick={() => setExamType("ut4")}>Unit Test 4</button> <br />
                            <button onClick={() => setExamType("term3")}>Annual Examination</button> <br />
                        </>
                        :
                        <>
                            <button onClick={() => setExamType("fa1")}>Formative Assessment 1</button> <br />
                            <button onClick={() => setExamType("fa2")}>Formative Assessment 2</button> <br />
                            <button onClick={() => setExamType("sa1")}>Summative Assessment 1</button> <br />
                            <button onClick={() => setExamType("fa3")}>Formative Assessment 3</button> <br />
                            <button onClick={() => setExamType("fa4")}>Formative Assessment 4</button> <br />
                            <button onClick={() => setExamType("pre1")}>Pre Final 1</button> <br />
                            <button onClick={() => setExamType("pre2")}>Pre Final 2</button> <br />
                            <button onClick={() => setExamType("sa2")}>Summative Assessment 2</button> <br />
                        </>
                )

            }

            {
                (examType && marks.length !== 0) ?
                    <>
                        <button onClick={() => setExamType(undefined)}><IoMdArrowRoundBack /></button>
                        <table border={"2ps solid black"}>
                            <thead>
                                <tr>
                                    <th>Subject</th>
                                    {
                                        examType.includes("ut")
                                            ?
                                            <>
                                                <th>Assignment (25)</th>
                                                <th>Unit Test (25)</th>
                                                <th>Total (25)</th>
                                            </>
                                            :
                                            examType.includes("term")
                                                ?
                                                <>
                                                    <th>Maximum Marks (100)</th>
                                                </>
                                                : examType.includes("fa")
                                                    ?
                                                    <>
                                                        <th>Child's Participation response (5)</th>
                                                        <th>Written Book (5)</th>
                                                        <th>Project Work (5)</th>
                                                        <th>Slip Test (5)</th>
                                                        <th>Exam (30)</th>
                                                        <th>Total (50)</th>
                                                        <th>Grade</th>
                                                    </>
                                                    :
                                                    <>
                                                        <th>Exam (80)</th>
                                                        <th>Fa1 + Fa2 (20)</th>
                                                        <th>Total (100)</th>
                                                        <th>Grade</th>
                                                    </>
                                    }
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    user.standard === "nursery"
                                        ?
                                        <>
                                            <MarksRow marks={marks} examType={examType} subject="English" />
                                            <MarksRow marks={marks} examType={examType} subject="Maths" />
                                            <MarksRow marks={marks} examType={examType} subject="Coloring" />
                                            <MarksRow marks={marks} examType={examType} subject="Rhymes" />
                                            <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
                                        </>
                                        : user.standard === "lkg" || user.standard === "ukg"
                                            ?
                                            <>
                                                <MarksRow marks={marks} examType={examType} subject="Telugu" />
                                                <MarksRow marks={marks} examType={examType} subject="Hindi" />
                                                <MarksRow marks={marks} examType={examType} subject="English" />
                                                <MarksRow marks={marks} examType={examType} subject="Maths" />
                                                <MarksRow marks={marks} examType={examType} subject="EVS" />
                                                <MarksRow marks={marks} examType={examType} subject="Coloring" />
                                                <MarksRow marks={marks} examType={examType} subject="Rhymes" />
                                                <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
                                            </>
                                            : user.standard >= 1 && user.standard <= 5
                                                ?
                                                <>
                                                    <MarksRow marks={marks} examType={examType} subject="Hindi" />
                                                    <MarksRow marks={marks} examType={examType} subject="Urdu" />
                                                    <MarksRow marks={marks} examType={examType} subject="Telugu" />
                                                    <MarksRow marks={marks} examType={examType} subject="English" />
                                                    <MarksRow marks={marks} examType={examType} subject="Maths" />
                                                    <MarksRow marks={marks} examType={examType} subject="EVS" />
                                                    <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
                                                    <MarksRow marks={marks} examType={examType} subject="Computer" />
                                                    <MarksRow marks={marks} examType={examType} subject="Islamic" />
                                                    <MarksRow marks={marks} examType={examType} subject="Social" />
                                                    <MarksRow marks={marks} examType={examType} subject="Moral Science" />
                                                </>
                                                : user.standard == 6 || user.standard == 7
                                                    ?
                                                    <>
                                                        <MarksRow marks={marks} examType={examType} subject={user.firstLanguage} />
                                                        <MarksRow marks={marks} examType={examType} subject="Telugu" />
                                                        <MarksRow marks={marks} examType={examType} subject="English" />
                                                        <MarksRow marks={marks} examType={examType} subject="Maths" />
                                                        <MarksRow marks={marks} examType={examType} subject="Science" />
                                                        <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
                                                        <MarksRow marks={marks} examType={examType} subject="Computer" />
                                                        <MarksRow marks={marks} examType={examType} subject="Islamic" />
                                                        <MarksRow marks={marks} examType={examType} subject="Social" />
                                                    </>
                                                    : user.standard >= 8 && user.standard <= 9
                                                        ?
                                                        <>
                                                            <MarksRow marks={marks} examType={examType} subject={user.firstLanguage} />
                                                            <MarksRow marks={marks} examType={examType} subject="Telugu" />
                                                            <MarksRow marks={marks} examType={examType} subject="English" />
                                                            <MarksRow marks={marks} examType={examType} subject="Maths" />
                                                            <MarksRow marks={marks} examType={examType} subject="Physics" />
                                                            <MarksRow marks={marks} examType={examType} subject="Biology" />
                                                            <MarksRow marks={marks} examType={examType} subject="General Knowledge" />
                                                            <MarksRow marks={marks} examType={examType} subject="Computer" />
                                                            <MarksRow marks={marks} examType={examType} subject="Islamic" />
                                                            <MarksRow marks={marks} examType={examType} subject="Social" />
                                                        </>
                                                        :
                                                        <>
                                                            <MarksRow marks={marks} examType={examType} subject={user.firstLanguage} />
                                                            <MarksRow marks={marks} examType={examType} subject="Telugu" />
                                                            <MarksRow marks={marks} examType={examType} subject="English" />
                                                            <MarksRow marks={marks} examType={examType} subject="Maths" />
                                                            <MarksRow marks={marks} examType={examType} subject="Physics" />
                                                            <MarksRow marks={marks} examType={examType} subject="Biology" />
                                                            <MarksRow marks={marks} examType={examType} subject="Social" />
                                                        </>
                                }
                            </tbody>
                        </table>
                    </>
                    : examType &&
                    <div>
                        <button onClick={() => setExamType(undefined)}><IoMdArrowRoundBack /></button>
                        <h1>No result found</h1>
                    </div>

            }

        </div >
    );
};

export default Report;
