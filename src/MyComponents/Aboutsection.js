import React from 'react'
import { Link } from 'react-router-dom';
import Miss from '../images/mis.jpg'
import Viss from '../images/viss.jpg'
import Value from '../images/value.jpg'
const Aboutsection = () => {
  return (
    <div className="responsive-container-block bigContainer">
  <div className="responsive-container-block Container">
    <img className="mainImg" src={Miss}/>
    <div className="allText aboveText">
      <p className="text-blk headingText">
      Our Mission
      </p>
      <p className="text-blk subHeadingText">
        Delivering Possibilities, One Route at a Time!
      </p>
      <p className="text-blk descriptions">
        Our mission is to revolutionize the logistics industry by delivering seamless, sustainable, and customer-focused solutions that drive growth and efficiency. We aim to simplify supply chain operations by combining operational excellence, advanced technology, and deep industry expertise to provide end-to-end logistics support. We are committed to building long-term partnerships through transparency, reliability, and a relentless pursuit of improvement in everything we do.
      </p>
      <Link className="explore" to="/home">
        Explore
      </Link>
    </div>
  </div>
  <div className="responsive-container-block Container bottomContainer bg-about-col">
    <img className="mainImg" src={Viss}/>
    <div className="allText bottomText">
      <p className="text-blk headingText">
        Our Vision
      </p>
      <p className="text-blk subHeadingText">
       Empowering Global Trade Through Smart Logistics!
      </p>
      <p className="text-blk descriptions">
       Our vision is to become a global leader in logistics, known for redefining the standards of speed, service, and sustainability. We aspire to create a future where logistics is smarter, greener, and more interconnected—empowering businesses of all sizes to scale with agility and confidence. By harnessing innovation, nurturing talent, and upholding integrity, we envision a world where our logistics solutions are the driving force behind every successful delivery.
      </p>
      <Link className="explore" to="/home">
        Explore
      </Link>
    </div>
  </div>
    <div className="responsive-container-block Container">
    <img className="mainImg" src={Value}/>
    <div className="allText aboveText">
      <p className="text-blk headingText">
        Our Core Value
      </p>
      <p className="text-blk subHeadingText">
       Driven by Excellence, Powered by Purpose!
      </p>
      <p className="text-blk descriptions">
        We are committed to transforming logistics through customer-focused innovation, operational integrity, and sustainable practices. By combining advanced technology with deep industry expertise, we deliver seamless, end-to-end solutions that simplify supply chains and fuel long-term growth. Our foundation is built on transparency, reliability, and a relentless drive for continuous improvement—ensuring every route we take delivers real possibilities.
      </p>
     <Link className="explore" to="/home">
        Explore
      </Link>
    </div>
  </div>
</div>
  )
}

export default Aboutsection
