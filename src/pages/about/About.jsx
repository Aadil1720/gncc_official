import React from "react"
import { IoLocation } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { GrMail } from "react-icons/gr";
import CountArea from '../../components/CountArea'
const AboutUs=()=>{
    return( <section className="about">
        <div className="heading">
          <h2>about us</h2>
          <p>
            <i className="fa-solid fa-baseball-bat-ball" />
            Cricket Enthusiasts United
            <i className="fa-solid fa-baseball-bat-ball" />
          </p>
        </div>
        <div className="box-container">
         
          <div className="image">
            <img
              className="sub-image1"
              src="assets/images/gncc/image6.jpg"
              alt="About Image 1"
            />
            <img
              className="sub-image2"
              src="assets/images/gncc/image4.jpg"
              alt="About Image 2"
            />
            <img
              className="sub-image3"
              src="assets/images/gncc/image3.jpg"
              alt="About Image 3"
            />
          </div>
          <div className="content">
          <h3>United by Cricket, Striving for Excellence</h3>
<p>
  At Greater Noida Cricket Club (GNCC), we believe in the power of teamwork, perseverance, and passion for the game. Our club thrives on a foundation of collaboration, dedication, and the relentless pursuit of excellence. Every player, coach, and staff member is committed to pushing the boundaries, ensuring that GNCC remains a beacon of success and sportsmanship. Together, we create an environment where every individual has the opportunity to grow, contribute, and be a part of a winning legacy.
</p>
            <div className="content-item">
              <div className="item">
                <i className="fa-solid fa-user-tie" />
                <div>
                  <p>coach</p>
                  <h4>six</h4>
                </div>
              </div>
              <div className="item">
                <i className="fa-solid fa-person-walking-with-cane" />
                <div>
                  <p>batsmen</p>
                  <h4>nine</h4>
                </div>
              </div>
              <div className="item">
                <i className="fa-solid fa-baseball" />
                <div>
                  <p>bowler</p>
                  <h4>twelwe</h4>
                </div>
              </div>
            </div>
            <p>
  At GNCC, we take immense pride in our accomplishments and are steadfast in nurturing a culture of excellence. Our commitment to creating a positive and competitive environment drives us to continually raise the bar. We invite you to join us on this journey, where every member is valued for their integrity, dedication, and teamwork. Together, we strive for greatness, aiming not only for success on the field but also for personal growth and collective triumph.
</p>
           
          </div>
        </div>
          <CountArea/>
        <div className="box-container">
       
          <div className="content">
          <h3>United by Cricket, Striving for Excellence</h3>
<p>
  At Greater Noida Cricket Club (GNCC), we believe in the power of teamwork, perseverance, and passion for the game. Our club thrives on a foundation of collaboration, dedication, and the relentless pursuit of excellence. Every player, coach, and staff member is committed to pushing the boundaries, ensuring that GNCC remains a beacon of success and sportsmanship. Together, we create an environment where every individual has the opportunity to grow, contribute, and be a part of a winning legacy.
</p>
            <div className="content-item">
              <div className="item">
                <i className="fa-solid fa-user-tie" />
                <div>
                  <p>coach</p>
                  <h4>six</h4>
                </div>
              </div>
              <div className="item">
                <i className="fa-solid fa-person-walking-with-cane" />
                <div>
                  <p>batsmen</p>
                  <h4>nine</h4>
                </div>
              </div>
              <div className="item">
                <i className="fa-solid fa-baseball" />
                <div>
                  <p>bowler</p>
                  <h4>twelwe</h4>
                </div>
              </div>
            </div>
            <p>
  At GNCC, we take immense pride in our accomplishments and are steadfast in nurturing a culture of excellence. Our commitment to creating a positive and competitive environment drives us to continually raise the bar. We invite you to join us on this journey, where every member is valued for their integrity, dedication, and teamwork. Together, we strive for greatness, aiming not only for success on the field but also for personal growth and collective triumph.
</p>
            
          </div>
          <div className="image">
            <img
              className="sub-image1"
              src="assets/images/gncc/image4.jpg"
              alt="About Image 1"
            />
            <img
              className="sub-image2"
              src="assets/images/gncc/image2.jpg"
              alt="About Image 2"
            />
            <img
              className="sub-image3"
              src="assets/images/gncc/image5.jpg"
              alt="About Image 3"
            />
          </div>
        </div>

        <div className="contact-us-info" style={{display:'flex', flexDirection:'row', justifyContent:'space-between'}}>
        
        <div>
          <h1>Why Choose Us?</h1>
          <ul className="why-choose-us" style={{ justifyContent: 'center' }}>
            <li>10+ Years of Coaching Excellence</li>
            <li>Trained Over 500+ Aspiring Cricketers</li>
            <li>Fast & Reliable Support</li>
            <li>Professional & Certified Coaches</li>
            <li>State-of-the-Art Training Facilities</li>
          </ul>
          <button className="contact-btn">Get in Touch</button>
        </div>
      </div>
      </section>)
}

export default AboutUs;