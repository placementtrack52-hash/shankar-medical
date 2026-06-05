import { motion } from 'framer-motion';
import {
  MdLocalPharmacy, MdPhone, MdEmail, MdLocationOn,
  MdFacebook, MdOutlineWhatsapp
} from 'react-icons/md';
import { FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa';
import { shopInfo, timings } from '../data/shopData';

const quickLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Doctors', id: 'doctors' },
  { label: 'Services', id: 'services' },
  { label: 'Shop Timings', id: 'timings' },
  { label: 'Location', id: 'location' },
  { label: 'Contact', id: 'contact' },
];

const socialLinks = [
  { icon: MdFacebook, href: shopInfo.social.facebook, label: 'Facebook', color: '#1877F2' },
  { icon: FaInstagram, href: shopInfo.social.instagram, label: 'Instagram', color: '#E1306C' },
  { icon: FaTwitter, href: shopInfo.social.twitter, label: 'Twitter', color: '#1DA1F2' },
  { icon: FaYoutube, href: shopInfo.social.youtube, label: 'YouTube', color: '#FF0000' },
];

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      style={{
        background: 'linear-gradient(145deg, #0f172a 0%, #1e293b 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="footer-accent" style={{ height: 4, background: 'linear-gradient(90deg, #0077B6, #00B4D8, #2DC653, #00B4D8, #0077B6)' }} />

      <div
        className="footer-decor"
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(0,119,182,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div
        className="container-main footer-shell"
        style={{ paddingTop: 64, paddingBottom: 40, position: 'relative', zIndex: 1 }}
      >
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.8fr 1fr 1fr 1.2fr',
            gap: 48,
            marginBottom: 48,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: 'linear-gradient(135deg, #0077B6, #00B4D8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 15px rgba(0,119,182,0.4)',
                  flexShrink: 0,
                }}
              >
                <MdLocalPharmacy size={26} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 18, letterSpacing: '-0.01em', lineHeight: 1.1 }}>
                  SHANKAR MEDICAL
                </div>
                <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 10, color: '#00B4D8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Your Trusted Partner
                </div>
              </div>
            </div>

            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 14,
                color: 'rgba(255,255,255,0.6)',
                lineHeight: 1.75,
                marginBottom: 20,
                maxWidth: 280,
              }}
            >
              Serving our community with genuine medicines, expert pharmacists, and compassionate healthcare since 2021.
            </p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(255,255,255,0.7)',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = `${color}20`;
                    e.currentTarget.style.borderColor = `${color}50`;
                    e.currentTarget.style.color = color;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                  }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 16, color: 'white' }}>
              Quick Links
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {quickLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  style={{
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.6)',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 14,
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#00B4D8';
                    e.currentTarget.style.paddingLeft = '6px';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                    e.currentTarget.style.paddingLeft = '0';
                  }}
                >
                  → {link.label}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 16, color: 'white' }}>
              Shop Hours
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {timings.map(t => (
                <div
                  key={t.day}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 13,
                    gap: 12,
                  }}
                >
                  <span style={{ color: 'rgba(255,255,255,0.55)' }}>{t.day.slice(0, 3)}</span>
                  <span style={{ color: t.isClosed ? 'rgba(239,68,68,0.7)' : 'rgba(255,255,255,0.8)', fontWeight: 500 }}>
                    {t.isClosed ? 'Closed' : `${t.open?.replace(':00', '')} – ${t.close?.replace(':00', '')}`}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 16, color: 'white' }}>
              Contact Info
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { icon: MdPhone, value: shopInfo.phone, href: `tel:${shopInfo.phoneRaw}` },
                { icon: MdOutlineWhatsapp, value: shopInfo.whatsapp, href: `https://wa.me/${shopInfo.whatsappRaw}` },
                { icon: MdEmail, value: shopInfo.email, href: `mailto:${shopInfo.email}` },
                { icon: MdLocationOn, value: shopInfo.address, href: shopInfo.googleMapsUrl },
              ].map(({ icon: Icon, value, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    textDecoration: 'none',
                    color: 'rgba(255,255,255,0.65)',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 13,
                    lineHeight: 1.5,
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#00B4D8';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.65)';
                  }}
                >
                  <Icon size={16} color="#00B4D8" style={{ marginTop: 2, flexShrink: 0 }} />
                  <span>{value}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', marginBottom: 24 }} />

        <div className="footer-bottom" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
            © {year} Shankar Medical. All rights reserved.
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 13,
              color: 'rgba(255,255,255,0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            {/* Reserved for future footer note */}
          </div>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {['Privacy Policy', 'Terms of Service'].map(label => (
              <a
                key={label}
                href="#"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.4)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#00B4D8';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'rgba(255,255,255,0.4)';
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer-shell {
          padding-top: 56px !important;
          padding-bottom: 28px !important;
        }

        @media (max-width: 900px) {
          .footer-shell {
            padding-top: 40px !important;
            padding-bottom: 22px !important;
          }

          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 24px !important;
            margin-bottom: 32px !important;
          }

          .footer-bottom {
            gap: 12px !important;
          }
        }

        @media (max-width: 550px) {
          .footer-accent {
            height: 3px !important;
          }

          .footer-decor {
            display: none !important;
          }

          .footer-shell {
            padding-top: 28px !important;
            padding-bottom: 18px !important;
          }

          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 18px !important;
            margin-bottom: 20px !important;
          }

          .footer-grid > * {
            text-align: left;
          }

          .footer-grid p {
            max-width: none !important;
            margin-bottom: 16px !important;
            line-height: 1.6 !important;
          }

          .footer-grid button {
            font-size: 13px !important;
          }

          .footer-bottom {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 10px !important;
          }

          .footer-bottom > div:last-child {
            gap: 14px !important;
            flex-wrap: wrap !important;
          }
        }
      `}</style>
    </footer>
  );
}
