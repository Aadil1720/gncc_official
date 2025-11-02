import React from "react";
import "./Facilities.css";

const facilities = [
  {
    title: "Professional Coaching",
    description:
      "Our experienced coaches provide top-notch training to enhance skills and performance.",
    icon: "🎯",
  },
  {
    title: "High-Quality Equipment",
    description:
      "We offer the best-in-class cricket gear and training accessories for players.",
    icon: "🏏",
  },
  {
    title: "Regular Tournaments",
    description:
      "Players participate in competitive matches to sharpen their skills and gain experience.",
    icon: "🏆",
  },
  {
    title: "Fitness & Conditioning",
    description:
      "A dedicated fitness program ensures players maintain peak physical fitness.",
    icon: "💪",
  },
  {
    title: "Advanced Training Technology",
    description:
      "Utilizing video analysis and modern tools to improve technique and strategy.",
    icon: "📊",
  },
  {
    title: "Personalized Mentorship",
    description:
      "One-on-one guidance to help players develop their unique strengths.",
    icon: "🤝",
  },
  // {
  //   title: "Bowling Machine",
  //   description:
  //     "State-of-the-art bowling machines help batsmen practice against various speeds and deliveries.",
  //   icon: "🎾",
  // },
  // {
  //   title: "Side-Armer Specialist",
  //   description:
  //     "Train with experienced side-arm throw specialists to improve your reaction time and batting skills.",
  //   icon: "🏹",
  // },
  // {
  //   title: "Tactical Game Strategy",
  //   description:
  //     "Expert guidance on match strategies, field placements, and situational awareness to improve decision-making.",
  //   icon: "🧠",
  // },
  // {
  //   title: "Hostel Facility",
  //   description:
  //     "Comfortable accommodation for players to focus on training without distractions.",
  //   icon: "🏠",
  // }
];

export default function Facilities() {
  return (
    <section className="facilities-section">
      <div className="heading">
        <h2>Facilities We Provide</h2>
        <p>
          <i className="fa-solid fa-trophy" />
          Professional Coaching and Equipment
          <i className="fa-solid fa-trophy" />
        </p>
      </div>
      
      {/* Facilities Grid */}
      <div className="facilities-grid">
        {facilities.map((facility, index) => (
          <div className="facility-card" key={index}>
            <div className="icon">{facility.icon}</div>
            <h3 className="facility-title">{facility.title}</h3>
            <p className="facility-description">{facility.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
