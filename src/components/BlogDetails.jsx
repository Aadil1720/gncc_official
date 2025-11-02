import React from 'react'

const BlogDetails = () => {
  return (
    <section className="blog-details">
  {/* ========== Blog-Info Container (Start) ========== */}
  <div className="blog-container">
    <div className="blog-info">
      <div className="image">
        <img src="../../assets/images/Blog/Blogs/Blog-1.jpg" alt="Blog-Image" />
        <div className="date">2nd Aug</div>
        <div className="category">equipments</div>
      </div>
      <div className="content">
        <h6 className="main-heading">
          Essential Cricket Gear for Every Player
        </h6>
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
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore
          repudiandae aut eum rem praesentium doloremque quos perferendis ipsa
          sed placeat fugiat minima tenetur facilis, similique, esse molestias
          harum. Illo, obcaecati?
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore
          repudiandae aut eum rem praesentium doloremque quos perferendis ipsa
          sed placeat fugiat minima tenetur facilis, similique, esse molestias
          harum. Illo, obcaecati?
        </p>
        <div className="important">
          <i className="fa-solid fa-quote-left" />
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam possimus
          modi. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam
          possimus modi. Lorem ipsum dolor sit, amet consectetur adipisicing
          elit. Nam possimus modi. Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Non, optio.
          <span className="name">loren brown</span>
        </div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellendus
          beatae autem cupiditate, voluptatum amet nesciunt quae dignissimos ut
          dolore reiciendis accusamus tenetur provident velit, fugit, aspernatur
          natus? Suscipit esse, quod nam praesentium ex autem illum unde, hic
          libero, saepe repellendus tenetur quisquam impedit sit? Libero
          recusandae nemo hic dolorum. Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Quo eligendi mollitia voluptate autem, ullam
          voluptatum aut cupiditate rem dolorum laborum asperiores?
        </p>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quo,
          exercitationem rem earum, nesciunt ad amet id perspiciatis quia minima
          voluptatum neque. Autem totam perferendis dolor nihil laborum,
          corporis amet ut omnis voluptatum ipsam magnam odit reiciendis in,
          ipsa sapiente.
        </p>
        <div className="blog-points">
          <div className="blog-gallery">
            <img
              src="../../assets/images/Blog/Blog-Gallery/1.jpg"
              alt="Blog-Gallery-1"
            />
            <img
              src="../../assets/images/Blog/Blog-Gallery/2.jpg"
              alt="Blog-Gallery-2"
            />
            <img
              src="../../assets/images/Blog/Blog-Gallery/3.jpg"
              alt="Blog-Gallery-3"
            />
            <img
              src="../../assets/images/Blog/Blog-Gallery/4.jpg"
              alt="Blog-Gallery-4"
            />
          </div>
        </div>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Accusamus
          corporis ut eveniet? Aliquam, recusandae ut molestias nostrum itaque
          deserunt obcaecati illo nam atque quia unde natus, vero, numquam
          laborum voluptatum doloribus necessitatibus et nobis vel dignissimos
          rem sequi! Vel.
        </p>
        <div className="end-details">
          <div className="share">
            <h3>share:</h3>
            <i className="fa-brands fa-facebook-f" />
            <i className="fa-brands fa-linkedin-in" />
            <i className="fa-brands fa-x-twitter" />
            <i className="fa-brands fa-instagram" />
          </div>
          <div className="tags">
            <a href="#">
              <span>fixtures</span>
            </a>
            <a href="#">
              <span>Players</span>
            </a>
            <a href="#">
              <span>Store</span>
            </a>
          </div>
        </div>
      </div>
    </div>
    <div className="comments">
      <h4>4 comments</h4>
      <div className="box-container">
        <div className="item">
          <div className="main comment">
            <div className="image">
              <img
                src="../../assets/images/Blog/Comments/pic-1.jpg"
                alt="Comment-Pic-1"
              />
            </div>
            <div className="content">
              <div className="intro">
                <h3>smith johnson</h3>
                <h6>24 July 2024</h6>
              </div>
              <p className="text">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Molestias sapiente ullam esse laudantium corporis pariatur.{" "}
              </p>
              <div className="icon-item">
                <i className="fa-solid fa-reply" />
                <span>reply</span>
              </div>
            </div>
          </div>
          <div className="reply comment">
            <div className="image">
              <img
                src="../../assets/images/Blog/Comments/pic-2.jpg"
                alt="Comment-Pic-2"
              />
            </div>
            <div className="content">
              <div className="intro">
                <h3>alia williams</h3>
                <h6>24 july 2024</h6>
              </div>
              <p className="text">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Molestias sapiente ullam esse laudantium corporis pariatur.{" "}
              </p>
              <div className="icon-item">
                <i className="fa-solid fa-reply" />
                <span>reply</span>
              </div>
            </div>
          </div>
        </div>
        <div className="item">
          <div className="main comment">
            <div className="image">
              <img
                src="../../assets/images/Blog/Comments/pic-3.jpg"
                alt="Comment-Pic-3"
              />
            </div>
            <div className="content">
              <div className="intro">
                <h3>miller brown</h3>
                <h6>24 july 2024</h6>
              </div>
              <p className="text">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Molestias sapiente ullam esse laudantium corporis pariatur.{" "}
              </p>
              <div className="icon-item">
                <i className="fa-solid fa-reply" />
                <span>reply</span>
              </div>
            </div>
          </div>
          <div className="reply comment">
            <div className="image">
              <img
                src="../../assets/images/Blog/Comments/pic-4.jpg"
                alt="Comment-Pic-4"
              />
            </div>
            <div className="content">
              <div className="intro">
                <h3>taylor jones</h3>
                <h6>24 july 2024</h6>
              </div>
              <p className="text">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Molestias sapiente ullam esse laudantium corporis pariatur.{" "}
              </p>
              <div className="icon-item">
                <i className="fa-solid fa-reply" />
                <span>reply</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="leave-reply">
      <form
        className="form"
        action="https://champions-cricket-html.asdesignsgalaxy.com/pages/Blog/comment.php"
      >
        <h3>leave a comment</h3>
        <div className="input-box">
          <input
            type="text"
            name="name"
            className="box"
            id="name"
            placeholder="name"
            required=""
          />
          <input
            type="email"
            name="email"
            className="box"
            id="email"
            placeholder="email"
            required=""
          />
        </div>
        <textarea
          cols={30}
          rows={10}
          name="comment"
          className="box"
          id="comment"
          placeholder="comment"
          defaultValue={""}
        />
        <input type="submit" defaultValue="submit" className="btn" />
      </form>
    </div>
  </div>
  {/* ========== Blog-Info Container (End) ========== */}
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
            analysis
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
</section>

  )
}

export default BlogDetails
