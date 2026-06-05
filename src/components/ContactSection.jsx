import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MdPhone, MdEmail, MdLocationOn, MdWhatsapp,
  MdSend, MdCheckCircle, MdPerson, MdMessage
} from 'react-icons/md';
import { shopInfo } from '../data/shopData';

function ContactCard({ icon: Icon, label, value, href, color }) {
  return (
    <motion.a
      href={href}
      target={href?.startsWith('http') ? '_blank' : '_self'}
      rel="noopener noreferrer"
      whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,119,182,0.14)' }}
      style={{
        display: 'flex', alignItems: 'center', gap: 16,
        background: 'white', borderRadius: 16, padding: '20px 24px',
        textDecoration: 'none',
        boxShadow: '0 4px 20px rgba(0,119,182,0.08)',
        border: '1px solid #E2E8F0',
        transition: 'all 0.3s ease', cursor: href ? 'pointer' : 'default',
      }}
    >
      <div style={{
        width: 48, height: 48, borderRadius: 14, flexShrink: 0,
        background: `${color}14`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${color}22`,
      }}>
        <Icon size={24} color={color} />
      </div>
      <div>
        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#94A3B8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>
          {label}
        </div>
        <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 15, color: '#1A1A2E' }}>
          {value}
        </div>
      </div>
    </motion.a>
  );
}

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s+/g, ''))) e.phone = 'Enter a valid 10-digit mobile number';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', phone: '', message: '' });
      setErrors({});
    }, 1500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <section
      id="contact"
      style={{ padding: '96px 0', background: 'white', position: 'relative', overflow: 'hidden' }}
    >
      <div style={{
        position: 'absolute', top: '10%', left: '-5%',
        width: 350, height: 350,
        background: 'radial-gradient(circle, rgba(0,119,182,0.06) 0%, transparent 70%)',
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
            <MdMessage size={14} />
            Contact Us
          </div>
          <h2 className="section-heading" style={{ marginBottom: 16 }}>
            Get in{' '}
            <span className="gradient-text">Touch With Us</span>
          </h2>
          <p className="section-subheading" style={{ margin: '0 auto' }}>
            Have a question or need assistance? We're always here to help you with your healthcare needs.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 40 }}
          className="contact-grid"
        >
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div style={{ marginBottom: 28 }}>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: '#1A1A2E', marginBottom: 8 }}>
                Contact Information
              </h3>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#64748B', lineHeight: 1.65 }}>
                Reach out through any of the channels below. Our team responds promptly.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <ContactCard
                icon={MdPhone} label="Phone" value={shopInfo.phone}
                href={`tel:${shopInfo.phoneRaw}`} color="#0077B6"
              />
              <ContactCard
                icon={MdWhatsapp} label="WhatsApp" value={shopInfo.whatsapp}
                href={`https://wa.me/${shopInfo.whatsappRaw}`} color="#25D366"
              />
              <ContactCard
                icon={MdEmail} label="Email" value={shopInfo.email}
                href={`mailto:${shopInfo.email}`} color="#00B4D8"
              />
              <ContactCard
                icon={MdLocationOn} label="Address" value={shopInfo.address}
                href={shopInfo.googleMapsUrl} color="#2DC653"
              />
            </div>

            {/* WhatsApp CTA */}
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${shopInfo.whatsappRaw}?text=Hello%20Shankar%20Medical%2C%20I%20need%20assistance`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                marginTop: 24, padding: '18px 24px',
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                borderRadius: 16, textDecoration: 'none',
                boxShadow: '0 8px 25px rgba(37,211,102,0.3)',
                transition: 'all 0.3s ease',
              }}
            >
              <MdWhatsapp size={28} color="white" />
              <div>
                <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 16, color: 'white' }}>
                  Chat on WhatsApp
                </div>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.85)' }}>
                  Get instant replies to your queries
                </div>
              </div>
            </motion.a>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div style={{
              background: '#F0F9FF', borderRadius: 24, padding: 'clamp(24px, 4vw, 40px)',
              border: '1px solid rgba(0,119,182,0.1)',
              boxShadow: '0 4px 24px rgba(0,119,182,0.06)',
            }}>
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  style={{ textAlign: 'center', padding: '40px 20px' }}
                >
                  <MdCheckCircle size={64} color="#2DC653" style={{ margin: '0 auto 20px' }} />
                  <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: '#1A1A2E', marginBottom: 10 }}>
                    Message Sent! 🎉
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#64748B', lineHeight: 1.6, marginBottom: 24 }}>
                    Thank you for reaching out! Our team will get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-primary"
                    style={{ margin: '0 auto' }}
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 20, color: '#1A1A2E', marginBottom: 6 }}>
                    Send Us a Message
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#64748B', marginBottom: 28 }}>
                    Fill out the form and we'll respond as soon as possible.
                  </p>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }} noValidate>
                    {/* Name */}
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 8 }}>
                        <MdPerson size={14} color="#0077B6" /> Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="contact-name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="input-field"
                        style={{ borderColor: errors.name ? '#EF4444' : undefined }}
                      />
                      {errors.name && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#EF4444', marginTop: 4 }}>{errors.name}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 8 }}>
                        <MdPhone size={14} color="#0077B6" /> Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        id="contact-phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className="input-field"
                        style={{ borderColor: errors.phone ? '#EF4444' : undefined }}
                        maxLength={10}
                      />
                      {errors.phone && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#EF4444', marginTop: 4 }}>{errors.phone}</p>}
                    </div>

                    {/* Message */}
                    <div>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: 13, color: '#374151', marginBottom: 8 }}>
                        <MdMessage size={14} color="#0077B6" /> Your Message *
                      </label>
                      <textarea
                        name="message"
                        id="contact-message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Type your message here..."
                        className="input-field"
                        rows={4}
                        style={{ borderColor: errors.message ? '#EF4444' : undefined }}
                      />
                      {errors.message && <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#EF4444', marginTop: 4 }}>{errors.message}</p>}
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-primary ripple"
                      disabled={loading}
                      style={{ justifyContent: 'center', opacity: loading ? 0.85 : 1 }}
                    >
                      {loading ? (
                        <>
                          <div style={{
                            width: 18, height: 18, border: '2px solid rgba(255,255,255,0.4)',
                            borderTopColor: 'white', borderRadius: '50%',
                            animation: 'spin 0.8s linear infinite',
                          }} />
                          Sending...
                        </>
                      ) : (
                        <>
                          <MdSend size={18} />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
