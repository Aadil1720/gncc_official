import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useLocation } from "react-router-dom";

const Testimonials = () => {

  const location= useLocation();
  const testimonials = [
    {
      text: `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Debitis in ea expedita libero error aut itaque quia praesentium? Consectetur nam, maxime atque sit eius corporis voluptate? Exercitationem dolorem consequatur voluptatibus?`,
      role: "Manager",
      name: "John Michael",
      img: "assets/images/Testimonials/Pic-1.jpg",
    },
    {
      text: `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Debitis in ea expedita libero error aut itaque quia praesentium? Consectetur nam, maxime atque sit eius corporis voluptate? Exercitationem dolorem consequatur voluptatibus?`,
      role: "Founder",
      name: "Julie Brown",
      img: "assets/images/Testimonials/Pic-2.jpg",
    },
    {
      text: `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Debitis in ea expedita libero error aut itaque quia praesentium? Consectetur nam, maxime atque sit eius corporis voluptate? Exercitationem dolorem consequatur voluptatibus?`,
      role: "Client",
      name: "Elvis Nile",
      img: "assets/images/Testimonials/Pic-3.jpg",
    },
    {
      text: `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Debitis in ea expedita libero error aut itaque quia praesentium? Consectetur nam, maxime atque sit eius corporis voluptate? Exercitationem dolorem consequatur voluptatibus?`,
      role: "Client",
      name: "Arin Baren",
      img: "assets/images/Testimonials/Pic-4.jpg",
    },
  ];

  return (
    <section className="home-testimonial linear-bg">
      <div className="heading">
        <h2>our testimonials</h2>
        <p>
          <i className="fa-solid fa-user-tie" /> What Our Members Say{" "}
          <i className="fa-solid fa-user-tie" />
        </p>
      </div>
      <Swiper
        className="swiper-container testimonial-slider"
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true, el: ".swiper-pagination3" }}
        spaceBetween={40}
        slidesPerView={2}
        loop={true}
        autoplay={{
          delay: 3000, // Change slide every 3 seconds
          disableOnInteraction: false, // Keep autoplay even if user interacts
        }}
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide className="swiper-slide testi-item" key={index}>
            <p>{testimonial.text}</p>
            <div className="testi-info">
              <img
                src={testimonial.img}
                alt={`Testimonial-Image-${index + 1}`}
              />
              <div className="text">
                <h6>{testimonial.role}</h6>
                <h4>{testimonial.name}</h4>
              </div>
            </div>
          </SwiperSlide>
        ))}
        <div className="swiper-pagination swiper-pagination3" />
      </Swiper>
      <div className="image">
        <img src="assets/images/Logo/Logo.png" alt="logo" />
      </div>
    </section>
  );
};

export default Testimonials;
