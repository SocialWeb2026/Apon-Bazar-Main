import { useState } from 'react';
import { Package } from 'lucide-react';
import { Product } from '../data/products';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.svgVariant === 'cane-tray') {
    return (
      <div
        className={`relative flex items-center justify-center bg-[#EFECE6] overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full"
          role="img"
          aria-label={product.name}
        >
          <defs>
            <radialGradient id="caneSurface" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#F5F2EB" />
              <stop offset="100%" stopColor="#E6E1D6" />
            </radialGradient>
            <linearGradient id="rimWood" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6E472B" />
              <stop offset="50%" stopColor="#8B5E3C" />
              <stop offset="100%" stopColor="#56351E" />
            </linearGradient>
            <pattern id="caneWeave" width="16" height="16" patternUnits="userSpaceOnUse">
              <rect width="16" height="16" fill="#D9C39E" />
              <rect x="0" y="0" width="8" height="8" fill="#C7AD82" />
              <rect x="8" y="8" width="8" height="8" fill="#C7AD82" />
              <line x1="0" y1="8" x2="16" y2="8" stroke="#B6996A" strokeWidth="0.7" />
              <line x1="8" y1="0" x2="8" y2="16" stroke="#B6996A" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#caneSurface)" />
          {/* Soft studio shadow */}
          <ellipse cx="204" cy="176" rx="126" ry="74" fill="#18181B" opacity="0.09" />
          {/* Outer mahogany rim */}
          <ellipse cx="200" cy="154" rx="124" ry="76" fill="url(#rimWood)" />
          <ellipse cx="200" cy="148" rx="120" ry="71" fill="#A07049" />
          {/* Woven cane bed */}
          <ellipse cx="200" cy="150" rx="108" ry="62" fill="url(#caneWeave)" />
          {/* Inner rim shadow */}
          <ellipse
            cx="200"
            cy="150"
            rx="108"
            ry="62"
            fill="none"
            stroke="#5C3B22"
            strokeWidth="3"
            opacity="0.45"
          />
          {/* Subtle geometric diamond inlay motif */}
          <polygon
            points="200,116 244,150 200,184 156,150"
            fill="none"
            stroke="#6E472B"
            strokeWidth="2.5"
            opacity="0.65"
          />
          <polygon
            points="200,128 228,150 200,172 172,150"
            fill="none"
            stroke="#1B4332"
            strokeWidth="1.5"
            opacity="0.55"
          />
          {/* Brass side handles */}
          <path
            d="M 76 146 C 64 142, 64 158, 76 154"
            fill="none"
            stroke="#8B6F3D"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 324 146 C 336 142, 336 158, 324 154"
            fill="none"
            stroke="#8B6F3D"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  if (product.image && !imgFailed) {
    return (
      <div className={`relative bg-[#EFECE6] overflow-hidden ${className}`}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 bg-[#EFECE6] text-[#64615B] p-6 text-center ${className}`}
    >
      <Package className="w-7 h-7 stroke-[1.5]" />
      <span className="text-xs font-medium">{product.name}</span>
    </div>
  );
}
