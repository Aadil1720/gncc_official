import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css/navigation';

const StarPlayers = () => {
  const players = [
    { src: "assets/images/Team/Players/1.jpg", name: "Davis Smith", role: "Batter/Captain" },
    { src: "assets/images/Team/Players/2.jpg", name: "Moore Jones", role: "Batter" },
    { src: "assets/images/Team/Players/3.jpg", name: "Thompson White", role: "Batter" },
    { src: "assets/images/Team/Players/4.jpg", name: "Martin Smith", role: "Batter" },
    { src: "assets/images/starPlayers/kush.jpg", name: "Kush Mishra", role: "UPCA U_14, 2023,2024" },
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

      <div className="swiper-container  team-slider">
        <Swiper
          modules={[Pagination, Navigation,Autoplay]}
          pagination={{ clickable: true, el: '.swiper-pagination7' }}
          spaceBetween={30}
          slidesPerView={4}
          navigation={{
            nextEl: '.swiper-button-next', 
            prevEl: '.swiper-button-prev', 
          }}
          autoplay={{
            delay: 3000, // Change slide every 3 seconds
            disableOnInteraction: false, // Keep autoplay even if user interacts
          }}
        >
          {players.map((player, index) => (
            <SwiperSlide className="swiper-slide team-item" key={index}>
              <div className="image">
                <img src={player.src} alt={`Team-Image-${index + 1}`} />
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
                <a href="pages/Team/Single-Player.html">
                  <h2>{player.name}</h2>
                </a>
                <h5>{player.role}</h5>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="swiper-button-next" />
        <div className="swiper-button-prev" />
      </div>
    </section>
  );
};

export default StarPlayers;
