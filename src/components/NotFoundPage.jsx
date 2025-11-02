import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaSearch, FaExclamationTriangle } from 'react-icons/fa';
import './404.css';

const NotFoundPage = () => {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="error-icon">
          <FaExclamationTriangle />
        </div>
        
        <h1 className="error-code">404</h1>
        <h2 className="error-title">Page Not Found</h2>
        
        <p className="error-message">
          Oops! The page you're looking for seems to have been stumped. 
          It might have been moved, deleted, or you entered the wrong URL.
        </p>

        <div className="error-actions">
          <Link to="/" className="action-btn primary-btn">
            <FaHome className="btn-icon" />
            Back to Home
          </Link>
          <Link to="/gallery" className="action-btn secondary-btn">
            <FaSearch className="btn-icon" />
            Visit Gallery
          </Link>
        </div>

        <div className="error-tips">
          <h3>While you're here, why not:</h3>
          <ul>
            <li>Check out our player gallery</li>
            <li>Learn about our coaching programs</li>
            <li>Contact us for more information</li>
          </ul>
        </div>
      </div>

      <div className="cricket-animation">
        <div className="cricket-ball"></div>
        <div className="cricket-bat"></div>
      </div>
    </div>
  );
};

export default NotFoundPage;