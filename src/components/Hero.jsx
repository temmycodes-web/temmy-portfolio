import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      {/* Floating animated elements */}
      <div className="floating-shape shape-1"></div>
      <div className="floating-shape shape-2"></div>
      <div className="floating-shape shape-3"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <p className="greeting fade-in-up" style={{ animationDelay: '0.1s' }}>Hi, my name is</p>
          <h1 className="name fade-in-up" style={{ animationDelay: '0.2s' }}>Temmy.</h1>
          <h2 className="headline fade-in-up" style={{ animationDelay: '0.3s' }}>
            I Design & Build Beautiful Websites That Grow Businesses.
          </h2>
          <p className="description fade-in-up" style={{ animationDelay: '0.4s' }}>
            I'm a freelance web designer and developer specializing in creating fast, modern, responsive, and user-friendly digital experiences for businesses and individuals.
          </p>
          <div className="hero-cta fade-in-up" style={{ animationDelay: '0.5s' }}>
            <a href="#portfolio" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
        <div className="hero-image fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="image-placeholder">
            {/* Developer themed graphic / illustration */}
            <div className="code-window">
              <div className="window-header">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="window-body">
                <pre>
                  <code>
                    <span className="keyword">const</span> <span className="variable">developer</span> = {'{'}
                    <br/>
                    &nbsp;&nbsp;name: <span className="string">"Temmy"</span>,
                    <br/>
                    &nbsp;&nbsp;skills: [<span className="string">"React"</span>, <span className="string">"UI/UX"</span>, <span className="string">"CSS"</span>],
                    <br/>
                    &nbsp;&nbsp;hardWorker: <span className="boolean">true</span>,
                    <br/>
                    &nbsp;&nbsp;problemSolver: <span className="boolean">true</span>
                    <br/>
                    {'}'};
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
