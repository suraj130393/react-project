import React from 'react'
import { Link } from 'react-router-dom';

const contsctus = () => {
  return (
    <section className="breadcrumb-sections">
  <div className="breadcrumb-contents">
    <h1>Contact Us</h1>
    <nav className="breadcrumb-navs">
      <Link to="/home">Home</Link> &gt; <span>Contact</span>
    </nav>
  </div>
</section>

  )
}

export default contsctus
