import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import pexelsByLuke from '../assets/pexels-bylukemiller.jpg';
import pexelsByLukes from '../assets/pexels-bylukemillers.jpg';
import pexelsPavel from '../assets/pexels-pavel.jpg';
import pexelsSafi from '../assets/pexels-safi.jpg';
import pexelsStephen from '../assets/pexels-stephen.jpg';

const Home = () => {
  const images = [pexelsByLuke, pexelsByLukes, pexelsPavel, pexelsSafi, pexelsStephen];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <>
      <div
        className="container hero-section"
        style={{
          backgroundImage: `url(${images[currentImageIndex]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '80vh',
          transition: 'background-image 1s ease-in-out',
          position: 'relative',
          marginTop: '2rem'
        }}
      >
        <div
          className="glass-card hero-card"
          style={{
            padding: '2rem',
            textAlign: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0)',
            borderRadius: '24px',
            margin: '2rem auto',
            maxWidth: '800px',
            boxShadow: 'none',
            backdropFilter: 'none',
            border: '1px solid rgba(255, 144, 0, 0.9)',
            boxShadow: '0 0 0 1px rgba(255, 144, 0, 0.15)',
            color: 'white',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.75)'
          }}
        >
          <h2>Welcome to Klein Drive</h2>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '1rem auto 0' }}>
            <strong>Smart. Reliable. Safe.</strong> Your trusted transportation partner in Kampala and across Uganda.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Experience technology‑driven travel with professional drivers, competitive rates, and 24/7 support.
          </p>
          <Link to="/booking" className="btn-primary" style={{ marginTop: '1.5rem', display: 'inline-block', backgroundColor: '#ff8c32', color: '#fff', border: '1px solid #ff8c32' }}>Book Now →</Link>
        </div>
      </div>

      <div className="container" style={{ marginTop: '2rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Explore Our Features</h2>
        <div className="grid">
          <div className="card">
            <h3>Our Fleet</h3>
            <p>Discover our premium vehicles for every occasion.</p>
            <Link to="/fleet" className="btn-secondary">View Fleet</Link>
          </div>
          <div className="card">
            <h3>Services</h3>
            <p>Learn about our transportation solutions.</p>
            <Link to="/services" className="btn-secondary">Our Services</Link>
          </div>
          <div className="card">
            <h3>Gallery</h3>
            <p>See our fleet and operations in action.</p>
            <Link to="/gallery" className="btn-secondary">View Gallery</Link>
          </div>
          <div className="card">
            <h3>Testimonials</h3>
            <p>Read what our customers say about us.</p>
            <Link to="/testimonials" className="btn-secondary">Read Reviews</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;