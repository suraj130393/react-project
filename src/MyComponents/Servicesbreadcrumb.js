import React from 'react'
import { Link } from 'react-router-dom';

const Servicesbreadcrumb = () => {
  return (
   <section className="breadcrumb-section">
  <div className="breadcrumb-content">
    <h1>Services</h1>
    <nav className="breadcrumb-nav">
      <Link to="/home">Home</Link> &gt; <span>Services</span>
    </nav>
  </div>
</section>
  )
}

export default Servicesbreadcrumb
