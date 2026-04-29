import { Link } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ['Home', 'About', 'Services', 'Fleet', 'Booking', 'Testimonials', 'Gallery', 'Contact', 'Location'];

  return (
    <nav className="navbar">
      <div className="logo">⚡ KLEIN DRIVE</div>
      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
        {navItems.map(item => (
          <Link key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} onClick={() => setIsOpen(false)}>
            {item}
          </Link>
        ))}
      </div>
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default Navbar;