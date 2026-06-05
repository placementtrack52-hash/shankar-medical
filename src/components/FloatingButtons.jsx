import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdPhone, MdKeyboardArrowUp } from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa';
import { shopInfo } from '../data/shopData';
import { useScrolled } from '../hooks/useScrollSpy';

export default function FloatingButtons() {
  const scrolled = useScrolled(300);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{
      position: 'fixed',
      right: 24,
      bottom: 24,
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 12,
    }}>
      {/* Back to Top */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            style={{
              width: 44, height: 44, borderRadius: 12,
              background: 'linear-gradient(135deg, #0077B6, #00B4D8)',
              color: 'white', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(0,119,182,0.4)',
            }}
          >
            <MdKeyboardArrowUp size={22} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* WhatsApp FAB */}
      <motion.a
        href={`https://wa.me/${shopInfo.whatsappRaw}?text=Hello%20Shankar%20Medical%2C%20I%20need%20assistance`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 300 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        style={{
          width: 56, height: 56, borderRadius: 16,
          background: 'linear-gradient(135deg, #25D366, #128C7E)',
          color: 'white', textDecoration: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 6px 24px rgba(37,211,102,0.45)',
          position: 'relative',
        }}
      >
        {/* Pulse ring */}
        <div style={{
          position: 'absolute', inset: -4,
          borderRadius: 20,
          border: '2px solid rgba(37,211,102,0.4)',
          animation: 'pulse-fab 2s ease-in-out infinite',
        }} />
        <FaWhatsapp size={28} />
      </motion.a>

      {/* Call FAB */}
      <motion.a
        href={`tel:${shopInfo.phoneRaw}`}
        aria-label="Call now"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.15, type: 'spring', stiffness: 300 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        style={{
          width: 56, height: 56, borderRadius: 16,
          background: 'linear-gradient(135deg, #0077B6, #00B4D8)',
          color: 'white', textDecoration: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 6px 24px rgba(0,119,182,0.45)',
          position: 'relative',
        }}
      >
        {/* Pulse ring */}
        <div style={{
          position: 'absolute', inset: -4,
          borderRadius: 20,
          border: '2px solid rgba(0,119,182,0.35)',
          animation: 'pulse-fab 2s ease-in-out 0.5s infinite',
        }} />
        <MdPhone size={26} />
      </motion.a>

      <style>{`
        @keyframes pulse-fab {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0; }
        }
        @media (max-width: 480px) {
          /* Move FABs to left side on mobile for better thumb reach */
        }
      `}</style>
    </div>
  );
}
