import { Link } from 'react-router-dom';
import { FaWhatsapp, FaFacebook, FaInstagram, FaTiktok, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const socialLinks = [
    { name: 'WhatsApp', url: 'https://wa.me/256758104900', icon: FaWhatsapp, color: '#25D366' },
    { name: 'Facebook', url: 'https://www.facebook.com/kleindrive', icon: FaFacebook, color: '#1877F2' },
    { name: 'Instagram', url: 'https://www.instagram.com/kleindrive', icon: FaInstagram, color: '#E4405F' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@kleindrive', icon: FaTiktok, color: '#000000' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/kleindrive', icon: FaLinkedin, color: '#0A66C2' }
  ];

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>Klein Drive</h3>
          <p>Premium transfers across Uganda with reliable 24/7 booking support.</p>
        </div>

        <div className="footer-links">
          <h4>Quick links</h4>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/fleet">Fleet</Link>
            <Link to="/booking">Booking</Link>
            <Link to="/testimonials">Testimonials</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/location">Location</Link>
          </nav>
        </div>

        <div className="footer-contact">
          <h4>Connect with us</h4>
          <p>Phone: <a href="tel:+256758104900">+256 758 104 900</a></p>
          <p>Email: <a href="mailto:kleindrive660@gmail.com">kleindrive660@gmail.com</a></p>
          <p>WhatsApp: <a href="https://wa.me/256758104900" target="_blank" rel="noopener noreferrer">Chat now</a></p>
        </div>
      </div>

      <div className="footer-social">
        {socialLinks.map((social) => {
          const IconComponent = social.icon;
          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              style={{ '--icon-color': social.color }}
              title={social.name}
            >
              <IconComponent />
            </a>
          );
        })}
      </div>

      <p className="footer-copy">© 2026 Klein Drive – Transforming urban mobility in Uganda. All rights reserved.</p>
    </footer>
  );
};

export default Footer;