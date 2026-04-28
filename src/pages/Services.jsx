const services = [
  { icon: "🚗", title: "Overseas", desc: "Standard low cost private cars" },
  { icon: "✈️", title: "Airport pickups", desc: "From Entebbe International Airport" },
  { icon: "👑", title: "VIP escorts", desc: "For high‑end customers" },
  { icon: "🧼", title: "Detailing service", desc: "Deep cleaning & interior care" },
  { icon: "🔧", title: "Car maintenance", desc: "Professional checkups" },
  { icon: "⭐", title: "Special hire services", desc: "Events, tours, corporate charters" }
];

const Services = () => {
  return (
    <div className="container">
      <h2>Our Premium Services</h2>
      <div className="grid">
        {services.map((s, idx) => (
          <div className="card" key={idx}>
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;