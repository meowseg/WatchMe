import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-[#F7F6F2] min-h-[70vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7E8C7B] mb-2">
            Saved Timepieces
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#252D29]">Wishlist</h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E5E3DC] p-12 sm:p-16 text-center max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-full bg-[#E7ECE6] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-5 h-5 text-[#7E8C7B]" />
            </div>
            <h2 className="font-serif text-2xl text-[#252D29] mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-sm text-[#737A75] mb-7">
              Save your favourite timepieces while exploring our collections to compare or revisit later.
            </p>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 bg-[#252D29] text-white text-xs uppercase tracking-[0.16em] px-7 py-3.5 hover:bg-[#38433d] transition-colors"
            >
              Explore Collections <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
