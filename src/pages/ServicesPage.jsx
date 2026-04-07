import { useState } from 'react';
import Footer from '../components/Footer';
import './ServicesPage.css';

function ServicesPage() {
  const [filterActive, setFilterActive] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [carouselIndices, setCarouselIndices] = useState({});

  const products = [
    {
      id: 1,
      title: 'Wooden Dining Table Set',
      category: 'furniture',
      description: 'A stunning hand-crafted dining table set made from premium oak wood with matching chairs. Features intricate carvings and a natural finish for an elegant dining experience.',
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
      ],
    },
    {
      id: 2,
      title: 'Custom Bedroom Wardrobe',
      category: 'furniture',
      description: 'Bespoke bedroom wardrobe built from walnut wood with sliding doors, soft-close hinges, and interior organization. Tailored to fit perfectly in the client\'s bedroom.',
      images: [
        'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1590080876319-cd46efc233e8?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
      ],
    },
    {
      id: 3,
      title: 'Kitchen Cabinet Installation',
      category: 'kitchen',
      description: 'Modern kitchen cabinets crafted from cherry wood with stainless steel hardware. Designed for optimal storage and contemporary aesthetics, including pull-out drawers and glass-front cabinets.',
      images: [
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1520463027034-7bcb4d210eaf?auto=format&fit=crop&w=600&q=80',
      ],
    },
    {
      id: 4,
      title: 'Modular Kitchen Design',
      category: 'kitchen',
      description: 'Complete L-shaped modular kitchen with premium finishes, integrated appliances, and spacious island. Features custom lighting and elegant countertops.',
      images: [
        'https://images.unsplash.com/photo-1556228578-90e2c4c80b9e?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1556228541-4f04a001e338?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80',
      ],
    },
    {
      id: 5,
      title: 'Study Desk & Shelving',
      category: 'furniture',
      description: 'Functional study desk with integrated shelving unit, crafted from teakwood. Perfect for work and creativity with organized storage for books and accessories.',
      images: [
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1590080876319-cd46efc233e8?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
      ],
    },
    {
      id: 6,
      title: 'Kitchen Island with Storage',
      category: 'kitchen',
      description: 'Central island with integrated storage, featuring premium wood construction and elegant design. Includes bar seating and functional workspace.',
      images: [
        'https://images.unsplash.com/photo-1520463027034-7bcb4d210eaf?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80',
      ],
    },
    {
      id: 7,
      title: 'Coffee Table Collection',
      category: 'furniture',
      description: 'Stylish center table for living rooms, crafted from premium hardwood with contemporary design. Perfect for modern and classic interiors.',
      images: [
        'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
      ],
    },
    {
      id: 8,
      title: 'Premium Countertops',
      category: 'kitchen',
      description: 'Custom wooden countertop with durability and elegance. Finished with protective coating and designed for optimal kitchen functionality.',
      images: [
        'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1520463027034-7bcb4d210eaf?auto=format&fit=crop&w=600&q=80',
      ],
    },
    {
      id: 9,
      title: 'Custom Bookshelf',
      category: 'furniture',
      description: 'Custom bookshelf with ample storage space and elegant design. Features adjustable shelves and premium wood finish.',
      images: [
        'https://images.unsplash.com/photo-1590080876319-cd46efc233e8?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
      ],
    },
  ];

  const filteredProducts = filterActive === 'all' 
    ? products 
    : products.filter(p => p.category === filterActive);

  const handlePrevImage = (e, productId) => {
    e.stopPropagation();
    const currentIndex = carouselIndices[productId] || 0;
    const product = products.find(p => p.id === productId);
    const newIndex = currentIndex === 0 ? product.images.length - 1 : currentIndex - 1;
    setCarouselIndices({...carouselIndices, [productId]: newIndex});
  };

  const handleNextImage = (e, productId) => {
    e.stopPropagation();
    const currentIndex = carouselIndices[productId] || 0;
    const product = products.find(p => p.id === productId);
    const newIndex = (currentIndex + 1) % product.images.length;
    setCarouselIndices({...carouselIndices, [productId]: newIndex});
  };

  return (
    <div className="services-page">
      {/* Hero Section */}
      <div className="services-hero">
        <h1>OUR GALLERY</h1>
        <p>Some of Our Finest Work</p>
      </div>

      {/* Filter Buttons */}
      <div className="filter-section">
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filterActive === 'all' ? 'active' : ''}`}
            onClick={() => setFilterActive('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${filterActive === 'kitchen' ? 'active' : ''}`}
            onClick={() => setFilterActive('kitchen')}
          >
            Kitchen
          </button>
          <button
            className={`filter-btn ${filterActive === 'furniture' ? 'active' : ''}`}
            onClick={() => setFilterActive('furniture')}
          >
            Furniture
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="services-container">
        <div className="products-grid">
          {filteredProducts.map((product) => {
            const currentImageIndex = carouselIndices[product.id] || 0;
            const currentImage = product.images[currentImageIndex];
            
            return (
              <div
                key={product.id}
                className="product-card"
              >
                <div className="product-carousel">
                  <img src={currentImage} alt={product.title} />
                  
                  {product.images.length > 1 && (
                    <>
                      <button 
                        className="carousel-btn carousel-btn-prev"
                        onClick={(e) => handlePrevImage(e, product.id)}
                      >
                        &#10094;
                      </button>
                      <button 
                        className="carousel-btn carousel-btn-next"
                        onClick={(e) => handleNextImage(e, product.id)}
                      >
                        &#10095;
                      </button>
                      <div className="image-counter">
                        {currentImageIndex + 1}/{product.images.length}
                      </div>
                    </>
                  )}
                </div>
                
                <div className="product-info">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedImage(null)}>✕</button>
            <img src={selectedImage.src} alt={selectedImage.title} />
            <div className="modal-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
              <button className="contact-btn">Request Quote</button>
            </div>
          </div>
        </div>
      )}
      
      <Footer />
    </div>
  );
}

export default ServicesPage;
