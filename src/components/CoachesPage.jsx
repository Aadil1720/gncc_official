import React from "react";
import './Coaches.css';

const CoachesPage = ({ coaches }) => {
  return (
    <section className="coaches-page-section">
      <div className="heading">
        <h2>Meet Our Full Coaching Team</h2>
        <p>Expert trainers dedicated to enhancing player performance and success.</p>
      </div>

      <div className="coaches-grid">
        {coaches.map((coach) => (
          <div className="coach-card" key={coach.id}>
            <img src={coach.image} alt={coach.name} className="coach-image" />
            <h3>{coach.name}</h3>
            <h4>{coach.designation}</h4>
            <p>{coach.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoachesPage;
