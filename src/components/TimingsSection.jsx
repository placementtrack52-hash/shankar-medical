import { motion } from 'framer-motion';
import { MdAccessTime, MdCheckCircle, MdCancel } from 'react-icons/md';
import { timings } from '../data/shopData';
import { useShopStatus } from '../hooks/useShopStatus';
import { useCurrentTime } from '../hooks/useShopStatus';

function formatTime12(t) {
  if (!t) return 'Closed';
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${hour}:${m.toString().padStart(2, '0')} ${suffix}`;
}

function ClockDisplay({ time }) {
  const h = time.getHours().toString().padStart(2, '0');
  const m = time.getMinutes().toString().padStart(2, '0');
  const s = time.getSeconds().toString().padStart(2, '0');
  const suffix = time.getHours() >= 12 ? 'PM' : 'AM';
  const hour12 = time.getHours() % 12 || 12;

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: 'Montserrat, sans-serif', fontWeight: 800,
        fontSize: 'clamp(36px, 5vw, 52px)', color: '#0077B6',
        letterSpacing: '0.05em', lineHeight: 1,
      }}>
        {hour12.toString().padStart(2, '0')}:{m}:{s}
        <span style={{ fontSize: '0.4em', color: '#00B4D8', marginLeft: 8 }}>{suffix}</span>
      </div>
      <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#64748B', marginTop: 6 }}>
        {time.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </div>
    </div>
  );
}

export default function TimingsSection() {
  const { isOpen, currentDay } = useShopStatus();
  const currentTime = useCurrentTime();

  return (
    <section
      id="timings"
      style={{
        padding: '96px 0',
        background: 'white',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(0,180,216,0.07) 0%, transparent 70%)',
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
            <MdAccessTime size={14} />
            Shop Timings
          </div>
          <h2 className="section-heading" style={{ marginBottom: 16 }}>
            We're Here When{' '}
            <span className="gradient-text">You Need Us</span>
          </h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            Plan your visit with our accurate opening hours. Status updates automatically in real-time.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 40, alignItems: 'start' }}
          className="timings-grid"
        >
          {/* Left: Clock + Status */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Live clock card */}
            <div style={{
              background: 'linear-gradient(145deg, #F0F9FF, #e0f2fe)',
              borderRadius: 24, padding: '36px 28px',
              border: '1px solid rgba(0,119,182,0.12)',
              boxShadow: '0 8px 30px rgba(0,119,182,0.08)',
              marginBottom: 24, textAlign: 'center',
            }}>
              <div style={{
                width: 50, height: 50,
                background: 'linear-gradient(135deg, #0077B6, #00B4D8)',
                borderRadius: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px',
                boxShadow: '0 4px 15px rgba(0,119,182,0.3)',
              }}>
                <MdAccessTime size={26} color="white" />
              </div>
              <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                Current Time
              </div>
              <ClockDisplay time={currentTime} />
            </div>

            {/* Open/Closed Status */}
            <motion.div
              animate={{ scale: [1, 1.01, 1] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              style={{
                borderRadius: 20,
                padding: '28px',
                background: isOpen
                  ? 'linear-gradient(135deg, rgba(45,198,83,0.12), rgba(34,197,94,0.06))'
                  : 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(239,68,68,0.04))',
                border: `2px solid ${isOpen ? 'rgba(45,198,83,0.3)' : 'rgba(239,68,68,0.25)'}`,
                textAlign: 'center',
              }}
            >
              <div style={{ marginBottom: 12 }}>
                {isOpen
                  ? <MdCheckCircle size={44} color="#16a34a" />
                  : <MdCancel size={44} color="#dc2626" />}
              </div>
              <div style={{
                fontFamily: 'Poppins, sans-serif', fontWeight: 800,
                fontSize: 26, color: isOpen ? '#15803d' : '#b91c1c',
                marginBottom: 8,
              }}>
                {isOpen ? '🟢 We\'re Open!' : '🔴 Currently Closed'}
              </div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#64748B' }}>
                {isOpen
                  ? 'Visit us now — our team is ready to serve you.'
                  : `We are closed today or outside business hours. See our schedule.`}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Schedule Table */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div style={{
              background: 'white',
              borderRadius: 24,
              overflow: 'hidden',
              boxShadow: '0 4px 24px rgba(0,119,182,0.08)',
              border: '1px solid #E2E8F0',
            }}>
              {/* Header */}
              <div style={{
                background: 'linear-gradient(135deg, #0077B6, #00B4D8)',
                padding: '18px 24px',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <MdAccessTime size={20} color="white" />
                <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 16, color: 'white' }}>
                  Weekly Schedule
                </span>
              </div>

              {/* Days */}
              {timings.map((timing, i) => {
                const isToday = timing.day === currentDay;
                return (
                  <motion.div
                    key={timing.day}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 24px',
                      background: isToday
                        ? 'linear-gradient(135deg, rgba(0,119,182,0.06), rgba(0,180,216,0.04))'
                        : i % 2 === 0 ? '#FAFCFF' : 'white',
                      borderBottom: i < timings.length - 1 ? '1px solid #F1F5F9' : 'none',
                      position: 'relative',
                    }}
                  >
                    {/* Today indicator */}
                    {isToday && (
                      <div style={{
                        position: 'absolute', left: 0, top: 0, bottom: 0,
                        width: 4,
                        background: 'linear-gradient(180deg, #0077B6, #00B4D8)',
                        borderRadius: '0 4px 4px 0',
                      }} />
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 36, height: 36,
                        borderRadius: 10,
                        background: isToday
                          ? 'linear-gradient(135deg, #0077B6, #00B4D8)'
                          : timing.isClosed ? '#FEF2F2' : '#F0F9FF',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11,
                        fontFamily: 'Montserrat, sans-serif',
                        fontWeight: 700,
                        color: isToday ? 'white' : timing.isClosed ? '#dc2626' : '#0077B6',
                        flexShrink: 0,
                      }}>
                        {timing.day.slice(0, 3).toUpperCase()}
                      </div>
                      <div>
                        <div style={{
                          fontFamily: 'Poppins, sans-serif', fontWeight: isToday ? 700 : 600,
                          fontSize: 15, color: isToday ? '#0077B6' : '#1A1A2E',
                        }}>
                          {timing.day}
                        </div>
                        {isToday && (
                          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#0077B6', fontWeight: 500 }}>
                            Today
                          </div>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {timing.isClosed ? (
                        <span style={{
                          fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, color: '#dc2626',
                        }}>
                          Closed
                        </span>
                      ) : (
                        <span style={{
                          fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, color: '#1A1A2E',
                        }}>
                          {formatTime12(timing.open)} – {formatTime12(timing.close)}
                        </span>
                      )}
                      {isToday && (
                        <div className={isOpen ? 'badge-open' : 'badge-closed'} style={{ fontSize: 11, padding: '3px 8px' }}>
                          <span className="pulse-dot" style={{ width: 6, height: 6 }} />
                          {isOpen ? 'Open' : 'Closed'}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div style={{
              marginTop: 16, padding: '14px 20px',
              background: 'rgba(245,158,11,0.08)',
              borderRadius: 12, border: '1px solid rgba(245,158,11,0.2)',
            }}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#92400e', lineHeight: 1.6 }}>
                ⚠️ <strong>Holiday Notice:</strong> Timings may vary on public holidays. Call us to confirm.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .timings-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
