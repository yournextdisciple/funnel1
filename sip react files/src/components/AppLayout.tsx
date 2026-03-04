import React from 'react';
import StickyNav from './funnel/StickyNav';
import HeroSection from './funnel/HeroSection';
import ValuePropsSection from './funnel/ValuePropsSection';
import ScriptureSection from './funnel/ScriptureSection';
import BooksSection from './funnel/BooksSection';
import MethodSection from './funnel/MethodSection';
import AboutSection from './funnel/AboutSection';
import TestimonialsSection from './funnel/TestimonialsSection';
import LeadCaptureSection from './funnel/LeadCaptureSection';
import FAQSection from './funnel/FAQSection';
import ContactSection from './funnel/ContactSection';
import FooterSection from './funnel/FooterSection';
import FloatingCTA from './funnel/FloatingCTA';
import SystemeioEmbed from './funnel/SystemeioEmbed';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FCFAF5] font-sans text-[#443E32] antialiased">
      {/* ═══ Systeme.io Tracking & Form Integration Script ═══ */}
      <SystemeioEmbed />

      {/* Sticky Navigation */}
      <StickyNav />

      {/* Hero Section - Above the fold */}
      <HeroSection />

      {/* Value Propositions - Why this approach works */}
      <ValuePropsSection />

      {/* Scripture Divider */}
      <ScriptureSection />

      {/* Books Section - Main product showcase */}
      <BooksSection />

      {/* Method Section - Step-by-step pathway */}
      <MethodSection />

      {/* About the Author */}
      <AboutSection />

      {/* Testimonials / Social Proof */}
      <TestimonialsSection />

      {/* Lead Capture / Newsletter — Systeme.io Form */}
      <LeadCaptureSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Contact Form — Systeme.io Form */}
      <ContactSection />

      {/* Footer */}
      <FooterSection />

      {/* Floating CTA */}
      <FloatingCTA />
    </div>
  );
};

export default AppLayout;
