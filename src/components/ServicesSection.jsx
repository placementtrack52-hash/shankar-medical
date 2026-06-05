import { motion } from 'framer-motion';
import {
  MdLocalPharmacy, MdMedicalServices, MdPersonalVideo,
  MdHealthAndSafety, MdChildFriendly, MdBiotech, MdStar, MdDeliveryDining
} from 'react-icons/md';
import { services } from '../data/shopData';

const iconMap = {
  MdLocalPharmacy,
  MdMedicalServices,
  MdPersonalVideo,
  MdHealthAndSafety,
  MdChildFriendly,
  MdBiotech,
  MdStar,
  MdDeliveryDining,
};

function ServiceCard({ service, index }) {
  const Icon = iconMap[service.icon] || MdLocalPharmacy;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -8, boxShadow: '0 24px 60px rgba(0,119,182,0.15)' }}
      style={{
        background: 'white',
        borderRadius: 20,
        padding: '32px 24px',
        border: '1px solid #E2E8F0',
        boxShadow: '0 4px 20px rgba(0,119,182,0.06)',
        cursor: 'default',
        transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top accent bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: `linear-gradient(90deg, ${service.color}, transparent)`,
        borderRadius: '20px 20px 0 0',
      }} />

      {/* Icon */}
      <motion.div
        whileHover={{ rotate: 5, scale: 1.1 }}
        transition={{ type: 'spring', stiffness: 300 }}
        style={{
          width: 60, height: 60,
          borderRadius: 16,
          background: `${service.color}12`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 20,
          border: `1.5px solid ${service.color}22`,
        }}
      >
        <Icon size={30} color={service.color} />
      </motion.div>

      <h3 style={{
        fontFamily: 'Poppins, sans-serif', fontWeight: 700,
        fontSize: 17, color: '#1A1A2E', marginBottom: 10, lineHeight: 1.3,
      }}>
        {service.title}
      </h3>
      <p style={{
        fontFamily: 'Inter, sans-serif', fontSize: 14,
        color: '#64748B', lineHeight: 1.7, flex: 1,
      }}>
        {service.description}
      </p>

      {/* Bottom tag */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        marginTop: 18,
        background: `${service.color}10`,
        color: service.color,
        padding: '4px 10px',
        borderRadius: 100,
        fontSize: 12,
        fontWeight: 600,
        fontFamily: 'Montserrat, sans-serif',
        border: `1px solid ${service.color}22`,
        alignSelf: 'flex-start',
      }}>
        Available Now
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      style={{
        padding: '96px 0',
        background: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute', bottom: '5%', left: '-5%',
        width: 350, height: 350,
        background: 'radial-gradient(circle, rgba(45,198,83,0.06) 0%, transparent 70%)',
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
            <MdLocalPharmacy size={14} />
            Our Services
          </div>
          <h2 className="section-heading" style={{ marginBottom: 16 }}>
            Everything You Need for{' '}
            <span className="gradient-text">Better Health</span>
          </h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            From prescription medicines to expert consultations, we provide comprehensive healthcare solutions under one roof.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 24,
        }}>
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
