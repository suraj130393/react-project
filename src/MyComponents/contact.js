import React from 'react'
import ship from "../images/clearance.webp"
const contact = () => {
  return (
    <div className="contect-section6" style={{ backgroundColor: '#fff', margin: '100px 112px', width: '1300px', marginleft: '255px!important' }}>
      <div className="container-fluid one pl--95">
        <div className="row g-lg-4 gy-5">
          <div className="col-lg-5">
            <div className="section-title1 two mb-5">
              <h2 className="aligns">Contact Details:</h2>
            </div>

            <div className="tab-pane fade show active" id="uae" role="tabpanel" aria-labelledby="uae-tab">
              <div className="selvices-centent two">
                <div className="tab-text-content">
                  <div className="contact-page">
                    <div className="container">
                      <div className="row g-lg-4 gy-5">
                        <div className="col-lg-10">
                          <img className="imgw" src={ship} alt="" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="cont-forms contact-form">
              <h2 className="color-brown">Get in Touch</h2>

   <form action="https://formspree.io/f/xpwleddo" method="post" className="cnt-form">
                <div className="col-12">
                  <div className="contact-page contct-form">
                    <div className="contact-form">
                      <div className="row">
                        <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                          <div className="form-item">
                            <label className="formLabel">Name <sup>*</sup></label>
                            <input type="text" name="name" className="form-style" />
                          </div>
                        </div>

                        <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                          <div className="form-item">
                            <label className="formLabel">Email <sup>*</sup></label>
                            <input type="email" name="email" className="form-style" />
                          </div>
                        </div>

                        <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                          <div className="form-item">
                            <label className="formLabel">Phone <sup>*</sup></label>
                            <input type="tel" name="mobile" className="form-style" />
                          </div>
                        </div>

                        <div className="col-xl-6 col-lg-6 col-md-6 col-sm-12">
                          <div className="form-item">
                            <label className="formLabel">Location <sup>*</sup></label>
                            <input type="text" name="location" className="form-style" />
                            <span id="company_err" className="err-msg"></span>
                          </div>
                        </div>

                        <div className="col-xl-12 col-lg-12">
                          <div className="form-item">
                            <label className="formLabel">Message</label>
                            <textarea name="message" cols="40" rows="10" className="form-style"></textarea>
                          </div>
                        </div>

                        <div className="col-md-12 mt-3">
                          <div className="form-input mb-3">
                            <div className="g-recaptcha" data-sitekey="6Lf5GpQrAAAAAHb0X4ixNAlXtmI7-U_sr00o2YEM"></div>
                          </div>
                        </div>

                        <div className="col-xl-12 col-lg-6">
                          <div className="btn-box justify-content-center">
                            <input
                              type="submit"
                              
                              className="btn-bhg primary-btn1 btn send-btn comment-btn"
                              value="Send a message"
                            />
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default contact
