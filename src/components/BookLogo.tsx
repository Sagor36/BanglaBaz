import React, { useState } from 'react';

interface BookLogoProps {
  className?: string;
}

export const BookLogo: React.FC<BookLogoProps> = ({ className = '' }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <span className={`inline-flex items-center whitespace-nowrap shrink-0 ${className}`}>
      {!imgError ? (
        <img
          src="/assets/aistudio/media_1795877204540_b3e3522b-removebg-preview_45cb7e59.png"
          alt="BanglaBaz — বাংলাবাজ"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-10 sm:h-11 w-auto object-contain block"
        />
      ) : (
        <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
          BanglaBaz
        </span>
      )}
    </span>
  );
};
