import React, { useContext, useEffect, useState } from 'react';
import SubjectInput from './UpdateSubjectInput';
import axios from 'axios';
import toast from 'react-hot-toast';
import '../stylesheets/content.css'
import { userContext } from '../App'

const StudentMarks = () => {

    const { user } = useContext(userContext)

    const [standard, setStandard] = useState('')
    const [rollNo, setRollNo] = useState('');

    const [examType, setExamType] = useState('');

    const [comment, setComment] = useState('');

    const [english, setEnglish] = useState(Array(5).fill(null));
    const [maths, setMaths] = useState(Array(5).fill(null));
    const [coloring, setColoring] = useState(Array(5).fill(null));
    const [rhymes, setRhymes] = useState(Array(5).fill(null));
    const [social, setSocial] = useState(Array(5).fill(null));
    const [gk, setGk] = useState(Array(5).fill(null));
    const [telugu, setTelugu] = useState(Array(5).fill(null));
    const [hindi, setHindi] = useState(Array(5).fill(null));
    const [urdu, setUrdu] = useState(Array(5).fill(null));
    const [evs, setEvs] = useState(Array(5).fill(null));
    const [science, setScience] = useState(Array(5).fill(null));
    const [computer, setComputer] = useState(Array(5).fill(null));
    const [islamic, setIslamic] = useState(Array(5).fill(null));
    const [moralScience, setMoralScience] = useState(Array(5).fill(null));
    const [physics, setPhysics] = useState(Array(5).fill(null));
    const [biology, setBiology] = useState(Array(5).fill(null));
    const [firstLanguage, setFirstLanguage] = useState(Array(5).fill(null));

    const [isStarted, setIsStarted] = useState(true)

    // Previous Marks

    const [previousEnglish, setPreviousEnglish] = useState([]);
    const [previousMaths, setPreviousMaths] = useState([]);
    const [previousColoring, setPreviousColoring] = useState([]);
    const [previousRhymes, setPreviousRhymes] = useState([]);
    const [previousSocial, setPreviousSocial] = useState([]);
    const [previousGk, setPreviousGk] = useState([]);
    const [previousTelugu, setPreviousTelugu] = useState([]);
    const [previousHindi, setPreviousHindi] = useState([]);
    const [previousUrdu, setPreviousUrdu] = useState([]);
    const [previousEvs, setPreviousEvs] = useState([]);
    const [previousScience, setPreviousScience] = useState([]);
    const [previousComputer, setPreviousComputer] = useState([]);
    const [previousIslamic, setPreviousIslamic] = useState([]);
    const [previousMoralScience, setPreviousMoralScience] = useState([]);
    const [previousPhysics, setPreviousPhysics] = useState([]);
    const [previousBiology, setPreviousBiology] = useState([]);
    const [previousFirstLanguage, setPreviousFirstLanguage] = useState([]);
    const [previousComment, setPreviousComment] = useState('')

    const getStudentMarks = async () => {
        try {
            const response = await axios.post("http://localhost:3000/principal/getstudentmarks", { standard, rollNo, examType }, { withCredentials: true })
            setPreviousEnglish(response.data.marks.english || [])
            setPreviousMaths(response.data.marks.maths || [])
            setPreviousColoring(response.data.marks.coloring || [])
            setPreviousRhymes(response.data.marks.rhymes || [])
            setPreviousSocial(response.data.marks.social || [])
            setPreviousGk(response.data.marks.gk || [])
            setPreviousTelugu(response.data.marks.telugu || [])
            setPreviousHindi(response.data.marks.hindi || [])
            setPreviousUrdu(response.data.marks.urdu || [])
            setPreviousEvs(response.data.marks.evs || [])
            setPreviousScience(response.data.marks.science || [])
            setPreviousComputer(response.data.marks.computer || [])
            setPreviousIslamic(response.data.marks.islamic || [])
            setPreviousMoralScience(response.data.marks.moralScience || [])
            setPreviousPhysics(response.data.marks.physics || [])
            setPreviousBiology(response.data.marks.biology || [])
            setPreviousFirstLanguage(response.data.marks.firstLanguage || [])
            setPreviousComment(response.data.marks.comment || '')

            if (response.data.marks) {
                console.log("Marks", response.data.marks)
            }
        } catch (error) {
            const errorMessage = error.response?.data?.message || error.message;
            toast.error(errorMessage);
        }
    }

    const checkStart = async () => {
        try {
            const response = await axios.post("http://localhost:3000/student/checkstart", { examType, standard }, { withCredentials: true })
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

    useEffect(() => {
        if (examType) {
            checkStart();
        }
        if (rollNo && standard) {
            getStudentMarks();
        }
        if (user && user.role === "teacher") {
            setStandard(user.classTeacher);
        }
    }, [examType, rollNo, standard]);


    // const updateMarks = async (e) => {
    //     e.preventDefault();
    //     try {
    //         const response = await axios.post("http://localhost:3000/principal/updatestudentmarks", {
    //             standard,
    //             rollNo,
    //             examType,
    //             comment,
    //             english,
    //             maths,
    //             coloring,
    //             rhymes,
    //             social,
    //             gk,
    //             telugu,
    //             hindi,
    //             urdu,
    //             evs,
    //             science,
    //             computer,
    //             islamic,
    //             moralScience,
    //             physics,
    //             biology,
    //             firstLanguage,
    //         }, { withCredentials: true });

    //         // setExamType('');
    //         // setRollNo('');
    //         // setEnglish([]);
    //         // setMaths([]);
    //         // setColoring([]);
    //         // setRhymes([]);
    //         // setSocial([]);
    //         // setGk([]);
    //         // setTelugu([]);
    //         // setHindi([]);
    //         // setUrdu([]);
    //         // setEvs([]);
    //         // setScience([]);
    //         // setComputer([]);
    //         // setIslamic([]);
    //         // setMoralScience([]);
    //         // setPhysics([]);
    //         // setBiology([]);
    //         // setFirstLanguage([]);
    //         // setComment('')

    //         toast.success(response.data.message);

    //     } catch (error) {
    //         const errorMessage = error.response && error.response.data
    //             ? error.response.data.message
    //             : error.message;
    //         toast.error(errorMessage);
    //     }
    // };

    const updateMarks = async (e) => {
        e.preventDefault();
        try {
            // Combine new values with previous values if no input is provided
            const finalEnglish = english.map((value, index) => value !== undefined && value !== null ? value : previousEnglish[index]);
            const finalMaths = maths.map((value, index) => value !== undefined && value !== null ? value : previousMaths[index]);
            const finalColoring = coloring.map((value, index) => value !== undefined && value !== null ? value : previousColoring[index]);
            const finalRhymes = rhymes.map((value, index) => value !== undefined && value !== null ? value : previousRhymes[index]);
            const finalSocial = social.map((value, index) => value !== undefined && value !== null ? value : previousSocial[index]);
            const finalGk = gk.map((value, index) => value !== undefined && value !== null ? value : previousGk[index]);
            const finalTelugu = telugu.map((value, index) => value !== undefined && value !== null ? value : previousTelugu[index]);
            const finalHindi = hindi.map((value, index) => value !== undefined && value !== null ? value : previousHindi[index]);
            const finalUrdu = urdu.map((value, index) => value !== undefined && value !== null ? value : previousUrdu[index]);
            const finalEvs = evs.map((value, index) => value !== undefined && value !== null ? value : previousEvs[index]);
            const finalScience = science.map((value, index) => value !== undefined && value !== null ? value : previousScience[index]);
            const finalComputer = computer.map((value, index) => value !== undefined && value !== null ? value : previousComputer[index]);
            const finalIslamic = islamic.map((value, index) => value !== undefined && value !== null ? value : previousIslamic[index]);
            const finalMoralScience = moralScience.map((value, index) => value !== undefined && value !== null ? value : previousMoralScience[index]);
            const finalPhysics = physics.map((value, index) => value !== undefined && value !== null ? value : previousPhysics[index]);
            const finalBiology = biology.map((value, index) => value !== undefined && value !== null ? value : previousBiology[index]);
            const finalFirstLanguage = firstLanguage.map((value, index) => value !== undefined && value !== null ? value : previousFirstLanguage[index]);

            console.log("Final english", finalEnglish)

            const response = await axios.post(
                "http://localhost:3000/principal/updatestudentmarks",
                {
                    standard,
                    rollNo,
                    examType,
                    comment: comment || previousComment,
                    english: finalEnglish,
                    maths: finalMaths,
                    coloring: finalColoring,
                    rhymes: finalRhymes,
                    social: finalSocial,
                    gk: finalGk,
                    telugu: finalTelugu,
                    hindi: finalHindi,
                    urdu: finalUrdu,
                    evs: finalEvs,
                    science: finalScience,
                    computer: finalComputer,
                    islamic: finalIslamic,
                    moralScience: finalMoralScience,
                    physics: finalPhysics,
                    biology: finalBiology,
                    firstLanguage: finalFirstLanguage,
                },
                { withCredentials: true }
            );

            toast.success(response.data.message);
        } catch (error) {
            const errorMessage = error.response && error.response.data
                ? error.response.data.message
                : error.message;
            toast.error(errorMessage);
        }
    };

    // if (english) {
    //     console.log("New English", english)
    // }
    // if (previousEnglish) {
    //     console.log("Old English", previousEnglish)
    // }

    // if (previousBiology) {
    //     console.log("Pre biology", previousBiology)
    // }

    // if (biology) {
    //     console.log("Biology", biology)
    // }


    return (
        <div className='main'>
            <h1>Class {standard}</h1>
            <form onSubmit={updateMarks}>
                <div>
                    {user.role !== "teacher" &&
                        <div>
                            <label htmlFor="standard">Standard:</label>
                            <select name='standard' value={standard} onChange={(e) => setStandard(e.target.value)}>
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
                    }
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
                    <label htmlFor="examType">Exam Type:</label>
                    <select id="examType" name="examType" value={examType} onChange={(e) => setExamType(e.target.value)} required>
                        <option value="" disabled>Select exam Type</option>
                        {(standard === "nursery" || standard === "lkg" || standard === "ukg") && (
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
                        {(standard >= 1 && standard <= 10) && (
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
                    {
                        examType && (
                            <>

                                {
                                    (standard >= 6 && standard <= 10) && (
                                        <>
                                            <SubjectInput standard={standard} examType={examType} subjectName="First language" array={firstLanguage} previousArray={previousFirstLanguage} setValue={setFirstLanguage} />
                                        </>
                                    )
                                }
                                {
                                    !(standard === "nursery" || (standard >= 6 && standard <= 10)) && (
                                        <SubjectInput standard={standard} examType={examType} subjectName="Hindi" array={hindi} previousArray={previousHindi} setValue={setHindi} />
                                    )
                                }
                                {
                                    (standard >= 1 && standard <= 5) && (
                                        <>
                                            <SubjectInput standard={standard} examType={examType} subjectName="Urdu" array={urdu} previousArray={previousUrdu} setValue={setUrdu} />
                                            <SubjectInput standard={standard} examType={examType} subjectName="Moral Science" array={moralScience} previousArray={previousMoralScience} setValue={setMoralScience} />
                                        </>
                                    )
                                }
                                <SubjectInput standard={standard} examType={examType} subjectName="English" array={english} previousArray={previousEnglish} setValue={setEnglish} />
                                <SubjectInput standard={standard} examType={examType} subjectName="Mathematics" array={maths} previousArray={previousMaths} setValue={setMaths} />
                                {
                                    !(standard === 'nursery') && (
                                        <>
                                            <SubjectInput standard={standard} examType={examType} subjectName="Telugu" array={telugu} previousArray={previousTelugu} setValue={setTelugu} />
                                        </>
                                    )
                                }
                                {
                                    !(standard >= 1 && standard <= 10) &&
                                    <>
                                        <SubjectInput standard={standard} examType={examType} subjectName="Coloring" array={coloring} previousArray={previousColoring} setValue={setColoring} />
                                        <SubjectInput standard={standard} examType={examType} subjectName="Rhymes" array={rhymes} previousArray={previousRhymes} setValue={setRhymes} />
                                        {/* <SubjectInput standard={standard} examType={examType} subjectName="Social studies" array={social} previousArray={previousSocial} setValue={setSocial} /> */}
                                    </>

                                }
                                {
                                    (standard === "nursery" || standard === "lkg" || standard === "ukg" || (standard >= 6 && standard <= 10)) && (
                                        <>
                                            <SubjectInput standard={standard} examType={examType} subjectName="Social studies" array={social} previousArray={previousSocial} setValue={setSocial} />
                                        </>
                                    )
                                }
                                {
                                    !(standard === '10') && (
                                        <SubjectInput standard={standard} examType={examType} subjectName="General Knowledge" array={gk} previousArray={previousGk} setValue={setGk} />
                                    )
                                }
                                {
                                    (standard === 'lkg' || standard === 'ukg' || (standard >= 1 && standard <= 5)) && (
                                        <SubjectInput standard={standard} examType={examType} subjectName="EVS" array={evs} previousArray={previousEvs} setValue={setEvs} />
                                    )
                                }
                                {
                                    (standard === '6' || standard === '7') && (
                                        <SubjectInput standard={standard} examType={examType} subjectName="Science" array={science} previousArray={previousScience} setValue={setScience} />
                                    )
                                }
                                {
                                    (standard >= 1 && standard <= 9) && (
                                        <>
                                            <SubjectInput standard={standard} examType={examType} subjectName="Computer" array={computer} previousArray={previousComputer} setValue={setComputer} />
                                            <SubjectInput standard={standard} examType={examType} subjectName="Islamic" array={islamic} previousArray={previousIslamic} setValue={setIslamic} />
                                        </>
                                    )
                                }
                                {
                                    (standard >= 8 && standard <= 10) && (
                                        <>
                                            <SubjectInput standard={standard} examType={examType} subjectName="Physics" array={physics} previousArray={previousPhysics} setValue={setPhysics} />
                                            <SubjectInput standard={standard} examType={examType} subjectName="Biology" array={biology} previousArray={previousBiology} setValue={setBiology} />
                                        </>
                                    )
                                }
                                <label htmlFor="comment">Comment:</label>
                                <textarea name="comment" id="comment" value={comment} placeholder={previousComment} onChange={(e) => setComment(e.target.value)} />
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
