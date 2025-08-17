import React from 'react'
import frights from '../images/frights.jpg';
import baners from '../images/baners.jpg';
import shipping from '../images/shipping.jpg';

const Main = () => {
  return (
     <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={frights} className="d-block w-100" alt="..."/>
      <div className="carousel-caption d-none d-md-block">
        <h1>Reliable Logistics, On Time – Every Time </h1>
        <p>From local deliveries to global freight, we ensure your goods reach their destination safely and on schedule. Trust us to keep your business moving.</p>
      </div>
    </div>
    <div className="carousel-item">
      <img src={shipping} className="d-block w-100" alt="..."/>
      <div className="carousel-caption d-none d-md-block">
        <h1>Your Supply Chain, Simplified</h1>
        <p>Streamline your logistics with our end-to-end solutions. Warehousing, transport, and tracking — all under one roof, all in real time.</p>
      </div>
    </div>
    <div className="carousel-item">
      <img src={baners} className="d-block w-100" alt="..."/>
      <div className="carousel-caption d-none d-md-block">
        <h1>Delivering Excellence in Every Mile  </h1>
        <p>We provide fast, secure, and cost-effective logistics tailored to your business needs. Let’s move your world with precision and care.</p>
      </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
  )
}

export default Main
