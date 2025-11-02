import React from 'react'

const FixtrueDetails = () => {
  return (
    <section className="fixture-details">
    {/* ========== Fixture Info Container (Start) ========== */}
    <div className="fixture-info">
      <div className="fixture-intro">
        <h2>
          <i className="fa-solid fa-trophy" />
          premier cup
        </h2>
        <h5>24 july 2024 | 02:00 PM</h5>
        <div className="intro">
          <div className="team-result">
            <div className="name">
              <img
                src="../../assets/images/Cricket-Teams/champions.png"
                alt="champion-logo"
              />
              <h3>Champion Club</h3>
              <div className="status win">w</div>
            </div>
            <div className="result">
              <h5>167/5</h5>
              <p>(20)</p>
            </div>
          </div>
          <span>vs</span>
          <div className="team-result">
            <div className="result">
              <h5>146/8</h5>
              <p>(20)</p>
            </div>
            <div className="name">
              <img
                src="../../assets/images/Cricket-Teams/warriors.png"
                alt="warriors-logo"
              />
              <h3>Warriors Club</h3>
              <div className="status loss">l</div>
            </div>
          </div>
        </div>
        <div className="fixture-content">
          <div className="match-result">CC Won By 1 Runs</div>
          <h5>Gaddafi Stadium, Lahore</h5>
        </div>
        <div className="label">
          match
          <br />
          02
        </div>
      </div>
      <div className="btn-container">
        <button id="commentry" className="btn active">
          commentry
        </button>
        <button id="scorecard" className="btn">
          score card
        </button>
        <button id="matchinfo" className="btn">
          match info
        </button>
      </div>
      <div className="team-innings" id="team-innings1">
        <div className="title">
          <h3>
            <img
              src="../../assets/images/Cricket-Teams/warriors.png"
              alt="Team-1"
            />
            Champion Club
          </h3>
          <h3>
            <span>(50.0 Overs)</span>182/4
          </h3>
        </div>
        <div className="innings-item batting">
          <div className="sub-heading">
            <h3>batting</h3>
            <div className="info-heading">
              <h6>R</h6>
              <h6>B</h6>
              <h6>4s</h6>
              <h6>6s</h6>
              <h6>SR</h6>
            </div>
          </div>
          <div className="content">
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Batter/1.jpg"
                  alt="Team1-Batter1-Image"
                />
                <div className="intro-info">
                  <h3>john smith (W)</h3>
                  <h6>not out</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>89</li>
                  <li>52</li>
                  <li>8</li>
                  <li>3</li>
                  <li>171.15</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Batter/2.jpg"
                  alt="Team1-Batter2-Image"
                />
                <div className="intro-info">
                  <h3>alex brown (C)</h3>
                  <h6>c chris lee b james wilson</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>25</li>
                  <li>28</li>
                  <li>3</li>
                  <li>1</li>
                  <li>89.28</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Batter/3.jpg"
                  alt="Team1-Batter3-Image"
                />
                <div className="intro-info">
                  <h3>mike taylor</h3>
                  <h6>c sam davis b luke thompson</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>30</li>
                  <li>20</li>
                  <li>4</li>
                  <li>2</li>
                  <li>150.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Batter/4.jpg"
                  alt="Team1-Batter4-Image"
                />
                <div className="intro-info">
                  <h3>william evans</h3>
                  <h6>c ben smith b harry brown</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>10</li>
                  <li>12</li>
                  <li>1</li>
                  <li>0</li>
                  <li>83.33</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Batter/5.jpg"
                  alt="Team1-Batter5-Image"
                />
                <div className="intro-info">
                  <h3>jack miller</h3>
                  <h6>c oliver taylor b chris lee</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>18</li>
                  <li>11</li>
                  <li>2</li>
                  <li>1</li>
                  <li>163.63</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Batter/6.jpg"
                  alt="Team1-Batter6-Image"
                />
                <div className="intro-info">
                  <h3>liam johnson</h3>
                  <h6>c &amp; b harry brown</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>6</li>
                  <li>5</li>
                  <li>1</li>
                  <li>0</li>
                  <li>120.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Batter/7.jpg"
                  alt="Team1-Batter7-Image"
                />
                <div className="intro-info">
                  <h3>oliver thompson</h3>
                  <h6>not out</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>4</li>
                  <li>3</li>
                  <li>0</li>
                  <li>0</li>
                  <li>133.33</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="innings-item extras">
          <h3>Extras</h3>
          <p>6 (W 3, LB 2, NB 1)</p>
        </div>
        <div className="innings-item">
          <div className="sub-heading">
            <h3>did not bat</h3>
          </div>
          <div className="content">
            <div className="item">
              <h3>ethan white,</h3>
              <h3>daniel harris,</h3>
              <h3>jacob lewis,</h3>
              <h3>nathan hall</h3>
            </div>
          </div>
        </div>
        <div className="innings-item wickets-fall">
          <div className="sub-heading">
            <h3>Fall of wickets</h3>
          </div>
          <div className="content">
            <h4>
              58/1 <span>(A.Brown, 8.2 ov),</span>
            </h4>
            <h4>
              110/2 <span>(M.Taylor, 13.4 ov),</span>
            </h4>
            <h4>
              130/3 <span>(W.Evans, 16.1 ov),</span>
            </h4>
            <h4>
              170/4 <span>(J.Miller, 19.3 ov),</span>
            </h4>
          </div>
        </div>
        <div className="innings-item">
          <div className="sub-heading">
            <h3>bowling</h3>
            <div className="info-heading">
              <h6>O</h6>
              <h6>M</h6>
              <h6>R</h6>
              <h6>W</h6>
              <h6>ECON</h6>
            </div>
          </div>
          <div className="content">
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Bowler/1.jpg"
                  alt="Team1-Bowler1-Image"
                />
                <h3>james wilson</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>30</li>
                  <li>1</li>
                  <li>7.50</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Bowler/2.jpg"
                  alt="Team1-Bowler2-Image"
                />
                <h3>chris lee</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>35</li>
                  <li>1</li>
                  <li>8.75</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Bowler/3.jpg"
                  alt="Team1-Bowler3-Image"
                />
                <h3>harry brown</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>28</li>
                  <li>2</li>
                  <li>7.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Bowler/4.jpg"
                  alt="Team1-Bowler4-Image"
                />
                <h3>luke thompson</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>22</li>
                  <li>1</li>
                  <li>5.50</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Bowler/5.jpg"
                  alt="Team1-Bowler5-Image"
                />
                <h3>ethan cooper</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>20</li>
                  <li>1</li>
                  <li>5.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-1/Bowler/6.jpg"
                  alt="Team1-Bowler6-Image"
                />
                <h3>daniel clark</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>15</li>
                  <li>1</li>
                  <li>3.75</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="team-innings" id="team-innings2">
        <div className="title">
          <h3>
            <img
              src="../../assets/images/Cricket-Teams/warriors.png"
              alt="Team-2"
            />
            Warriors Club
          </h3>
          <h3>
            <span>(20.0 Overs)</span>146/8
          </h3>
        </div>
        <div className="innings-item">
          <div className="sub-heading">
            <h3>batting</h3>
            <div className="info-heading">
              <h6>R</h6>
              <h6>B</h6>
              <h6>4s</h6>
              <h6>6s</h6>
              <h6>SR</h6>
            </div>
          </div>
          <div className="content">
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/1.jpg"
                  alt="Team2-Batter1-Image"
                />
                <div className="intro-info">
                  <h3>Ethan Cooper</h3>
                  <h6>c Asif Ali b Mohammad Wasim</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>10</li>
                  <li>11</li>
                  <li>0</li>
                  <li>1</li>
                  <li>90.91</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/2.jpg"
                  alt="Team2-Batter2-Image"
                />
                <div className="intro-info">
                  <h3>Daniel Clark</h3>
                  <h6>c &amp; b Haris Rauf</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>14</li>
                  <li>18</li>
                  <li>1</li>
                  <li>0</li>
                  <li>77.78</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/3.jpg"
                  alt="Team2-Batter3-Image"
                />
                <div className="intro-info">
                  <h3>Ryan Mitchell</h3>
                  <h6>c Haider Ali b Mohammad Nawaz</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>35</li>
                  <li>26</li>
                  <li>4</li>
                  <li>1</li>
                  <li>134.62</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/4.jpg"
                  alt="Team2-Batter4-Image"
                />
                <div className="intro-info">
                  <h3>Jacob Lee</h3>
                  <h6>c Mohammad Wasim b Shahnawaz Dhani</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>25</li>
                  <li>23</li>
                  <li>1</li>
                  <li>1</li>
                  <li>108.70</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/5.jpg"
                  alt="Team2-Batter5-Image"
                />
                <div className="intro-info">
                  <h3>Lucas Perry</h3>
                  <h6>lbw b Mohammad Nawaz</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>0</li>
                  <li>1</li>
                  <li>0</li>
                  <li>0</li>
                  <li>0.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/6.jpg"
                  alt="Team2-Batter6-Image"
                />
                <div className="intro-info">
                  <h3>Aiden Bennett</h3>
                  <h6>c Iftikhar Ahmed b Shahdab Khan</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>8</li>
                  <li>9</li>
                  <li>1</li>
                  <li>0</li>
                  <li>88.89</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/7.jpg"
                  alt="Team2-Batter7-Image"
                />
                <div className="intro-info">
                  <h3>Owen Taylor</h3>
                  <h6>not out</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>42</li>
                  <li>21</li>
                  <li>5</li>
                  <li>2</li>
                  <li>200.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/8.jpg"
                  alt="Team2-Batter8-Image"
                />
                <div className="intro-info">
                  <h3>Liam White</h3>
                  <h6>lbw b Mohammad Wasim</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>2</li>
                  <li>8</li>
                  <li>0</li>
                  <li>0</li>
                  <li>25.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/9.jpg"
                  alt="Team2-Batter9-Image"
                />
                <div className="intro-info">
                  <h3>Benjamin Gray</h3>
                  <h6>b Mohammad Wasim</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>0</li>
                  <li>1</li>
                  <li>0</li>
                  <li>0</li>
                  <li>0.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Batter/10.jpg"
                  alt="Team2-Batter10-Image"
                />
                <div className="intro-info">
                  <h3>Oliver Green</h3>
                  <h6>not out</h6>
                </div>
              </div>
              <div className="details">
                <ul>
                  <li>1</li>
                  <li>2</li>
                  <li>0</li>
                  <li>0</li>
                  <li>50.0</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="innings-item extras">
          <h3>Extras</h3>
          <p>9 (W 4, LB 5)</p>
        </div>
        <div className="innings-item">
          <div className="sub-heading">
            <h3>did not bat</h3>
          </div>
          <div className="content">
            <div className="item">
              <h3>Isaac Foster</h3>
            </div>
          </div>
        </div>
        <div className="innings-item wickets-fall">
          <div className="sub-heading">
            <h3>Fall of wickets</h3>
          </div>
          <div className="content">
            <h4>
              25/1 <span>(E.Cooper, 4.2 ov),</span>
            </h4>
            <h4>
              37/2 <span>(D.Clark, 5.5 ov),</span>
            </h4>
            <h4>
              87/3 <span>(R.Mitchell, 12.3 ov),</span>
            </h4>
            <h4>
              87/4 <span>(L.Perry, 12.4 ov),</span>
            </h4>
            <h4>
              99/5 <span>(J.Lee, 13.6 ov),</span>
            </h4>
            <h4>
              101/6 <span>(A.Bennett, 14.5 ov),</span>
            </h4>
            <h4>
              119/7 <span>(L.White, 18.1 ov),</span>
            </h4>
            <h4>
              119/8 <span>(B.Gray, 18.2 ov),</span>
            </h4>
          </div>
        </div>
        <div className="innings-item">
          <div className="sub-heading">
            <h3>bowling</h3>
            <div className="info-heading">
              <h6>O</h6>
              <h6>M</h6>
              <h6>R</h6>
              <h6>W</h6>
              <h6>ECON</h6>
            </div>
          </div>
          <div className="content">
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Bowler/1.jpg"
                  alt="Team2-Bowler1-Image"
                />
                <h3>John Alias</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>24</li>
                  <li>1</li>
                  <li>6.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Bowler/2.jpg"
                  alt="Team2-Bowler2-Image"
                />
                <h3>Trent Boult</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>24</li>
                  <li>3</li>
                  <li>6.00</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Bowler/3.jpg"
                  alt="Team2-Bowler3-Image"
                />
                <h3>Pat Cummins</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>38</li>
                  <li>1</li>
                  <li>9.50</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Bowler/4.jpg"
                  alt="Team2-Bowler4-Image"
                />
                <h3>Rashid Khan</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>25</li>
                  <li>2</li>
                  <li>6.25</li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="intro">
                <img
                  src="../../assets/images/Fixture/Fixture-Details/Team-2/Bowler/5.jpg"
                  alt="Team2-Bowler5-Image"
                />
                <h3>Mitchell Starc</h3>
              </div>
              <div className="details">
                <ul>
                  <li>4.0</li>
                  <li>0</li>
                  <li>30</li>
                  <li>1</li>
                  <li>7.50</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="match-details" id="match-details">
        <div className="title">match details</div>
        <div className="content">
          <div className="item">
            <h3>date</h3>
            <p>15 July 2024</p>
          </div>
          <div className="item">
            <h3>timing</h3>
            <p>5:30 PM</p>
          </div>
          <div className="item">
            <h3>site</h3>
            <p>National Stadium, London</p>
          </div>
          <div className="item">
            <h3>toss</h3>
            <p>Champions, elected to field first</p>
          </div>
          <div className="item">
            <h3>series</h3>
            <p>Int Cup</p>
          </div>
          <div className="item">
            <h3>season</h3>
            <p>2th season</p>
          </div>
          <div className="item">
            <h3>player of the match</h3>
            <p>john william</p>
          </div>
        </div>
      </div>
      <div className="match-commentry" id="match-commentry">
        <div className="title">
          <i className="fa-solid fa-headset" /> Match Commentary
        </div>
        <div className="btn-container">
          <button id="all" className="btn active">
            All
          </button>
          <button id="balltoball" className="btn">
            Ball to Ball
          </button>
        </div>
        <div className="all-content" id="all-content">
          <div className="item">
            <i className="fa-solid fa-headset" />
            <p>
              Player X scores a century! It's been an outstanding performance,
              bringing up his 100 runs in style with a boundary.
            </p>
          </div>
          <div className="item">
            <i className="fa-solid fa-headset" />
            <p>
              WICKET! Player Y is caught behind. A brilliant delivery by the
              bowler, and the fielding team is ecstatic.
            </p>
          </div>
          <div className="item">
            <i className="fa-solid fa-headset" />
            <p>
              Player Z hits a huge six over long-on! The crowd goes wild as the
              ball sails into the stands.
            </p>
          </div>
          <div className="item">
            <i className="fa-solid fa-headset" />
            <p>
              Incredible fielding at the boundary saves a certain four. Player A
              dives full length and flicks the ball back into play.
            </p>
          </div>
          <div className="item">
            <i className="fa-solid fa-headset" />
            <p>
              It's a tight over from the bowler, only giving away two runs. The
              pressure is building on the batting side.
            </p>
          </div>
          <div className="item last">
            <i className="fa-solid fa-headset" />
            <p>
              The match comes to a thrilling end with the chasing team winning by
              3 wickets. What a game!
            </p>
          </div>
        </div>
        <div className="balltoball-content" id="balltoball-content">
          <div className="item">
            <div className="overs">
              <span>
                49.6 <br /> over
              </span>
            </div>
            <div className="ball-info">
              <h3>
                Bowler X to Batsman Y <span>4 runs</span>
              </h3>
              <p>
                It's a boundary to finish the over! A beautiful cover drive finds
                the gap, and the ball races to the fence.
              </p>
            </div>
          </div>
          <div className="item">
            <div className="overs">
              <span>
                49.5 <br /> over
              </span>
            </div>
            <div className="ball-info">
              <h3>
                Bowler X to Batsman Y <span>1 run</span>
              </h3>
              <p>
                A single taken with a quick run between the wickets. Good
                communication between the batsmen.
              </p>
            </div>
          </div>
          <div className="item">
            <div className="overs">
              <span>
                49.4 <br /> over
              </span>
            </div>
            <div className="ball-info">
              <h3>
                Bowler X to Batsman Y <span>2 runs</span>
              </h3>
              <p>
                A well-placed shot in the gap, and they come back for a
                comfortable two.
              </p>
            </div>
          </div>
          <div className="item">
            <div className="overs">
              <span>
                49.3 <br /> over
              </span>
            </div>
            <div className="ball-info">
              <h3>
                Bowler X to Batsman Y <span>Dot ball</span>
              </h3>
              <p>
                A dot ball as the bowler keeps it tight. The batsman is unable to
                find the gap.
              </p>
            </div>
          </div>
          <div className="item last">
            <div className="overs">
              <span>
                49.2 <br /> over
              </span>
            </div>
            <div className="ball-info">
              <h3>
                Bowler X to Batsman Y <span>3 runs</span>
              </h3>
              <p>
                A brilliant piece of running between the wickets, turning a
                potential two into three runs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* ========== Fixture Info Container (End) ========== */}
    {/* ========== Fixture Sidebar Area (Start) ========== */}
    <div className="page-sidebar">
      <div className="sidebar-heading">
        <h2>Fixture Info</h2>
      </div>
      <div className="container">
        {/* Date */}
        <div className="detail-item">
          <i className="fa-solid fa-calendar-days" />
          <div className="detail-content">
            <h3>Date</h3>
            <p>july 22, 2024</p>
          </div>
        </div>
        {/* Match Type */}
        <div className="detail-item">
          <i className="fa-solid fa-trophy" />
          <div className="detail-content">
            <h3>Match Type</h3>
            <p>Int Test Match</p>
          </div>
        </div>
        {/* Captain */}
        <div className="detail-item">
          <i className="fa-solid fa-user-tie" />
          <div className="detail-content">
            <h3>Captain</h3>
            <p>John Doe</p>
          </div>
        </div>
        {/* Duration */}
        <div className="detail-item">
          <i className="fa-solid fa-clock" />
          <div className="detail-content">
            <h3>Duration</h3>
            <p>5 days</p>
          </div>
        </div>
        {/* Location */}
        <div className="detail-item">
          <i className="fa-solid fa-location-dot" />
          <div className="detail-content">
            <h3>Location</h3>
            <p>Green Park Stadium, Country</p>
          </div>
        </div>
        {/* Head Coach */}
        <div className="detail-item">
          <i className="fa-solid fa-user-tie" />
          <div className="detail-content">
            <h3>Head Coach</h3>
            <p>Jane Smith</p>
          </div>
        </div>
        {/* Result */}
        <div className="detail-item">
          <i className="fa-solid fa-flag-checkered" />
          <div className="detail-content">
            <h3>Result</h3>
            <p>Team A won by 150 runs</p>
          </div>
        </div>
        <a href="../Contact/contact.html" className="btn-2">
          Contact
        </a>
      </div>
    </div>
    {/* ========== Fixture Sidebar Area (End) ========== */}
  </section>
  
  )
}

export default FixtrueDetails
