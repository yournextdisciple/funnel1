import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Get the Book',
    description: 'Start with "Your Next Disciple" to understand the biblical framework for making disciples. Read it in a weekend.',
    cta: { label: 'Buy on Amazon', link: 'https://www.amazon.com/dp/B0GLPNH4WM' },
  },
  {
    number: '02',
    title: 'Find One Person',
    description: 'Look around your life. Who is one step behind you in faith? A new believer, a struggling Christian, or someone curious about Jesus.',
    cta: null,
  },
  {
    number: '03',
    title: 'Walk Through the Workbook',
    description: 'Meet weekly for 26 weeks using the workbook as your guide. Pray together, study Scripture, and build accountability.',
    cta: { label: 'Get the Workbook', link: 'https://www.amazon.com/dp/B0GLPQXW13' },
  },
  {
    number: '04',
    title: 'Teach Them to Do the Same',
    description: 'The goal isn\'t just their growth—it\'s multiplication. Help them find their next disciple and repeat the process.',
    cta: null,
  },
];

const MethodSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#FCFAF5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#C8A951]/10 rounded-full px-4 py-1.5 mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase">The Path Forward</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#443E32] mb-4">
            Four Simple <span className="text-[#C8A951]">Steps</span>
          </h2>
          <p className="text-[#443E32]/60 text-lg max-w-xl mx-auto">
            Jesus made discipleship simple. We just need to follow His pattern.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#C8A951]/30 via-[#C8A951]/20 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="relative flex gap-6 sm:gap-8">
                {/* Step number */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C8A951] to-[#B8993F] flex items-center justify-center shadow-lg">
                    <span className="text-[#1a1510] font-bold text-lg">{step.number}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 bg-white rounded-xl p-6 shadow-sm border border-[#443E32]/5 hover:shadow-md hover:border-[#C8A951]/20 transition-all duration-300">
                  <h3 className="font-serif text-xl font-bold text-[#443E32] mb-2">{step.title}</h3>
                  <p className="text-[#443E32]/60 leading-relaxed mb-4">{step.description}</p>
                  {step.cta && (
                    <a
                      href={step.cta.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#C8A951] hover:text-[#B8993F] font-semibold text-sm transition-colors group"
                    >
                      {step.cta.label}
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform group-hover:translate-x-1"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom message */}
        <div className="text-center mt-14">
          <p className="text-[#443E32]/50 italic font-serif text-lg">
            "The world doesn't need more Christians who know about discipleship.
            <br className="hidden sm:block" />
            It needs disciples who actually make disciples."
          </p>
        </div>
      </div>
    </section>
  );
};

export default MethodSection;
