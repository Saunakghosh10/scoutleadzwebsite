'use client';

import { useState } from 'react';
import Image from 'next/image';

interface AvatarProps {
  src: string;
  alt: string;
  initial: string;
  bgColor: string;
  textColor: string;
}

export default function Avatar({ src, alt, initial, bgColor, textColor }: AvatarProps) {
  const [error, setError] = useState(false);

  const fallbackSvg = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect width='100%25' height='100%25' fill='${bgColor}'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='20' fill='${textColor}'%3E${initial}%3C/text%3E%3C/svg%3E`;

  return (
    <>
      {!error ? (
        <Image 
          src={src} 
          alt={alt} 
          width={48} 
          height={48}
          className="object-cover"
          onError={() => setError(true)}
        />
      ) : (
        <Image 
          src={fallbackSvg} 
          alt={alt} 
          width={48} 
          height={48}
          className="object-cover"
        />
      )}
    </>
  );
} 