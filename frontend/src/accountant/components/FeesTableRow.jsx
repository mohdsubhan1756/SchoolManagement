import React, { useState } from 'react'


{/* 
<th>S.No</th>
<th>Term</th>
<th>Total term Fee</th>
<th>Fees Left</th>
<th>Payment</th>
<th>Status</th>
<th>Payment date</th> 
*/}

const FeesTableRow = ({ sno, term, fees }) => {

    // const [edit, setEdit] = useState(false)


    return (
        <tr>
            <td>{sno}</td>
            <td>{term}</td>
            <td>{(props.fees.totalFees) / 3}</td>
            <td>{(props.fees)}</td>
            <td><input type="text" /></td>
            <td></td>
            <td></td>
        </tr>
    )
}

export default FeesTableRow