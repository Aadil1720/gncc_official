import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const matches = [
  {
    id: 1,
    title: 'premier cup',
    date: '21 July 2024 | 02:00 PM',
    team1: {
      name: 'Champion Club',
      logo: 'assets/images/Cricket-Teams/champions.png',
      score: '142/4',
      overs: '20 overs',
      status: 'win',
    },
    team2: {
      name: 'Strikers Club',
      logo: 'assets/images/Cricket-Teams/strikers.png',
      score: '142/2',
      overs: '19.1 overs',
      status: 'loss',
    },
    result: 'SC Won By 8 Wickets',
    venue: 'Gaddafi Stadium, Lahore',
  },
  {
    id: 2,
    title: 'premier cup',
    date: '23 July 2024 | 8:00 PM',
    team1: {
      name: 'Champion Club',
      logo: 'assets/images/Cricket-Teams/champions.png',
      score: '124/6',
      overs: '20 overs',
      status: 'loss',
    },
    team2: {
      name: 'Warriors Club',
      logo: 'assets/images/Cricket-Teams/warriors.png',
      score: '110/7',
      overs: '20 overs',
      status: 'win',
    },
    result: 'CC Won By 14 Runs',
    venue: 'Gaddafi Stadium, Lahore',
  },
  {
    id: 3,
    title: 'premier cup',
    date: '28 July 2024 | 3:00 PM',
    team1: {
      name: 'Champion Club',
      logo: 'assets/images/Cricket-Teams/champions.png',
      score: '133/10',
      overs: '18.2 overs',
      status: 'win',
    },
    team2: {
      name: 'Heroes Club',
      logo: 'assets/images/Cricket-Teams/heroes.png',
      score: '139/7',
      overs: '20 overs',
      status: 'loss',
    },
    result: 'HC Won By 1 Runs',
    venue: 'Gaddafi Stadium, Lahore',
  },
  // Add more matches here
];

const ResultArea = () => {
  return (
    <section className="home-latest-result">
      <div className="heading">
        <h2>Results</h2>
        <p>
          <i className="fa-solid fa-baseball-bat-ball" />
          Latest Scores &amp; Outcomes
          <i className="fa-solid fa-baseball-bat-ball" />
        </p>
      </div>

      <Swiper
        slidesPerView={2} // Display 2 slides at a time
        spaceBetween={30} // Space between slides
        autoplay={{ delay: 2500, disableOnInteraction: false }} // Autoplay functionality
        pagination={{ clickable: true }} // Pagination dots
        modules={[Autoplay, Pagination]} // Add autoplay and pagination modules
        className="result-slider"
      >
        {matches.map((match) => (
          <SwiperSlide key={match.id}>
            <div className="item">
              <div className="content">
                <h2>
                  <i className="fa-solid fa-trophy" />
                  {match.title}
                </h2>
                <h5>{match.date}</h5>
                <div className="team-content">
                  <div className="team-logo">
                    <div className={`status ${match.team1.status}`}>
                      {match.team1.status.charAt(0).toUpperCase()}
                    </div>
                    <img
                      src={match.team1.logo}
                      alt={`${match.team1.name}-logo`}
                    />
                    <h3>{match.team1.name}</h3>
                    <h4>{match.team1.score}</h4>
                    <h4>({match.team1.overs})</h4>
                  </div>
                  <h6>vs</h6>
                  <div className="team-logo">
                    <div className={`status ${match.team2.status}`}>
                      {match.team2.status.charAt(0).toUpperCase()}
                    </div>
                    <img
                      src={match.team2.logo}
                      alt={`${match.team2.name}-logo`}
                    />
                    <h3>{match.team2.name}</h3>
                    <h4>{match.team2.score}</h4>
                    <h4>({match.team2.overs})</h4>
                  </div>
                </div>
                <div className="result">{match.result}</div>
                <h5>{match.venue}</h5>
              </div>
              <div className="btn-container">
                <a href="pages/Fixtures/Fixture-Details.html" className="btn-2">
                  game info
                </a>
              </div>
              <div className="label">
                match
                <br />
                {match.id}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="swiper-pagination swiper-pagination3" />
    </section>
  );
};

export default ResultArea;
