import React, { useContext, useEffect, useState } from 'react';
import { userContext } from '../App';
import SubjectInput from './components/SubjectInput';
import axios from 'axios';
import toast from 'react-hot-toast';
import '../stylesheets/content.css'

const StudentMarks = () => {
    const { user } = useContext(userContext);

    const [rollNo, setRollNo] = useState('');
    const [examType, setExamType] = useState('');
    const [comment, setComment] = useState('');

    const [english, setEnglish] = useState([]);
    const [maths, setMaths] = useState([]);
    const [coloring, setColoring] = useState([]);
    const [rhymes, setRhymes] = useState([]);
    const [social, setSocial] = useState([]);
    const [gk, setGk] = useState([]);
    const [telugu, setTelugu] = useState([]);
    const [hindi, setHindi] = useState([]);
    const [urdu, setUrdu] = useState([]);
    const [evs, setEvs] = useState([]);
    const [science, setScience] = useState([]);
    const [computer, setComputer] = useState([]);
    const [islamic, setIslamic] = useState([]);
    const [moralScience, setMoralScience] = useState([]);
    const [physics, setPhysics] = useState([]);
    const [biology, setBiology] = useState([]);
    const [firstLanguage, setFirstLanguage] = useState([]);

    const [isStarted, setIsStarted] = useState(true)

    useEffect(() => {
        const checkStart = async () => {
            try {
                const response = await axios.post("http://localhost:3000/student/checkstart", { examType, standard: user.classTeacher }, { withCredentials: true })
                if (response.data.isStarted) {
                    setIsStarted(true)
                } else {
                    setIsStarted(false)
                }
            } catch (error) {
                setIsStarted(false)
                const errorMessage = error.response?.data?.message || error.message;
                toast.error(errorMessage);
            }
        }
        checkStart()
    }, [examType])

    const postMarks = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:3000/teacher/postmarks", {
                rollNo,
                examType,
                comment,
                standard: user.classTeacher,
                english,
                maths,
                coloring,
                rhymes,
                social,
                gk,
                telugu,
                hindi,
                urdu,
                evs,
                science,
                computer,
                islamic,
                moralScience,
                physics,
                biology,
                firstLanguage,
            }, { withCredentials: true });

            setExamType('');
            setRollNo('');
            setEnglish([]);
            setMaths([]);
            setColoring([]);
            setRhymes([]);
            setSocial([]);
            setGk([]);
            setTelugu([]);
            setHindi([]);
            setUrdu([]);
            setEvs([]);
            setScience([]);
            setComputer([]);
            setIslamic([]);
            setMoralScience([]);
            setPhysics([]);
            setBiology([]);
            setFirstLanguage([]);
            setComment('')

            toast.success(response.data.message);

        } catch (error) {
            const errorMessage = error.response && error.response.data
                ? error.response.data.message
                : error.message;
            toast.error(errorMessage);
        }
    };

    return (
        <div className='main'>
            <h1>Class {user.classTeacher}</h1>
            <form onSubmit={postMarks}>
                <div>
                    <label htmlFor="examType">Exam Type</label>
                    <select id="examType" name="examType" value={examType} onChange={(e) => setExamType(e.target.value)} required>
                        <option value="" disabled>Select exam Type</option>
                        {(user.classTeacher === "nursery" || user.classTeacher === "lkg" || user.classTeacher === "ukg") && (
                            <>
                                <option value="ut1">Unit Test 1</option>
                                <option value="ut2">Unit Test 2</option>
                                <option value="term1">Quarterly</option>
                                <option value="ut3">Unit Test 3</option>
                                <option value="term2">Half Yearly</option>
                                <option value="ut4">Unit Test 4</option>
                                <option value="term3">Annual</option>
                            </>
                        )}
                        {(user.classTeacher >= 1 && user.classTeacher <= 10) && (
                            <>
                                <option value="fa1">Formative Assessment 1</option>
                                <option value="fa2">Formative Assessment 2</option>
                                <option value="sa1">Summative Assessment 1</option>
                                <option value="fa3">Formative Assessment 3</option>
                                <option value="fa4">Formative Assessment 4</option>
                                <option value="pre1">Pre Final 1</option>
                                <option value="pre2">Pre Final 2</option>
                                <option value="sa2">Summative Assessment 2</option>
                            </>
                        )}
                    </select>
                </div>
                {isStarted ? <>
                    <div>
                        <label htmlFor="rollNo">Roll Number</label>
                        <input
                            type="number"
                            id="rollNo"
                            name="rollNo"
                            value={rollNo}
                            onChange={(e) => setRollNo(e.target.value)}
                            placeholder="Enter roll number"
                            required
                        />
                    </div>
                    {
                        examType && (
                            <>

                                {
                                    (user.classTeacher >= 6 && user.classTeacher <= 10) && (
                                        <>
                                            <SubjectInput user={user} examType={examType} subjectName="First language" array={firstLanguage} setValue={setFirstLanguage} />
                                        </>
                                    )
                                }
                                {
                                    !(user.classTeacher === "nursery" || (user.classTeacher >= 6 && user.classTeacher <= 10)) && (
                                        <SubjectInput user={user} examType={examType} subjectName="Hindi" array={hindi} setValue={setHindi} />
                                    )
                                }
                                {
                                    (user.classTeacher >= 1 && user.classTeacher <= 5) && (
                                        <>
                                            <SubjectInput user={user} examType={examType} subjectName="Urdu" array={urdu} setValue={setUrdu} />
                                            <SubjectInput user={user} examType={examType} subjectName="Moral Science" array={moralScience} setValue={setMoralScience} />
                                        </>
                                    )
                                }
                                <SubjectInput user={user} examType={examType} subjectName="English" array={english} setValue={setEnglish} />
                                <SubjectInput user={user} examType={examType} subjectName="Mathematics" array={maths} setValue={setMaths} />
                                {
                                    !(user.classTeacher === 'nursery') && (
                                        <>
                                            <SubjectInput user={user} examType={examType} subjectName="Telugu" array={telugu} setValue={setTelugu} />
                                        </>
                                    )
                                }
                                {
                                    !(user.classTeacher >= 1 && user.classTeacher <= 10) && (
                                        <>
                                            <SubjectInput user={user} examType={examType} subjectName="Coloring" array={coloring} setValue={setColoring} />
                                            <SubjectInput user={user} examType={examType} subjectName="Rhymes" array={rhymes} setValue={setRhymes} />
                                            <SubjectInput user={user} examType={examType} subjectName="Social studies" array={social} setValue={setSocial} />
                                        </>
                                    )
                                }
                                {
                                    (user.classTeacher >= 1 && user.classTeacher <= 10) && (
                                        <>
                                            <SubjectInput user={user} examType={examType} subjectName="Social studies" array={social} setValue={setSocial} />
                                        </>
                                    )
                                }
                                {
                                    !(user.classTeacher === '10') && (
                                        <SubjectInput user={user} examType={examType} subjectName="General Knowledge" array={gk} setValue={setGk} />
                                    )
                                }
                                {
                                    (user.classTeacher === 'lkg' || user.classTeacher === 'ukg' || (user.classTeacher >= 1 && user.classTeacher <= 5)) && (
                                        <SubjectInput user={user} examType={examType} subjectName="EVS" array={evs} setValue={setEvs} />
                                    )
                                }
                                {
                                    (user.classTeacher === '6' || user.classTeacher === '7') && (
                                        <SubjectInput user={user} examType={examType} subjectName="Science" array={science} setValue={setScience} />
                                    )
                                }
                                {
                                    (user.classTeacher >= 1 && user.classTeacher <= 9) && (
                                        <>
                                            <SubjectInput user={user} examType={examType} subjectName="Computer" array={computer} setValue={setComputer} />

                                            <SubjectInput user={user} examType={examType} subjectName="Islamic" array={islamic} setValue={setIslamic} />
                                        </>
                                    )
                                }
                                {
                                    (user.classTeacher >= 8 && user.classTeacher <= 10) && (
                                        <>
                                            <SubjectInput user={user} examType={examType} subjectName="Physics" array={physics} setValue={setPhysics} />
                                            <SubjectInput user={user} examType={examType} subjectName="Biology" array={biology} setValue={setBiology} />
                                        </>
                                    )
                                }
                                <label htmlFor="comment">Comment:</label>
                                <textarea name="comment" id="comment" placeholder='Write comment' value={comment} onChange={(e) => setComment(e.target.value)} />
                                <input type="submit" value="Submit" />
                            </>
                        )
                    }
                </> : <>
                    <h1>Exam Phase for this exam is not started yet</h1>
                </>
                }

            </form>
        </div>
    );
};

export default StudentMarks;
