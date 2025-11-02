import React from 'react'

const SingleAreaResult = () => {
  return (
    <section className="home-single-result linear-bg">
    <div className="box-container">
      <div className="content">
        <h2>
          <i className="fa-solid fa-trophy" />
          premier cup
        </h2>
        <h5>21 July 2024 | 02:00 PM</h5>
        <div className="team-content">
          <div className="image-logo left">
            <div className="team-name">
              <h3>champion club</h3>
              <h4>143/4 (20 overs)</h4>
            </div>
            <img
              src="assets/images/Cricket-Teams/champions.png"
              alt="champion-logo"
            />
          </div>
          <div className="verses">vs</div>
          <div className="image-logo right">
            <img
              src="assets/images/Cricket-Teams/strikers.png"
              alt="strikers-logo"
            />
            <div className="team-name">
              <h3>Strikers club</h3>
              <h4>123/10 (19.5 overs)</h4>
            </div>
          </div>
        </div>
        <div className="match">qualifier match</div>
        <h5>Gaddafi Stadium, Lahore</h5>
      </div>
      <div className="btn-container">
        <a href="pages/Fixtures/Fixture-Details.html" className="btn-2">
          game info
        </a>
      </div>
    </div>
    <div className="image">
      <img src="assets/images/Logo/Logo.png" alt="logo" />
    </div>
  </section>
  )
}

export default SingleAreaResult
