import { useState } from 'react';
import Footer from '../components/Footer';
import './ContactPage.css';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
    alert('Thank you! We will contact you soon.');
  };

  return (
    <main className="contact-page">
      <section 
        className="contact-hero"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1500&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="contact-hero__overlay" />
        <div className="contact-hero__content">
          <h1>Get In Touch</h1>
          <p>Have a project in mind? We'd love to hear from you!</p>
        </div>
      </section>

      <section className="contact-container">
        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h2>Contact Information</h2>
            
            <div className="info-block">
              <h3>📍 Address</h3>
              <p>#3, 2nd Cross, Bhyraveshwaranagar</p>
              <p>Laggare, Bangalore - 560058</p>
            </div>

            <div className="info-block">
              <h3>📞 Phone</h3>
              <a href="tel:+918050730672">+91 8050730672</a>
            </div>

            <div className="info-block">
              <h3>✉️ Email</h3>
              <a href="mailto:amruthawoodtech@gmail.com">amruthawoodtech@gmail.com</a>
            </div>

            <div className="info-block">
              <h3>🕐 Business Hours</h3>
              <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
              <p>Sunday: Closed</p>
            </div>

            <div className="social-links">
              <h3>Follow Us</h3>
              <div className="social-icons-contact">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link fb">f</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link twitter">𝕏</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link linkedin">in</a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link instagram">📷</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send us a Message</h2>

              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <h2>Visit Our Studio</h2>
        <div className="map-container">
          <iframe
            title="Amrutha Woodtech Location"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: '12px' }}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.9457905563807!2d77.62620642346902!3d13.034851313027693!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17a8c8e8e8e9%3A0x0!2sBhyraveshwaranagarl!5e0!3m2!1sen!2sin!4v1234567890"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default ContactPage;
