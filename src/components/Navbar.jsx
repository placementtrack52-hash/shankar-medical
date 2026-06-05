import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdLocalPharmacy, MdPhone, MdLocationOn, MdMenu, MdClose } from 'react-icons/md';
import { useScrollSpy, useScrolled } from '../hooks/useScrollSpy';
import { shopInfo } from '../data/shopData';
import { useLanguage } from '../hooks/LanguageContext';

const navLinks = [
  { label: 'navHome', id: 'home' },
  { label: 'navAbout', id: 'about' },
  { label: 'navDoctors', id: 'doctors' },
  { label: 'navServices', id: 'services' },
  { label: 'navTimings', id: 'timings' },
  { label: 'navContact', id: 'contact' },
];

const sectionIds = navLinks.map(l => l.id);

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const activeSection = useScrollSpy(sectionIds, 100);
  const scrolled = useScrolled(20);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 118;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="fixed left-0 right-0 z-50 transition-all duration-300"
        style={{
          top: 38,
          background: scrolled ? 'rgba(240, 249, 255, 0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(226, 232, 240, 0.8)' : 'none',
          boxShadow: scrolled ? '0 4px 24px rgba(0,119,182,0.06)' : 'none',
          padding: scrolled ? '12px 0' : '20px 0',
        }}
      >
        <div className="container-main flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div
              className="flex items-center justify-center rounded-xl transition-all duration-300 group-hover:shadow-lg"
              style={{
                width: 44,
                height: 44,
                background: 'linear-gradient(135deg, #0077B6 0%, #00B4D8 100%)',
                boxShadow: '0 4px 15px rgba(0,119,182,0.3)',
              }}
            >
              <MdLocalPharmacy size={24} color="white" />
            </div>
            <div className="text-left">
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 18, color: '#0077B6', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                SHANKAR
              </div>
              <div style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600, fontSize: 10, color: '#00B4D8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                MEDICAL
              </div>
            </div>
          </motion.button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: activeSection === link.id ? 600 : 500,
                  fontSize: 14,
                  color: activeSection === link.id ? '#0077B6' : '#1A1A2E',
                  padding: '8px 14px',
                  borderRadius: 8,
                  background: activeSection === link.id ? 'rgba(0,119,182,0.08)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                }}
                onMouseEnter={e => {
                  if (activeSection !== link.id) {
                    e.currentTarget.style.background = 'rgba(0,119,182,0.05)';
                    e.currentTarget.style.color = '#0077B6';
                  }
                }}
                onMouseLeave={e => {
                  if (activeSection !== link.id) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#1A1A2E';
                  }
                }}
              >
                {t(link.label)}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="nav-indicator"
                    style={{
                      position: 'absolute',
                      bottom: 4,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 4,
                      height: 4,
                      borderRadius: '50%',
                      background: '#0077B6',
                    }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* CTA Button & Language */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Toggle */}
            <div
              onClick={() => setLanguage(lang => lang === 'EN' ? 'HI' : 'EN')}
              style={{
                display: 'flex', alignItems: 'center',
                background: '#F1F5F9', borderRadius: 100, padding: 4,
                cursor: 'pointer', position: 'relative',
                border: '1px solid #E2E8F0',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)',
                marginRight: 4,
              }}
              title="Toggle Language"
            >
              {['EN', 'HI'].map(lang => (
                <div
                  key={lang}
                  style={{
                    padding: '4px 12px',
                    position: 'relative', zIndex: 1,
                    fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 11,
                    color: language === lang ? '#0077B6' : '#64748B',
                    transition: 'color 0.3s',
                  }}
                >
                  {language === lang && (
                    <motion.div
                      layoutId="lang-toggle"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      style={{
                        position: 'absolute', inset: 0,
                        background: 'white', borderRadius: 100,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.08)', zIndex: -1,
                      }}
                    />
                  )}
                  {lang}
                </div>
              ))}
            </div>

            <a
              href={`tel:${shopInfo.phoneRaw}`}
              className="btn-primary ripple"
              style={{ padding: '10px 20px', fontSize: 14 }}
            >
              <MdPhone size={16} />
              {t('callNow')}
            </a>
            <a
              href={shopInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '10px 20px', fontSize: 14 }}
            >
              <MdLocationOn size={16} />
              {t('getDirections')}
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex items-center justify-center rounded-xl transition-all duration-200"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              width: 44, height: 44,
              background: mobileOpen ? 'rgba(0,119,182,0.1)' : 'transparent',
              border: '2px solid',
              borderColor: mobileOpen ? '#0077B6' : '#E2E8F0',
              color: '#0077B6',
            }}
            aria-label="Toggle Menu"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileOpen ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {mobileOpen ? <MdClose size={22} /> : <MdMenu size={22} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              style={{
                position: 'fixed', inset: 0, background: 'rgba(26,26,46,0.5)',
                backdropFilter: 'blur(4px)', zIndex: 40,
              }}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              style={{
                position: 'fixed', top: 0, right: 0, bottom: 0,
                width: 'min(320px, 85vw)',
                background: 'white',
                zIndex: 50,
                padding: '80px 24px 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                boxShadow: '-8px 0 40px rgba(0,0,0,0.15)',
              }}
            >
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 12, color: '#64748B', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8, paddingBottom: 12, borderBottom: '1px solid #E2E8F0' }}>
                Navigation
              </div>
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(link.id)}
                  style={{
                    textAlign: 'left',
                    padding: '14px 16px',
                    borderRadius: 12,
                    background: activeSection === link.id ? 'rgba(0,119,182,0.08)' : 'transparent',
                    color: activeSection === link.id ? '#0077B6' : '#1A1A2E',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: activeSection === link.id ? 600 : 500,
                    fontSize: 16,
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {t(link.label)}
                </motion.button>
              ))}
              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <a href={`tel:${shopInfo.phoneRaw}`} className="btn-primary ripple" style={{ justifyContent: 'center' }}>
                  <MdPhone size={18} /> {t('callNow')}
                </a>
                <a href={shopInfo.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ justifyContent: 'center' }}>
                  <MdLocationOn size={18} /> {t('getDirections')}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
