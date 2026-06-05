import { motion } from 'framer-motion';
import {
  MdAccessTime,
  MdCalendarToday,
  MdFavorite,
  MdHealthAndSafety,
  MdMedicalServices,
  MdPerson,
  MdPhone,
  MdSchool,
  MdStar,
  MdVerified,
} from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa';
import { doctors, shopInfo } from '../data/shopData';
import { useDoctorAvailability } from '../hooks/useShopStatus';

const dayAbbrev = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

const highlights = [
  {
    icon: MdPerson,
    title: 'Expert Consultation',
    text: 'Personalized care for every patient',
  },
  {
    icon: MdHealthAndSafety,
    title: 'Trusted Experience',
    text: '20+ years of clinical trust',
  },
  {
    icon: MdFavorite,
    title: 'Compassionate Care',
    text: 'Your health is our priority',
  },
];

function formatTime(time) {
  if (!time) return '';
  const [hourValue, minuteValue] = time.split(':').map(Number);
  const suffix = hourValue >= 12 ? 'PM' : 'AM';
  const hour = hourValue > 12 ? hourValue - 12 : hourValue === 0 ? 12 : hourValue;
  return `${hour}:${minuteValue.toString().padStart(2, '0')} ${suffix}`;
}

function DoctorPortrait() {
  return (
    <div className="doctor-portrait" aria-hidden="true">
      <div className="doctor-portrait-halo" />
      <img src="/doctor-png-11553965850ufj9kz4bzq-removebg-preview.png" alt="" />
    </div>
  );
}

