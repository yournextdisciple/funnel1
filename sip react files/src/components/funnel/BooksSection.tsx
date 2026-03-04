import React from 'react';
import { Link } from 'react-router-dom';
import BookCard from './BookCard';

const books = [
  {
    title: 'YOUR NEXT DISCIPLE',
    subtitle: 'How Ordinary Believers Multiply Disciples Without Programs or Degrees',
    coverImage: 'https://d1yei2z3i6k35z.cloudfront.net/4880708/69a6647740720_619_JB_4n3li_L_SL_1499_9acb18f889-2.jpg',
    amazonLink: 'https://www.amazon.com/dp/B0GLPNH4WM',
    description:
      "Jesus didn't say \"make disciples if you feel qualified.\" He said \"Go therefore and make disciples.\" Period. But most Christians never do it. We consume sermons, attend studies, and serve when asked—yet the multiplication Jesus designed into the faith stops with us. YOUR NEXT DISCIPLE gives you everything you need to obey: Gospel clarity distinguishing salvation, sanctification, and discipleship so you never confuse them. The Roman Road—four verses anyone can memorize and teach. Weekly rhythms with practical one-on-one discipleship structure. Corporate patterns showing how gatherings multiply disciples. Assurance testing to verify genuine faith from 1 John. Four Chair diagnostic identifying where people are spiritually. This isn't another program. It's biblical, reproducible, grace-centered discipleship that ordinary believers have used for 2,000 years.",
    features: [
      'Gospel clarity — distinguishing salvation, sanctification & discipleship',
      'The Roman Road — four verses anyone can memorize and teach',
      'Weekly rhythms — practical one-on-one discipleship structure',
      'Corporate patterns — how gatherings multiply disciples',
      'Assurance testing — verifying genuine faith from 1 John',
      'Four Chair diagnostic — identifying where people are spiritually',
    ],
    featured: true,
  },
  {
    title: 'Your Next Disciple — WORKBOOK',
    subtitle: 'How Ordinary Believers Multiply Disciples Without Programs or Degrees',
    coverImage: 'https://d1yei2z3i6k35z.cloudfront.net/4880708/69a66d9406f5f_61_Soiyo8_S2_L_SL_1293_8a5c67ac97.jpg',
    amazonLink: 'https://www.amazon.com/dp/B0GLPQXW13',
    description:
      "What if you didn't need to be extraordinary to obey Jesus—just faithful? Your Next Disciple — WORKBOOK is a guided, Scripture-saturated companion designed to move you from new believer (or long-time church attender who never truly grew) into a disciple who can help someone else follow Christ—without pressure, performance, or pretending. This is not a \"read and feel inspired\" workbook. It's a 26-week, relationship-based pathway meant to be walked through with a discipler—someone a few steps ahead who will pray with you, ask real questions, and help you keep going when you stumble.",
    features: [
      'Learn and share the gospel clearly (Roman Road)',
      'Build daily rhythms of prayer and Bible reading',
      'Understand sanctification without shame',
      'Fight sin with practical accountability',
      'Shift outward into evangelism and service',
      'Identify and begin discipling your next disciple',
    ],
    featured: false,
  },
  {
    title: 'Why Salvation Matters',
    subtitle: 'Salvation, Warning, and the Cost of Silence',
    coverImage: 'https://d1yei2z3i6k35z.cloudfront.net/4880708/69a66f6c80553_71_WF_89_Uu8_SL_SL_1499_1f49690f32.jpg',
    amazonLink: 'https://www.amazon.com/dp/B0GMWYQZFL',
    quote:
      "Finally—a book about salvation that doesn't corner, manipulate, or condescend. Direct without being aggressive. Clear without being simplistic. This is how the invitation should be delivered.",
    description:
      "You may have noticed that Christianity makes an unusually specific claim. Not that being a good person leads to good outcomes. Not that spiritual practices bring inner peace. Christianity claims that one historical person—Jesus of Nazareth—is the only way to be reconciled to God. Why Salvation Matters walks through the biblical case for salvation with clarity and urgency, addressing the questions people actually ask and the objections they actually raise. This isn't a book designed to argue you into faith. It's an honest, unflinching look at what the Bible says about eternity—and why silence about it is the most unloving thing a Christian can do.",
    features: [
      'Biblical case for salvation with clarity and urgency',
      'Addresses real questions and objections',
      'Honest, unflinching look at what the Bible says about eternity',
      'Why silence about salvation is the most unloving response',
    ],
    featured: false,
  },
];

const BooksSection: React.FC = () => {
  return (
    <section id="books" className="py-20 sm:py-28 bg-[#FCFAF5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#C8A951]/10 rounded-full px-4 py-1.5 mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            <span className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase">The Library</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#443E32] mb-4">
            Books That Equip You to
            <span className="text-[#C8A951]"> Make Disciples</span>
          </h2>
          <p className="text-[#443E32]/60 text-lg max-w-2xl mx-auto leading-relaxed">
            You don't need expertise. You need obedience. Jesus promised:
            "I am with you always." That's enough. Find one person. Start meeting.
            Teach them to do the same.
          </p>
        </div>

        {/* Books Grid */}
        <div className="space-y-8">
          {books.map((book, index) => (
            <BookCard key={index} {...book} />
          ))}
        </div>

        {/* View All Books Link */}
        <div className="text-center mt-10">
          <Link
            to="/books"
            className="inline-flex items-center gap-2 text-[#C8A951] hover:text-[#B8993F] font-semibold text-sm transition-colors group"
          >
            View Full Book Store with Details, Reviews & Comparison
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-[#443E32] to-[#2a2518] rounded-2xl p-8 sm:p-12 text-center">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
              Ready to Start Making Disciples?
            </h3>
            <p className="text-white/60 mb-6 max-w-lg mx-auto">
              The world doesn't need more Christians who know about discipleship.
              It needs disciples who actually make disciples. Maybe that's you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://www.amazon.com/dp/B0GLPNH4WM"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C8A951] hover:bg-[#D4B85E] text-[#1a1510] font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 text-lg"
              >
                Get Your Next Disciple Now
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <Link
                to="/books"
                className="inline-flex items-center gap-2 border-2 border-white/20 hover:border-white/40 text-white/80 hover:text-white font-medium px-8 py-4 rounded-full transition-all duration-300"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                Browse Book Store
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BooksSection;
