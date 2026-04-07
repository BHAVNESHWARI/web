import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

function Home() {
  const slides = [
    {
      title: 'Crafting elegance in every grain.',
      subtitle: 'Custom woodworking, furniture, & interiors for your dream home.',
      src: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1500&q=80',
    },
    {
      title: 'Luxury kitchen designs made for living.',
      subtitle: 'Premium cabinetry, fixtures, and warm wooden textures.',
      src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1500&q=80',
    },
    {
      title: 'Bespoke furniture with timeless appeal.',
      subtitle: 'Handcrafted pieces built to elevate every room.',
      src: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1500&q=80',
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [slides.length]);

  const services = [
    {
      title: 'Custom Modular Kitchens',
      description: 'Custom woodworking kitchens, cabinetry, and premium interior finishes for your dream home.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Wardrobes & Cabinets',
      description: 'Smart storage solutions with elegant wardrobes, cabinets, and custom organizers.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Handcrafted Furniture',
      description: 'Bespoke furniture designed to elevate living rooms, bedrooms, and home offices.',
      image: 'https://images.unsplash.com/photo-1505693416388-bg65fbb935?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Wooden Wall Paneling',
      description: 'Warm wall panels and accent feature walls for a premium interior finish.',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Office & Study Units',
      description: 'Built-in desks, shelving, and storage for productive workspaces at home.',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    },
    {
      title: 'Outdoor Timber Work',
      description: 'Stylish outdoor furniture and timber installations for patios and decks.',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  const featuredProjects = [
    {
      title: 'Custom Modular Kitchens',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      label: 'Custom Modular Kitchens',
    },
    {
      title: 'Modern Dining Set',
      image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80',
      label: 'Modern Dining Set',
    },
    {
      title: 'Wardrobes & Cabinets',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      label: 'Wardrobes & Cabinets',
    },
    {
      title: 'Detailed Modular Kitchen Photos',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
      label: 'Detailed Kitchen Photos',
    },
    {
      title: 'Wardrobe & Cabinet',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
      label: 'Wardrobe & Cabinet',
    },
    {
      title: 'Door Design',
      image: 'https://images.unsplash.com/photo-1505693416388-bg65fbb935?auto=format&fit=crop&w=1200&q=80',
      label: 'Door Design',
    },
  ];

  const categoryCards = [
    {
      title: 'Kitchen',
      subtitle: 'Modern modular kitchen solutions with premium wood finishes.',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      link: '/category/kitchen',
    },
    {
      title: 'Dining',
      subtitle: 'Elegant dining tables and seating for stylish interiors.',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
      link: '/category/dining',
    },
    {
      title: 'Furniture',
      subtitle: 'Bespoke furniture for living rooms, bedrooms, and offices.',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80',
      link: '/category/furniture',
    },
    {
      title: 'Other',
      subtitle: 'Custom doors, wall panels, and unique woodwork details.',
      image: 'https://images.unsplash.com/photo-1505693416388-bg65fbb935?auto=format&fit=crop&w=1200&q=80',
      link: '/category/other',
    },
  ];

  return (
    <main className="content">
      <section
        className="hero hero--carousel"
        style={{ backgroundImage: `url(${slides[activeSlide].src})` }}
      >
        <div className="hero__overlay" />
        <div className="hero__copy">
          <p className="hero__eyebrow">{slides[activeSlide].title}</p>
          <h1>{slides[activeSlide].subtitle}</h1>
          <a className="hero__button" href="#portfolio">Explore Our Work</a>
        </div>
        <div className="hero__dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={index === activeSlide ? 'hero__dot hero__dot--active' : 'hero__dot'}
              aria-label={`Show slide ${index + 1}`}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
      </section>

      <section className="category-preview">
        <div className="category-preview__header">
          <p className="services__eyebrow">Our Collections</p>
          <h2>Browse furniture and interiors built to impress.</h2>
        </div>
        <div className="category-preview__grid">
          {categoryCards.map((category) => (
            <Link key={category.title} to={category.link} className="category-preview__card">
              <div className="category-preview__image" style={{ backgroundImage: `url(${category.image})` }} />
              <div className="category-preview__content">
                <h3>{category.title}</h3>
                <p>{category.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="services" className="services">
        <div className="services__header">
          <p className="services__eyebrow">Our Services</p>
          <h2>Beautiful woodwork solutions for every room.</h2>
        </div>
        <div className="services__grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <div
                className="service-card__image"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              <div className="service-card__content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a className="service-card__link" href="#contact">Learn More</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="portfolio" className="featured-projects">
        <div className="featured-projects__header">
          <p>Featured Projects</p>
          <h2>Recent projects that showcase our craftsmanship.</h2>
        </div>
        <div className="featured-projects__grid">
          {featuredProjects.map((project) => (
            <article key={project.title} className="featured-card">
              <div
                className="featured-card__image"
                style={{ backgroundImage: `url(${project.image})` }}
              >
                <div className="featured-card__label">{project.label}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="about-section__top">
          <div 
            className="about-section__image"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1519741495734-3ad70a27f90b?auto=format&fit=crop&w=800&q=80)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="about-section__info">
            <p className="about-section__eyebrow">Amrutha Touch</p>
            <h2>Precision craftsmanship for every bespoke woodworking project.</h2>
            <p>
              Quality of fit, your design is flawless for premium woodwork projects, kitchen,
              wardrobe, and interior solutions. Our team delivers polished finishes, elegant
              details, and thoughtful design for every home.
            </p>
            <a className="about-section__link" href="/contact">Learn More</a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Home;
