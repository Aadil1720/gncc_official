import React from "react";
import { useNavigate } from "react-router-dom";
import './Services.css';

const Services = () => {
  const navigate = useNavigate();

  const services = [
    {
      id: "personal-coaching",
      title: "Personal Coaching",
      description: "One-on-one professional coaching to enhance your cricket skills.",
      icon: "fa-user-graduate",
      details: {
        features: [
          "Individual skill assessment and analysis",
          "Personalized training programs",
          "Video analysis and feedback sessions",
          "Mental conditioning and strategy development",
          "Regular progress tracking and evaluation"
        ],
        duration: "1-2 hours per session",
        pricing: "Starting at $50/session",
        image: "/images/coaching.jpg"
      }
    },
    {
      id: "advanced-training",
      title: "Advanced Training",
      description: "Intensive training programs to boost your performance.",
      icon: "fa-dumbbell",
      details: {
        features: [
          "Advanced technical skill development",
          "Strength and conditioning programs",
          "Match simulation and scenario training",
          "High-performance equipment usage",
          "Professional coaching staff"
        ],
        duration: "3-6 month programs",
        pricing: "Custom packages available",
        image: "/images/training.jpg"
      }
    },
    {
      id: "tournaments-matches",
      title: "Tournaments & Matches",
      description: "Compete in local and national tournaments with expert guidance.",
      icon: "fa-trophy",
      details: {
        features: [
          "Tournament registration and management",
          "Team selection and strategy sessions",
          "Travel and accommodation arrangements",
          "Professional umpiring and facilities",
          "Prize money and recognition"
        ],
        duration: "Seasonal tournaments",
        pricing: "Varies by tournament",
        image: "/images/tournaments.jpg"
      }
    },
    {
      id: "fitness-nutrition",
      title: "Fitness & Nutrition",
      description: "Personalized fitness and nutrition plans for optimal performance.",
      icon: "fa-apple-alt",
      details: {
        features: [
          "Customized diet plans for athletes",
          "Sports-specific fitness training",
          "Body composition analysis",
          "Supplement guidance",
          "Recovery and injury prevention"
        ],
        duration: "Ongoing support",
        pricing: "Monthly plans from $75",
        image: "/images/fitness.jpg"
      }
    },
  ];

  const handleSeeMore = (service) => {
    navigate(`/services/${service.id}`, { state: { service } });
  };

  return (
    <section className="services linear-bg">
      <div className="heading">
        <h2>Our Services</h2>
        <p>
          <i className="fa-solid fa-trophy" /> Center of Excellence & Achievements{" "}
          <i className="fa-solid fa-trophy" />
        </p>
      </div>

      {/* <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="card-glass">
              <div className="icon">
                <i className={`fa ${service.icon}`} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button 
                className="see-more" 
                onClick={() => handleSeeMore(service)}
              >
                See More
              </button>
            </div>
          </div>
        ))}
      </div> */}

      
{/* ========== PROGRAMS & TRAINING METHODOLOGY ========== */}
<div className="about-section-container about-programs-section">
  <div className="about-section-header about-center-align">
    <h2>Our Training Methodology</h2>
    <div className="about-accent-line about-center"></div>
    <p className="about-section-subtitle">Structured programs designed for comprehensive player development</p>
  </div>
  
  <div className="about-programs-grid">
    <div className="about-program-card">
      <div className="about-program-icon">
        <i className="fa-solid fa-child" />
      </div>
      <h3>Junior Development Program</h3>
      <p>For ages 8-12 years, focusing on fundamental skills, coordination, and love for the game</p>
      <ul className="about-program-features">
        <li><i className="fa-solid fa-baseball-bat-ball" /> Basic batting & bowling techniques</li>
        <li><i className="fa-solid fa-baseball-bat-ball" /> Fielding fundamentals</li>
        <li><i className="fa-solid fa-brain" /> Game awareness development</li>
        <li><i className="fa-solid fa-face-laugh" /> Fun-based learning approach</li>
      </ul>
      <div className="about-program-footer">
        <span className="about-age-badge">Ages 8-12</span>
      </div>
    </div>
    
    <div className="about-program-card">
      <div className="about-program-icon">
        <i className="fa-solid fa-user-graduate" />
      </div>
      <h3>Advanced Training Program</h3>
      <p>For ages 13-18 years, focusing on competitive skills and match preparation</p>
      <ul className="about-program-features">
        <li><i className="fa-solid fa-gears" /> Advanced technical coaching</li>
        <li><i className="fa-solid fa-chess" /> Match strategy & tactics</li>
        <li><i className="fa-solid fa-dumbbell" /> Physical conditioning</li>
        <li><i className="fa-solid fa-brain" /> Mental toughness training</li>
      </ul>
      <div className="about-program-footer">
        <span className="about-age-badge">Ages 13-18</span>
      </div>
    </div>
    
    <div className="about-program-card">
      <div className="about-program-icon">
        <i className="fa-solid fa-trophy" />
      </div>
      <h3>Elite Performance Program</h3>
      <p>For state-level players aiming for professional cricket careers</p>
      <ul className="about-program-features">
        <li><i className="fa-solid fa-user-pen" /> Individualized training plans</li>
        <li><i className="fa-solid fa-video" /> Advanced video analysis</li>
        <li><i className="fa-solid fa-flag" /> Exposure to competitive tournaments</li>
        <li><i className="fa-solid fa-briefcase" /> Professional career guidance</li>
      </ul>
      <div className="about-program-footer">
        <span className="about-age-badge">State Level</span>
      </div>
    </div>
  </div>
</div>

    </section>
  );
};

export default Services;