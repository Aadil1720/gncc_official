import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const playerStats = [
  {
    id: 1,
    title: 'top wicket-taker',
    name: 'Shaw Mills',
    role: 'Bowler',
    image: 'assets/images/Player-Statistics/1.jpg',
    runs: 190,
    wickets: 8,
    strikeRate: 125.67,
  },
  {
    id: 2,
    title: 'top wicket-taker',
    name: 'Shaw Mills',
    role: 'Bowler',
    image: 'assets/images/Player-Statistics/2.jpg',
    runs: 190,
    wickets: 8,
    strikeRate: 125.67,
  },
  {
    id: 3,
    title: 'top wicket-taker',
    name: 'Shaw Mills',
    role: 'Bowler',
    image: 'assets/images/Player-Statistics/3.jpg',
    runs: 190,
    wickets: 8,
    strikeRate: 125.67,
  },
  // Add more players here
];

const PlayerStatsCarousel = () => {
  return (
    <div className="swiper-container latest-stats">
      <Swiper
        slidesPerView={1} // Display 1 slide at a time
        spaceBetween={30} // Space between slides
        autoplay={{ delay: 2500, disableOnInteraction: false }} // Autoplay functionality
        pagination={{ clickable: true }} // Pagination dots
        modules={[Autoplay, Pagination]} // Add autoplay and pagination modules
      >
        {playerStats.map((player) => (
          <SwiperSlide key={player.id} className="swiper-slide player-stats-item">
            <a href="pages/Team/Single-Player.html">
              <div className="player-info">
                <div className="info">
                  <span>{player.title}</span>
                  <h3>{player.name}</h3>
                  <h4>{player.role}</h4>
                </div>
                <div className="images">
                  <img src={player.image} alt={`Player-${player.id}`} />
                </div>
              </div>
              <div className="stats-info">
                <div className="info-item">
                  <p>{player.runs}</p>
                  <span>runs</span>
                </div>
                <div className="info-item">
                  <p>{player.wickets}</p>
                  <span>wicket</span>
                </div>
                <div className="info-item">
                  <p>{player.strikeRate}</p>
                  <span>strike rate</span>
                </div>
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="swiper-pagination swiper-pagination2" />
    </div>
  );
};

export default PlayerStatsCarousel;
