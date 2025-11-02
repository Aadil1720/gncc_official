import React from "react";

const MobileView=()=>{


    return (
        <div className="mobile-menu">
        <div id="close-side-bar" className="fa-solid fa-xmark" />
        <nav className="mobile-navbar">
          <div className="nav-link">
            <div className="main-nav-link">
              {' '}
              <a className="nav-btn" href="index.html">
                home
              </a>{' '}
            </div>
          </div>
          <div className="nav-link">
            <div className="main-nav-link">
              {' '}
              <div className="nav-btn">about</div>{' '}
              <i className="fa-solid fa-plus" />{' '}
            </div>
            <div className="sub-nav-link">
              <a href="pages/About/About.html">about us</a>
              <a href="pages/About/Testimonials.html">testimonials</a>
              <a href="pages/About/Faqs.html">faqs</a>
            </div>
          </div>
          <div className="nav-link">
            <div className="main-nav-link">
              <div className="nav-btn">Team</div>{' '}
              <i className="fa-solid fa-plus" />
            </div>
            <div className="sub-nav-link">
              <a href="pages/Team/Team.html">Team</a>
              <a href="pages/Team/Players.html">Players</a>
              <a href="pages/Team/Single-Player.html">single Player</a>
              <a href="pages/Team/Management.html">Management</a>
              <a href="pages/Team/Single-management.html">single management</a>
            </div>
          </div>
          <div className="nav-link">
            <div className="main-nav-link">
              {' '}
              <div className="nav-btn">pages</div>{' '}
              <i className="fa-solid fa-plus" />{' '}
            </div>
            <div className="sub-nav-link">
              <a href="pages/Pages/Point-Table.html">point table</a>
              <a href="pages/Pages/Up-Events.html">upcoming events</a>
              <a href="pages/Pages/Up-Event-Details.html">Single Event</a>
              <a href="pages/Pages/Portfolio.html">portfolio</a>
              <a href="pages/Pages/Portfolio-Details.html">single portfolio</a>
              <a href="pages/Pages/Login.html">login</a>
              <a href="pages/Pages/Register.html">register</a>
              <a href="pages/Pages/Reset-Password.html">forgotPwd</a>
            </div>
          </div>
          <div className="nav-link">
            <div className="main-nav-link">
              {' '}
              <div className="nav-btn">Fixtures</div>{' '}
              <i className="fa-solid fa-plus" />{' '}
            </div>
            <div className="sub-nav-link">
              <a href="pages/Fixtures/Fixtures.html">fixtures</a>
              <a href="pages/Fixtures/Fixture-Details.html">single fixture</a>
            </div>
          </div>
          <div className="nav-link">
            <div className="main-nav-link">
              {' '}
              <div className="nav-btn">blog</div>{' '}
              <i className="fa-solid fa-plus" />{' '}
            </div>
            <div className="sub-nav-link">
              <a href="pages/Blog/Blog-Grid.html">blogs grid</a>
              <a href="pages/Blog/Blog-List.html">blogs list</a>
              <a href="pages/Blog/Blog-Details.html">blog details</a>
            </div>
          </div>
          <div className="nav-link">
            <div className="main-nav-link">
              {' '}
              <div className="nav-btn">shop</div>{' '}
              <i className="fa-solid fa-plus" />{' '}
            </div>
            <div className="sub-nav-link">
              <a href="pages/Shop/Shop-Grid.html">shop grid</a>
              <a href="pages/Shop/Shop-List.html">shop list</a>
              <a href="pages/Shop/Product-Details.html">product details</a>
              <a href="pages/Shop/Wishlist.html">wishlist</a>
              <a href="pages/Shop/Cart.html">cart</a>
              <a href="pages/Shop/Checkout.html">checkout</a>
            </div>
          </div>
          <div className="nav-link">
            <div className="main-nav-link">
              {' '}
              <a className="nav-btn" href="pages/Contact/contact.html">
                contact
              </a>{' '}
            </div>
          </div>
        </nav>
      </div>
    )
}
export default MobileView;