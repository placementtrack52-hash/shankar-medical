import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdStar, MdChevronLeft, MdChevronRight, MdFormatQuote } from 'react-icons/md';
import { testimonials } from '../data/shopData';

function StarRating({ rating }) {
  return (
    <div className="stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <MdStar key={i} size={18} color={i < rating ? '#F59E0B' : '#E2E8F0'} />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef(null);

  const next = () => {
    setDirection(1);
    setCurrent(prev => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const resetTimer = (fn) => {
    clearInterval(timerRef.current);
    fn();
    timerRef.current = setInterval(next, 5000);
  };

  const slideVariants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  const t = testimonials[current];

  return (
    <section
      id="testimonials"
      style={{
        padding: '96px 0',
        background: 'linear-gradient(145deg, #0077B6 0%, #005f8e 40%, #00B4D8 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: '-15%', right: '-8%', width: 500, height: 500, background: 'rgba(255,255,255,0.03)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: 600, height: 600, background: 'rgba(255,255,255,0.03)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: 'repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)',
        backgroundSize: '24px 24px',
        pointerEvents: 'none',
      }} />

      <div className="container-main" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)',
            padding: '6px 16px', borderRadius: 100, fontSize: 13, fontWeight: 600,
            border: '1px solid rgba(255,255,255,0.2)',
            fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.05em', textTransform: 'uppercase',
            marginBottom: 16,
          }}>
            <MdStar size={14} />
            Customer Testimonials
          </div>
          <h2 style={{
            fontFamily: 'Poppins, sans-serif', fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 42px)', color: 'white',
            lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 16,
          }}>
            What Our Customers Say
          </h2>
          <p style={{
            fontFamily: 'Inter, sans-serif', fontSize: 17, color: 'rgba(255,255,255,0.75)',
            maxWidth: 500, margin: '0 auto', lineHeight: 1.7,
          }}>
            Don't just take our word for it — hear from the thousands of families who trust Shankar Medical.
          </p>
        </motion.div>

        {/* Carousel */}
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div style={{
            position: 'relative',
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: 28,
            padding: 'clamp(32px, 5vw, 56px)',
            border: '1px solid rgba(255,255,255,0.15)',
            boxShadow: '0 30px 80px rgba(0,0,0,0.2)',
            minHeight: 320,
            overflow: 'hidden',
          }}>
            {/* Big quote icon */}
            <div style={{ position: 'absolute', top: 24, right: 32, opacity: 0.1 }}>
              <MdFormatQuote size={80} color="white" />
            </div>

            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              >
                {/* Stars */}
                <div style={{ marginBottom: 20 }}>
                  <StarRating rating={t.rating} />
                </div>

                {/* Review Text */}
                <blockquote style={{
                  fontFamily: 'Inter, sans-serif', fontSize: 'clamp(16px, 2vw, 20px)',
                  color: 'rgba(255,255,255,0.95)', lineHeight: 1.75,
                  fontStyle: 'italic', marginBottom: 32,
                }}>
                  "{t.review}"
                </blockquote>

                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: '50%',
                    background: t.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 18, color: 'white',
                    boxShadow: `0 4px 15px ${t.color}60`,
                    flexShrink: 0,
                  }}>
                    {t.initials}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 16, color: 'white' }}>
                      {t.name}
                    </div>
                    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 32 }}>
            <button
              onClick={() => resetTimer(prev)}
              style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.25)',
                color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
              aria-label="Previous"
            >
              <MdChevronLeft size={22} />
            </button>

            {/* Dots */}
            <div style={{ display: 'flex', gap: 8 }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => resetTimer(() => { setDirection(i > current ? 1 : -1); setCurrent(i); })}
                  style={{
                    width: i === current ? 28 : 8, height: 8,
                    borderRadius: 100,
                    background: i === current ? 'white' : 'rgba(255,255,255,0.35)',
                    border: 'none', cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    padding: 0,
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => resetTimer(next)}
              style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.25)',
                color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
              aria-label="Next"
            >
              <MdChevronRight size={22} />
            </button>
          </div>

          {/* Total count */}
          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
              {current + 1} of {testimonials.length} reviews
            </span>
          </div>
        </div>

        {/* Overall rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap',
            marginTop: 60, padding: '24px',
            background: 'rgba(255,255,255,0.07)',
            borderRadius: 20, border: '1px solid rgba(255,255,255,0.12)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {[
            { value: '4.5/5', label: 'Average Rating' },
            { value: '50+', label: 'Reviews Received' },
            { value: '98%', label: 'Recommend Us' },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 28, color: 'white' }}>
                {item.value}
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
