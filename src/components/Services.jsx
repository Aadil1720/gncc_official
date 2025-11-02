import React from "react";
import './Services.css'
const Services = () => {
  const services = [
    {
      title: "Personal Coaching",
      description: "One-on-one professional coaching to enhance your cricket skills.",
      icon: "fa-user-graduate",
    },
    {
      title: "Advanced Training",
      description: "Intensive training programs to boost your performance.",
      icon: "fa-dumbbell",
    },
    {
      title: "Tournaments & Matches",
      description: "Compete in local and national tournaments with expert guidance.",
      icon: "fa-trophy",
    },
    {
      title: "Fitness & Nutrition",
      description: "Personalized fitness and nutrition plans for optimal performance.",
      icon: "fa-apple-alt",
    },
  ];

  return (
    <section className="services linear-bg">
      <div className="heading">
        <h2>Our Services</h2>
        <p>
          <i className="fa-solid fa-trophy" /> Center of Excellence & Achievements{" "}
          <i className="fa-solid fa-trophy" />
        </p>
      </div>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="card-glass">
              <div className="icon">
                <i className={`fa ${service.icon}`} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="see-more">See More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
