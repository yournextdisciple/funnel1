import React, { useState } from 'react';

interface BookCardProps {
  title: string;
  subtitle?: string;
  coverImage: string;
  amazonLink: string;
  description: string;
  quote?: string;
  features?: string[];
  featured?: boolean;
}

const BookCard: React.FC<BookCardProps> = ({
  title,
  subtitle,
  coverImage,
  amazonLink,
  description,
  quote,
  features,
  featured = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className={`group relative bg-white rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl ${
        featured
          ? 'ring-2 ring-[#C8A951] shadow-xl'
          : 'shadow-lg hover:-translate-y-2'
      }`}
    >
      {/* Featured badge */}
      {featured && (
        <div className="absolute top-4 right-4 z-10 bg-[#C8A951] text-[#1a1510] text-xs font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-wider">
          Flagship
        </div>
      )}

      <div className="flex flex-col lg:flex-row">
        {/* Book Cover */}
        <div className="relative lg:w-[280px] flex-shrink-0 bg-gradient-to-br from-[#f5f0e8] to-[#ebe4d6] p-8 flex items-center justify-center">
          <div className="relative">
            {!imageLoaded && (
              <div className="w-44 h-64 bg-[#443E32]/10 rounded-lg animate-pulse" />
            )}
            <img
              src={coverImage}
              alt={title}
              className={`w-44 rounded-lg shadow-xl transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl ${
                imageLoaded ? 'opacity-100' : 'opacity-0 absolute'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 lg:p-8 flex flex-col">
          {/* Quote */}
          {quote && (
            <blockquote className="text-[#443E32]/70 italic text-sm border-l-3 border-[#C8A951] pl-4 mb-4 leading-relaxed" style={{ borderLeftWidth: '3px' }}>
              "{quote}"
            </blockquote>
          )}

          <h3 className="font-serif text-xl lg:text-2xl font-bold text-[#443E32] mb-2 leading-tight">
            {title}
          </h3>

          {subtitle && (
            <p className="text-[#443E32]/60 text-sm font-medium mb-3 uppercase tracking-wider">
              {subtitle}
            </p>
          )}

          <p className={`text-[#443E32]/70 leading-relaxed mb-4 ${expanded ? '' : 'line-clamp-4'}`}>
            {description}
          </p>

          {description.length > 200 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-[#C8A951] hover:text-[#B8993F] text-sm font-medium mb-4 inline-flex items-center gap-1 transition-colors"
            >
              {expanded ? 'Read Less' : 'Read More'}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          )}

          {/* Features */}
          {features && features.length > 0 && (
            <ul className="space-y-2 mb-6">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-[#443E32]/70">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C8A951"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="flex-shrink-0 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          )}

          {/* CTA */}
          <div className="mt-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-[#443E32]/10">
            <a
              href={amazonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#443E32] hover:bg-[#2a2518] text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 text-sm"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              Buy on Amazon
            </a>
            <a
              href={amazonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#443E32]/20 hover:border-[#443E32]/40 text-[#443E32] font-medium px-6 py-3 rounded-full transition-all duration-200 text-sm"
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

export default BookCard;
