const Location = () => {
  return (
    <div className="container">
      <h2>Our Location</h2>
      <div className="glass-card" style={{ padding: '1rem' }}>
        <p><strong>Headquarters:</strong> Kampala, Uganda</p>
        <iframe 
          src="https://maps.google.com/maps?q=Kampala%2C%20Uganda&t=&z=13&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="400" 
          style={{ border: 0, borderRadius: '20px', marginTop: '1rem' }} 
          allowFullScreen 
          loading="lazy"
          title="Klein Drive location"
        ></iframe>
      </div>
    </div>
  );
};

export default Location;