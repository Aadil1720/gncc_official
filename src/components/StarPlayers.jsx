import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const StarPlayers = () => {
  const players = [
    { src: "assets/images/Team/Players/1.jpg", name: "Davis Smith", role: "Batter/Captain" },
    { src: "assets/images/Team/Players/2.jpg", name: "Moore Jones", role: "Batter" },
    { src: "assets/images/Team/Players/3.jpg", name: "Thompson White", role: "Batter" },
    { src: "assets/images/Team/Players/4.jpg", name: "Martin Smith", role: "Batter" },
    { src: "assets/images/starPlayers/kush.jpg", name: "Kush Mishra", role: "UPCA U_14, 2023, 2024" },
    { src: "assets/images/Team/Players/6.jpg", name: "Ellis Burns", role: "All Rounder" },
    { src: "assets/images/Team/Players/7.jpg", name: "Fox Stone", role: "All Rounder" },
    { src: "assets/images/Team/Players/8.jpg", name: "Wells Ryan", role: "All Rounder" },
    { src: "assets/images/Team/Players/9.jpg", name: "James Webb", role: "All Rounder" },
  ];

  return (
    <section className="team">
      <div className="heading">
        <h2>Our Star Players</h2>
        <p>
          <i className="fa-solid fa-person-running" />
          Representing Different States & Zones
          <i className="fa-solid fa-person-running" />
        </p>
      </div>

      <div className="swiper-container team-slider">
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={true}

          // ✅ Responsive Breakpoints
          breakpoints={{
            0: {
              slidesPerView: 1,  // Mobile
            },
            576: {
              slidesPerView: 2,  // Small devices
            },
            768: {
              slidesPerView: 3,  // Tablets
            },
            1024: {
              slidesPerView: 4,  // Desktop
            },
          }}
        >
          {players.map((player, index) => (
            <SwiperSlide key={index} className="team-item">
              <div className="image">
                <img src={player.src} alt={player.name} />
                <div className="icon-container">
                  <a href="#">
                    <i className="fa-brands fa-facebook-f" />
                  </a>
                  <a href="#">
                    <i className="fa-brands fa-instagram" />
                  </a>
                </div>
              </div>

              <div className="content">
                <a href="#">
                  <h2>{player.name}</h2>
                </a>
                <h5>{player.role}</h5>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default StarPlayers;