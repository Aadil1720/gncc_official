import React from 'react'
import PlayerStatsCarousel from './PlayerStats'

const LatestStats = () => {
  return (
    <section className="home-latest-stats linear-bg">
    <div className="stats-container">
      <div className="home-point point-table">
        <div className="heading">
          <h2>point table</h2>
          <p>
            <i className="fa-solid fa-baseball-bat-ball" />
            Standings &amp; Scores
            <i className="fa-solid fa-baseball-bat-ball" />
          </p>
        </div>
        <div className="box-container">
          <div className="table-head">League Ranking</div>
          <div className="table-title">
            <h3>No</h3>
            <h3 className="name">Team</h3>
            <h3 />
            <h3>M</h3>
            <h3>W</h3>
            <h3>L</h3>
            <h3>NRR</h3>
            <h3>Pts</h3>
          </div>
          <div className="points">
            <div className="point-item champion">
              <div className="box">1</div>
              <div className="box name">
                <img
                  src="assets/images/Cricket-Teams/champions.png"
                  alt="Point-Team-1"
                />
                <span>Champion Club</span>
              </div>
              <div className="box qualify"> Q</div>
              <div className="box">5</div>
              <div className="box">4</div>
              <div className="box">1</div>
              <div className="box">+0.328</div>
              <div className="box">8</div>
            </div>
            <div className="point-item">
              <div className="box">2</div>
              <div className="box name">
                <img
                  src="assets/images/Cricket-Teams/warriors.png"
                  alt="Point-Team-2"
                />
                <span>Warriors Club</span>
              </div>
              <div className="box qualify"> Q</div>
              <div className="box">5</div>
              <div className="box">3</div>
              <div className="box">2</div>
              <div className="box">+1.049</div>
              <div className="box">6</div>
            </div>
            <div className="point-item">
              <div className="box">3</div>
              <div className="box name">
                <img
                  src="assets/images/Cricket-Teams/strikers.png"
                  alt="Point-Team-3"
                />
                <span>Strikers Club</span>
              </div>
              <div className="box qualify"> Q</div>
              <div className="box">5</div>
              <div className="box">3</div>
              <div className="box">2</div>
              <div className="box">+0.299</div>
              <div className="box">6</div>
            </div>
            <div className="point-item">
              <div className="box">4</div>
              <div className="box name">
                <img
                  src="assets/images/Cricket-Teams/heroes.png"
                  alt="Point-Team-4"
                />
                <span>Heroes Club</span>
              </div>
              <div className="box qualify"> Q</div>
              <div className="box">5</div>
              <div className="box">2</div>
              <div className="box">3</div>
              <div className="box">-0.727</div>
              <div className="box">4</div>
            </div>
            <div className="point-item">
              <div className="box">5</div>
              <div className="box name">
                <img
                  src="assets/images/Cricket-Teams/predators.png"
                  alt="Point-Team-5"
                />
                <span>Predators Club</span>
              </div>
              <div className="box qualify" />
              <div className="box">5</div>
              <div className="box">2</div>
              <div className="box">3</div>
              <div className="box">-0.829</div>
              <div className="box">4</div>
            </div>
            <div className="point-item">
              <div className="box">6</div>
              <div className="box name">
                <img
                  src="assets/images/Cricket-Teams/legends.png"
                  alt="Point-Team-6"
                />
                <span>Legends Club</span>
              </div>
              <div className="box qualify" />
              <div className="box">5</div>
              <div className="box">1</div>
              <div className="box">4</div>
              <div className="box">-0.164</div>
              <div className="box">2</div>
            </div>
          </div>
        </div>
      </div>
      <div className="latest">
        <div className="heading">
          <h2>Player Stats</h2>
          <p>
            <i className="fa-solid fa-baseball-bat-ball" />
            Performance Insights
            <i className="fa-solid fa-baseball-bat-ball" />
          </p>
        </div>
       <PlayerStatsCarousel/>
       
      </div>
    </div>
    <div className="image">
      <img src="assets/images/Logo/Logo.png" alt="logo" />
    </div>
  </section>
  )
}

export default LatestStats
