import React from 'react'
import { Link } from 'react-router-dom'
import '../stylesheets/content.css'

const Public = () => {
    return (
        <div className='main'>
            <img src="public-caro.jpg" alt="" className='wd-100 ht-70vh black-shade' />
            <div className='school-name'>
                <h1>XYZ High School</h1>
            </div>
            <Link to={"/login"}>Login</Link> <br />
        </div>
    )
}

export default Public