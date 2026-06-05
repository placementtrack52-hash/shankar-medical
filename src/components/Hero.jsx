import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MdPhone, MdLocationOn, MdVerified, MdStar, MdFavorite } from 'react-icons/md';
import { shopInfo, stats } from '../data/shopData';
import { useCountUp } from '../hooks/useScrollSpy';
import { useLanguage } from '../hooks/LanguageContext';

const floatingCards = [
  { icon: <MdVerified size={18} color="#2DC653" />, labelKey: 'licensedStore', bg: 'white', top: '12%', right: '-5%' },
  { icon: <MdStar size={18} color="#F59E0B" />, labelKey: 'heroRated', bg: 'white', bottom: '25%', right: '-8%' },
  { icon: <MdFavorite size={18} color="#EF4444" />, labelKey: 'heroTrustedSince', bg: 'white', top: '55%', left: '-10%' },
];

function StatCounter({ stat, start }) {
  const count = useCountUp(stat.value, 2200, start);
  return (
    <div className="text-center">
      <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 38px)', color: '#0077B6', lineHeight: 1, letterSpacing: '-0.02em' }}>
        {count.toLocaleString()}{stat.suffix}
      </div>
      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#64748B', marginTop: 4, fontWeight: 500 }}>
        {stat.label}
      </div>
    </div>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <section
      id="home"
      ref={ref}
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(145deg, #F0F9FF 0%, #e0f2fe 40%, #bae6fd 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 100,
        paddingBottom: 60,
      }}
    >
      {/* Background decorative blobs */}
      <div style={{
        position: 'absolute', top: '-15%', right: '-10%',
        width: 600, height: 600,
        background: 'radial-gradient(circle, rgba(0,180,216,0.12) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-10%', left: '-5%',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(0,119,182,0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '30%', left: '35%',
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(45,198,83,0.07) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      <div className="container-main" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}
          className="hero-grid"
        >
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(32px, 4.5vw, 58px)',
                color: '#1A1A2E',
                lineHeight: 1.15,
                letterSpacing: '-0.025em',
                marginBottom: 20,
              }}
            >
              {t('heroTitle1')}
              <span className="gradient-text">{t('heroTitle2')}</span>
              <br />{t('heroTitle3')}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(15px, 1.8vw, 18px)',
                color: '#64748B',
                lineHeight: 1.75,
                marginBottom: 36,
                maxWidth: 480,
              }}
            >
              {shopInfo.subTagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 48 }}>
              <a
                href={shopInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary ripple"
                style={{ fontSize: 15 }}
              >
                <MdLocationOn size={20} />
                {t('getDirections')}
              </a>
              <a
                href={`tel:${shopInfo.phoneRaw}`}
                className="btn-secondary"
                style={{ fontSize: 15 }}
              >
                <MdPhone size={20} />
                {t('callNow')}
              </a>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={itemVariants}>
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 0,
                background: 'white',
                borderRadius: 16,
                padding: '20px 16px',
                boxShadow: '0 4px 24px rgba(0,119,182,0.1)',
                border: '1px solid rgba(226,232,240,0.8)',
              }}
                className="stats-grid"
              >
                {stats.map((stat, i) => (
                  <div key={i} style={{
                    padding: '0 12px',
                    borderRight: i < stats.length - 1 ? '1px solid #E2E8F0' : 'none',
                  }}>
                    <StatCounter stat={stat} start={inView} />
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            className="hero-visual"
          >
            {/* Main Image Container */}
            <div
              className="float-animation"
              style={{
                width: '100%',
                maxWidth: 480,
                aspectRatio: '4/3.5',
                borderRadius: 28,
                background: 'linear-gradient(145deg, #0077B6 0%, #00B4D8 50%, #2DC653 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 30px 80px rgba(0,119,182,0.25)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Inner Shop Image */}
              <img 
                src="/shop-hero.jpg" 
                alt="Shankar Medical Storefront" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>

            {/* Floating Cards */}
            {floatingCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
                style={{
                  position: 'absolute',
                  top: card.top, right: card.right, bottom: card.bottom, left: card.left,
                  background: 'white',
                  borderRadius: 14,
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                  border: '1px solid #E2E8F0',
                  whiteSpace: 'nowrap',
                  zIndex: 10,
                }}
                className={i % 2 === 0 ? 'float-animation' : 'float-animation-delayed'}
              >
                {card.icon}
                <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13, color: '#1A1A2E' }}>
                  {t(card.labelKey)}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Hero responsive style */}
      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .hero-visual { display: none !important; }
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  );
}
