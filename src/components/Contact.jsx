import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaDribbble, FaGithub } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for form submission
    alert('Thank you for your message. I will get back to you soon!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title fade-in">Get In Touch</h2>
        
        <div className="contact-container">
          <div className="contact-info fade-in">
            <h3 className="contact-subtitle">Let's Talk About Your Project</h3>
            <p className="contact-text">
              I'm always open to discussing product design work, new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><FaEnvelope /></div>
                <div>
                  <h4 className="info-title">Email Me</h4>
                  <a href="mailto:hello@temmy.dev" className="info-link">hello@temmy.dev</a>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><FaPhone /></div>
                <div>
                  <h4 className="info-title">Call Me</h4>
                  <a href="tel:+1234567890" className="info-link">+1 (234) 567-890</a>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><FaMapMarkerAlt /></div>
                <div>
                  <h4 className="info-title">Location</h4>
                  <span className="info-link">San Francisco, CA</span>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              <a href="#" className="social-link" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="#" className="social-link" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" className="social-link" aria-label="GitHub"><FaGithub /></a>
              <a href="#" className="social-link" aria-label="Dribbble"><FaDribbble /></a>
            </div>
          </div>
          
          <div className="contact-form-container fade-in" style={{ animationDelay: '0.2s' }}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  className="form-control" 
                  placeholder="John Doe" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email" className="form-label">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  className="form-control" 
                  placeholder="john@example.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  className="form-control" 
                  placeholder="Project Inquiry" 
                  value={formData.subject}
                  onChange={handleChange}
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  className="form-control" 
                  rows="5" 
                  placeholder="Tell me about your project..." 
                  value={formData.message}
                  onChange={handleChange}
                  required 
                ></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
