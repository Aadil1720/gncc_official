import React from 'react'

const PointTableArea = () => {
  return (
    <section className="point-table-stats">
  <div className="point-table">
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
        <h3 className="form-head">recent form</h3>
      </div>
      <div className="points">
        <div className="point-item champion">
          <div className="box">1</div>
          <div className="box name">
            <img
              src="../../assets/images/Cricket-Teams/champions.png"
              alt="champion-logo"
            />
            <span>Champion Club</span>
          </div>
          <div className="box qualify"> Q</div>
          <div className="box">5</div>
          <div className="box">4</div>
          <div className="box">1</div>
          <div className="box">+0.328</div>
          <div className="box">8</div>
          <div className="box recent-form">
            <span className="win">w</span>
            <span className="win">w</span>
            <span className="win">w</span>
            <span className="win">w</span>
            <span className="loss">l</span>
          </div>
        </div>
        <div className="point-item">
          <div className="box">2</div>
          <div className="box name">
            <img
              src="../../assets/images/Cricket-Teams/warriors.png"
              alt="warriors-logo"
            />
            <span>Warriors Club</span>
          </div>
          <div className="box qualify"> Q</div>
          <div className="box">5</div>
          <div className="box">3</div>
          <div className="box">1</div>
          <div className="box">+1.049</div>
          <div className="box">6</div>
          <div className="box recent-form">
            <span className="win">w</span>
            <span className="tie">t</span>
            <span className="win">w</span>
            <span className="win">w</span>
            <span className="loss">l</span>
          </div>
        </div>
        <div className="point-item">
          <div className="box">3</div>
          <div className="box name">
            <img
              src="../../assets/images/Cricket-Teams/strikers.png"
              alt="strikers-logo"
            />
            <span>Strikers Club</span>
          </div>
          <div className="box qualify"> Q</div>
          <div className="box">5</div>
          <div className="box">3</div>
          <div className="box">1</div>
          <div className="box">+0.299</div>
          <div className="box">6</div>
          <div className="box recent-form">
            <span className="tie">t</span>
            <span className="win">w</span>
            <span className="win">w</span>
            <span className="loss">l</span>
            <span className="win">w</span>
          </div>
        </div>
        <div className="point-item">
          <div className="box">4</div>
          <div className="box name">
            <img
              src="../../assets/images/Cricket-Teams/heroes.png"
              alt="heroes-logo"
            />
            <span>Heroes Club</span>
          </div>
          <div className="box qualify"> Q</div>
          <div className="box">5</div>
          <div className="box">2</div>
          <div className="box">3</div>
          <div className="box">-0.727</div>
          <div className="box">4</div>
          <div className="box recent-form">
            <span className="win">w</span>
            <span className="loss">l</span>
            <span className="win">w</span>
            <span className="loss">l</span>
            <span className="loss">l</span>
          </div>
        </div>
        <div className="point-item">
          <div className="box">5</div>
          <div className="box name">
            <img
              src="../../assets/images/Cricket-Teams/predators.png"
              alt="predators-logo"
            />
            <span>Predators Club</span>
          </div>
          <div className="box qualify" />
          <div className="box">5</div>
          <div className="box">2</div>
          <div className="box">2</div>
          <div className="box">-0.829</div>
          <div className="box">4</div>
          <div className="box recent-form">
            <span className="win">w</span>
            <span className="loss">l</span>
            <span className="tie">t</span>
            <span className="win">w</span>
            <span className="loss">l</span>
          </div>
        </div>
        <div className="point-item">
          <div className="box">6</div>
          <div className="box name">
            <img
              src="../../assets/images/Cricket-Teams/legends.png"
              alt="legends-logo"
            />
            <span>Legends Club</span>
          </div>
          <div className="box qualify" />
          <div className="box">5</div>
          <div className="box">1</div>
          <div className="box">3</div>
          <div className="box">-0.164</div>
          <div className="box">2</div>
          <div className="box recent-form">
            <span className="loss">l</span>
            <span className="tie">t</span>
            <span className="win">w</span>
            <span className="loss">l</span>
            <span className="loss">l</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  )
}

export default PointTableArea
