import React from "react";
import "./MainCoach.css";
import { FaTrophy, FaGlobeAmericas, FaStar, FaUserGraduate, FaAward, FaUsers, FaGlobe } from 'react-icons/fa';

const MainCoach = () => {
  return (
    <section className="coach-section">
      <div className="section-header">
        <h2 className="section-title">Director & Head Coach</h2>
        <p className="section-subtitle">Leading the Next Generation of Cricket Champions</p>
      </div>
      
      <div className="coach-container">
        <div className="coach-card">
          <div className="coach-image-section">
            <div className="image-content">
              <div className="image-wrapper">
                <img 
                  src="assets/images/Player-Statistics/1.jpg" 
                  alt="Talib Ali - Director & Head Coach" 
                  className="coach-image" 
                />
                <div className="image-overlay">
                  <div className="coach-badge">
                        Head Coach
                  </div>
                </div>
              </div>
              
              <div className="coach-quick-info">
                <h3 className="coach-name">Talib Ali</h3>
                <p className="coach-title">Founder & Director</p>
                <div className="coach-credentials">
                  <span className="credential">
                    <FaUserGraduate  className="credential-icon" style={{ marginRight: '8px' }}/>
                          Bachelor of Science (B.Sc)
                  </span>
                  <span className="credential">
                    <FaUserGraduate className="credential-icon" style={{ marginRight: '8px' }}/>
                    Bachelor of Physical Education (BPED)
                  </span>
                  <span className="credential">
                    <FaAward className="credential-icon" style={{ marginRight: '8px' }} />
                    ICC Level I Coach
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="coach-bio-section">
            <div className="bio-header">
              <h3 className="bio-title">Professional Journey</h3>
              <div className="accent-line"></div>
            </div>
            
            <div className="coach-bio">
              <p className="bio-paragraph">
                Mr. Talib Ali, the Founder and Director of Greater Noida Cricket Club (GNCC), is a highly experienced cricket coach with a strong educational background. With a passion for cricket, he has mentored many players who have gone on to achieve success at state and national levels.
              </p>
              
              <div className="achievements-grid">
                <div className="achievement-item">
                  <div className="achievement-icon">
                    <FaTrophy  className="credential-icon"  />
                  </div>
                  <div className="achievement-text">
                    <h4>Playing Career</h4>
                    <p>UPCA Under-19, Under-23 squads, and Ranji Camp batsman</p>
                  </div>
                </div>
                <div className="achievement-item">
                  <div className="achievement-icon">
                    <FaGlobe className="credential-icon"/>
                  </div>
                  <div className="achievement-text">
                    <h4>International Coaching</h4>
                    <p>Batting & Fielding Coach for Indian Deaf Team at 2022 UAE World Championship</p>
                  </div>
                </div>
                <div className="achievement-item">
                  <div className="achievement-icon">
                    <FaStar className="credential-icon"/>
                  </div>
                  <div className="achievement-text">
                    <h4>GNCC Foundation</h4>
                    <p>Founded GNCC in 2016, creating a premier cricket development platform</p>
                  </div>
                </div>
              </div>

              <p className="bio-paragraph">
                Under his expert guidance, GNCC has become a nurturing ground for aspiring cricketers, emphasizing skill development, fitness, and strategic gameplay in a safe and inclusive environment. Many talented players have transformed into accomplished athletes through his mentorship.
              </p>
            </div>

            <div className="coach-stats">
              <div className="stat-item">
                <div className="stat-icon">
                  <FaAward size={32} />
                </div>
                <div className="stat-number">8+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <FaUsers size={32}/>
                </div>
                <div className="stat-number">500+</div>
                <div className="stat-label">Players Trained</div>
              </div>
              <div className="stat-item">
                <div className="stat-icon">
                  <FaTrophy size={32}/>
                </div>
                <div className="stat-number">50+</div>
                <div className="stat-label">State Level Players</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainCoach;