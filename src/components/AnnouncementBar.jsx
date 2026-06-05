import { MdDeliveryDining } from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa';
import { shopInfo } from '../data/shopData';

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="container-main announcement-content">
        <div className="announcement-message">
          <span className="announcement-icon">
            <MdDeliveryDining size={18} />
          </span>
          <span>
            Free medicine delivery within 2 km
          </span>
          <span className="announcement-divider" />
          <span className="announcement-subtext">
            Call or WhatsApp to order
          </span>
        </div>

        <a
          className="announcement-action"
          href={`https://wa.me/${shopInfo.whatsappRaw}`}
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp size={16} />
          {shopInfo.whatsapp.replace('+91 ', '')}
        </a>
      </div>

      <style>{`
        .announcement-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 60;
          min-height: 38px;
          background: linear-gradient(135deg, #006bb4 0%, #00a86b 100%);
          color: #ffffff;
          box-shadow: 0 8px 22px rgba(0, 80, 120, 0.16);
        }

        .announcement-content {
          min-height: 38px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          font-family: Inter, sans-serif;
        }

        .announcement-message {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0;
        }

        .announcement-icon {
          width: 25px;
          height: 25px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.18);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22);
          flex: 0 0 auto;
        }

        .announcement-divider {
          width: 1px;
          height: 16px;
          background: rgba(255, 255, 255, 0.36);
        }

        .announcement-subtext {
          font-weight: 600;
          opacity: 0.92;
        }

        .announcement-action {
          min-height: 28px;
          padding: 0 12px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          color: #ffffff;
          text-decoration: none;
          font: 800 13px/1 Montserrat, sans-serif;
          background: rgba(255, 255, 255, 0.16);
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.24);
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .announcement-action:hover {
          background: rgba(255, 255, 255, 0.24);
          transform: translateY(-1px);
        }

        @media (max-width: 640px) {
          .announcement-content {
            justify-content: center;
          }

          .announcement-message {
            gap: 8px;
            font-size: 12px;
            text-align: center;
          }

          .announcement-subtext,
          .announcement-divider,
          .announcement-action {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
