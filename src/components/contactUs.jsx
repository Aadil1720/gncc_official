import React, { useState } from 'react';
import './contactUs.css';
import { IoLocation } from "react-icons/io5";
import { FaPhoneAlt, FaCheck, FaPaperPlane } from "react-icons/fa";
import { GrMail } from "react-icons/gr";

const ContactUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    
    const name = event.target.name.value;
    const email = event.target.email.value;
    const message = event.target.message.value;
    const mailto = `mailto:?subject=Message from ${name}&body=Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;

    // Create an anchor element and simulate a click event
    const mailLink = document.createElement("a");
    mailLink.href = mailto;
    mailLink.style.display = "none";
    document.body.appendChild(mailLink);
    mailLink.click();
    document.body.removeChild(mailLink);
    
    // Reset form after submission
    setTimeout(() => {
      event.target.reset();
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="contact-container">
      {/* Header Section */}
      <div className="contact-header">
        <h1>Get In Touch With GNCC</h1>
        <p>We're here to help you achieve your cricket dreams. Reach out to us for training, facilities, and professional coaching!</p>
      </div>

      <div className='contact-wrapper'>
        {/* Left Section - Contact Info */}
        <div className='contact-us-info'>
          <div className="info-card">
            <h1>Why Choose GNCC?</h1>
            <ul className="why-choose-us">
              <li>
                <span className="icon-wrapper">
                  <FaCheck />
                </span>
                <span>10+ Years of Coaching Excellence</span>
              </li>
              <li>
                <span className="icon-wrapper">
                  <FaCheck />
                </span>
                <span>Trained Over 500+ Aspiring Cricketers</span>
              </li>
              <li>
                <span className="icon-wrapper">
                  <FaCheck />
                </span>
                <span>Fast & Reliable Support</span>
              </li>
              <li>
                <span className="icon-wrapper">
                  <FaCheck />
                </span>
                <span>Professional & Certified Coaches</span>
              </li>
              <li>
                <span className="icon-wrapper">
                  <FaCheck />
                </span>
                <span>State-of-the-Art Training Facilities</span>
              </li>
            </ul>
          </div>
          
          {/* Contact Information */}
          <div className="contact-details">
            <h2>Contact Information</h2>
            <div className="contact-item">
              <div className="contact-icon-wrapper">
                <IoLocation />
              </div>
              <div className="contact-text">
                <h4>Location</h4>
                <p>Kaushalya World School, Greater Noida</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon-wrapper">
                <FaPhoneAlt />
              </div>
              <div className="contact-text">
                <h4>Phone</h4>
                <p>+91 7291881234</p>
                <p>+91 7982280974</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon-wrapper">
                <GrMail />
              </div>
              <div className="contact-text">
                <h4>Email</h4>
                <p>gncc@ac.in</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="contact-form-wrapper">
          <div className="contact-form">
            <div className="form-header">
              <h2>Send us a Message</h2>
              <p>Fill out the form below and we'll get back to you shortly</p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <div className="input-wrapper">
                  <input type="text" id="name" name="name" placeholder=" " required />
                  <label htmlFor="name">Your Name</label>
                </div>
              </div>
              <div className="form-group">
                <div className="input-wrapper">
                  <input type="email" id="email" name="email" placeholder=" " required />
                  <label htmlFor="email">Email Address</label>
                </div>
              </div>
              <div className="form-group">
                <div className="input-wrapper">
                  <textarea id="message" name="message" placeholder=" " rows="5" required></textarea>
                  <label htmlFor="message">Your Message</label>
                </div>
              </div>
              <button type="submit" className={isSubmitting ? 'submitting' : ''}>
                {isSubmitting ? (
                  <>
                    <div className="spinner"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="map-section">
        <div className="section-header">
          <h2>Find Us Here</h2>
          <p>Visit our world-class cricket training facility at Greater Noida</p>
        </div>
        <div className="gmap-frame">
          <iframe 
            width="100%" 
            height="500" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight="0" 
            marginWidth="0" 
            src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Greater%20Noida%20Cricket%20Club%20Ground%20(%20GNCC%20GROUND%20),%20Pi%20I%20&amp;%20II,%20Greater%20Noida,%20Uttar%20Pradesh%20201310+(Greater%20Noida%20Cricket%20Club%20)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
            title="GNCC Location"
          >
          </iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;