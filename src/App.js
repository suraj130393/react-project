import React from 'react';
import logo from './logo.svg'; 
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from "./MyComponents/Header";
import Footer from './MyComponents/Footer';

import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import Partners from './Pages/Partners';
import Careers from './Pages/Careers';
import Contact from './Pages/Contact';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/Home" element={<Home/>} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;