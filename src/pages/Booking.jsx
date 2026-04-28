const Booking = () => {
  return (
    <div className="container">
      <h2>Book Your Ride</h2>
      <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
        <p style={{ marginBottom: '1.5rem' }}>Click the button below to order via WhatsApp. Our team will confirm within minutes.</p>
        <a 
          href="https://wa.me/256758104900?text=Hello%20Klein%20Drive%2C%20I%20would%20like%20to%20book%20a%20ride." 
          className="btn-primary btn-wa" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          📲 Book on WhatsApp (0758104900)
        </a>
        <p style={{ marginTop: '1.5rem' }}>Or call: <strong>0772438176 / 0758104900</strong></p>
      </div>
    </div>
  );
};

export default Booking;