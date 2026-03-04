import React, { useState, useEffect } from 'react';

import { Link } from 'react-router-dom';
import BooksPageNav from '@/components/books/BooksPageNav';
import { booksData, comparisonFeatures, bundleDiscount, type BookData } from '@/lib/books-data';

/* ═══════════════════════════════════════════════════════════════════
   STAR RATING COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
const StarRating: React.FC<{ rating: number; size?: number }> = ({ rating, size = 18 }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => {
      const filled = star <= Math.floor(rating);
      const partial = !filled && star === Math.ceil(rating) && rating % 1 > 0;
      return (
        <svg key={star} width={size} height={size} viewBox="0 0 24 24" className="flex-shrink-0">
          {partial ? (
            <>
              <defs>
                <linearGradient id={`star-grad-${star}`}>
                  <stop offset={`${(rating % 1) * 100}%`} stopColor="#C8A951" />
                  <stop offset={`${(rating % 1) * 100}%`} stopColor="#C8A951" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <polygon
                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                fill={`url(#star-grad-${star})`}
                stroke="#C8A951"
                strokeWidth="1"
              />
            </>
          ) : (
            <polygon
              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              fill={filled ? '#C8A951' : '#C8A951'}
              fillOpacity={filled ? 1 : 0.15}
              stroke="#C8A951"
              strokeWidth="1"
            />
          )}
        </svg>
      );
    })}
  </div>
);

/* ═══════════════════════════════════════════════════════════════════
   CHECK / X ICONS
   ═══════════════════════════════════════════════════════════════════ */
const CheckIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const DashIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

