import React, { useState } from 'react';

const faqs = [
  {
    question: 'Do I need a theology degree to use "Your Next Disciple"?',
    answer:
      'Absolutely not. This book was written specifically for ordinary believers—people who love Jesus but feel unqualified to disciple someone else. Steve walks you through everything step by step, using plain language and practical tools anyone can use. If you can have a conversation and open a Bible, you\'re qualified.',
  },
  {
    question: 'What\'s the difference between the book and the workbook?',
    answer:
      'The book ("Your Next Disciple") gives you the theology, framework, and vision for biblical discipleship. The workbook is a 26-week guided companion designed to be walked through with a discipler—someone a few steps ahead in the faith. Think of the book as the "why and what," and the workbook as the "how, week by week."',
  },
  {
    question: 'How is this different from other discipleship programs?',
    answer:
      'Most discipleship programs require trained leaders, curriculum purchases, and institutional support. Your Next Disciple strips it back to what Jesus actually modeled: one person investing in another, using Scripture, prayer, and honest relationship. No programs. No degrees. Just faithful obedience and the Holy Spirit.',
  },
  {
    question: 'Who is "Why Salvation Matters" for?',
    answer:
      'It\'s for two audiences: (1) Believers who want to understand and articulate the gospel clearly—without manipulation or condescension—so they can share it with confidence. (2) Seekers or skeptics who are honestly exploring what Christianity actually claims about salvation and eternity. It\'s direct without being aggressive, and clear without being simplistic.',
  },
  {
    question: 'Can I use these books in a small group or church setting?',
    answer:
      'Yes! While the workbook is designed for one-on-one discipleship, many churches and small groups have used the book as a group study. The principles scale from individual relationships to corporate gatherings. Steve actually addresses how corporate patterns multiply disciples in the book itself.',
  },
  {
    question: 'What is the "Roman Road" mentioned in the book?',
    answer:
      'The Roman Road is a method of sharing the gospel using four key verses from the book of Romans. It\'s a simple, memorable framework that anyone can learn and teach to others. Steve walks you through each verse and shows you how to use it naturally in conversation—not as a script, but as a guide.',
  },
  {
    question: 'Are the books available in digital format?',
    answer:
      'Yes, all books are available on Amazon in both Kindle (digital) and paperback formats. You can start reading immediately with the Kindle version, or order a physical copy to mark up, highlight, and share with your next disciple.',
  },
  {
    question: 'How do I contact Steve for speaking or events?',
    answer:
      'You can reach Steve through the contact form on this page. Whether it\'s a church event, conference, or small group training, he\'s available to discuss how to bring the message of biblical discipleship to your community.',
  },
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#f5f0e8]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#443E32]/10 rounded-full px-4 py-1.5 mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#443E32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span className="text-[#443E32] text-xs font-semibold tracking-wider uppercase">
              Common Questions
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#443E32] mb-4">
            Frequently Asked <span className="text-[#C8A951]">Questions</span>
          </h2>
          <p className="text-[#443E32]/60 text-lg max-w-xl mx-auto">
            Everything you need to know before you start your discipleship journey.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl overflow-hidden transition-all duration-300 ${
                openIndex === index
                  ? 'shadow-lg ring-1 ring-[#C8A951]/20'
                  : 'shadow-sm hover:shadow-md'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left group"
              >
                <span
                  className={`font-semibold text-base sm:text-lg pr-4 transition-colors ${
                    openIndex === index ? 'text-[#C8A951]' : 'text-[#443E32] group-hover:text-[#C8A951]'
                  }`}
                >
                  {faq.question}
                </span>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === index
                      ? 'bg-[#C8A951] text-white rotate-180'
                      : 'bg-[#443E32]/5 text-[#443E32] group-hover:bg-[#C8A951]/10'
                  }`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                  <div className="border-t border-[#443E32]/5 pt-4">
                    <p className="text-[#443E32]/70 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="text-center mt-12">
          <p className="text-[#443E32]/60 mb-4">Still have questions?</p>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-[#443E32] hover:bg-[#2a2518] text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-sm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Reach Out Directly
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
