import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import AboutSection from './components/AboutSection';
import DoctorsSection from './components/DoctorsSection';
import ServicesSection from './components/ServicesSection';
import TimingsSection from './components/TimingsSection';
import TestimonialsSection from './components/TestimonialsSection';
import LocationSection from './components/LocationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  return (
    <HelmetProvider>
      <SEO />
      <div style={{ minHeight: '100vh' }}>
        <AnnouncementBar />
        <Navbar />

        <main>
          <Hero />
          <TrustSection />
          <AboutSection />
          <DoctorsSection />
          <ServicesSection />
          <TimingsSection />
          <TestimonialsSection />
          <LocationSection />
          <ContactSection />
        </main>

        <Footer />
        <FloatingButtons />
      </div>
    </HelmetProvider>
  );
}
