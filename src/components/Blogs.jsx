import React from 'react'

const Blogs = () => {
  return (
    <section className="blog main">
    <div className="heading">
      <h2>our blogs</h2>
      <p>
        <i className="fa-solid fa-clipboard" />
        Latest News &amp; Updates
        <i className="fa-solid fa-clipboard" />
      </p>
    </div>
    <div className="box-container">
      <div className="blog-item">
        <div className="image">
          <img src="assets/images/Blog/Blogs/Blog-1.jpg" alt="Blog-Image" />
          <div className="date">2nd Aug</div>
        </div>
        <div className="content">
          <div className="category">equipments</div>
          <a className="main-heading" href="pages/Blog/Blog-Details.html">
            Essential Cricket Gear for Every Player
          </a>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam
            possimus modi.
          </p>
          <div className="details">
            <h3>
              <i className="fa-solid fa-user" />
              <span>By Admin</span>
            </h3>
            <h3>
              <i className="fa-solid fa-comments" />
              <span>4 Comments</span>
            </h3>
          </div>
        </div>
      </div>
      <div className="blog-item">
        <div className="image">
          <img src="assets/images/Blog/Blogs/Blog-2.jpg" alt="Blog-Image" />
          <div className="date">15th july</div>
        </div>
        <div className="content">
          <div className="category">club history</div>
          <a className="main-heading" href="pages/Blog/Blog-Details.html">
            Champion Club: A Legacy of Excellence
          </a>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam
            possimus modi.
          </p>
          <div className="details">
            <h3>
              <i className="fa-solid fa-user" />
              <span>By Admin</span>
            </h3>
            <h3>
              <i className="fa-solid fa-comments" />
              <span>5 Comments</span>
            </h3>
          </div>
        </div>
      </div>
      <div className="blog-item">
        <div className="image">
          <img src="assets/images/Blog/Blogs/Blog-3.jpg" alt="Blog-Image" />
          <div className="date">18th jan</div>
        </div>
        <div className="content">
          <div className="category">training</div>
          <a className="main-heading" href="pages/Blog/Blog-Details.html">
            Daily Training Tips for Aspiring Cricketers
          </a>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam
            possimus modi.
          </p>
          <div className="details">
            <h3>
              <i className="fa-solid fa-user" />
              <span>By Admin</span>
            </h3>
            <h3>
              <i className="fa-solid fa-comments" />
              <span>2 Comments</span>
            </h3>
          </div>
        </div>
      </div>
    </div>
  </section>
  )
}

export default Blogs
