import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Portfolio.css';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      category: 'React',
      image: 'https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'A full-featured e-commerce platform with cart, checkout, and user authentication.',
      tech: ['React', 'Redux', 'Node.js'],
      github: '#',
      demo: '#'
    },
    {
      id: 2,
      title: 'SaaS Dashboard',
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Modern admin dashboard for a SaaS product focusing on data visualization.',
      tech: ['Figma', 'React', 'Chart.js'],
      github: '#',
      demo: '#'
    },
    {
      id: 3,
      title: 'Fitness Landing Page',
      category: 'Landing Pages',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'High-conversion landing page for a fitness app with smooth animations.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      demo: '#'
    },
    {
      id: 4,
      title: 'Corporate Website',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Professional website for a consulting firm to attract B2B clients.',
      tech: ['WordPress', 'CSS', 'PHP'],
      github: '#',
      demo: '#'
    },
    {
      id: 5,
      title: 'Task Management App',
      category: 'React',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'A productivity app with drag-and-drop features and real-time updates.',
      tech: ['React', 'Firebase', 'Tailwind'],
      github: '#',
      demo: '#'
    },
    {
      id: 6,
      title: 'Agency Portfolio',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Creative portfolio for a design agency showcasing their best work.',
      tech: ['Vite', 'CSS', 'GSAP'],
      github: '#',
      demo: '#'
    }
  ];

  const filters = ['All', 'Web Design', 'Landing Pages', 'React', 'UI/UX'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <h2 className="section-title fade-in">My Portfolio</h2>
        
        <div className="filter-container fade-in">
          {filters.map(f => (
            <button 
              key={f} 
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <div 
              className="portfolio-card fade-in" 
              key={project.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="portfolio-img-container">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="portfolio-overlay">
                  <div className="portfolio-links">
                    <a href={project.github} className="portfolio-icon" aria-label="GitHub Repository">
                      <FaGithub />
                    </a>
                    <a href={project.demo} className="portfolio-icon" aria-label="Live Demo">
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
              </div>
              <div className="portfolio-content">
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-desc">{project.description}</p>
                <div className="portfolio-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
