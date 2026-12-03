import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const textColor = variant === 'light' ? 'text-[#F7F6F2]' : 'text-[#252D29]';
  const strokeColor = variant === 'light' ? '#F7F6F2' : '#252D29';
  const accentColor = '#C6A46A';
  const iconDim = size === 'sm' ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl sm:text-2xl';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${textColor}`}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconDim}
        aria-hidden="true"
      >
        <circle cx="18" cy="18" r="15.5" stroke={strokeColor} strokeWidth="1.5" />
        <circle cx="18" cy="18" r="12" stroke={accentColor} strokeWidth="1" />
        <line x1="18" y1="5.5" x2="18" y2="8.5" stroke={strokeColor} strokeWidth="1.5" />
        <line x1="18" y1="27.5" x2="18" y2="30.5" stroke={strokeColor} strokeWidth="1.5" />
        <line x1="5.5" y1="18" x2="8.5" y2="18" stroke={strokeColor} strokeWidth="1.5" />
        <line x1="27.5" y1="18" x2="30.5" y2="18" stroke={strokeColor} strokeWidth="1.5" />
        <path
          d="M18 18V10.5M18 18L23.5 21.5"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="1.75" fill={accentColor} />
      </svg>
      <span className={`font-sans font-semibold tracking-[0.22em] uppercase ${textSize}`}>
        WatchMe
      </span>
    </span>
  );
};
