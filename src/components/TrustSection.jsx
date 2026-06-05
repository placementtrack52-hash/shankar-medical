import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MdVerified, MdSecurity, MdSchool, MdFavorite, MdAccessTime, MdSupportAgent } from 'react-icons/md';
import { trustPoints } from '../data/shopData';

const iconMap = {
  MdVerified: MdVerified,
  MdSecurity: MdSecurity,
  MdSchool: MdSchool,
  MdFavorite: MdFavorite,
  MdAccessTime: MdAccessTime,
  MdSupportAgent: MdSupportAgent,
};

function TrustCard({ point, index }) {
  const Icon = iconMap[point.icon] || MdVerified;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(0,119,182,0.15)' }}
      className="card-premium"
      style={{ padding: 28, cursor: 'default' }}
    >
      <div style={{
        width: 56, height: 56,
        borderRadius: 16,
        background: `${point.color}14`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 18,
        border: `1px solid ${point.color}22`,
        transition: 'all 0.3s ease',
      }}>
        <Icon size={28} color={point.color} />
      </div>
      <h3 style={{
        fontFamily: 'Poppins, sans-serif', fontWeight: 700,
        fontSize: 17, color: '#1A1A2E', marginBottom: 10, lineHeight: 1.3,
      }}>
        {point.title}
      </h3>
      <p style={{
        fontFamily: 'Inter, sans-serif', fontSize: 14,
        color: '#64748B', lineHeight: 1.65,
      }}>
        {point.description}
      </p>

      {/* Bottom accent */}
      <div style={{
        height: 3, borderRadius: 2,
        background: `linear-gradient(90deg, ${point.color}, transparent)`,
        marginTop: 20,
      }} />
    </motion.div>
  );
}

export default function TrustSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="trust"
      style={{
        padding: '96px 0',
        background: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 4,
        background: 'linear-gradient(90deg, #0077B6, #00B4D8, #2DC653)',
      }} />

      <div className="container-main" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 60 }}
        >
          <div className="section-label" style={{ margin: '0 auto 16px' }}>
            <MdVerified size={14} />
            Why Trust Us
          </div>
          <h2 className="section-heading" style={{ marginBottom: 16 }}>
            Reasons to Choose{' '}
            <span className="gradient-text">Shankar Medical</span>
          </h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            We are committed to providing the highest standard of pharmaceutical care and customer service to every family we serve.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
        }}>
          {trustPoints.map((point, i) => (
            <TrustCard key={i} point={point} index={i} />
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            marginTop: 60,
            borderRadius: 20,
            padding: '32px 40px',
            background: 'linear-gradient(135deg, #0077B6 0%, #00B4D8 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 24,
            boxShadow: '0 20px 50px rgba(0,119,182,0.25)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: 'white', marginBottom: 6 }}>
              Ready to Experience the Difference?
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: 'rgba(255,255,255,0.8)' }}>
              Visit Shankar Medical today — where your health is our priority.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="tel:+918935972098" className="btn-outline-white" style={{ fontSize: 14, padding: '12px 24px' }}>
              Call Now
            </a>
            <a
              href="https://www.google.com/maps/place/22%C2%B048'12.6%22N+86%C2%B007'45.4%22E/@22.8034863,86.1266998,17z/data=!3m1!4b1!4m4!3m3!8m2!3d22.8034863!4d86.1292747?hl=en&entry=ttu&g_ep=EgoyMDI2MDYwMS4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'white', color: '#0077B6',
                padding: '12px 24px', borderRadius: 12,
                fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: 14,
                textDecoration: 'none', transition: 'all 0.3s ease',
              }}
            >
              Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
