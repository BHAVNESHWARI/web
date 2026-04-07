import { useState } from 'react';
import './AboutPage.css';

function AboutPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1516321318423-f06f70504646?auto=format&fit=crop&w=600&q=80',
      title: 'Who I am',
      content: 'I am Shanmugam. My journey in woodworking began over 20 years ago. My desire to work and learn about woodworking tools and techniques. Guided by woodworkers at my local wood working supply store to expand my skills and knowledge.',
    },
    {
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=600&q=80',
      title: 'What I do',
      content: 'Today I produce a wide variety of wood products, including tables, desks, bookcases, jewelry boxes, shoe boxes, and many more. I use only renewable (non-endangered species) woods, both domestic and tropical, to produce heirloom quality furniture. While cheap furniture can be found in many stores, such items will last only a few years; my furniture will last for generations, provided that it is cared for properly.',
    },
    {
      image: 'https://images.unsplash.com/photo-1452860908663-b57fb83294ab?auto=format&fit=crop&w=600&q=80',
      title: 'My Philosophy',
      content: 'Quality over quantity has been my motto since the beginning. Every piece of furniture that leaves my workshop has been carefully inspected and crafted with precision. I believe in sustainability and use eco-friendly finishes to ensure that our products are not just beautiful but also environmentally responsible.',
    },
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <h1>ABOUT US</h1>
      </div>

      {/* Content Section */}
      <div className="about-content">
        {/* Left Arrow */}
        <button className="arrow-btn arrow-prev" onClick={handlePrev}>
          &#10094;
        </button>

        {/* Main Content */}
        <div className="content-wrapper">
          <div className="about-image">
            <img src={currentSlideData.image} alt={currentSlideData.title} />
          </div>

          <div className="about-text">
            <h2>{currentSlideData.title}</h2>
            <p>{currentSlideData.content}</p>

            {/* Slide Indicators */}
            <div className="slide-indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Arrow */}
        <button className="arrow-btn arrow-next" onClick={handleNext}>
          &#10095;
        </button>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stat-card">
          <div className="stat-number">20+</div>
          <div className="stat-label">Years of Experience</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">500+</div>
          <div className="stat-label">Projects Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">100%</div>
          <div className="stat-label">Customer Satisfaction</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">Eco</div>
          <div className="stat-label">Friendly Materials</div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="mission-section">
        <h2>Our Mission</h2>
        <p>
          To create exceptional wooden furniture that combines timeless design with superior craftsmanship, 
          using sustainable materials and eco-friendly practices. We aim to deliver heirloom quality pieces 
          that bring beauty and functionality to homes for generations to come.
        </p>
      </div>
    </div>
  );
}

export default AboutPage;
