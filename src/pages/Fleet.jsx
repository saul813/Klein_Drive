import fleetTesla from '../assets/fleet-tesla.jpeg';
import fleetLandCruiser from '../assets/fleet-landcruiser.jpeg';
import fleetParcel from '../assets/fleet-parcel.jpeg';

const fleet = [
  { name: "Tesla Model X", desc: "Electric luxury | Zero emissions", price: "UGX 75,000", img: fleetTesla },
  { name: "Land Cruiser V8", desc: "Off-road & comfort | 8 seats", price: "UGX 65,000", img: fleetLandCruiser },
  { name: "Parcel Car", desc: "Efficient city transport | 4 seats", price: "UGX 25,000", img: fleetParcel }
];

const Fleet = () => {
  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Our Fleet</h2>
        <div
          style={{
            display: 'grid',
            gap: '1.5rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))'
          }}
        >
        {fleet.map((car, idx) => (
          <div className="card" key={idx}>
            <img src={car.img} alt={car.name} style={{ width: '100%', borderRadius: '1rem', marginBottom: '1rem' }} />
            <h3>{car.name}</h3>
            <p>{car.desc}</p>
            <p><strong>{car.price}</strong> / trip</p>
          </div>
        ))}
      </div>
      </section>
    </div>
  );
}




export default Fleet;