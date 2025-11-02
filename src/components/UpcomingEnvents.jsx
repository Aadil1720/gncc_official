import React from 'react'

const UpcomingEnvents = () => {
  return (
    <section className="home-upcoming-events linear-bg">
    <div className="heading">
      <h2>upcoming events</h2>
      <p>
        <i className="fa-solid fa-baseball-bat-ball" />
        Join the action
        <i className="fa-solid fa-baseball-bat-ball" />
      </p>
    </div>
    <div className="box-container">
      <div className="upcoming-item">
        <div className="content">
          <h2>
            <i className="fa-solid fa-trophy" />
            premier cup
          </h2>
          <h5>03 August 2024 | 12:00 PM</h5>
          <div className="team-content">
            <div className="team-logo">
              <img
                src="assets/images/Cricket-Teams/champions.png"
                alt="champion-logo"
              />
              <h3>Champion Club</h3>
            </div>
            <h6>vs</h6>
            <div className="team-logo">
              <img
                src="assets/images/Cricket-Teams/strikers.png"
                alt="strikers-logo"
              />
              <h3>Strikers Club</h3>
            </div>
          </div>
          <div className="match">qualifier match</div>
          <h5>Gaddafi Stadium, Lahore</h5>
        </div>
        <div className="btn-container">
          <a href="#" className="btn">
            ticket
          </a>
          <a href="pages/Pages/Up-Event-Details.html" className="btn">
            game info
          </a>
        </div>
      </div>
      <div className="upcoming-item">
        <div className="content">
          <h2>
            <i className="fa-solid fa-trophy" />
            league cup
          </h2>
          <h5>2nd August 2024 | 02:00 PM</h5>
          <div className="team-content">
            <div className="team-logo">
              <img
                src="assets/images/Cricket-Teams/champions.png"
                alt="champion-logo"
              />
              <h3>Champion Club</h3>
            </div>
            <h6>vs</h6>
            <div className="team-logo">
              <img
                src="assets/images/Cricket-Teams/warriors.png"
                alt="warriors-logo"
              />
              <h3>Warriors Club</h3>
            </div>
          </div>
          <div className="match">2nd match</div>
          <h5>Gaddafi Stadium, Lahore</h5>
        </div>
        <div className="btn-container">
          <a href="#" className="btn">
            ticket
          </a>
          <a href="pages/Pages/Up-Event-Details.html" className="btn">
            game info
          </a>
        </div>
      </div>
      <div className="upcoming-item">
        <div className="content">
          <h2>
            <i className="fa-solid fa-trophy" />
            national cup
          </h2>
          <h5>19 August 2024 | 07:00 PM</h5>
          <div className="team-content">
            <div className="team-logo">
              <img
                src="assets/images/Cricket-Teams/champions.png"
                alt="champion-logo"
              />
              <h3>Champion Club</h3>
            </div>
            <h6>vs</h6>
            <div className="team-logo">
              <img
                src="assets/images/Cricket-Teams/heroes.png"
                alt="heroes-logo"
              />
              <h3>Heroes Club</h3>
            </div>
          </div>
          <div className="match">final match</div>
          <h5>Gaddafi Stadium, Lahore</h5>
        </div>
        <div className="btn-container">
          <a href="#" className="btn">
            ticket
          </a>
          <a href="pages/Pages/Up-Event-Details.html" className="btn">
            game info
          </a>
        </div>
      </div>
    </div>
    <div className="image">
      <img src="assets/images/Logo/Logo.png" alt="logo" />
    </div>
  </section>
  )
}

export default UpcomingEnvents
