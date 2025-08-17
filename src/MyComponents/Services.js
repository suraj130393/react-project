import React from 'react'
import { Link } from 'react-router-dom'

const Services = () => {
  return (
    <div className="container-fluid services-sec">
   <section class="service-grid pb-5 pt-5">
            <div class="container">
                <div class="row">
                    <div class="col-xl-12 text-center mb-4">
                        <div class="service-title">
                            <h4>Our Services</h4>
                        </div>
                    </div>
                </div>
                <div class="row">
                    <div class="col-lg-4 col-md-6 text-center mb-3">
                        <div class="service-wrap">
                            <div class="service-icon">
                                <i class="fas fa-layer-group"></i>
                            </div>
                            <h4>Efficient Shipping Solutions</h4>
                            <p>We provide fast and reliable shipping services to ensure that your products reach their destination on time. Our solutions are designed for efficiency, ensuring seamless deliveries for both local and international shipments.</p>
                            <Link  to="/services">Read More</Link>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6 text-center mb-3">
                        <div class="service-wrap">
                            <div class="service-icon">
                                <i class="far fa-chart-bar"></i>
                            </div>
                            <h4>HFully Customizable Delivery Options</h4>
                            <p>Our logistics services offer customizable shipping plans that fit your specific needs. Whether you need expedited shipping, bulk transport, or special handling, we tailor our services to match your business requirements.</p>
                            <Link  to="/services">Read More</Link>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6 text-center mb-3">
                        <div class="service-wrap">
                            <div class="service-icon">
                                <i class="fas fa-database"></i>
                            </div>
                            <h4>Global Shipping Coverage</h4>
                            <p>Expand your reach with our global shipping services. From North America to Europe and Asia, we offer a comprehensive network of trusted delivery partners to ensure your shipments arrive safely.</p>
                            <Link  to="/services">Read More</Link>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6 text-center mb-3">
                        <div class="service-wrap">
                            <div class="service-icon">
                                <i class="fas fa-cogs"></i>
                            </div>
                            <h4>Advanced Tracking and Monitoring</h4>
                            <p>Stay in control with real-time tracking and monitoring of your shipments. Our advanced tracking technology lets you follow your package every step of the way, providing full visibility and peace of mind.</p>
                            <Link  to="/services">Read More</Link>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6 text-center mb-3">
                        <div class="service-wrap">
                            <div class="service-icon">
                                <i class="fas fa-chart-pie"></i>
                            </div>
                            <h4>Optimized for Speed and Reliability</h4>
                            <p>Our logistics solutions are optimized for speed and reliability. We ensure that every shipment is processed quickly and accurately, reducing delays and providing you with the best delivery times possible.</p>
                            <Link  to="/services">Read More</Link>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6 text-center mb-3">
                        <div class="service-wrap">
                            <div class="service-icon">
                                <i class="fas fa-thumbs-up"></i>
                            </div>
                            <h4>24/7 Dedicated Customer Support</h4>
                            <p>Our dedicated support team is available around the clock to assist with any shipping or logistics-related queries. Whether you need assistance with a delivery issue or general inquiries, we’re here to help, 24/7.</p>
                            <Link  to="/services">Read More</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </div>
  )
}

export default Services
