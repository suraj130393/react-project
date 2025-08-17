import React from 'react'
import Trans from "../images/airs.jpg"
import { Link } from 'react-router-dom'

const Aboutbreadcrumb = () => {
  return (
<div className="breadcrumb-container"> {/* Fixing typo here */}

  <nav className="breadcrumb-sec">
  <h1>About Us</h1>

    <ol className="breadcrumb">
        
      <li className="breadcrumb-item"><Link to="/home">Home</Link></li>
      <li className="breadcrumb-item active" aria-current="page">
        <span>About Us</span>
      </li>
    </ol>
  </nav>
</div>
  )
}

export default Aboutbreadcrumb
