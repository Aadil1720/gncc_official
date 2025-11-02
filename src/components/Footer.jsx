import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubscription = async (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Email address is required!');
      return;
    }

    try {
      const response = await fetch('https://api.yourdomain.com/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        toast.success('Successfully subscribed to the newsletter!');
        setEmail(''); // Reset email input field
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } catch (error) {
      toast.error('Network error. Please try again.');
    }
  };

  return (
    <footer className="footer">
      <div className="box-container">
        <div className="footer-item">
          <img src="assets/images/Logo/GNCCLogo3.png" alt="logo" />
          <p>
            Greater Noida Cricket Club is the popular and most powerful team in the tournament. It is established to provide an opportunity to improve the cricketing skills of young talented cricketers.
          </p>
          <div className="social">
            <a href="https://www.facebook.com/talib.ali.3994885">
              <i className="fa-brands fa-facebook-f" />
            </a>
            <a href="#">
              <i className="fa-brands fa-x-twitter" />
            </a>
            <a href="https://www.instagram.com/gncc_c_club/">
              <i className="fa-brands fa-instagram" />
            </a>
            <a href="https://www.youtube.com/@greaternoidacricketclubgnc6241">
              <i className="fa-brands fa-youtube" />
            </a>
          </div>
        </div>
        <div className="footer-item">
          <h2>Contact Info</h2>
          <div className="info connect">
            <p>
              <i className="fa-solid fa-envelope" />
              <span className="gmail">greaternoidacricketclub@gmail.com</span>
            </p>
            <p>
              <i className="fa-solid fa-envelope" />
              <span className="gmail">talibyaseen1993@gmail.com</span>
            </p>
            <p>
              <i className="fa-solid fa-location-dot" />
              <span>Greater Noida, UP, India</span>
            </p>
            <p>
              <i className="fa-solid fa-phone-flip" />
              <span>+91 72918 81201</span>
            </p>
            <p>
              <i className="fa-solid fa-phone-flip" />
              <span>+91 7982280874</span>
            </p>
          </div>
        </div>
        <div className="footer-item">
          <h2>Quick Links</h2>
          <div className="info links pages">
            <div className="links-item">
              <p>
                <i className="fa-solid fa-baseball" />
                <Link to="/">Home</Link>
              </p>
              <p>
                <i className="fa-solid fa-baseball" />
                <Link to="/about">About Us</Link>
              </p>
              <p>
                <i className="fa-solid fa-baseball" />
                <Link to="/fixtures">Fixtures</Link>
              </p>
              <p>
                <i className="fa-solid fa-baseball" />
                <Link to="/team">Team</Link>
              </p>
              <p>
                <i className="fa-solid fa-baseball" />
                <Link to="/shop">Shop</Link>
              </p>
              <p>
                <i className="fa-solid fa-baseball" />
                <Link to="/blogs">Blogs</Link>
              </p>
              <p>
                <i className="fa-solid fa-baseball" />
                <Link to="/contact">Contact</Link>
              </p>
            </div>
          </div>
        </div>
        {/* Newsletter Subscription */}
        <div className="footer-item">
          <h2>Newsletter</h2>
          <p>
            Get the Latest Cricket News, Match Updates, and Exclusive Offers
            by Subscribing to Our Newsletter.
          </p>
          <form className="dark-form" onSubmit={handleSubscription} id="newsletter-form">
            <div className="input-field">
              <label htmlFor="news-email" className="fas fa-envelope" />
              <input
                type="email"
                id="news-email"
                name="email"
                className="box"
                placeholder="Your email address"
                value={email}
                onChange={handleEmailChange}
                required
              />
            </div>
            <button type="submit" className="btn" name="submit" id="submit">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="content">
        <p>
          created by <span>Mohd Aadil</span> | all rights reserved
        </p>
      </div>

      {/* ToastContainer for Notifications */}
      
    </footer>
    
  );
};

export default Footer;
