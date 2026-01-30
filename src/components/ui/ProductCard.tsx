import React from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  originalPrice?: number;
  isNew?: boolean;
  isSale?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  price,
  image,
  originalPrice,
  isNew,
  isSale,
}) => {
  return (
    <Link to={`/product/${id}`} className="group block space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-charcoal-5">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <button className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white transition-colors">
          <Heart className="w-5 h-5 text-charcoal-100" />
        </button>
        
        {(isNew || isSale) && (
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {isNew && (
              <span className="px-2 py-1 text-xs font-semibold bg-white text-charcoal-100 rounded">
                NEW
              </span>
            )}
            {isSale && (
              <span className="px-2 py-1 text-xs font-semibold bg-rust-100 text-white rounded">
                SALE
              </span>
            )}
          </div>
        )}
      </div>
      
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-charcoal-100 line-clamp-2">{title}</h3>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-charcoal-100">${price.toFixed(2)}</span>
          {originalPrice && (
            <span className="text-sm text-charcoal-20 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};
