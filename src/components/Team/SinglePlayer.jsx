import React from 'react'

const SinglePlayer = () => {
  return (
    <section className="team-details">
  <div className="box-container">
    <div className="intro">
      <div className="image">
        <img src="../../assets/images/Team/Players/1.jpg" alt="Team-Image-1" />
        <div className="content">
          <h3>davis smith</h3>
          <p>Batter/Captain</p>
          <div className="icon-container">
            <a href="#">
              <i className="fa-brands fa-facebook-f" />
            </a>
            <a href="#">
              <i className="fa-brands fa-linkedin-in" />
            </a>
            <a href="#">
              <i className="fa-brands fa-x-twitter" />
            </a>
            <a href="#">
              <i className="fa-brands fa-instagram" />
            </a>
          </div>
        </div>
      </div>
    </div>
    <div className="information">
      <div className="info-item personal-info">
        <h2>personal info</h2>
        <ul>
          <li>
            <h5>Nationality:</h5>
            <span>Pakistani</span>
          </li>
          <li>
            <h5>Date of Birth:</h5>
            <span>10 August 1990 (Age 33)</span>
          </li>
          <li>
            <h5>Height:</h5>
            <span>5ft 10in (178 cm)</span>
          </li>
          <li>
            <h5>Batting:</h5>
            <span>Left-handed</span>
          </li>
          <li>
            <h5>Bowling:</h5>
            <span>Right-arm medium pace</span>
          </li>
          <li>
            <h5>Position:</h5>
            <span>Batsman / Captain</span>
          </li>
        </ul>
      </div>
      <div className="info-item team-about">
        <h2>Biography</h2>
        <p>
          As a seasoned captain and prolific batter for Champion Club, Imran
          Khan has left an indelible mark on the cricketing world. His calm
          demeanor under pressure and strategic thinking have guided his team to
          numerous championships. Imran's left-handed batting style is
          characterized by precision and power, making him a formidable opponent
          on the field. Beyond his playing skills, Imran is a mentor to young
          cricketers, fostering a new generation of talent with his extensive
          knowledge and experience.
        </p>
      </div>
      <div className="info-item">
        <h2>Awards</h2>
        <div className="trophy">
          <div className="image">
            <img src="../../assets/images/Awards/Award-1.png" alt="Award-1" />
          </div>
          <div className="image">
            <img src="../../assets/images/Awards/Award-2.png" alt="Award-2" />
          </div>
          <div className="image">
            <img src="../../assets/images/Awards/Award-3.png" alt="Award-3" />
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* ============== Career Stats Area (Start) ================ */}
  <div className="player-stats">
    <div className="box-container">
      <div className="table-head">career stats</div>
      <div className="table-title">
        <h3>Year</h3>
        <h3>M</h3>
        <h3>R</h3>
        <h3>W</h3>
        <h3>Avg</h3>
        <h3>100s/50s</h3>
      </div>
      <div className="points">
        <div className="point-item">
          <div className="box">2024</div>
          <div className="box">15</div>
          <div className="box">673</div>
          <div className="box">20</div>
          <div className="box">44.87</div>
          <div className="box">2/4</div>
        </div>
        <div className="point-item">
          <div className="box">2024</div>
          <div className="box">18</div>
          <div className="box">812</div>
          <div className="box">25</div>
          <div className="box">54.13</div>
          <div className="box">3/5</div>
        </div>
        <div className="point-item">
          <div className="box">2022</div>
          <div className="box">20</div>
          <div className="box">734</div>
          <div className="box">18</div>
          <div className="box">48.93</div>
          <div className="box">2/6</div>
        </div>
        <div className="point-item">
          <div className="box">2021</div>
          <div className="box">22</div>
          <div className="box">789</div>
          <div className="box">22</div>
          <div className="box">51.60</div>
          <div className="box">3/4</div>
        </div>
      </div>
    </div>
  </div>
  {/* ================ Career Stats  Area (End) ================= */}
</section>

  )
}

export default SinglePlayer
