import React from 'react'

const PortfolioDetails = () => {
  return (
    <section className="portfolio-details">
  {/* ========== Portfolio Info Container (Start) ========== */}
  <div className="portfolio-info">
    <div className="intro">
      <div className="image">
        <img
          src="../../assets/images/Portfolio/Portfolio/Portfolio-1.jpg"
          alt="Portfolio-Image"
        />
      </div>
    </div>
    <div className="content">
      <h3 className="main-heading">historic win at the nationals</h3>
      <div className="details">
        <div className="detail-item">
          <h3>category:</h3>
          <p>National Tournaments</p>
        </div>
        <div className="detail-item">
          <h3>tag:</h3>
          <p>T20, Victory</p>
        </div>
        <div className="detail-item">
          <h3>date:</h3>
          <p>24 July 2024</p>
        </div>
      </div>
      <p>
        In a thrilling final at the National T20 Championships, our team
        achieved a historic victory that will be remembered for years to come.
        The match was filled with intense moments, remarkable performances, and
        strategic brilliance that led to an unforgettable win.
      </p>
      <p>
        Our team's determination and skill were on full display as they overcame
        a challenging opponent in a match that kept fans on the edge of their
        seats. The victory not only secured the championship but also
        highlighted the hard work and dedication of every player and support
        staff member throughout the season.
      </p>
    </div>
    <div className="portfolio-gallery">
      <a href="../../assets/images/Portfolio/Portfolio-Gallery/1.html">
        <img
          src="../../assets/images/Portfolio/Portfolio-Gallery/1.jpg"
          alt="Portfolio-Image"
        />
      </a>
      <a href="../../assets/images/Portfolio/Portfolio-Gallery/2.html">
        <img
          src="../../assets/images/Portfolio/Portfolio-Gallery/2.jpg"
          alt="Portfolio-Image"
        />
      </a>
    </div>
    <div className="portfolio-services">
      <h3>club services</h3>
      <p>
        We offer a range of exceptional services to enhance your experience at
        our cricket club. Whether you’re a player, a fan, or a supporter, our
        comprehensive services cater to all your needs.
      </p>
      <ul>
        <li>
          <i className="fa-solid fa-circle-notch" />
          <p>
            Professional coaching sessions for players of all skill levels,
            ensuring personalized training and skill development.
          </p>
        </li>
        <li>
          <i className="fa-solid fa-circle-notch" />
          <p>
            State-of-the-art facilities including modern practice nets, fitness
            centers, and recovery rooms for optimal performance.
          </p>
        </li>
        <li>
          <i className="fa-solid fa-circle-notch" />
          <p>
            Organized league and tournament participation, providing competitive
            opportunities and showcasing talent.
          </p>
        </li>
        <li>
          <i className="fa-solid fa-circle-notch" />
          <p>
            Community events and fan engagement activities to foster a strong
            connection between the club and its supporters.
          </p>
        </li>
        <li>
          <i className="fa-solid fa-circle-notch" />
          <p>
            Exclusive memberships with benefits such as priority access to
            matches, discounts on merchandise, and more.
          </p>
        </li>
      </ul>
    </div>
  </div>
  {/* ========== Portfolio Info Container (End) ========== */}
  {/* ========== Portfolio Sidebar Area (Start) ========== */}
  <div className="page-sidebar">
    <div className="sidebar-heading">
      <h2>Portfolio Info</h2>
    </div>
    <div className="container">
      {/* Date */}
      <div className="detail-item">
        <i className="fa-solid fa-calendar-days" />
        <div className="detail-content">
          <h3>Date</h3>
          <p>July 20, 2024</p>
        </div>
      </div>
      {/* Category */}
      <div className="detail-item">
        <i className="fa-solid fa-trophy" />
        <div className="detail-content">
          <h3>Category</h3>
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
          <p>5 Days</p>
        </div>
      </div>
      {/* Location */}
      <div className="detail-item">
        <i className="fa-solid fa-location-dot" />
        <div className="detail-content">
          <h3>Location</h3>
          <p>Company Name, Country</p>
        </div>
      </div>
      {/* Head Coach */}
      <div className="detail-item">
        <i className="fa-solid fa-user-tie" />
        <div className="detail-content">
          <h3>Lead Coach</h3>
          <p>Jane Smith</p>
        </div>
      </div>
      {/* Budget */}
      <div className="detail-item">
        <i className="fa-solid fa-sack-dollar" />
        <div className="detail-content">
          <h3>Budget</h3>
          <p>$45,000</p>
        </div>
      </div>
      <a href="../Contact/contact.html" className="btn">
        contact
      </a>
    </div>
  </div>
  {/* ========== Portfolio Sidebar Area (End) ========== */}
</section>

  )
}

export default PortfolioDetails
