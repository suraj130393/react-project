import React from 'react'
import ship from "../images/baners.jpg";
import ship1 from "../images/air-frights.jpg";
import ship2 from "../images/ser2.jpg";
import ship3 from "../images/seap.jpg";
import ship4 from "../images/airs.jpg";
import ship5 from "../images/importsclear.jpg";
const Servicescarousal = () => {
  return (
   <section id="advertisers" className="advertisers-service-sec pt-5 pb-5">
  <div className="container">
    <div className="row">
      <div className="section-header text-center">
        <h2 className="fw-bold fs-1">
          Our
          <span className="b-className-secondary"> Logistic </span>Services
        </h2>
        <p className="sec-icon"><i className="fa-solid fa-gear"></i></p>
      </div>
    </div>
    <div className="row mt-5 mt-md-4 row-cols-1 row-cols-sm-1 row-cols-md-3 justify-content-center">
      <div className="col">
        <div className="service-card">
          <div className="">
            <img className="cardimg" src={ship}/>
          </div>
          <h3>Tracking Lead</h3>
          <p>
            Stay in control with real-time shipment tracking. Monitor your cargo every step of the way with advanced visibility tools designed to keep your supply chain transparent and efficient.
          </p>
        </div>
      </div>
      <div className="col">
        <div className="service-card">
         <div className="">
            <img className="cardimg" src={ship1}/>
          </div>
          <h3>Advanced Targeting solution</h3>
          <p>
            Optimize delivery routes and cargo allocation using intelligent targeting systems. Our data-driven approach ensures your shipments reach the right place, at the right time, with precision.
          </p>
        </div>
      </div>
      <div className="col">
        <div className="service-card">
          <div className="">
            <img className="cardimg" src={ship2}/>
          </div>
          <h3>Global Reach & Quality Traffic</h3>
          <p>
            Expand your business globally with our wide-reaching logistics network. We ensure reliable shipping lanes and high-quality delivery traffic across major international ports.
          </p>
        </div>
      </div>
      <div className="col">
        <div className="service-card">
          <div className="">
            <img className="cardimg" src={ship3}/>
          </div>
          <h3>Flexible pricing models</h3>
          <p>
            Choose the pricing structure that fits your business. Whether it's volume-based, route-optimized, or subscription-based, our flexible plans offer the best value for your logistics needs.</p>
        </div>
      </div>
      <div className="col">
        <div className="service-card">
         <div className="">
            <img className="cardimg" src={ship4}/>
          </div>
          <h3>Advanced optimization technologies</h3>
          <p>
           Maximize efficiency with AI-powered route planning, container load optimization, and predictive analytics — all tailored to reduce costs and improve delivery timelines.
          </p>
        </div>
      </div>
      <div className="col">
        <div className="service-card">
         <div className="">
            <img className="cardimg" src={ship5}/>
          </div>
          <h3>Best Account management team</h3>
          <p>
            Receive personalized support from logistics experts who understand your business. Our dedicated account managers ensure smooth coordination and proactive problem-solving at every stage.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
  )
}

export default Servicescarousal
