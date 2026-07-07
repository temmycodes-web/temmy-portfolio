import React from 'react';
import { FaPaintBrush, FaCode, FaRocket, FaMobileAlt, FaBuilding, FaTools } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <FaPaintBrush />,
      title: 'Website Design',
      description: 'Creating visually stunning, user-centric designs that engage your audience and reflect your brand identity.'
    },
    {
      id: 2,
      icon: <FaCode />,
      title: 'Frontend Development',
      description: 'Building fast, interactive, and scalable web applications using modern technologies like React and Vite.'
    },
    {
      id: 3,
      icon: <FaRocket />,
      title: 'Landing Pages',
      description: 'Designing high-converting landing pages tailored for marketing campaigns and product launches.'
    },
    {
      id: 4,
      icon: <FaMobileAlt />,
      title: 'Responsive Design',
      description: 'Ensuring your website looks and functions perfectly across all devices, from mobile phones to large desktops.'
    },
    {
      id: 5,
      icon: <FaBuilding />,
      title: 'Business Websites',
      description: 'Developing professional online presences for businesses to attract clients and grow their digital footprint.'
    },
    {
      id: 6,
      icon: <FaTools />,
      title: 'Website Maintenance',
      description: 'Providing ongoing support, updates, and performance optimization to keep your site running smoothly.'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2 className="section-title fade-in">My Services</h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              className="service-card fade-in" 
              key={service.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
