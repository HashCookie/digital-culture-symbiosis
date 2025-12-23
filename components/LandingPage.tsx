
import React, { useState, useEffect, useRef } from 'react';
import Hero from './Hero';
import ValueSection from './ValueSection';
import RegistrationForm from './RegistrationForm';
import SuccessModal from './SuccessModal';
import Footer from './Footer';

const LandingPage: React.FC = () => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [scrollOpacity, setScrollOpacity] = useState(1);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const opacity = Math.max(0, 1 - window.scrollY / 500);
      setScrollOpacity(opacity);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-hidden bg-white">
      {/* Visual background elements */}
      <div className="fixed inset-0 pointer-events-none circuit-pattern opacity-10" />
      
      {/* Main Content */}
      <div style={{ opacity: scrollOpacity }}>
        <Hero onCtaClick={scrollToForm} />
      </div>

      <div className="relative z-10 bg-white">
        <ValueSection />
        
        <div ref={formRef}>
          <RegistrationForm onSuccess={() => setShowSuccessModal(true)} />
        </div>

        <Footer />
      </div>

      {showSuccessModal && (
        <SuccessModal onClose={() => {
          setShowSuccessModal(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} />
      )}
    </div>
  );
};

export default LandingPage;
