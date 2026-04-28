import gallery1 from '../assets/gallery-1.jpeg';
import gallery2 from '../assets/gallery-2.jpeg';
import gallery3 from '../assets/gallery-3.jpeg';
import gallery4 from '../assets/gallery-4.jpeg';
import pexelsByLuke from '../assets/pexels-bylukemiller.jpg';
import pexelsByLukes from '../assets/pexels-bylukemillers.jpg';
import pexelsPavel from '../assets/pexels-pavel.jpg';
import pexelsSafi from '../assets/pexels-safi.jpg';
import pexelsStephen from '../assets/pexels-stephen.jpg';
import whatsapp1 from '../assets/WhatsApp Image 2026-04-28 at 10.21.03 AM (2).jpeg';
import whatsapp2 from '../assets/WhatsApp Image 2026-04-28 at 10.21.04 AM (2).jpeg';
import whatsapp3 from '../assets/WhatsApp Image 2026-04-28 at 10.21.05 AM (2).jpeg';
import whatsapp4 from '../assets/WhatsApp Image 2026-04-28 at 10.21.05 AM (3).jpeg';

const galleryImages = [
  { src: gallery1, label: 'Fleet Lineup' },
  { src: gallery2, label: 'VIP Service' },
  { src: gallery3, label: 'Team On Duty' },
  { src: gallery4, label: 'Klein Drive Operations' },
  { src: pexelsByLuke, label: 'City Transfer' },
  { src: pexelsByLukes, label: 'Premium Ride' },
  { src: pexelsPavel, label: 'Executive Shuttle' },
  { src: pexelsSafi, label: 'Comfort Journey' },
  { src: pexelsStephen, label: 'Urban Mobility' },
  { src: whatsapp1, label: 'Local Road View' },
  { src: whatsapp2, label: 'Customer Experience' },
  { src: whatsapp3, label: 'Group Transport' },
  { src: whatsapp4, label: 'Delivery & Support' }
];

const Gallery = () => {
  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Gallery</h2>
        <div
          style={{
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          }}
        >
          {galleryImages.map((image, idx) => (
            <div key={idx} style={{ overflow: 'hidden', borderRadius: '1rem' }}>
              <img
                src={image.src}
                alt={image.label}
                style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Gallery;