import React from 'react'
import { Link } from 'react-router-dom';
import logo from '../images/Logo1.png';
const Footer = () => {
  return (
    <div className="container navbar-dark bg-dark">
      <footer className="row row-cols-1 row-cols-sm-2 row-cols-md-5 py-5 border-top">
        <div className="col mb-3">
          <Link class="navbar-brand logo-align" to="/home">
      <img src={logo} alt="" width="100%" height="100"/>
    </Link>
    <p className="text-body">Please note that delivery times may vary during holidays or due to unforeseen delays.</p>
        </div>

         <div className="col mb-3">
          <h5>Links</h5>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/home">
                Home
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/services">
               Services
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/contact">
              Contact
              </Link>
            </li>
            
          </ul>
        </div>

          <div className="col mb-3">
          <h5>Links</h5>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/home">
                Home
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/services">
               Services
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/contact">
              Contact
              </Link>
            </li>
            
          </ul>
        </div>

          <div className="col mb-3">
          <h5>Links</h5>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/home">
                Home
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/services">
               Services
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/contact">
              Contact
              </Link>
            </li>
            
          </ul>
        </div>

       <div className="col mb-3">
          <h5>Links</h5>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/home">
                Home
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/services">
               Services
              </Link>
            </li>
            <li className="nav-item mb-2">
              <Link className="nav-link p-0 text-body-secondary" to="/contact">
              Contact
              </Link>
            </li>
            
          </ul>
        </div>
      </footer>
    </div>
  )
}

export default Footer
