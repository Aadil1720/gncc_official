import React, { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom";


const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Initialize AOS for header elements
    if (typeof window !== 'undefined' && window.AOS) {
      window.AOS.refresh();
    }
  }, [location]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActiveLink = (path) => {
    return location.pathname === path ? 'nav-btn active' : 'nav-btn';
  };

  return (
    <div className={`header ${isScrolled ? 'active' : ''}`} data-aos="fade-down">
      <div className="header-1" data-aos="fade-down" data-aos-delay="100">
        <div className="live">
          <span className="tag">GNCC</span>
          <p>Greater Noida Cricket Club - Excellence in Cricket Since 2016</p>
        </div>
        {/* Contacts */}
        <ul className="header-contacts">
          <li>
            <a href="https://instagram.com/gncc" className="fa-brands fa-instagram" target="_blank" rel="noopener noreferrer" />
          </li>
          <li>
            <a href="https://facebook.com/gncc" className="fa-brands fa-facebook-f" target="_blank" rel="noopener noreferrer" />
          </li>
          <li>
            <a href="https://twitter.com/gncc" className="fa-brands fa-x-twitter" target="_blank" rel="noopener noreferrer" />
          </li>
          <li>
            <a href="https://linkedin.com/company/gncc" className="fa-brands fa-linkedin-in" target="_blank" rel="noopener noreferrer" />
          </li>
        </ul>
      </div>
      
      <div className="header-2">
        {/* Logo */}
        <Link className="logo" to="/" onClick={closeMobileMenu} data-aos="zoom-in">
          <img src="assets/images/Logo/GNCCLogo3.png" alt="GNCC Logo" />
        </Link>
        
        {/* Navbar */}
        <nav className={`navbar ${isMobileMenuOpen ? 'active' : ''}`}>
          <Link to='/' className={isActiveLink('/')} onClick={closeMobileMenu}>
            Home
          </Link>
          
          <div className="dropdown-menu">
            <button className="nav-btn">
              About <i className="fa-solid fa-angle-down" />
            </button>
            <div className="dropdown-content">
              <Link to='/about-us' onClick={closeMobileMenu}>About Us</Link>
              <Link to='/testimonial' onClick={closeMobileMenu}>Testimonials</Link>
              <Link to='/faqs' onClick={closeMobileMenu}>FAQs</Link>
            </div>
          </div>
        
          <div className="dropdown-menu">
            <button className="nav-btn">
              Gallery <i className="fa-solid fa-angle-down" />
            </button>
            <div className="dropdown-content">
              <Link to='/gallery' onClick={closeMobileMenu}>Players Gallery</Link>
              <Link to='/gallery' onClick={closeMobileMenu}>Newspaper Cuttings</Link>
              <Link to='/gallery' onClick={closeMobileMenu}>Special Guests</Link>
            </div>
          </div>
          
          <div className="dropdown-menu">
            <button className="nav-btn">
              Coaching <i className="fa-solid fa-angle-down" />
            </button>
            <div className="dropdown-content">
              <Link to='/coaching' onClick={closeMobileMenu}>Group Training</Link>
              <Link to='/coaching' onClick={closeMobileMenu}>Individual Coaching</Link>
              <Link to='/coaching' onClick={closeMobileMenu}>Summer Camps</Link>
            </div>
          </div>

          <Link to="/contact" className={isActiveLink('/contact')} onClick={closeMobileMenu}>
            Contact
          </Link>
        </nav>

        <div className="icon-container">
          <a
            href="tel:+917291881234"
            className="icon fa-solid fa-phone"
            title="Call Us"
          />
          <Link
            to="/contact"
            className="icon fa-regular fa-envelope"
            title="Email Us"
          />
          <div 
            id="menu-btn" 
            className={`icon fa-solid ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}
            onClick={toggleMobileMenu}
          />
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-backdrop" onClick={closeMobileMenu} />
      )}
    </div>
  );
}

export default Header;