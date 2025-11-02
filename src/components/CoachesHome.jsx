import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
import coaches from "../coachesData"; // Importing dummy data
import './Coaches.css'

const CoachesHome = () => {
    return (
      <section className="coaches-home">
        <div className="heading">
          <h2>Meet Our Expert Coaches</h2>
          <p>
          <i className="fa-solid fa-baseball-bat-ball" />
            Our skilled coaching team is dedicated to shaping future cricket stars.
            <i className="fa-solid fa-baseball-bat-ball" />
            </p>
        </div>
  
        <div className="coaches-slider-container">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 3000 }}
            pagination={{ clickable: true, el: ".custom-pagination" }}
            className="coaches-slider"
          >
            {coaches.map((coach) => (
              <SwiperSlide key={coach.id} className="coach-card">
                <img src={coach.image} alt={coach.name} className="coach-image" />
                <h3>{coach.name}</h3>
                <h4>{coach.designation}</h4>
                <p>{coach.bio.slice(0, 80)}...</p>
                <Link to="/coaches" className="read-more-btn">Read More</Link>
              </SwiperSlide>
            ))}
          </Swiper>
  
          {/* Custom Pagination */}
          <div className="custom-pagination"></div>
        </div>
  
        <div className="view-all">
          <Link to="/coaches" className="view-all-btn">View All Coaches</Link>
        </div>
      </section>
    );
  };

export default CoachesHome;