function DoctorSectionCard({ doctor }) {
  const isAvailable = useDoctorAvailability(doctor);
  const timingSlots = [
    { label: 'Morning', time: doctor.consultationTime },
    { label: 'Evening', time: doctor.consultationTime2 },
  ].filter(slot => slot.time);

  return (
    <motion.div
      className="doctor-showcase"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="doctor-shop-photo">
        <img src="/shop-front.jpg" alt="Shankar Medical storefront" />
      </div>

      <div className="doctor-panel">
        <div className="doctor-hero">
          <DoctorPortrait />

          <div className="doctor-hero-copy">
            <div className="doctor-status-row">
              <h3>{doctor.name}</h3>
              <span className={isAvailable ? 'doctor-status available' : 'doctor-status unavailable'}>
                <span />
                {isAvailable ? 'Available Now' : 'Not Available'}
              </span>
            </div>

            <div className="doctor-degree">MBBS, MD (General Medicine)</div>

            <p className="doctor-specialty">
              <MdStar size={21} />
              {doctor.specialization}
            </p>
            <p className="doctor-experience">
              <MdVerified size={18} />
              {doctor.experience}+ Years of Clinical Experience
            </p>
          </div>
        </div>

        <div className="doctor-highlight-bar">
          {highlights.map(item => {
            const Icon = item.icon;
            return (
              <div className="doctor-highlight" key={item.title}>
                <Icon size={34} />
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>

        <div className="doctor-info-card qualifications-card">
          <h4>
            <MdSchool size={27} />
            Qualifications
          </h4>
          <div className="qualification-list">
            {doctor.qualifications.map(qualification => (
              <span key={`${qualification.degree}-${qualification.note}`}>
                {qualification.degree}
                {qualification.note && <small> ({qualification.note})</small>}
              </span>
            ))}
          </div>
        </div>

        <div className="doctor-bottom-grid">
          <div className="doctor-info-card timings-card">
            <h4>
              <MdCalendarToday size={25} />
              Timings
            </h4>
            <strong>{doctor.consultationDays.map(day => dayAbbrev[day]).join(', ')}</strong>
            {timingSlots.map(slot => (
              <p key={slot.label}>
                <MdAccessTime size={18} />
                {formatTime(slot.time.start)} - {formatTime(slot.time.end)}
              </p>
            ))}
          </div>

          <div className="doctor-info-card fee-card">
            <h4>
              <MdMedicalServices size={25} />
              Consultation Fee
            </h4>
            <div className="fee-box">
              <strong>{doctor.fee}</strong>
              <span>Consultation Fee</span>
            </div>
          </div>
        </div>

        <div className="doctor-actions">
          <a className="doctor-call-button" href={`tel:${shopInfo.phoneRaw}`}>
            <MdPhone size={24} />
            Book Consultation &mdash; Call Now
          </a>
          <a
            className="doctor-whatsapp-button"
            href={`https://wa.me/${shopInfo.whatsappRaw}`}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp size={24} />
            {shopInfo.whatsapp.replace('+91 ', '')}
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function DoctorsSection() {
  const doctor = doctors[0];

  return (
    <section id="doctors" className="doctor-section">
      <div className="container-main">
        <motion.div
          className="doctor-section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">
            <MdPerson size={14} />
            Doctor Consultation
          </div>
          <h2 className="section-heading">
            Meet Our <span className="gradient-text">Expert Physician</span>
          </h2>
          <p className="section-subheading">
            A highly qualified doctor available on-site for professional medical consultation and expert health guidance.
          </p>
        </motion.div>

        <DoctorSectionCard doctor={doctor} />
      </div>

      <style>{`
        .doctor-section {
          padding: 74px 0;
          background: linear-gradient(180deg, #eff9ff 0%, #ffffff 58%, #edf8ff 100%);
          overflow: hidden;
        }

        .doctor-section-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .doctor-section-header .section-label {
          margin: 0 auto 16px;
        }

        .doctor-section-header .section-heading {
          margin-bottom: 16px;
        }

        .doctor-section-header .section-subheading {
          margin: 0 auto;
        }

        .doctor-showcase {
          max-width: 1180px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(360px, 0.98fr) minmax(430px, 1.02fr);
          background: #ffffff;
          border: 1px solid rgba(125, 190, 230, 0.45);
          box-shadow: 0 28px 70px rgba(0, 70, 120, 0.16);
          overflow: hidden;
        }

        .doctor-shop-photo {
          min-height: 560px;
          background: #dff2ff;
          display: flex;
          align-items: stretch;
        }

        .doctor-shop-photo img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
          object-position: top center;
        }

        .doctor-panel {
          padding: 18px 20px 20px;
          background:
            linear-gradient(135deg, rgba(231, 247, 255, 0.96) 0%, rgba(255, 255, 255, 0.96) 48%, rgba(228, 246, 255, 0.96) 100%);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .doctor-hero {
          min-height: 184px;
          display: grid;
          grid-template-columns: 150px 1fr;
          align-items: center;
          gap: 18px;
          position: relative;
        }

        .doctor-hero:after {
          content: '+';
          position: absolute;
          top: 3px;
          right: 10px;
          width: 78px;
          height: 78px;
          border-radius: 24px;
          display: grid;
          place-items: center;
          color: rgba(0, 83, 150, 0.08);
          background: rgba(255, 255, 255, 0.36);
          font-size: 82px;
          font-weight: 800;
          line-height: 1;
        }

        .doctor-portrait {
          position: relative;
          height: 178px;
          display: flex;
          justify-content: center;
          align-items: flex-end;
        }

        .doctor-portrait-halo {
          position: absolute;
          inset: 0 8px 10px;
          border-radius: 46% 46% 20px 20px;
          background: linear-gradient(180deg, #d9f1ff 0%, #b9e3fb 100%);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.75);
        }

        .doctor-portrait img {
          position: relative;
          width: 142px;
          height: 168px;
          object-fit: contain;
          filter: drop-shadow(0 12px 20px rgba(0, 58, 105, 0.2));
        }

        .doctor-hero-copy {
          position: relative;
          z-index: 1;
        }

        .doctor-status-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .doctor-status-row h3 {
          margin: 0;
          color: #101936;
          font: 800 clamp(24px, 2.4vw, 32px)/1.08 Poppins, sans-serif;
        }

        .doctor-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 7px 11px;
          border-radius: 999px;
          font: 700 12px/1 Inter, sans-serif;
          white-space: nowrap;
        }

        .doctor-status span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }

        .doctor-status.available {
          color: #15803d;
          background: #dcfce7;
          border: 1px solid #86efac;
        }

        .doctor-status.available span {
          background: #22c55e;
        }

        .doctor-status.unavailable {
          color: #c81e1e;
          background: #fff1f2;
          border: 1px solid #f8b4bc;
        }

        .doctor-status.unavailable span {
          background: #ef4444;
        }

        .doctor-degree {
          width: fit-content;
          margin: 13px 0 18px;
          padding: 7px 13px;
          border-radius: 999px;
          color: #c81e1e;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid #f4aaa8;
          font: 800 14px/1.1 Montserrat, sans-serif;
        }

        .doctor-specialty,
        .doctor-experience {
          margin: 0 0 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #004a98;
          font: 500 15px/1.35 Inter, sans-serif;
        }

        .doctor-specialty svg {
          color: #0077b6;
        }

        .doctor-experience {
          color: #223047;
        }

        .doctor-experience svg {
          color: #159a2f;
        }

        .doctor-highlight-bar {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-radius: 16px;
          background: linear-gradient(135deg, #073d7b, #06316b 58%, #082b62);
          color: #ffffff;
          box-shadow: 0 14px 32px rgba(0, 48, 105, 0.24);
          overflow: hidden;
        }

        .doctor-highlight {
          min-height: 110px;
          padding: 16px 14px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 6px;
          border-right: 1px solid rgba(255, 255, 255, 0.24);
        }

        .doctor-highlight:last-child {
          border-right: 0;
        }

        .doctor-highlight strong {
          font: 800 15px/1.25 Montserrat, sans-serif;
        }

        .doctor-highlight span {
          color: rgba(255, 255, 255, 0.86);
          font: 500 12px/1.35 Inter, sans-serif;
        }

        .doctor-info-card {
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.88);
          border: 1px solid rgba(147, 197, 253, 0.42);
          box-shadow: 0 12px 26px rgba(0, 73, 130, 0.09);
        }

        .doctor-info-card h4 {
          margin: 0;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #101936;
          font: 800 20px/1.2 Poppins, sans-serif;
        }

        .doctor-info-card h4 svg {
          color: #006bb4;
        }

        .qualifications-card {
          padding: 18px 22px;
        }

        .qualification-list {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 14px;
        }

        .qualification-list span {
          padding: 8px 13px;
          border-radius: 10px;
          color: #0a3775;
          background: linear-gradient(180deg, #f5fbff, #eaf6ff);
          border: 1px solid #a6d5f3;
          box-shadow: 0 4px 11px rgba(0, 97, 164, 0.08);
          font: 800 13px/1.2 Inter, sans-serif;
        }

        .qualification-list small {
          color: #005da8;
          font-weight: 600;
        }

        .doctor-bottom-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .timings-card,
        .fee-card {
          min-height: 136px;
          padding: 17px 19px;
        }

        .timings-card strong {
          display: block;
          margin: 15px 0 9px;
          color: #101936;
          font: 800 14px/1.35 Inter, sans-serif;
        }

        .timings-card p {
          margin: 7px 0 0;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #18233f;
          font: 500 14px/1.25 Inter, sans-serif;
        }

        .timings-card p svg {
          color: #0086d1;
        }

        .fee-box {
          margin-top: 12px;
          min-height: 78px;
          border-radius: 12px;
          background: linear-gradient(180deg, #f8fcff, #eef8ff);
          border: 1px solid #c6e3f5;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .fee-box strong {
          color: #168c27;
          font: 900 34px/1 Poppins, sans-serif;
        }

        .fee-box span {
          margin-top: 6px;
          color: #101936;
          font: 800 14px/1 Montserrat, sans-serif;
        }

        .doctor-actions {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(180px, 0.65fr);
          gap: 12px;
          align-items: center;
        }

        .doctor-actions a {
          min-height: 48px;
          border-radius: 999px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: #ffffff;
          text-decoration: none;
          font: 800 15px/1 Montserrat, sans-serif;
          box-shadow: 0 14px 28px rgba(0, 67, 132, 0.22);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .doctor-actions a:hover {
          transform: translateY(-2px);
          box-shadow: 0 18px 36px rgba(0, 67, 132, 0.3);
        }

        .doctor-call-button {
          background: linear-gradient(135deg, #073d7b, #005da8);
        }

        .doctor-whatsapp-button {
          background: linear-gradient(135deg, #17a53a, #0d8a26);
        }

        @media (max-width: 1180px) {
          .doctor-showcase {
            grid-template-columns: 1fr;
            max-width: 760px;
          }

          .doctor-shop-photo {
            min-height: 470px;
          }
        }

        @media (max-width: 760px) {
          .doctor-section {
            padding: 60px 0;
          }

          .doctor-panel {
            padding: 18px;
          }

          .doctor-shop-photo {
            min-height: 360px;
          }

          .doctor-hero {
            grid-template-columns: 1fr;
            gap: 10px;
            text-align: center;
          }

          .doctor-hero:after {
            right: 50%;
            transform: translateX(50%);
          }

          .doctor-status-row {
            align-items: center;
            flex-direction: column;
          }

          .doctor-degree {
            margin-left: auto;
            margin-right: auto;
            font-size: 15px;
          }

          .doctor-specialty,
          .doctor-experience {
            justify-content: center;
            font-size: 15px;
          }

          .doctor-highlight-bar,
          .doctor-bottom-grid,
          .doctor-actions {
            grid-template-columns: 1fr;
          }

          .doctor-highlight {
            min-height: 100px;
            border-right: 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.24);
          }

          .doctor-highlight:last-child {
            border-bottom: 0;
          }

          .doctor-info-card h4 {
            font-size: 21px;
          }

          .qualification-list span {
            width: 100%;
            text-align: center;
          }

          .doctor-actions a {
            font-size: 15px;
          }
        }
      `}</style>
    </section>
  );
}
