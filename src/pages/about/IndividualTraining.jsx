import React from "react";
import "./additional.css";

const IndividualTraining = () => {
  return (
    <section className="about-us-page">
      <div className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1>Individual Training</h1>
          <p>Personalized coaching, skill refinement, and focused development</p>
        </div>
      </div>

      <div className="about-section-container">
        <div className="about-box-container">
          <div className="about-content-section">
            <div className="about-section-header">
              <h2>Why Choose Individual Training?</h2>
              <div className="about-accent-line"></div>
            </div>
            <div className="about-text-content">
              <p>
                Individual training at GNCC is tailored to each player's unique needs. Our expert coaches provide one-on-one attention, helping players master techniques, overcome weaknesses, and achieve their personal goals.
              </p>
              <ul className="about-program-features">
                <li><i className="fa-solid fa-user"></i> Personalized skill assessment and planning</li>
                <li><i className="fa-solid fa-chalkboard-teacher"></i> One-on-one coaching sessions</li>
                <li><i className="fa-solid fa-bullseye"></i> Targeted drills for technical improvement</li>
                <li><i className="fa-solid fa-chart-line"></i> Progress tracking and feedback</li>
                <li><i className="fa-solid fa-star"></i> Confidence building and mental conditioning</li>
              </ul>
            </div>
          </div>
          <div className="about-image-section">
            <div className="about-main-image">
              <img src="assets/images/gncc/individual-training.jpg" alt="Individual Training Session" />
            </div>
            <div className="about-secondary-images">
              <div className="about-image-wrapper">
                <img src="assets/images/gncc/skill.jpg" alt="Skill Development" />
              </div>
              <div className="about-image-wrapper">
                <img src="assets/images/gncc/focus.jpg" alt="Focus" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about-section-container about-cta-banner">
        <div className="about-cta-content">
          <h2>Ready for Personal Coaching?</h2>
          <p>Unlock your full potential with GNCC's individual training programs. Get started today!</p>
          <button className="about-primary-btn">
            <i className="fa-solid fa-calendar-check" /> Book an Individual Session
          </button>
        </div>
      </div>
    </section>
  );
};

export default IndividualTraining;
