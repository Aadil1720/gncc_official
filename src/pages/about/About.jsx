import React from "react";
import CountArea from "../../components/CountArea";
import "./additional.css"


const AboutUs = () => {
  return (
    <section className="about-us-page"> {/* Added unique class */}
      {/* ========== PAGE HEADING ========== */}
      {/* <div className="about-page-heading">
        <h1>About GNCC</h1>
        <div className="about-divider">
          <i className="fa-solid fa-baseball-bat-ball" />
          <span>Greater Noida Cricket Club</span>
          <i className="fa-solid fa-baseball-bat-ball" />
        </div>
        <p className="about-subtitle">Excellence in Cricket Coaching Since 2016</p>
      </div> */}

      {/* ========== SECTION 1 : ABOUT GNCC ========== */}
      <div className="about-section-container">
        <div className="about-box-container">

           <div className="about-content-section">
            <div className="about-section-header">
              <h2>Building Players. Shaping Futures.</h2>
              <div className="about-accent-line"></div>
            </div>
            
            <div className="about-text-content">
              <p>
                Founded in 2016, <strong>Greater Noida Cricket Club (GNCC)</strong> is a leading cricket academy operating successfully in the Greater Noida and Dadri campuses of Kaushalya World School. We are a performance-driven institution focused on providing high-quality cricket coaching, affordable training for all backgrounds, and proper cricketing pathways for young players.
              </p>
              
              <div className="about-stats-highlight">
                <div className="about-stat-item">
                  <div className="about-stat-icon">
                    <i className="fa-solid fa-user-tie" />
                  </div>
                  <div className="about-stat-content">
                    <h4>Mr. Talib Ali</h4>
                    <p>Head Coach & Founder</p>
                  </div>
                </div>
                
                <div className="about-stat-item">
                  <div className="about-stat-icon">
                    <i className="fa-solid fa-users" />
                  </div>
                  <div className="about-stat-content">
                    <h4>500+</h4>
                    <p>Players Trained</p>
                  </div>
                </div>
                
                <div className="about-stat-item">
                  <div className="about-stat-icon">
                    <i className="fa-solid fa-trophy" />
                  </div>
                  <div className="about-stat-content">
                    <h4>50+</h4>
                    <p>State & District Selections</p>
                  </div>
                </div>
              </div>
              
              <p>
                Our training philosophy focuses on technical excellence, fitness, match awareness, and character building. With modern tools like bowling machines, concrete & turf wickets, astro turf nets, fitness modules, and structured assessments, GNCC ensures complete development of every player. Many of our athletes have represented UPCA, Assam, Odisha, Arunachal, and district teams across India.
              </p>
            </div>
          </div>
          
          <div className="about-image-section">
            <div className="about-main-image">
              <img
                src="assets/images/gncc/image6.jpg"
                alt="GNCC Training Session"
              />
            </div>
            <div className="about-secondary-images">
              <div className="about-image-wrapper">
                <img
                  src="assets/images/gncc/image4.jpg"
                  alt="GNCC Facilities"
                />
              </div>
              <div className="about-image-wrapper">
                <img
                  src="assets/images/gncc/image3.jpg"
                  alt="GNCC Players"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========== COUNTER SECTION ========== */}
      <CountArea />

      {/* ========== SECTION 2 : OUR VISION ========== */}
      <div className="about-section-container about-vision-section">
        <div className="about-box-container about-reverse-layout">
          <div className="about-content-section">
            <div className="about-section-header">
              <h2>Our Vision & Mission</h2>
              <div className="about-accent-line"></div>
            </div>
            
            <div className="about-text-content">
              <p>
                GNCC believes sports is a tool for <strong>holistic youth development</strong>. We're committed to providing every young player with access to affordable, quality coaching regardless of financial background. Cricket builds discipline, confidence, ethics, and leadership - qualities that extend beyond the field.
              </p>
              
              <div className="about-features-grid">
                <div className="about-feature-item">
                  <div className="about-feature-icon">
                    <i className="fa-solid fa-dumbbell" />
                  </div>
                  <div className="about-feature-content">
                    <h4>Modern Facilities</h4>
                    <p>Turf wickets, Astro turf, Bowling machines & more</p>
                  </div>
                </div>
                
                <div className="about-feature-item">
                  <div className="about-feature-icon">
                    <i className="fa-solid fa-graduation-cap" />
                  </div>
                  <div className="about-feature-content">
                    <h4>Expert Coaching</h4>
                    <p>Certified & experienced coaching staff</p>
                  </div>
                </div>
                
                <div className="about-feature-item">
                  <div className="about-feature-icon">
                    <i className="fa-solid fa-medal" />
                  </div>
                  <div className="about-feature-content">
                    <h4>Holistic Development</h4>
                    <p>Technical, tactical & fitness training</p>
                  </div>
                </div>
              </div>
              
              <p>
                With yearly programs, summer/winter camps, inter-academy leagues, and exposure to national & international players, GNCC continues to raise the standard of cricket training. Our vision is to create champions who play with discipline, integrity, and a never-give-up attitude—on and off the field.
              </p>
            </div>
          </div>

          <div className="about-image-section">
            <div className="about-main-image">
              <img
                src="assets/images/gncc/image4.jpg"
                alt="GNCC Vision"
              />
            </div>
            <div className="about-secondary-images">
              <div className="about-image-wrapper">
                <img
                  src="assets/images/gncc/image2.jpg"
                  alt="GNCC Training"
                />
              </div>
              <div className="about-image-wrapper">
                <img
                  src="assets/images/gncc/image5.jpg"
                  alt="GNCC Achievements"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

{/* ========== FACILITIES SHOWCASE ========== */}
<div className="about-section-container about-facilities-section">
  <div className="about-section-header about-center-align">
    <h2>World-Class Training Facilities</h2>
    <div className="about-accent-line about-center"></div>
    <p className="about-section-subtitle">Professional infrastructure for professional results</p>
  </div>
  
  <div className="about-facilities-grid">
    <div className="about-facility-card">
      <div className="about-facility-image">
        <img src="assets/images/facilities/turf-wicket.jpg" alt="Turf Wicket" />
        <div className="about-facility-overlay">
          <i className="fa-solid fa-grass" />
        </div>
      </div>
      <div className="about-facility-content">
        <h3>Turf Wickets</h3>
        <p>Professional-grade turf pitches matching international standards for realistic match practice</p>
        <span className="about-facility-tag">Premium</span>
      </div>
    </div>
    
    <div className="about-facility-card">
      <div className="about-facility-image">
        <img src="assets/images/facilities/astro-turf.jpg" alt="Astro Turf" />
        <div className="about-facility-overlay">
          <i className="fa-solid fa-layer-group" />
        </div>
      </div>
      <div className="about-facility-content">
        <h3>Astro Turf Nets</h3>
        <p>High-quality synthetic turf practice nets for all-weather training sessions</p>
        <span className="about-facility-tag">All-Weather</span>
      </div>
    </div>
    
    <div className="about-facility-card">
      <div className="about-facility-image">
        <img src="assets/images/facilities/bowling-machine.png" alt="Bowling Machine" />
        <div className="about-facility-overlay">
          <i className="fa-solid fa-robot" />
        </div>
      </div>
      <div className="about-facility-content">
        <h3>Bowling Machines</h3>
        <p>Advanced bowling machines for technical refinement and facing various deliveries</p>
        <span className="about-facility-tag">Advanced Tech</span>
      </div>
    </div>
    
    <div className="about-facility-card">
      <div className="about-facility-image">
        <img src="assets/images/facilities/fitness-area.jpg" alt="Fitness Area" />
        <div className="about-facility-overlay">
          <i className="fa-solid fa-dumbbell" />
        </div>
      </div>
      <div className="about-facility-content">
        <h3>Fitness Training Zone</h3>
        <p>Dedicated area with modern equipment for strength, conditioning and agility training</p>
        <span className="about-facility-tag">Complete Fitness</span>
      </div>
    </div>
  </div>
  
  <div className="about-additional-facilities">
    <div className="about-amenities-header">
      <h3>Additional Premium Amenities</h3>
      <p>Everything you need for complete cricket development</p>
    </div>
    <div className="about-amenities-grid">
      <div className="about-amenity-card">
        <div className="about-amenity-icon">
          <i className="fa-solid fa-sun" />
        </div>
        <div className="about-amenity-content">
          <h4>Day & Night Practice</h4>
          <p>Floodlit facilities for extended training hours</p>
        </div>
      </div>
      <div className="about-amenity-card">
        <div className="about-amenity-icon">
          <i className="fa-solid fa-home" />
        </div>
        <div className="about-amenity-content">
          <h4>Hostel Accommodation</h4>
          <p>Separate hostels for boys & girls with full boarding</p>
        </div>
      </div>
      <div className="about-amenity-card">
        <div className="about-amenity-icon">
          <i className="fa-solid fa-bus" />
        </div>
        <div className="about-amenity-content">
          <h4>Transport Service</h4>
          <p>Convenient pick & drop facility available</p>
        </div>
      </div>
      <div className="about-amenity-card">
        <div className="about-amenity-icon">
          <i className="fa-solid fa-swimmer" />
        </div>
        <div className="about-amenity-content">
          <h4>Swimming Pool</h4>
          <p>Olympic-sized pool for recovery and fitness</p>
        </div>
      </div>
      <div className="about-amenity-card">
        <div className="about-amenity-icon">
          <i className="fa-solid fa-utensils" />
        </div>
        <div className="about-amenity-content">
          <h4>Nutrition Guidance</h4>
          <p>Professional diet planning and guidance</p>
        </div>
      </div>
    </div>
  </div>
</div>

{/* ========== CTA BANNER ========== */}
<div className="about-cta-banner">
  <div className="about-cta-content">
    <div className="about-cta-text">
      <h2>Ready to Begin Your Cricket Journey?</h2>
      <p>Join 500+ players who have transformed their game at GNCC. Start your path to excellence today!</p>
    </div>
    <div className="about-cta-stats">
      <div className="about-cta-stat">
        <span className="about-cta-number">500+</span>
        <span className="about-cta-label">Players Trained</span>
      </div>
      <div className="about-cta-stat">
        <span className="about-cta-number">50+</span>
        <span className="about-cta-label">State Selections</span>
      </div>
      <div className="about-cta-stat">
        <span className="about-cta-number">9+</span>
        <span className="about-cta-label">Years Experience</span>
      </div>
    </div>
    <div className="about-cta-buttons">
      <button className="about-primary-btn">
        <i className="fa-solid fa-calendar-check" />
        Book a Trial Session
      </button>
      <button className="about-secondary-btn">
        <i className="fa-solid fa-phone" />
        Contact Us Now
      </button>
    </div>
  </div>
</div>
    </section>
  );
};

export default AboutUs;