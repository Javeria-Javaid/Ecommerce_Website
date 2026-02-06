import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        <div className="navbar-logo">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span className="logo-text text-serif">Compatto.</span>
          </Link>
        </div>

        <div className="navbar-links">
          <Link to="/" className="nav-link text-sans">Home</Link>
          <a href="#who-we-are" className="nav-link text-sans">Who we are</a>
          <a href="#boutique" className="nav-link text-sans">The Boutique</a>
          <a href="#process" className="nav-link text-sans">Our Process</a>
          <a href="#why-choose" className="nav-link text-sans">Why choose us</a>
          <a href="#contact" className="nav-link text-sans">Contact Us</a>
          <Link to="/admin" className="nav-link text-sans">Admin</Link>
          <button className="btn btn-primary">Shop Now</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
