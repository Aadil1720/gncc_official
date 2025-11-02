import React from 'react'

const BlogGrid = () => {
  return (
    <>
  {/* ==================== Blog Grid (Start) ==================== */}
  <section className="blog grid">
    {/* ========== Blog Sidebar Area (Start) ========== */}
    <div className="sidebar blog-sidebar">
      {/* Search Area (Start) */}
      <div className="search sidebar-item">
        <div className="sidebar-heading">
          <h2>search</h2>
        </div>
        <div className="input-box">
          <input type="search" id="search" placeholder="search..." />
          <label htmlFor="search" className="fa-solid fa-magnifying-glass" />
        </div>
      </div>
      {/* Search Area (End) */}
      {/* Category Area (Start) */}
      <div className="category sidebar-item">
        <div className="sidebar-heading">
          <h2>categories</h2>
        </div>
        <div className="box-container">
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              club history
            </a>
            <p>10</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              tournaments
            </a>
            <p>8</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              training
            </a>
            <p>15</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              interviews
            </a>
            <p>12</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              Tounaments
            </a>
            <p>5</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              equipments
            </a>
            <p>5</p>
          </div>
        </div>
      </div>
      {/* Category Area (End) */}
      {/* Recent Posts Area (Start) */}
      <div className="recent-post sidebar-item">
        <div className="sidebar-heading">
          <h2>recent posts</h2>
        </div>
        <div className="box-container">
          <div className="recent-item">
            <img
              src="../../assets/images/Blog/Recent-Posts/Blog-1.jpg"
              alt="Recent-Post-1"
            />
            <div className="content">
              <a className="main-heading" href="Blog-Details.html">
                Champion Club: A Legacy of Excellence
              </a>
              <h3>
                <i className="fa-solid fa-calendar-days" />
                <span>24 july 2024</span>
              </h3>
            </div>
          </div>
          <div className="recent-item">
            <img
              src="../../assets/images/Blog/Recent-Posts/Blog-2.jpg"
              alt="Recent-Post-2"
            />
            <div className="content">
              <a className="main-heading" href="Blog-Details.html">
                Daily Training Tips for Aspiring Cricketers
              </a>
              <h3>
                <i className="fa-solid fa-calendar-days" />
                <span>24 july 2024</span>
              </h3>
            </div>
          </div>
          <div className="recent-item">
            <img
              src="../../assets/images/Blog/Recent-Posts/Blog-3.jpg"
              alt="Recent-Post-3"
            />
            <div className="content">
              <a className="main-heading" href="Blog-Details.html">
                Top 10 Batting Coaches to Follow
              </a>
              <h3>
                <i className="fa-solid fa-calendar-days" />
                <span>24 july 2024</span>
              </h3>
            </div>
          </div>
        </div>
      </div>
      {/* Recent Posts Area (End) */}
      {/* Tags Area (Start) */}
      <div className="tags sidebar-item">
        <div className="sidebar-heading">
          <h2>tags</h2>
        </div>
        <div className="box-container">
          <a href="#" className="tag-item">
            Fixtures
          </a>
          <a href="#" className="tag-item">
            Results
          </a>
          <a href="#" className="tag-item">
            Statistics
          </a>
          <a href="#" className="tag-item">
            Squads
          </a>
          <a href="#" className="tag-item">
            Training
          </a>
          <a href="#" className="tag-item">
            Merchandise
          </a>
        </div>
        {/* Tags Area (End) */}
      </div>
    </div>
    {/* ========== Blog Sidebar Area (End) ========== */}
    {/* ========== Blog Container (Start) ========== */}
    <div className="blog-container grid">
      <div className="blog-items">
        <div className="blog-item">
          <div className="image">
            <img
              src="../../assets/images/Blog/Blogs/Blog-1.jpg"
              alt="Blog-Image"
            />
            <div className="date">2nd Aug</div>
          </div>
          <div className="content">
            <div className="category">equipments</div>
            <a className="main-heading" href="Blog-Details.html">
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
            <img
              src="../../assets/images/Blog/Blogs/Blog-2.jpg"
              alt="Blog-Image"
            />
            <div className="date">15th july</div>
          </div>
          <div className="content">
            <div className="category">club history</div>
            <a className="main-heading" href="Blog-Details.html">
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
            <img
              src="../../assets/images/Blog/Blogs/Blog-3.jpg"
              alt="Blog-Image"
            />
            <div className="date">18th jan</div>
          </div>
          <div className="content">
            <div className="category">training</div>
            <a className="main-heading" href="Blog-Details.html">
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
        <div className="blog-item">
          <div className="image">
            <img
              src="../../assets/images/Blog/Blogs/Blog-4.jpg"
              alt="Blog-Image"
            />
            <div className="date">2nd jul</div>
          </div>
          <div className="content">
            <div className="category">tournaments</div>
            <a className="main-heading" href="Blog-Details.html">
              Upcoming Season: Schedule and Highlights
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
                <span>8 Comments</span>
              </h3>
            </div>
          </div>
        </div>
        <div className="blog-item">
          <div className="image">
            <img
              src="../../assets/images/Blog/Blogs/Blog-5.jpg"
              alt="Blog-Image"
            />
            <div className="date">25th sep</div>
          </div>
          <div className="content">
            <div className="category">interviews</div>
            <a className="main-heading" href="Blog-Details.html">
              Our Cricket Family: Stories from the Team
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
                <span>7 Comments</span>
              </h3>
            </div>
          </div>
        </div>
        <div className="blog-item">
          <div className="image">
            <img
              src="../../assets/images/Blog/Blogs/Blog-6.jpg"
              alt="Blog-Image"
            />
            <div className="date">30th nov</div>
          </div>
          <div className="content">
            <div className="category">analysis</div>
            <a className="main-heading" href="Blog-Details.html">
              Top 10 Batting Coaches to Follow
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
      </div>
      <div className="pages-no">
        <div className="container">
          <div className="item">
            <i className="fa-solid fa-arrow-left" />
          </div>
          <div className="numbers">
            <div className="item active">1</div>
            <div className="item">2</div>
            <div className="item">3</div>
          </div>
          <div className="item">
            <i className="fa-solid fa-arrow-right" />
          </div>
        </div>
      </div>
    </div>
    {/* ========== Blog Container (End) ========== */}
  </section>
  {/* ==================== Blog Grid (End) ==================== */}
  {/* ==================== Blog Grid (Start) ==================== */}
  <section className="blog grid">
    {/* ========== Blog Sidebar Area (Start) ========== */}
    <div className="sidebar blog-sidebar">
      {/* Search Area (Start) */}
      <div className="search sidebar-item">
        <div className="sidebar-heading">
          <h2>search</h2>
        </div>
        <div className="input-box">
          <input type="search" id="search" placeholder="search..." />
          <label htmlFor="search" className="fa-solid fa-magnifying-glass" />
        </div>
      </div>
      {/* Search Area (End) */}
      {/* Category Area (Start) */}
      <div className="category sidebar-item">
        <div className="sidebar-heading">
          <h2>categories</h2>
        </div>
        <div className="box-container">
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              club history
            </a>
            <p>10</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              tournaments
            </a>
            <p>8</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              training
            </a>
            <p>15</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              interviews
            </a>
            <p>12</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              Tounaments
            </a>
            <p>5</p>
          </div>
          <div className="item">
            <a href="#">
              <i className="fa-solid fa-caret-right" />
              equipments
            </a>
            <p>5</p>
          </div>
        </div>
      </div>
      {/* Category Area (End) */}
      {/* Recent Posts Area (Start) */}
      <div className="recent-post sidebar-item">
        <div className="sidebar-heading">
          <h2>recent posts</h2>
        </div>
        <div className="box-container">
          <div className="recent-item">
            <img
              src="../../assets/images/Blog/Recent-Posts/Blog-1.jpg"
              alt="Recent-Post-1"
            />
            <div className="content">
              <a className="main-heading" href="Blog-Details.html">
                Champion Club: A Legacy of Excellence
              </a>
              <h3>
                <i className="fa-solid fa-calendar-days" />
                <span>24 july 2024</span>
              </h3>
            </div>
          </div>
          <div className="recent-item">
            <img
              src="../../assets/images/Blog/Recent-Posts/Blog-2.jpg"
              alt="Recent-Post-2"
            />
            <div className="content">
              <a className="main-heading" href="Blog-Details.html">
                Daily Training Tips for Aspiring Cricketers
              </a>
              <h3>
                <i className="fa-solid fa-calendar-days" />
                <span>24 july 2024</span>
              </h3>
            </div>
          </div>
          <div className="recent-item">
            <img
              src="../../assets/images/Blog/Recent-Posts/Blog-3.jpg"
              alt="Recent-Post-3"
            />
            <div className="content">
              <a className="main-heading" href="Blog-Details.html">
                Top 10 Batting Coaches to Follow
              </a>
              <h3>
                <i className="fa-solid fa-calendar-days" />
                <span>24 july 2024</span>
              </h3>
            </div>
          </div>
        </div>
      </div>
      {/* Recent Posts Area (End) */}
      {/* Tags Area (Start) */}
      <div className="tags sidebar-item">
        <div className="sidebar-heading">
          <h2>tags</h2>
        </div>
        <div className="box-container">
          <a href="#" className="tag-item">
            Fixtures
          </a>
          <a href="#" className="tag-item">
            Results
          </a>
          <a href="#" className="tag-item">
            Statistics
          </a>
          <a href="#" className="tag-item">
            Squads
          </a>
          <a href="#" className="tag-item">
            Training
          </a>
          <a href="#" className="tag-item">
            Merchandise
          </a>
        </div>
        {/* Tags Area (End) */}
      </div>
    </div>
    {/* ========== Blog Sidebar Area (End) ========== */}
    {/* ========== Blog Container (Start) ========== */}
    <div className="blog-container grid">
      <div className="blog-items">
        <div className="blog-item">
          <div className="image">
            <img
              src="../../assets/images/Blog/Blogs/Blog-1.jpg"
              alt="Blog-Image"
            />
            <div className="date">2nd Aug</div>
          </div>
          <div className="content">
            <div className="category">equipments</div>
            <a className="main-heading" href="Blog-Details.html">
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
            <img
              src="../../assets/images/Blog/Blogs/Blog-2.jpg"
              alt="Blog-Image"
            />
            <div className="date">15th july</div>
          </div>
          <div className="content">
            <div className="category">club history</div>
            <a className="main-heading" href="Blog-Details.html">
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
            <img
              src="../../assets/images/Blog/Blogs/Blog-3.jpg"
              alt="Blog-Image"
            />
            <div className="date">18th jan</div>
          </div>
          <div className="content">
            <div className="category">training</div>
            <a className="main-heading" href="Blog-Details.html">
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
        <div className="blog-item">
          <div className="image">
            <img
              src="../../assets/images/Blog/Blogs/Blog-4.jpg"
              alt="Blog-Image"
            />
            <div className="date">2nd jul</div>
          </div>
          <div className="content">
            <div className="category">tournaments</div>
            <a className="main-heading" href="Blog-Details.html">
              Upcoming Season: Schedule and Highlights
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
                <span>8 Comments</span>
              </h3>
            </div>
          </div>
        </div>
        <div className="blog-item">
          <div className="image">
            <img
              src="../../assets/images/Blog/Blogs/Blog-5.jpg"
              alt="Blog-Image"
            />
            <div className="date">25th sep</div>
          </div>
          <div className="content">
            <div className="category">interviews</div>
            <a className="main-heading" href="Blog-Details.html">
              Our Cricket Family: Stories from the Team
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
                <span>7 Comments</span>
              </h3>
            </div>
          </div>
        </div>
        <div className="blog-item">
          <div className="image">
            <img
              src="../../assets/images/Blog/Blogs/Blog-6.jpg"
              alt="Blog-Image"
            />
            <div className="date">30th nov</div>
          </div>
          <div className="content">
            <div className="category">analysis</div>
            <a className="main-heading" href="Blog-Details.html">
              Top 10 Batting Coaches to Follow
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
      </div>
      <div className="pages-no">
        <div className="container">
          <div className="item">
            <i className="fa-solid fa-arrow-left" />
          </div>
          <div className="numbers">
            <div className="item active">1</div>
            <div className="item">2</div>
            <div className="item">3</div>
          </div>
          <div className="item">
            <i className="fa-solid fa-arrow-right" />
          </div>
        </div>
      </div>
    </div>
    {/* ========== Blog Container (End) ========== */}
  </section>
  {/* ==================== Blog Grid (End) ==================== */}
</>

  )
}

export default BlogGrid
