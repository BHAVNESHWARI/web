import { Link } from 'react-router-dom';
import './Navbar.css';

const logoUrl = 'https://amruthawoodtouch.in/logos/AMRUTHA_WT_Logo.png';

function Navbar() {
  return (
    <header className="navbar">
      <Link className="navbar__brand" to="/">
        <img className="navbar__logo" src={logoUrl} alt="Amrutha Woodtouch logo" />
        <span>Amrutha Woodtech</span>
      </Link>
      <nav className="navbar__nav">
        <Link to="/">Home</Link>
        <Link to="/services">Gallery</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Link className="navbar__quote" to="/contact">Request a Quote</Link>
    </header>
  );
}

export default Navbar;
