import React from 'react'
import { Link } from 'react-router-dom';
import Trans from "../images/trans.jpg"

const sec = () => {
  return (
   <div className="responsive-container-block bigContainer">
  <div className="responsive-container-block Container bottomContainer">
    <div className="ultimateImg">
      <img className="mainImgs" src={Trans}/>
      <div className="purpleBox">
        <p className="purpleText">
You'll receive a tracking number once your order has been shipped, so you can follow its journey in real time.         </p>
        <img className="stars" src="https://workik-widget-assets.s3.amazonaws.com/widget-assets/images/mp5.svg"/>
      </div>
    </div>
    <div className="allText bottomText">
      <p className="text-blk headingText">
        About Shipp
      </p>
      <p className="text-blk subHeadingText">
Our Commitment to Safe, Fast, and Transparent Shipping for Every Order!</p>
      <p className="text-blk descriptions">
       We offer fast and reliable shipping to your doorstep. All orders are processed within 1–2 business days, with estimated delivery times ranging from 3–7 business days depending on your location. You'll receive a tracking number once your order has been shipped, so you can follow its journey in real time. We partner with trusted carriers to ensure your items arrive safely and on time. Please note that delivery times may vary during holidays or due to unforeseen delays.
      </p>
      <Link className="explore" to="/services">
        View Services
      </Link>
    </div>
  </div>
</div>
  )
}

export default sec
