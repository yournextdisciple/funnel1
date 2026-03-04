import React from 'react';

const HeroSection: React.FC = () => {
  const scrollToBooks = () => {
    const el = document.getElementById('books');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToNewsletter = () => {
    const el = document.getElementById('newsletter');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1510] via-[#2a2318] to-[#1a1510]" />
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C8A951] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C8A951] to-transparent" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C8A951]/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#C8A951]/15 border border-[#C8A951]/30 rounded-full px-5 py-2 mb-8">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
          <span className="text-[#C8A951] text-sm font-medium tracking-wider uppercase">
            From the desk of Steve Taylor
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
          The Command Is Clear.
          <br />
          <span className="text-[#C8A951]">The Method Is Simple.</span>
          <br />
          The Excuses End Now.
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-4 leading-relaxed font-light">
          Jesus didn't say "make disciples if you feel qualified."
          <br className="hidden sm:block" />
          He said <span className="text-white font-medium italic">"Go therefore and make disciples."</span> Period.
        </p>

        <p className="text-base sm:text-lg text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
          Systematic theology for people who don't read systematic theology.
          Biblical, reproducible, grace-centered discipleship that ordinary believers
          have used for 2,000 years.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="https://www.amazon.com/dp/B0GLPNH4WM"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 bg-[#C8A951] hover:bg-[#D4B85E] text-[#1a1510] font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(200,169,81,0.3)] hover:shadow-[0_0_50px_rgba(200,169,81,0.5)] hover:-translate-y-1"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            Get Your Copy on Amazon
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>

          <button
            onClick={scrollToBooks}
            className="inline-flex items-center gap-2 border-2 border-white/20 hover:border-white/40 text-white/80 hover:text-white font-medium text-lg px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            Browse All Books
          </button>
        </div>

        {/* Book Preview */}
        <div className="relative max-w-md mx-auto">
          <div className="absolute -inset-4 bg-gradient-to-b from-[#C8A951]/20 to-transparent rounded-2xl blur-xl" />
          <div className="relative bg-[#2a2318] rounded-2xl p-6 border border-[#C8A951]/20">
            <img
              src="https://d1yei2z3i6k35z.cloudfront.net/4880708/69a6647740720_619_JB_4n3li_L_SL_1499_9acb18f889-2.jpg"
              alt="Your Next Disciple Book Cover"
              className="w-48 mx-auto rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500"
            />
            <div className="mt-4 flex items-center justify-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} width="18" height="18" viewBox="0 0 24 24" fill="#C8A951" stroke="#C8A951" strokeWidth="1">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
              <span className="text-white/50 text-sm ml-2">Available Now</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToBooks}
          className="mt-12 inline-flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors group"
          aria-label="Scroll down"
        >
          <span className="text-xs tracking-widest uppercase">Discover More</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
