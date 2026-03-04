import React from 'react';

const ScriptureSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#443E32] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A951]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A951]/40 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C8A951]/5 rounded-full blur-[80px]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Quote marks */}
        <div className="flex justify-center mb-6">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-[#C8A951]/30">
            <path
              d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"
              fill="currentColor"
            />
            <path
              d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"
              fill="currentColor"
            />
          </svg>
        </div>

        <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl text-white leading-relaxed mb-6 italic">
          "Go therefore and make disciples of all nations, baptizing them in the name of the Father
          and of the Son and of the Holy Spirit, teaching them to observe all that I have commanded you.
          And behold, I am with you always, to the end of the age."
        </blockquote>

        <div className="flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-[#C8A951]/40" />
          <p className="text-[#C8A951] font-semibold text-sm tracking-wider uppercase">
            Matthew 28:19–20 (ESV)
          </p>
          <div className="h-px w-12 bg-[#C8A951]/40" />
        </div>
      </div>
    </section>
  );
};

export default ScriptureSection;
