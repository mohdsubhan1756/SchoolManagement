import React, { useState } from 'react'

const AllStudents = () => {

    const [standard, setStandard] = useState()

    return (
        <div>
            <h1>All students</h1>
            <ul>
                <li>Nursery</li>
                <li>LKG</li>
                <li>UKG</li>
                <li>Class - 1</li>
                <li>Class - 2</li>
                <li>Class - 3</li>
                <li>Class - 4</li>
                <li>Class - 5</li>
                <li>Class - 6</li>
                <li>Class - 7</li>
                <li>Class - 8</li>
                <li>Class - 9</li>
                <li>Class - 10</li>
            </ul>
        </div>
    )
}

export default AllStudents