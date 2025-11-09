import React from 'react'
import MarksInput from './UpdateMarksInput'





// nlu
// ut [assignment, unitTest]
// term [maxMarks]

// 1 to 10
// fa      [cpr, wb, pw, st, exam30]
// sa, pre [exam80, Fas]

const SubjectInput = ({ standard, examType, subjectName, array, previousArray, setValue }) => {
    return (
        <div>
            <h1>{subjectName}</h1>
            <div>
                {
                    standard === "nursery" || standard === "lkg" || standard === "ukg"
                        ?
                        <>
                            {
                                examType.includes("ut")
                                    ?
                                    <>
                                        <MarksInput previousMarks={previousArray[0]} name={`${subjectName}as`} subject="Assignment" type="number" value={array[0]} setValue={setValue} index={0} />
                                        <MarksInput previousMarks={previousArray[1]} name={`${subjectName}ut`} subject="Unit Test" type="number" value={array[1]} setValue={setValue} index={1} />
                                    </>
                                    :
                                    <>
                                        <MarksInput previousMarks={previousArray[0]} subject="Maximum Marks (100)" type="number" value={array[0]} setValue={setValue} index={0} />
                                    </>
                            }

                        </>
                        :
                        <>
                            {
                                examType.includes("fa")
                                    ?
                                    <>
                                        <MarksInput previousMarks={previousArray[0]} name={`${subjectName}cpr`} subject="Child's Participation Responses" type="number" value={array[0]} setValue={setValue} index={0} min="0" max="5" />

                                        <MarksInput previousMarks={previousArray[1]} name={`${subjectName}wb`} subject="Written Book" type="number" value={array[1]} setValue={setValue} index={1} min="0" max="5" />

                                        <MarksInput previousMarks={previousArray[2]} name={`${subjectName}pw`} subject="Project Work" type="number" value={array[2]} setValue={setValue} index={2} min="0" max="5" />

                                        <MarksInput previousMarks={previousArray[3]} name={`${subjectName}st`} subject="Slip Test" type="number" value={array[3]} setValue={setValue} index={3} min="0" max="5" />

                                        <MarksInput previousMarks={previousArray[4]} name={`${subjectName}e30`} subject="Exam (30)" type="number" value={array[4]} setValue={setValue} index={4} min="0" max="30" />
                                    </>
                                    :
                                    <>
                                        <MarksInput previousMarks={previousArray[0]} name={`${subjectName}e80`} subject="Exam (80)" type="number" value={array[0]} setValue={setValue} index={0} min="0" max="80" />
                                        <MarksInput previousMarks={previousArray[1]} name={`${subjectName}fa`} subject="Fa1 + Fa2 (20)" type="number" value={array[1]} setValue={setValue} index={1} min="0" max="20" />
                                    </>
                            }


                        </>
                }

            </div>
        </div>
    )
}

export default SubjectInput
