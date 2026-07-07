import React from 'react';
import { FaHeart, FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          <div className="footer-bio">
            <h3 className="footer-logo">Temmy<span>.</span></h3>
            <p className="footer-text">
              A freelance web designer and developer crafting beautiful, responsive, and high-performance websites.
            </p>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
            </ul>
          </div>
          
          <div className="footer-social">
            <h4 className="footer-title">Connect</h4>
            <div className="footer-social-icons">
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="#" aria-label="GitHub"><FaGithub /></a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Temmy. All rights reserved.
          </p>
          <p className="made-with">
            Designed & Built with <FaHeart className="heart-icon" /> by Temmy
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
