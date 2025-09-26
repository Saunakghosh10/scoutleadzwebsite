'use client';

import { useState } from 'react';
import Image from 'next/image';

interface AvatarProps {
  src?: string;
  alt: string;
  initial: string;
  size?: number;
}

export default function Avatar({ src, alt, initial, size = 40 }: AvatarProps) {
  const [error, setError] = useState(false);
  
  // Generate a fallback avatar with the initial
  const fallbackSrc = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'%3E%3Crect width='100%25' height='100%25' fill='%23f9a8d4'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='${size/2}' fill='%23ffffff'%3E${initial}%3C/text%3E%3C/svg%3E`;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <Image
        src={error || !src ? fallbackSrc : src}
        alt={alt}
        width={size}
        height={size}
        className="rounded-full object-cover"
        onError={() => setError(true)}
      />
    </div>
  );
}