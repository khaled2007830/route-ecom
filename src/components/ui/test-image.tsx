"use client";
import { useState } from 'react';
import Image from 'next/image';

interface TestImageProps {
  src: string;
  alt: string;
}

export default function TestImage({ src, alt }: TestImageProps) {
  const [imageStatus, setImageStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  const handleLoad = () => {
    console.log('✅ Image loaded successfully:', src);
    setImageStatus('loaded');
  };

  const handleError = () => {
    console.log('❌ Image failed to load:', src);
    setImageStatus('error');
  };

  return (
    <div className="relative">
      <Image
        src={src}
        alt={alt}
        width={300}
        height={300}
        onLoad={handleLoad}
        onError={handleError}
        className="object-cover"
      />
      <div className="absolute top-2 right-2 bg-black text-white text-xs px-2 py-1 rounded">
        {imageStatus}
      </div>
      <div className="absolute bottom-2 left-2 bg-black text-white text-xs px-2 py-1 rounded max-w-[280px] break-all">
        {src}
      </div>
    </div>
  );
}
