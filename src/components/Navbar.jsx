import { Link } from 'react-router-dom';

const Navbar = () => {
  const navItems = ['Home', 'About', 'Services', 'Fleet', 'Booking', 'Testimonials', 'Gallery', 'Contact', 'Location'];

  return (
    <nav className="navbar">
      <div className="logo">⚡ KLEIN DRIVE</div>
      <div className="nav-links">
        {navItems.map(item => (
          <Link key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}>
            {item}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;