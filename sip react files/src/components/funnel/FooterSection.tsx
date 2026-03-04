import React from 'react';
import { Link } from 'react-router-dom';

const FooterSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };


  return (
    <footer className="bg-[#1a1510] text-white">
      {/* Final CTA Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
            Your Next Disciple Is <span className="text-[#C8A951]">Waiting</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto mb-8">
            You don't need expertise. You need obedience.
            Jesus promised: "I am with you always." That's enough.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.amazon.com/dp/B0GLPNH4WM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C8A951] hover:bg-[#D4B85E] text-[#1a1510] font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(200,169,81,0.3)] hover:shadow-[0_0_50px_rgba(200,169,81,0.5)] hover:-translate-y-1"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              Get Your Copy Now
            </a>
            <button
              onClick={() => scrollToSection('newsletter')}
              className="inline-flex items-center gap-2 border-2 border-white/20 hover:border-white/40 text-white/80 hover:text-white font-medium px-8 py-4 rounded-full transition-all duration-300"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Sign Up for Email Series

            </button>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#C8A951] flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1510" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
              <span className="font-serif text-lg font-bold">SDTaylor</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-4">
              Systematic theology for people who don't read systematic theology.
              Bringing timeless truth to everyday people.
            </p>
          </div>

          {/* Books */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">Books</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://www.amazon.com/dp/B0GLPNH4WM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-[#C8A951] text-sm transition-colors"
                >
                  Your Next Disciple
                </a>
              </li>
              <li>
                <a
                  href="https://www.amazon.com/dp/B0GLPQXW13"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-[#C8A951] text-sm transition-colors"
                >
                  YND Workbook
                </a>
              </li>
              <li>
                <a
                  href="https://www.amazon.com/dp/B0GMWYQZFL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-[#C8A951] text-sm transition-colors"
                >
                  Why Salvation Matters
                </a>
              </li>
            </ul>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">Navigate</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/books"
                  className="text-[#C8A951] hover:text-[#D4B85E] text-sm transition-colors font-medium"
                >
                  Book Store
                </Link>
              </li>
              {[
                { label: 'Books', id: 'books' },
                { label: 'About Steve', id: 'about' },
                { label: 'Testimonials', id: 'testimonials' },
                { label: 'FAQ', id: 'faq' },
                { label: 'Newsletter', id: 'newsletter' },
                { label: 'Contact', id: 'contact' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-white/40 hover:text-[#C8A951] text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>


          {/* Connect */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">Connect</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://yournextdisciple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-[#C8A951] text-sm transition-colors inline-flex items-center gap-1.5"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  YourNextDisciple.com
                </a>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-white/40 hover:text-[#C8A951] text-sm transition-colors inline-flex items-center gap-1.5"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Email Steve
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('newsletter')}
                  className="text-white/40 hover:text-[#C8A951] text-sm transition-colors inline-flex items-center gap-1.5"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  Newsletter
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} SDTaylor. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Built for Systeme.io Funnel Deployment
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 flex items-center justify-center text-white/30 hover:text-white/60 transition-all"
            aria-label="Back to top"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
