import React, { useState, useEffect } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'CEO at TechStart',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
      review: 'Temmy is an exceptional developer. He delivered our company website ahead of schedule and the design exceeded our expectations. Highly recommended!',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Marketing Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
      review: 'Working with Temmy was a breeze. He understood our vision perfectly and translated it into a beautiful, high-converting landing page.',
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Davis',
      position: 'Founder, EcoShop',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
      review: 'The e-commerce platform Temmy built for us is fast, intuitive, and visually stunning. Our sales have increased by 40% since the launch.',
      rating: 5
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <h2 className="section-title fade-in">Client Testimonials</h2>
        
        <div className="slider-container fade-in">
          <button className="slider-btn prev" onClick={prevSlide} aria-label="Previous Testimonial">
            <FaChevronLeft />
          </button>
          
          <div className="slider-wrapper">
            {testimonials.map((testimonial, index) => (
              <div 
                className={`testimonial-slide ${index === currentIndex ? 'active' : ''}`} 
                key={testimonial.id}
                style={{ transform: `translateX(${100 * (index - currentIndex)}%)` }}
              >
                <div className="testimonial-card">
                  <FaQuoteLeft className="quote-icon" />
                  <p className="review-text">"{testimonial.review}"</p>
                  <div className="stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="star-icon" />
                    ))}
                  </div>
                  <div className="client-info">
                    <img src={testimonial.image} alt={testimonial.name} className="client-img" />
                    <div className="client-details">
                      <h4 className="client-name">{testimonial.name}</h4>
                      <p className="client-position">{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="slider-btn next" onClick={nextSlide} aria-label="Next Testimonial">
            <FaChevronRight />
          </button>
        </div>
        
        <div className="slider-dots fade-in">
          {testimonials.map((_, index) => (
            <span 
              key={index} 
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
