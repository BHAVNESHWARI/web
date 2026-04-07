import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo Section */}
        <div className="footer-left">
          <div className="footer-logo">
            <img 
              src="https://amruthawoodtouch.in/logos/AMRUTHA_WT_Logo.png" 
              alt="Amrutha Woodtech Logo"
              className="logo-img"
            />
          </div>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>+91 123 4567 890</p>
          <p className="email-highlight">amruthawoodtech@gmail.com</p>
          <p>Bangalore, India</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/services">Portfolio</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h3>Social Media</h3>
          <div className="social-icons-footer">
            <a href="#" className="social-icon-footer fb" title="Facebook">
              <i>f</i>
            </a>
            <a href="#" className="social-icon-footer twitter" title="Twitter">
              <i>𝕏</i>
            </a>
            <a href="#" className="social-icon-footer google" title="Google+">
              <i>G+</i>
            </a>
            <a href="#" className="social-icon-footer linkedin" title="LinkedIn">
              <i>in</i>
            </a>
            <a href="#" className="social-icon-footer instagram" title="Instagram">
              <i>📷</i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="bottom-logo">
            <img 
              src="https://amruthawoodtouch.in/logos/AMRUTHA_WT_Logo.png" 
              alt="Amrutha Woodtech"
            />
          </div>

          <div className="bottom-social">
            <a href="#" className="social-btn">f</a>
            <a href="#" className="social-btn">𝕏</a>
            <a href="#" className="social-btn">G+</a>
            <a href="#" className="social-btn">in</a>
            <a href="#" className="social-btn">📷</a>
          </div>

          <div className="bottom-contact">
            <p>#3, 2nd Cross, Bhyraveshwaranagar, Laggere, Bangalore - 560058</p>
            <p className="phone">📱 +91 8050730572</p>
            <p className="email">Mail.gmail.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


