import React from 'react'
import MarksInput from './MarksInput'

// nlu
// ut [assignment, unitTest]
// term [maxMarks]


// 1 to 10
// fa      [cpr, wb, pw, st, exam30]
// sa, pre [exam80, Fas]

const SubjectInput = ({ user, examType, subjectName, array, setValue }) => {
    return (
        <div>
            <h1>{subjectName}</h1>
            <div>
                {
                    user.classTeacher === "nursery" || user.classTeacher === "lkg" || user.classTeacher === "ukg"
                        ?
                        <>
                            {
                                examType.includes("ut")
                                    ?
                                    <>
                                        <MarksInput name={`${subjectName}as`} subject="Assignment" type="number" value={array[0]} setValue={setValue} index={0} />
                                        <MarksInput name={`${subjectName}ut`} subject="Unit Test" type="number" value={array[1]} setValue={setValue} index={1} />
                                    </>
                                    :
                                    <>
                                        <MarksInput subject="Maximum Marks (100)" type="number" value={array[0]} setValue={setValue} index={0} />
                                    </>
                            }

                        </>
                        :
                        <>
                            {
                                examType.includes("fa")
                                    ?
                                    <>
                                        <MarksInput name={`${subjectName}cpr`} subject="Child's Participation Responses" type="number" value={array[0]} setValue={setValue} index={0} min="0" max="5" />

                                        <MarksInput name={`${subjectName}wb`} subject="Written Book" type="number" value={array[1]} setValue={setValue} index={1} min="0" max="5" />

                                        <MarksInput name={`${subjectName}pw`} subject="Project Work" type="number" value={array[2]} setValue={setValue} index={2} min="0" max="5" />

                                        <MarksInput name={`${subjectName}st`} subject="Slip Test" type="number" value={array[3]} setValue={setValue} index={3} min="0" max="5" />

                                        <MarksInput name={`${subjectName}e30`} subject="Exam (30)" type="number" value={array[4]} setValue={setValue} index={4} min="0" max="30" />
                                    </>
                                    :
                                    <>
                                        <MarksInput name={`${subjectName}e80`} subject="Exam (80)" type="number" value={array[0]} setValue={setValue} index={0} min="0" max="80" />
                                        <MarksInput name={`${subjectName}fa`} subject="Fa1 + Fa2 (20)" type="number" value={array[1]} setValue={setValue} index={1} min="0" max="20" />
                                    </>
                            }


                        </>
                }

            </div>
        </div>
    )
}

export default SubjectInput
