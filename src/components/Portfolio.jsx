import React from 'react';

const portfolioData = [
  {
    id: 1,
    image: 'assets/images/Portfolio/Portfolio/Portfolio-1.jpg',
    title: 'Historic Win at the Nationals',
    category: 'National',
    link: 'pages/Pages/Portfolio-Details.html'
  },
  {
    id: 2,
    image: 'assets/images/Portfolio/Portfolio/Portfolio-2.jpg',
    title: 'Championship Victory Abroad',
    category: 'International',
    link: 'pages/Pages/Portfolio-Details.html'
  },
  {
    id: 3,
    image: 'assets/images/Portfolio/Portfolio/Portfolio-3.jpg',
    title: 'Memorable Match Against Rivals',
    category: 'Friendly',
    link: 'pages/Pages/Portfolio-Details.html'
  },
  {
    id: 4,
    image: 'assets/images/Portfolio/Portfolio/Portfolio-4.jpg',
    title: 'Victory Celebration Highlights',
    category: 'National',
    link: 'pages/Pages/Portfolio-Details.html'
  },
  {
    id: 5,
    image: 'assets/images/Portfolio/Portfolio/Portfolio-5.jpg',
    title: 'Team’s International Debut',
    category: 'International',
    link: 'pages/Pages/Portfolio-Details.html'
  },
  {
    id: 6,
    image: 'assets/images/Portfolio/Portfolio/Portfolio-6.jpg',
    title: 'Pre-Match Training Session',
    category: 'Friendly',
    link: 'pages/Pages/Portfolio-Details.html'
  },
  {
    id: 7,
    image: 'assets/images/Portfolio/Portfolio/Portfolio-7.jpg',
    title: 'Global Tournament Highlights',
    category: 'International',
    link: 'pages/Pages/Portfolio-Details.html'
  },
  {
    id: 8,
    image: 'assets/images/Portfolio/Portfolio/Portfolio-8.jpg',
    title: 'Friendly Match Highlights',
    category: 'Friendly',
    link: 'pages/Pages/Portfolio-Details.html'
  }
];

const Portfolio = () => {
  return (
    <section className="portfolio">
      <div className="heading">
        <h2>Our Cricket Achievements</h2>
        <p>
          <i className="fa-solid fa-trophy" /> Highlights &amp; Successes{' '}
          <i className="fa-solid fa-trophy" />
        </p>
      </div>
      <ul className="controls">
        <li className="button active" data-filter="all">All</li>
        <li className="button" data-filter="National">National Tournaments</li>
        <li className="button" data-filter="International">International Events</li>
        <li className="button" data-filter="Friendly">Friendly Matches</li>
      </ul>
      <div className="box-container">
        {portfolioData.map((item) => (
          <div key={item.id} className={`portfolio-item image ${item.category}`}>
            <img src={item.image} alt="Portfolio-Image" />
            <div className="content">
              <div className="text">
                <a href={item.link}>
                  <h3>{item.title}</h3>
                </a>
                <p>{item.category} Event</p>
              </div>
              <div className="link-container">
                <a className="view" href={item.image}>
                  <i className="fa-solid fa-up-right-and-down-left-from-center" />
                </a>
                <a href={item.link}>
                  <i className="fa-solid fa-link" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
