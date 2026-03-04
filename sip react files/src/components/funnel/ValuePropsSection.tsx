import React from 'react';

const valueProps = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: 'Scripture-Saturated',
    description: 'Every principle is rooted in God\'s Word—not trends, not opinions, not programs. Just the Bible.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Built for Ordinary Believers',
    description: 'No seminary degree required. If you can open a Bible and have a conversation, you\'re ready.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: '26-Week Guided Path',
    description: 'The workbook gives you a clear, week-by-week structure. No guessing what comes next.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    title: 'Designed to Multiply',
    description: 'The goal isn\'t just your growth—it\'s equipping you to disciple someone else who disciples someone else.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: 'Grace-Centered',
    description: 'No shame, no pressure, no pretending. Just steady obedience anchored in grace and shaped by Scripture.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: 'Proven for 2,000 Years',
    description: 'This isn\'t a new method. It\'s the same approach Jesus used with twelve ordinary men who changed the world.',
  },
];

const ValuePropsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24 bg-white relative">
      {/* Top decorative border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A951]/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#443E32] mb-3">
            Why This <span className="text-[#C8A951]">Approach Works</span>
          </h2>
          <p className="text-[#443E32]/60 text-lg max-w-xl mx-auto">
            Biblical discipleship isn't complicated. It's been working since Jesus said "Follow me."
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {valueProps.map((prop, index) => (
            <div
              key={index}
              className="group bg-[#FCFAF5] rounded-xl p-6 border border-[#443E32]/5 hover:border-[#C8A951]/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#C8A951]/10 flex items-center justify-center mb-4 group-hover:bg-[#C8A951]/20 transition-colors">
                {prop.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-[#443E32] mb-2">{prop.title}</h3>
              <p className="text-[#443E32]/60 text-sm leading-relaxed">{prop.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuePropsSection;