/* ═══════════════════════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════════════════════ */
const BooksHero: React.FC = () => {
  const scrollToBooks = () => {
    const el = document.getElementById('all-books');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://d64gsuwffb70l.cloudfront.net/69a7e1c3149cf9fb162b98e5_1772615189402_17bb85bc.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1510]/85 via-[#1a1510]/75 to-[#1a1510]/95" />

      {/* Gold accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C8A951] to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-28 pb-16">
        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 mb-8 text-sm">
          <Link to="/" className="text-white/50 hover:text-[#C8A951] transition-colors">Home</Link>
          <span className="text-white/30">/</span>
          <span className="text-[#C8A951] font-medium">Book Store</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
          The Discipleship
          <span className="text-[#C8A951]"> Library</span>
        </h1>

        <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-4 leading-relaxed">
          Everything you need to understand salvation, grow as a disciple,
          and start multiplying — from Steve Taylor.
        </p>

        <p className="text-white/40 text-sm mb-10 max-w-lg mx-auto">
          3 books. 1 mission. Biblical, reproducible, grace-centered discipleship
          that ordinary believers have used for 2,000 years.
        </p>

        {/* Book covers preview */}
        <div className="flex items-end justify-center gap-4 sm:gap-6 mb-10">
          {booksData.map((book, i) => (
            <button
              key={book.id}
              onClick={scrollToBooks}
              className={`transition-all duration-500 hover:scale-105 ${
                i === 0 ? 'w-28 sm:w-36 z-10' : 'w-20 sm:w-28 opacity-80 hover:opacity-100'
              }`}
            >
              <img
                src={book.coverImage}
                alt={book.title}
                className="w-full rounded-lg shadow-2xl"
              />
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={scrollToBooks}
            className="inline-flex items-center gap-2 bg-[#C8A951] hover:bg-[#D4B85E] text-[#1a1510] font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(200,169,81,0.3)] hover:shadow-[0_0_50px_rgba(200,169,81,0.5)] hover:-translate-y-1"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            Browse All Books
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('comparison');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="inline-flex items-center gap-2 border-2 border-white/20 hover:border-white/40 text-white/80 hover:text-white font-medium text-lg px-8 py-4 rounded-full transition-all duration-300"
          >
            Compare Books
          </button>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   JOURNEY PATH SECTION
   ═══════════════════════════════════════════════════════════════════ */
const JourneyPath: React.FC = () => (
  <section className="py-16 bg-gradient-to-b from-[#FCFAF5] to-white">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-[#C8A951]/10 rounded-full px-4 py-1.5 mb-4">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase">The Discipleship Journey</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#443E32] mb-3">
          Three Books. One <span className="text-[#C8A951]">Complete</span> Path.
        </h2>
        <p className="text-[#443E32]/60 max-w-2xl mx-auto">
          Each book serves a specific purpose in the discipleship journey. Together, they form a complete pathway from understanding salvation to multiplying disciples.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {/* Connecting line (desktop) */}
        <div className="hidden md:block absolute top-[60px] left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-[#C8A951]/30 via-[#C8A951] to-[#C8A951]/30" />

        {booksData.sort((a, b) => a.journeyOrder - b.journeyOrder).map((book, i) => (
          <div key={book.id} className="relative text-center">
            {/* Step number */}
            <div className="relative z-10 w-12 h-12 mx-auto mb-4 rounded-full bg-[#C8A951] flex items-center justify-center text-[#1a1510] font-bold text-lg shadow-lg">
              {i + 1}
            </div>
            <h3 className="font-serif text-lg font-bold text-[#443E32] mb-1">{book.journeyPhase}</h3>
            <p className="text-[#443E32]/50 text-sm mb-3">{book.audienceLevel}</p>
            <div className="bg-white rounded-xl p-4 shadow-md border border-[#443E32]/5">
              <img src={book.coverImage} alt={book.title} className="w-20 mx-auto rounded-lg shadow-md mb-3" />
              <p className="font-semibold text-[#443E32] text-sm">{book.title}</p>
              <p className="text-[#C8A951] font-bold mt-1">{book.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════════════════
   BOOK DETAIL CARD (Full Store Card)
   ═══════════════════════════════════════════════════════════════════ */
const BookDetailCard: React.FC<{ book: BookData; reversed?: boolean }> = ({ book, reversed = false }) => {
  const [expanded, setExpanded] = useState(false);
  const [showTOC, setShowTOC] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'features' | 'toc'>('description');

  return (
    <div className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
      book.featured ? 'ring-2 ring-[#C8A951]' : ''
    }`}>
      {/* Featured badge */}
      {book.featured && (
        <div className="absolute top-4 right-4 z-10 bg-[#C8A951] text-[#1a1510] text-xs font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-wider">
          Flagship Book
        </div>
      )}

      <div className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
        {/* Book Cover Side */}
        <div className="relative lg:w-[360px] flex-shrink-0 bg-gradient-to-br from-[#f5f0e8] to-[#ebe4d6] p-8 lg:p-12 flex flex-col items-center justify-center">
          <div className="relative">
            {!imageLoaded && (
              <div className="w-48 h-72 bg-[#443E32]/10 rounded-lg animate-pulse" />
            )}
            <img
              src={book.coverImage}
              alt={book.title}
              className={`w-48 lg:w-56 rounded-lg shadow-2xl transition-all duration-500 group-hover:scale-105 ${
                imageLoaded ? 'opacity-100' : 'opacity-0 absolute'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
          </div>

          {/* Rating */}
          <div className="mt-6 flex flex-col items-center gap-1">
            <StarRating rating={book.rating} />
            <p className="text-[#443E32]/50 text-sm">
              {book.rating} / 5 ({book.reviewCount} reviews)
            </p>
          </div>

          {/* Format badges */}
          <div className="mt-4 flex gap-2">
            {book.format.map((f) => (
              <span key={f} className="text-xs bg-[#443E32]/10 text-[#443E32]/70 px-3 py-1 rounded-full font-medium">
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Content Side */}
        <div className="flex-1 p-6 lg:p-10 flex flex-col">
          {/* Quote */}
          {book.quote && (
            <blockquote className="text-[#443E32]/70 italic text-sm border-l-[3px] border-[#C8A951] pl-4 mb-5 leading-relaxed">
              "{book.quote}"
            </blockquote>
          )}

          <p className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase mb-2">{book.category}</p>

          <h3 className="font-serif text-2xl lg:text-3xl font-bold text-[#443E32] mb-2 leading-tight">
            {book.title}
          </h3>

          <p className="text-[#443E32]/60 text-sm font-medium mb-2">
            {book.subtitle}
          </p>

          <p className="text-[#443E32]/40 text-xs mb-4">
            By Steve Taylor &middot; {book.pageCount} pages &middot; Published {book.publishDate}
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-[#443E32]">{book.price}</span>
            {book.originalPrice && (
              <span className="text-lg text-[#443E32]/40 line-through">{book.originalPrice}</span>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-4 border-b border-[#443E32]/10">
            {(['description', 'features', 'toc'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-medium transition-all border-b-2 -mb-[1px] ${
                  activeTab === tab
                    ? 'border-[#C8A951] text-[#443E32]'
                    : 'border-transparent text-[#443E32]/40 hover:text-[#443E32]/70'
                }`}
              >
                {tab === 'description' ? 'About' : tab === 'features' ? 'What You\'ll Learn' : 'Contents'}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 mb-6 min-h-[160px]">
            {activeTab === 'description' && (
              <div>
                <p className={`text-[#443E32]/70 leading-relaxed whitespace-pre-line ${expanded ? '' : 'line-clamp-6'}`}>
                  {book.longDescription}
                </p>
                {book.longDescription.length > 300 && (
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="text-[#C8A951] hover:text-[#B8993F] text-sm font-medium mt-2 inline-flex items-center gap-1 transition-colors"
                  >
                    {expanded ? 'Read Less' : 'Read More'}
                    <svg
                      width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                )}
              </div>
            )}

            {activeTab === 'features' && (
              <ul className="space-y-2.5">
                {book.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-[#443E32]/70">
                    <CheckIcon className="text-[#C8A951] flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'toc' && (
              <ol className="space-y-2">
                {book.tableOfContents.map((chapter, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-[#443E32]/70">
                    <span className="w-6 h-6 rounded-full bg-[#C8A951]/10 text-[#C8A951] flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    {chapter}
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-[#443E32]/10">
            <a
              href={book.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#C8A951] hover:bg-[#D4B85E] text-[#1a1510] font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              Buy Now — {book.price}
            </a>
            <a
              href={book.amazonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#443E32]/20 hover:border-[#443E32]/40 text-[#443E32] font-medium px-6 py-3.5 rounded-full transition-all duration-200 text-sm"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Preview on Amazon
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   COMPARISON TABLE
   ═══════════════════════════════════════════════════════════════════ */
const ComparisonTable: React.FC = () => (
  <section id="comparison" className="py-20 bg-white">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-[#C8A951]/10 rounded-full px-4 py-1.5 mb-4">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          <span className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase">Compare Books</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#443E32] mb-3">
          What Each Book <span className="text-[#C8A951]">Covers</span>
        </h2>
        <p className="text-[#443E32]/60 max-w-2xl mx-auto">
          See exactly which topics each book addresses in the discipleship journey.
          Together, they cover every aspect of biblical multiplication.
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#443E32]/10 shadow-lg">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="bg-[#443E32]">
              <th className="text-left py-4 px-6 text-white font-semibold text-sm">Topic</th>
              {booksData.map((book) => (
                <th key={book.id} className="py-4 px-4 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <img src={book.coverImage} alt={book.title} className="w-12 h-auto rounded shadow-md" />
                    <span className="text-white text-xs font-medium leading-tight max-w-[120px]">
                      {book.id === 'your-next-disciple' ? 'Your Next Disciple' : book.id === 'ynd-workbook' ? 'Workbook' : 'Why Salvation Matters'}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonFeatures.map((feature, i) => (
              <tr key={feature.key} className={i % 2 === 0 ? 'bg-[#FCFAF5]' : 'bg-white'}>
                <td className="py-3.5 px-6">
                  <div>
                    <p className="text-[#443E32] font-medium text-sm">{feature.label}</p>
                    <p className="text-[#443E32]/40 text-xs mt-0.5">{feature.description}</p>
                  </div>
                </td>
                {booksData.map((book) => {
                  const covered = (book as any)[feature.key];
                  return (
                    <td key={book.id} className="py-3.5 px-4 text-center">
                      {covered ? (
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#C8A951]/10">
                          <CheckIcon className="text-[#C8A951]" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#443E32]/5">
                          <DashIcon className="text-[#443E32]/20" />
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
            {/* Journey Phase Row */}
            <tr className="bg-[#443E32]/5 border-t-2 border-[#C8A951]/30">
              <td className="py-4 px-6">
                <p className="text-[#443E32] font-bold text-sm">Journey Phase</p>
              </td>
              {booksData.map((book) => (
                <td key={book.id} className="py-4 px-4 text-center">
                  <span className="inline-block bg-[#C8A951]/15 text-[#C8A951] text-xs font-bold px-3 py-1.5 rounded-full">
                    {book.journeyPhase}
                  </span>
                </td>
              ))}
            </tr>
            {/* Price Row */}
            <tr className="bg-white border-t border-[#443E32]/10">
              <td className="py-4 px-6">
                <p className="text-[#443E32] font-bold text-sm">Price</p>
              </td>
              {booksData.map((book) => (
                <td key={book.id} className="py-4 px-4 text-center">
                  <span className="text-[#443E32] font-bold text-lg">{book.price}</span>
                </td>
              ))}
            </tr>
            {/* Buy Row */}
            <tr className="bg-[#FCFAF5]">
              <td className="py-4 px-6"></td>
              {booksData.map((book) => (
                <td key={book.id} className="py-4 px-4 text-center">
                  <a
                    href={book.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#C8A951] hover:bg-[#D4B85E] text-[#1a1510] font-bold text-xs px-4 py-2 rounded-full transition-all hover:-translate-y-0.5 shadow-md"
                  >
                    Buy Now
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════════════════
   REVIEWS SECTION
   ═══════════════════════════════════════════════════════════════════ */
const ReviewsSection: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<string>('all');

  const allReviews = selectedBook === 'all'
    ? booksData.flatMap((b) => b.reviews.map((r) => ({ ...r, bookTitle: b.title, bookId: b.id })))
    : booksData
        .filter((b) => b.id === selectedBook)
        .flatMap((b) => b.reviews.map((r) => ({ ...r, bookTitle: b.title, bookId: b.id })));

  return (
    <section id="reviews" className="py-20 bg-[#FCFAF5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#C8A951]/10 rounded-full px-4 py-1.5 mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase">Reader Reviews</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#443E32] mb-3">
            What Readers Are <span className="text-[#C8A951]">Saying</span>
          </h2>
          <p className="text-[#443E32]/60 max-w-2xl mx-auto">
            Real reviews from pastors, small group leaders, and everyday believers who are putting these books into practice.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setSelectedBook('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedBook === 'all'
                ? 'bg-[#443E32] text-white shadow-md'
                : 'bg-white text-[#443E32]/60 hover:text-[#443E32] border border-[#443E32]/10'
            }`}
          >
            All Reviews ({booksData.reduce((sum, b) => sum + b.reviews.length, 0)})
          </button>
          {booksData.map((book) => (
            <button
              key={book.id}
              onClick={() => setSelectedBook(book.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedBook === book.id
                  ? 'bg-[#443E32] text-white shadow-md'
                  : 'bg-white text-[#443E32]/60 hover:text-[#443E32] border border-[#443E32]/10'
              }`}
            >
              {book.id === 'your-next-disciple' ? 'Your Next Disciple' : book.id === 'ynd-workbook' ? 'Workbook' : 'Why Salvation Matters'} ({book.reviews.length})
            </button>
          ))}
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allReviews.map((review, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-md border border-[#443E32]/5 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-full bg-[#C8A951]/15 flex items-center justify-center text-[#C8A951] font-bold text-sm">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-[#443E32] text-sm">{review.name}</p>
                      <p className="text-[#443E32]/40 text-xs">{review.date}</p>
                    </div>
                  </div>
                </div>
                {review.verified && (
                  <span className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
                    <CheckIcon className="w-3 h-3 text-green-600" />
                    Verified
                  </span>
                )}
              </div>
              <StarRating rating={review.rating} size={14} />
              <p className="text-[#443E32]/70 text-sm leading-relaxed mt-3">{review.text}</p>
              <p className="text-[#C8A951] text-xs font-medium mt-3 pt-3 border-t border-[#443E32]/5">
                Review for: {review.bookTitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   BUNDLE CTA SECTION
   ═══════════════════════════════════════════════════════════════════ */
const BundleCTA: React.FC = () => (
  <section id="bundle" className="py-20 bg-gradient-to-br from-[#1a1510] via-[#2a2318] to-[#1a1510]">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
      {/* Glow effect */}
      <div className="relative">
        <div className="absolute -inset-8 bg-[#C8A951]/5 rounded-3xl blur-2xl" />
        <div className="relative bg-[#2a2318] border border-[#C8A951]/20 rounded-2xl p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 bg-[#C8A951]/15 border border-[#C8A951]/30 rounded-full px-4 py-1.5 mb-6">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 12 20 22 4 22 4 12" />
              <rect x="2" y="7" width="20" height="5" />
              <line x1="12" y1="22" x2="12" y2="7" />
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
            </svg>
            <span className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase">Best Value</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-3">
            {bundleDiscount.title}
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8">
            {bundleDiscount.description}
          </p>

          {/* Book covers */}
          <div className="flex items-end justify-center gap-4 mb-8">
            {booksData.map((book, i) => (
              <img
                key={book.id}
                src={book.coverImage}
                alt={book.title}
                className={`rounded-lg shadow-xl ${i === 0 ? 'w-28 sm:w-32' : 'w-20 sm:w-24'}`}
              />
            ))}
          </div>

          {/* Pricing */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="text-white/40 line-through text-xl">{bundleDiscount.originalPrice}</span>
            <span className="text-[#C8A951] font-bold text-4xl">{bundleDiscount.bundlePrice}</span>
            <span className="bg-[#C8A951]/20 text-[#C8A951] text-sm font-bold px-3 py-1 rounded-full">
              Save {bundleDiscount.savings}
            </span>
          </div>

          <a
            href={bundleDiscount.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#C8A951] hover:bg-[#D4B85E] text-[#1a1510] font-bold text-lg px-10 py-4 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(200,169,81,0.3)] hover:shadow-[0_0_50px_rgba(200,169,81,0.5)] hover:-translate-y-1"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            Get the Complete Bundle
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>

          <p className="text-white/30 text-xs mt-4">
            Includes all three books. Available on Amazon.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* ═══════════════════════════════════════════════════════════════════
   FAQ SECTION (Books-specific)
   ═══════════════════════════════════════════════════════════════════ */
const BooksFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: 'Which book should I start with?',
      a: 'Start with "Your Next Disciple" — it lays the theological and practical foundation for everything else. The Workbook is designed to be used alongside or after the main book. "Why Salvation Matters" can be read at any time and is especially useful for sharing with non-believers.',
    },
    {
      q: 'Do I need to buy all three books?',
      a: 'Each book stands on its own, but they work best together. "Your Next Disciple" gives you the framework, the Workbook gives you the guided practice, and "Why Salvation Matters" equips you for evangelism. The bundle saves you money if you want all three.',
    },
    {
      q: 'Are these books available in digital format?',
      a: '"Your Next Disciple" and "Why Salvation Matters" are available in both Paperback and Kindle formats. The Workbook is currently available in Paperback only, since it\'s designed to be written in.',
    },
    {
      q: 'Can I use the Workbook without a discipler?',
      a: 'The Workbook is designed to be walked through with a discipler — someone a few steps ahead in their faith. While you can work through it alone, the relational element is what makes it truly transformative. If you don\'t have a discipler, ask your pastor or a mature believer in your church.',
    },
    {
      q: 'Are these books suitable for small groups?',
      a: 'Absolutely. Many churches use "Your Next Disciple" as a small group study. The Workbook works best in one-on-one discipleship relationships, but the main book and "Why Salvation Matters" are excellent for group discussion.',
    },
    {
      q: 'Do you offer bulk pricing for churches?',
      a: 'Yes! Contact Steve directly for bulk orders of 10+ copies. Churches and ministries receive special pricing. Use the contact form on the main page to inquire.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#443E32] mb-3">
            Frequently Asked <span className="text-[#C8A951]">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-[#FCFAF5] rounded-xl border border-[#443E32]/5 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-semibold text-[#443E32] text-sm pr-4">{faq.q}</span>
                <svg
                  width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className={`flex-shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4">
                  <p className="text-[#443E32]/70 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   FOOTER (Books Page)
   ═══════════════════════════════════════════════════════════════════ */
const BooksFooter: React.FC = () => (
  <footer className="bg-[#1a1510] text-white py-12">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#C8A951] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1510" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
          <span className="font-serif text-lg font-bold">SDTaylor</span>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <Link to="/" className="text-white/40 hover:text-[#C8A951] transition-colors">Home</Link>
          <a href="https://www.amazon.com/dp/B0GLPNH4WM" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-[#C8A951] transition-colors">Amazon</a>
          <Link to="/" className="text-white/40 hover:text-[#C8A951] transition-colors">Contact</Link>
        </div>

        <p className="text-white/30 text-sm">
          &copy; {new Date().getFullYear()} SDTaylor. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

/* ═══════════════════════════════════════════════════════════════════
   MAIN BOOKS PAGE
   ═══════════════════════════════════════════════════════════════════ */
const BooksPage: React.FC = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FCFAF5] font-sans text-[#443E32] antialiased">
      <BooksPageNav />
      <BooksHero />
      <JourneyPath />

      {/* All Books Section */}
      <section id="all-books" className="py-20 bg-[#FCFAF5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-[#C8A951]/10 rounded-full px-4 py-1.5 mb-4">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
              <span className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase">The Complete Library</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#443E32] mb-4">
              Every Book in <span className="text-[#C8A951]">Detail</span>
            </h2>
            <p className="text-[#443E32]/60 text-lg max-w-2xl mx-auto">
              Explore each book's contents, read reviews, and find the right starting point for your discipleship journey.
            </p>
          </div>

          <div className="space-y-10">
            {booksData.map((book, index) => (
              <BookDetailCard key={book.id} book={book} reversed={index % 2 !== 0} />
            ))}
          </div>
        </div>
      </section>

      <ComparisonTable />
      <ReviewsSection />
      <BundleCTA />
      <BooksFAQ />
      <BooksFooter />
    </div>
  );
};

export default BooksPage;
