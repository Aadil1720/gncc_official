import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import './HeroPlayer.css'

const players = [
  {
    id: 1,
    name: "Kush Sharma",
    state: "UP",
    zone: "U-14",
    image: "assets/images/starPlayers/kush.jpg",
  },
  {
    id: 2,
    name: "Rahul Verma",
    state: "Mumbai",
    zone: "West Zone",
    image: "assets/images/players/rahul.png",
  },
  {
    id: 3,
    name: "Vikram Singh",
    state: "Kolkata",
    zone: "East Zone",
    image: "assets/images/players/vikram.png",
  },
  {
    id: 4,
    name: "Suresh Kumar",
    state: "Chennai",
    zone: "South Zone",
    image: "assets/images/players/suresh.png",
  },
  {
    id: 5,
    name: "Manoj Tiwari",
    state: "Punjab",
    zone: "North Zone",
    image: "assets/images/players/manoj.png",
  },
  {
    id: 6,
    name: "Piyush Yadav",
    state: "Bangalore",
    zone: "South Zone",
    image: "assets/images/players/piyush.png",
  },
  {
    id: 7,
    name: "Arjun Mehta",
    state: "Hyderabad",
    zone: "South Zone",
    image: "assets/images/players/arjun.png",
  },
];

const HeroPlayer = () => {
  return (
    <section className="home-latest-result">
      <div className="heading">
        <h2>Our Star Players</h2>
        <p>
          <i className="fa-solid fa-baseball-bat-ball" />
          Representing Different States & Zones
          <i className="fa-solid fa-baseball-bat-ball" />
        </p>
      </div>

      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        modules={[Autoplay, Pagination]}
        className="result-slider"
      >
        {players.map((player) => (
          <SwiperSlide key={player.id}>
            <div className="player-card">
              <div className="player-image-container">
                <img src={player.image} alt={player.name} className="player-image" />
              </div>
              <div className="player-info">
                <h3>{player.name}</h3>
                <h4>{player.state}</h4>
                <h5>{player.zone}</h5>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroPlayer;
