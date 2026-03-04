import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#f5f0e8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#443E32]/10 rounded-full px-4 py-1.5 mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#443E32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span className="text-[#443E32] text-xs font-semibold tracking-wider uppercase">About the Author</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#443E32]">
            Meet <span className="text-[#C8A951]">Steve Taylor</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Author Image */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-[#C8A951]/30 to-[#443E32]/20 rounded-2xl blur-lg" />
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://d1an6hb2j63rg7.cloudfront.net/DALL_E_2023_12_20_17_26_41_A_photorealistic_portrait_of_a_man_with_an_aged_face_and_a_grizzled_beard_The_man_has_a_serious_expression_with_no_red_eye_or_glare_effects_on_his_e_fdb9bcc815.png"
                  alt="Steve Taylor - Author"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative badge */}
              <div className="absolute -bottom-3 -right-3 bg-[#C8A951] text-[#1a1510] rounded-xl px-4 py-2 shadow-lg">
                <span className="text-xs font-bold uppercase tracking-wider">SDTaylor</span>
              </div>
            </div>
          </div>

          {/* Bio Content */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-[#443E32] text-lg sm:text-xl leading-relaxed mb-6">
              Steve Taylor writes <span className="font-semibold">systematic theology for people who don't read systematic theology.</span>
            </p>

            <p className="text-[#443E32]/70 text-base sm:text-lg leading-relaxed mb-6">
              His work bridges the gap between the academy and the ordinary believer, blending
              historical narrative with spiritual depth and inviting readers to explore their own
              faith through multiple pathways.
            </p>

            <p className="text-[#443E32]/70 text-base sm:text-lg leading-relaxed mb-8">
              Author of the <span className="font-medium text-[#443E32]">Things Unseen series</span>,{' '}
              <span className="font-medium text-[#443E32]">Your Next Disciple</span>, and{' '}
              <span className="font-medium text-[#443E32]">Finding Sanctification</span>.
              Bringing timeless truth to everyday people.
            </p>

            {/* Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                {
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                  ),
                  label: 'Multiple Books',
                  sublabel: 'Published Author',
                },
                {
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  ),
                  label: 'Discipleship',
                  sublabel: 'Focused Ministry',
                },
                {
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                  ),
                  label: 'Podcast',
                  sublabel: 'In Development',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 text-center shadow-sm border border-[#443E32]/5"
                >
                  <div className="flex justify-center mb-2">{item.icon}</div>
                  <p className="font-semibold text-[#443E32] text-sm">{item.label}</p>
                  <p className="text-[#443E32]/50 text-xs">{item.sublabel}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
              <a
                href="https://www.amazon.com/dp/B0GLPNH4WM"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#443E32] hover:bg-[#2a2518] text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-sm"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                Explore All Books
              </a>
              <button
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 border-2 border-[#443E32]/20 hover:border-[#443E32]/40 text-[#443E32] font-medium px-6 py-3 rounded-full transition-all duration-200 text-sm"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Contact for Events
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
