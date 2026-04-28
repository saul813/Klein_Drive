const testimonials = [
  { name: "Nirmelbe Jane", text: "I tried Klein Drive and the ride was really so fast to reach my location.", rating: "⭐⭐⭐⭐⭐" },
  { name: "Mr. Gibogi", text: "We rode VIP from the airport to Mukono in only 1 hour and 10 minutes.", rating: "⭐⭐⭐⭐⭐" },
  { name: "Uncle Benny", text: "The comfort was exceptional.", rating: "⭐⭐⭐⭐⭐" }
];

const Testimonials = () => {
  return (
    <div className="container">
      <h2>What Our Customers Say</h2>
      {testimonials.map((t, idx) => (
        <div className="testimonial-card" key={idx}>
          <div style={{ fontWeight: 'bold', marginBottom: '0.4rem' }}>{t.name}</div>
          <div style={{ color: '#facc15', marginBottom: '0.5rem' }}>{t.rating}</div>
          <p>“{t.text}”</p>
        </div>
      ))}
    </div>
  );
};

export default Testimonials;