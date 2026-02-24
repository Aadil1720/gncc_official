import React from "react";
import { useLocation } from "react-router-dom";
import Testimonials from "./Testimonials"; // Adjust import path as needed
// import './ServiceDetails.css';

const ServiceDetails = () => {
  const location = useLocation();
  const { service } = location.state || {};

  // Mock student images - replace with your actual images
  const studentImages = [
    "/images/student1.jpg",
    "/images/student2.jpg",
    "/images/student3.jpg",
    "/images/student4.jpg"
  ];

  if (!service) {
    return (
      <div className="service-details-container">
        <div className="error-message">
          <h2>Service Not Found</h2>
          <p>Please select a service from our main services page.</p>
          <Link to="/services" className="back-btn">
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="service-details-container">
      {/* Hero Section */}
      <section className="service-hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <div className="service-icon-large">
              <i className={`fa ${service.icon}`} />
            </div>
            <h1>{service.title}</h1>
            <p className="hero-description">{service.description}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="service-main-content">
        <div className="content-grid">
          {/* Left Column - Features & Students */}
          <div className="main-column">
            {/* Features Section */}
            <div className="features-section">
              <h2>What's Included</h2>
              <div className="features-grid">
                {service.details.features.map((feature, index) => (
                  <div key={index} className="feature-card">
                    <div className="feature-icon">
                      <i className="fa fa-check-circle"></i>
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Students Section */}
            <div className="students-section">
              <h2>Our Students</h2>
              <div className="students-grid">
                {studentImages.slice(0, 2).map((image, index) => (
                  <div key={index} className="student-card">
                    <div className="student-image">
                      <img src={image} alt={`Student ${index + 1}`} />
                      <div className="student-overlay">
                        <div className="student-info">
                          <h4>Student {index + 1}</h4>
                          <p>Success Story</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Details & CTA */}
          <div className="details-sidebar">
            <div className="info-card">
              <h3>Service Details</h3>
              <div className="info-item">
                <div className="info-icon">
                  <i className="fa fa-clock"></i>
                </div>
                <div className="info-content">
                  <strong>Duration</strong>
                  <p>{service.details.duration}</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <i className="fa fa-dollar-sign"></i>
                </div>
                <div className="info-content">
                  <strong>Pricing</strong>
                  <p>{service.details.pricing}</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <i className="fa fa-users"></i>
                </div>
                <div className="info-content">
                  <strong>Group Size</strong>
                  <p>1-on-1 & Small Groups</p>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="cta-card">
              <h3>Ready to Get Started?</h3>
              <p>Join hundreds of athletes who have improved their game with our professional coaching.</p>
              <div className="cta-buttons">
                <button className="cta-primary">
                  <i className="fa fa-calendar"></i>
                  Book Now
                </button>
                <button className="cta-secondary">
                  <i className="fa fa-phone"></i>
                  Contact Us
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="stats-card">
              <h3>Success Metrics</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-number">95%</div>
                  <div className="stat-label">Success Rate</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">200+</div>
                  <div className="stat-label">Students Trained</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">4.9</div>
                  <div className="stat-label">Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />
    </div>
  );
};

export default ServiceDetails;