import { motion } from 'framer-motion';
import { MdLocationOn, MdOpenInNew, MdDirections, MdPlace, MdNearMe } from 'react-icons/md';
import { shopInfo } from '../data/shopData';

export default function LocationSection() {
  return (
    <section
      id="location"
      style={{ padding: '96px 0', background: '#F0F9FF', position: 'relative', overflow: 'hidden' }}
    >
      <div style={{
        position: 'absolute', bottom: 0, right: '-8%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(0,119,182,0.07) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div className="container-main">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <div className="section-label" style={{ margin: '0 auto 16px' }}>
            <MdLocationOn size={14} />
            Find Us
          </div>
          <h2 className="section-heading" style={{ marginBottom: 16 }}>
            Visit Us at{' '}
            <span className="gradient-text">Our Location</span>
          </h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            Conveniently located in the heart of the city, easily accessible from all surrounding areas.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 32, alignItems: 'start' }}
          className="location-grid"
        >
          {/* Left: Address info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
          >
            {/* Address Card */}
            <div style={{
              background: 'white', borderRadius: 20, padding: 28,
              boxShadow: '0 4px 20px rgba(0,119,182,0.08)',
              border: '1px solid #E2E8F0',
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14, flexShrink: 0,
                  background: 'linear-gradient(135deg, #0077B6, #00B4D8)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0,119,182,0.3)',
                }}>
                  <MdPlace size={24} color="white" />
                </div>
                <div>
                  <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 17, color: '#1A1A2E', marginBottom: 4 }}>
                    Our Address
                  </div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#64748B', lineHeight: 1.65 }}>
                    {shopInfo.address}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: '#F0F9FF', borderRadius: 10 }}>
                  <MdLocationOn size={16} color="#0077B6" />
                  <div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Landmark</div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#1A1A2E', fontWeight: 500 }}>{shopInfo.landmark}</div>
                  </div>
                </div>

                <div style={{ padding: '10px 14px', background: '#F0F9FF', borderRadius: 10 }}>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Nearby Areas</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {shopInfo.areas.map(area => (
                      <span key={area} style={{
                        background: 'rgba(0,119,182,0.08)', color: '#0077B6',
                        padding: '3px 10px', borderRadius: 100,
                        fontSize: 12, fontWeight: 600,
                        border: '1px solid rgba(0,119,182,0.15)',
                        fontFamily: 'Inter, sans-serif',
                      }}>
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a
                href={shopInfo.googleMapsEmbed}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary ripple"
                style={{ justifyContent: 'center' }}
              >
                <MdDirections size={20} />
                Get Directions
              </a>
              <a
                href={shopInfo.googleMapsEmbed}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ justifyContent: 'center' }}
              >
                <MdOpenInNew size={18} />
                Open in Google Maps
              </a>
            </div>

            {/* Nearby note */}
            <div style={{
              padding: '14px 18px',
              background: 'rgba(45,198,83,0.08)', borderRadius: 12,
              border: '1px solid rgba(45,198,83,0.2)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <MdNearMe size={18} color="#16a34a" style={{ flexShrink: 0 }} />
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#15803d', lineHeight: 1.5 }}>
                <strong>Easy Access:</strong> Located on the main road with parking available nearby.
              </p>
            </div>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              borderRadius: 24, overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,119,182,0.15)',
              border: '2px solid rgba(0,119,182,0.12)',
              position: 'relative',
            }}
          >
            {/* Map Header */}
            <div style={{
              background: 'linear-gradient(135deg, #0077B6, #00B4D8)',
              padding: '14px 20px',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <MdLocationOn size={18} color="white" />
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, color: 'white' }}>
                Shankar Medical — Map Location
              </span>
            </div>

            {/* Embedded Map */}
            <iframe
              src={shopInfo.googleMapsEmbed}
              width="100%"
              height="380"
              style={{ border: 'none', display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shankar Medical Location Map"
            />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .location-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
