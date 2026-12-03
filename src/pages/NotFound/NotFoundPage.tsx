import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-[#F7F6F2] min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-md text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#7E8C7B] mb-3">
          404 &middot; Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#252D29] mb-4">
          Lost in Time
        </h1>
        <p className="text-sm text-[#737A75] leading-relaxed mb-8">
          The page you are looking for may have been moved or does not exist. Return to our store to continue exploring.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-6 py-3.5"
          >
            Return Home <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 border border-[#252D29] text-[#252D29] text-xs uppercase tracking-[0.16em] px-6 py-3.5"
          >
            Browse Collections
          </Link>
        </div>
      </div>
    </div>
  );
};
