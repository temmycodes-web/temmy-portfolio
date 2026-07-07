import React from 'react';
import { FaCode, FaRegSmile, FaRegClock, FaLaptopCode } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title fade-in">About Me</h2>
        
        <div className="about-content">
          <div className="about-text fade-in">
            <p>
              Hello! I'm Temmy, a passionate web designer and developer with a keen eye for aesthetics and a drive to build seamless digital experiences. My journey in web development started with a simple curiosity about how websites worked, which quickly evolved into a full-fledged career.
            </p>
            <p>
              I specialize in creating modern, responsive, and intuitive interfaces that not only look great but also perform exceptionally well. Whether it's a sleek portfolio, a dynamic business landing page, or a complex web application, I approach every project with creativity and meticulous attention to detail.
            </p>
            <p>
              When I'm not coding, I'm constantly exploring new design trends, learning emerging technologies, and refining my craft to deliver the best possible results for my clients.
            </p>
          </div>
          
          <div className="about-image fade-in">
            <div className="image-wrapper">
              <div className="image-overlay"></div>
              <img src="/about_photo.png" alt="Temmy" className="about-photo" />
            </div>
          </div>
        </div>

        <div className="stats-container">
          <div className="stat-card fade-in">
            <FaLaptopCode className="stat-icon" />
            <h3 className="stat-number">50+</h3>
            <p className="stat-label">Projects Completed</p>
          </div>
          <div className="stat-card fade-in" style={{ animationDelay: '0.1s' }}>
            <FaRegSmile className="stat-icon" />
            <h3 className="stat-number">40+</h3>
            <p className="stat-label">Happy Clients</p>
          </div>
          <div className="stat-card fade-in" style={{ animationDelay: '0.2s' }}>
            <FaRegClock className="stat-icon" />
            <h3 className="stat-number">4+</h3>
            <p className="stat-label">Years Experience</p>
          </div>
          <div className="stat-card fade-in" style={{ animationDelay: '0.3s' }}>
            <FaCode className="stat-icon" />
            <h3 className="stat-number">10+</h3>
            <p className="stat-label">Technologies Used</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
