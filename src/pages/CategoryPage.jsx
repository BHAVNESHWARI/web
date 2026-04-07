import { useParams } from 'react-router-dom';
import Footer from '../components/Footer';

const categoryData = {
  kitchen: {
    title: 'Kitchen Collections',
    description: 'Explore premium kitchen designs with modular cabinets, wooden islands, and integrated storage.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1500&q=80',
    features: [
      { title: 'Modular Craftsmanship', description: 'Precision-built kitchen systems tailored to your space.' },
      { title: 'High-end Materials', description: 'Durable wood finishes and luxury fittings for modern homes.' },
      { title: 'Smart Storage', description: 'Intelligent cabinet layouts and hidden utility solutions.' },
    ],
    examples: [
      { label: 'Modern Kitchen', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80' },
      { label: 'Wood-Grain Cabinets', image: 'https://images.unsplash.com/photo-1505693416388-bg65fbb935?auto=format&fit=crop&w=1200&q=80' },
      { label: 'Island & Countertop', image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80' },
    ],
  },
  dining: {
    title: 'Dining Collection',
    description: 'Beautiful dining tables and seating arrangements that bring warmth and style to every meal.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1500&q=80',
    features: [
      { title: 'Statement Tables', description: 'Custom dining tables designed to fit your aesthetic.' },
      { title: 'Comfort Seating', description: 'Ergonomic chairs and benches with premium upholstery.' },
      { title: 'Elegant Finishes', description: 'Natural wood grains and textural accents for lasting appeal.' },
    ],
    examples: [
      { label: 'Dining Table Set', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80' },
      { label: 'Banquet Seating', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80' },
      { label: 'Dining Room Decor', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80' },
    ],
  },
  furniture: {
    title: 'Furniture Range',
    description: 'Custom furniture pieces for living rooms, bedrooms, and offices with premium finishes.',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1500&q=80',
    features: [
      { title: 'Signature Pieces', description: 'Handcrafted furniture for every lifestyle and room.' },
      { title: 'Custom Upholstery', description: 'Rich fabrics and textures that pair with your interiors.' },
      { title: 'Durable Build', description: 'Solid wood construction for lasting performance.' },
    ],
    examples: [
      { label: 'Sofa & Lounge', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80' },
      { label: 'Bedroom Wardrobe', image: 'https://images.unsplash.com/photo-1505693416388-bg65fbb935?auto=format&fit=crop&w=1200&q=80' },
      { label: 'Office Setup', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80' },
    ],
  },
  other: {
    title: 'Other Solutions',
    description: 'Unique woodwork additions including doors, wall panels, and bespoke installations.',
    image: 'https://images.unsplash.com/photo-1505693416388-bg65fbb935?auto=format&fit=crop&w=1500&q=80',
    features: [
      { title: 'Creative Detailing', description: 'Unique installations that elevate interiors and exteriors.' },
      { title: 'Premium Doors', description: 'Stylish door solutions designed for strength and beauty.' },
      { title: 'Panel & Accent Work', description: 'Custom wall panels and timber finishes for dramatic spaces.' },
    ],
    examples: [
      { label: 'Door Design', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80' },
      { label: 'Wall Paneling', image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80' },
      { label: 'Custom Decor', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80' },
    ],
  },
};

function CategoryPage() {
  const { slug } = useParams();
  const category = categoryData[slug] || categoryData.kitchen;

  return (
    <main className="category-page">
      <section
        className="category-hero"
        style={{ backgroundImage: `url(${category.image})` }}
      >
        <div className="category-hero__overlay" />
        <div className="category-hero__copy">
          <p className="category-hero__eyebrow">{category.title}</p>
          <h1>{category.description}</h1>
          <p className="category-hero__text">
            Discover how our furniture and interior solutions can help set the tone for a luxury home.
          </p>
        </div>
      </section>

      <section className="category-highlights">
        <div className="category-highlights__header">
          <h2>Why choose Amrutha Woodtech?</h2>
          <p>We combine design expertise, premium materials, and tailored execution for every category.</p>
        </div>
        <div className="category-highlights__grid">
          {category.features.map((feature) => (
            <article key={feature.title} className="category-feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="category-examples">
        <div className="category-examples__header">
          <h2>Featured {category.title}</h2>
        </div>
        <div className="category-examples__grid">
          {category.examples.map((item) => (
            <article key={item.label} className="category-card">
              <div
                className="category-card__image"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="category-card__content">
                <h3>{item.label}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="category-contact">
        <div className="category-contact__text">
          <p>Ready to bring your furniture vision to life?</p>
          <h2>Let’s create a premium interior solution for your home.</h2>
        </div>
        <a className="category-contact__button" href="mailto:amruthawoodtech@gmail.com">Request a Quote</a>
      </section>      
      <Footer />    </main>
  );
}

export default CategoryPage;
