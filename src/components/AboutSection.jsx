import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MdBusinessCenter, MdVerified, MdEmojiEvents, MdGroups } from 'react-icons/md';
import { useCountUp } from '../hooks/useScrollSpy';

const milestones = [
  { icon: MdBusinessCenter, label: 'Years in Business', value: 15, suffix: '+', color: '#0077B6' },
  { icon: MdGroups, label: 'Happy Customers', value: 5000, suffix: '+', color: '#00B4D8' },
  { icon: MdEmojiEvents, label: 'Products Available', value: 10000, suffix: '+', color: '#2DC653' },
  { icon: MdVerified, label: 'Doctor Consultations', value: 2500, suffix: '+', color: '#F59E0B' },
];

function AnimatedStat({ item, start }) {
  const count = useCountUp(item.value, 2000, start);
  const Icon = item.icon;
  return (
    <motion.div
      whileHover={{ y: -4 }}
      style={{
        background: 'white',
        borderRadius: 20,
        padding: '28px 24px',
        textAlign: 'center',
        boxShadow: '0 4px 24px rgba(0,119,182,0.08)',
        border: '1px solid #E2E8F0',
        transition: 'all 0.3s ease',
      }}
    >
      <div style={{
        width: 52, height: 52,
        borderRadius: 14,
        background: `${item.color}14`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 14px',
        border: `1px solid ${item.color}22`,
      }}>
        <Icon size={26} color={item.color} />
      </div>
      <div style={{
        fontFamily: 'Poppins, sans-serif', fontWeight: 800,
        fontSize: 34, color: item.color, lineHeight: 1, letterSpacing: '-0.02em',
      }}>
        {count.toLocaleString()}{item.suffix}
      </div>
      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#64748B', marginTop: 6, fontWeight: 500 }}>
        {item.label}
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      ref={ref}
      style={{ padding: '96px 0', background: '#F0F9FF', position: 'relative', overflow: 'hidden' }}
    >
      {/* Decorative */}
      <div style={{
        position: 'absolute', top: '10%', right: '-8%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(0,180,216,0.08) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }} />

      <div className="container-main">
        {/* Top Section: Story + Values */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center', marginBottom: 80 }}
          className="about-grid"
        >
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="section-label" style={{ marginBottom: 20 }}>
              Our Story
            </div>
            <h2 className="section-heading" style={{ marginBottom: 24 }}>
              Serving Our Community{' '}
              <span className="gradient-text">Since 2021</span>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#64748B', lineHeight: 1.8 }}>
                Shankar Medical was founded in 2021 with a simple but powerful vision — to make genuine, high-quality medicines accessible and affordable to every family in our community.
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#64748B', lineHeight: 1.8 }}>
                Over 5+ years, we have grown from a small neighborhood pharmacy into a trusted healthcare destination, serving thousands of families with care, honesty, and expertise.
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#64748B', lineHeight: 1.8 }}>
                We believe that healthcare is not just about dispensing medicines — it's about building lasting relationships built on trust, knowledge, and genuine concern for our customers' well-being.
              </p>
            </div>

            {/* Values */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 32 }}>
              {[
                { title: 'Our Mission', desc: 'Providing accessible, genuine healthcare to every family.', color: '#0077B6' },
                { title: 'Our Vision', desc: 'To be the most trusted medical store in the region.', color: '#00B4D8' },
              ].map((val, i) => (
                <div key={i} style={{
                  padding: '20px',
                  borderRadius: 16,
                  background: 'white',
                  border: `2px solid ${val.color}22`,
                  borderLeft: `4px solid ${val.color}`,
                  boxShadow: '0 4px 16px rgba(0,119,182,0.06)',
                }}>
                  <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 15, color: val.color, marginBottom: 6 }}>
                    {val.title}
                  </div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#64748B', lineHeight: 1.6 }}>
                    {val.desc}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            style={{ position: 'relative' }}
          >
            <div style={{
              borderRadius: 28,
              background: 'linear-gradient(145deg, #0077B6 0%, #00B4D8 60%, #2DC653 100%)',
              padding: 40,
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 30px 70px rgba(0,119,182,0.25)',
            }}>
              {/* Pattern overlay */}
              <div style={{
                position: 'absolute', inset: 0, opacity: 0.05,
                backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)',
                backgroundSize: '20px 20px',
              }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 28, marginBottom: 8 }}>
                  Established 2021
                </div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, opacity: 0.85, lineHeight: 1.7, marginBottom: 32 }}>
                  Over a decade and a half of trusted pharmaceutical excellence.
                </div>

                {/* Commitment cards */}
                {[
                  { title: 'Quality Assurance', desc: 'Every medicine is sourced from verified, authorized distributors only.' },
                  { title: 'Expert Guidance', desc: 'Our certified pharmacists provide personalized medication counseling.' },
                  { title: 'Community Care', desc: 'We actively participate in health camps and awareness programs.' },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: 14,
                    padding: '16px 18px',
                    marginBottom: 12,
                    border: '1px solid rgba(255,255,255,0.2)',
                  }}>
                    <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>
                      ✓ {item.title}
                    </div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, opacity: 0.8 }}>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}
          className="stats-about-grid"
        >
          {milestones.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
            >
              <AnimatedStat item={item} start={inView} />
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .stats-about-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 480px) {
          .stats-about-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  );
}
