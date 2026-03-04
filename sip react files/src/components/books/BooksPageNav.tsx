import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const BooksPageNav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FCFAF5]/95 backdrop-blur-md shadow-md py-3'
          : 'bg-[#1a1510]/90 backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full bg-[#C8A951] flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1510" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
          <span className={`font-serif text-lg font-bold transition-colors ${scrolled ? 'text-[#443E32]' : 'text-white'}`}>
            SDTaylor Books
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-medium tracking-wide transition-colors hover:opacity-80 inline-flex items-center gap-1.5 ${
              scrolled ? 'text-[#443E32]' : 'text-white/90 hover:text-white'
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Home
          </Link>
          {[
            { label: 'All Books', id: 'all-books' },
            { label: 'Compare', id: 'comparison' },
            { label: 'Reviews', id: 'reviews' },
            { label: 'Bundle', id: 'bundle' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-sm font-medium tracking-wide transition-colors hover:opacity-80 ${
                scrolled ? 'text-[#443E32]' : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://www.amazon.com/dp/B0GLPNH4WM"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C8A951] hover:bg-[#B8993F] text-[#1a1510] text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Buy Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-[#443E32]' : 'text-white'}`}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FCFAF5] border-t border-[#443E32]/10 shadow-lg">
          <div className="px-4 py-4 flex flex-col gap-3">
            <Link
              to="/"
              className="text-[#443E32] text-left py-2 px-3 rounded-lg hover:bg-[#443E32]/5 transition-colors font-medium inline-flex items-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Back to Home
            </Link>
            {[
              { label: 'All Books', id: 'all-books' },
              { label: 'Compare Books', id: 'comparison' },
              { label: 'Reviews', id: 'reviews' },
              { label: 'Bundle Deal', id: 'bundle' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-[#443E32] text-left py-2 px-3 rounded-lg hover:bg-[#443E32]/5 transition-colors font-medium"
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://www.amazon.com/dp/B0GLPNH4WM"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C8A951] hover:bg-[#B8993F] text-[#1a1510] text-center font-semibold px-5 py-3 rounded-full transition-all mt-2"
            >
              Buy Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default BooksPageNav;
