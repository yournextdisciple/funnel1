import React, { useState } from 'react';

const testimonials = [
  {
    quote:
      "Finally—a book about salvation that doesn't corner, manipulate, or condescend. Direct without being aggressive. Clear without being simplistic. This is how the invitation should be delivered.",
    name: 'Reader Review',
    context: 'On "Why Salvation Matters"',
  },
  {
    quote:
      "This isn't another program. It's the kind of practical, grace-centered approach to discipleship that I've been looking for. Steve makes the complex feel accessible without dumbing it down.",
    name: 'Amazon Reader',
    context: 'On "Your Next Disciple"',
  },
  {
    quote:
      'The 26-week workbook structure gave me and my discipler a clear path forward. No guessing, no awkward silences—just Scripture, prayer, and honest conversation week after week.',
    name: 'Workbook User',
    context: 'On the Workbook',
  },
  {
    quote:
      "I've been a Christian for 20 years and never discipled anyone. This book convicted me and equipped me at the same time. I started meeting with someone within a week of finishing it.",
    name: 'Long-time Believer',
    context: 'On "Your Next Disciple"',
  },
  {
    quote:
      "Steve Taylor bridges the gap between seminary-level theology and everyday faith in a way that feels like a conversation, not a lecture. Exactly what the church needs right now.",
    name: 'Pastor',
    context: 'On the Series',
  },
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#FCFAF5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#C8A951]/10 rounded-full px-4 py-1.5 mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase">What Readers Say</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#443E32] mb-4">
            Lives Being <span className="text-[#C8A951]">Transformed</span>
          </h2>
          <p className="text-[#443E32]/60 text-lg max-w-2xl mx-auto">
            Real feedback from readers who took the step of obedience.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="relative bg-white rounded-2xl shadow-xl p-8 sm:p-12 mb-8 border border-[#C8A951]/10">
          {/* Quote icon */}
          <div className="absolute top-6 left-6 sm:top-8 sm:left-8">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-[#C8A951]/15">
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

          <div className="relative z-10">
            <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl text-[#443E32] leading-relaxed mb-8 italic">
              "{testimonials[activeIndex].quote}"
            </blockquote>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-[#443E32]">{testimonials[activeIndex].name}</p>
                <p className="text-[#C8A951] text-sm font-medium">{testimonials[activeIndex].context}</p>
              </div>

              {/* Navigation */}
              <div className="flex items-center gap-3">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full border-2 border-[#443E32]/20 hover:border-[#443E32]/40 flex items-center justify-center transition-colors text-[#443E32]"
                  aria-label="Previous testimonial"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <span className="text-sm text-[#443E32]/50 font-medium">
                  {activeIndex + 1} / {testimonials.length}
                </span>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full border-2 border-[#443E32]/20 hover:border-[#443E32]/40 flex items-center justify-center transition-colors text-[#443E32]"
                  aria-label="Next testimonial"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-[#C8A951] w-8'
                    : 'bg-[#443E32]/15 hover:bg-[#443E32]/30'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mini testimonials grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { stat: '2,000+', label: 'Years of Proven Method' },
            { stat: '3', label: 'Books in the Series' },
            { stat: '26', label: 'Weeks of Guided Growth' },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-sm border border-[#443E32]/5 hover:shadow-md transition-shadow"
            >
              <p className="font-serif text-3xl font-bold text-[#C8A951] mb-1">{item.stat}</p>
              <p className="text-[#443E32]/60 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
