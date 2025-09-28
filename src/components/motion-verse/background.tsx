"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Background = ({ currentSlide }: { currentSlide: number }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const appleTreeImage = PlaceHolderImages.find(img => img.id === 'apple-tree-silhouette');
  const nebulaImage = PlaceHolderImages.find(img => img.id === 'nebula');

  const parallaxStyle = (factor: number, slideFactor: number) => {
    const slideOffset = -currentSlide * slideFactor;
    return {
      transform: `translate(calc(${slideOffset}px + ${mousePosition.x / -factor}px), ${mousePosition.y / -factor}px)`,
      transition: 'transform 0.7s ease-in-out',
    };
  };

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-background">
      {nebulaImage && (
        <div
            className="absolute inset-[-20%] w-[140%] h-[140%] opacity-50"
            style={parallaxStyle(50, 100)} 
        >
            <Image
                src={nebulaImage.imageUrl}
                alt={nebulaImage.description}
                fill
                className="object-cover"
                priority
            />
        </div>
      )}

      {appleTreeImage && (
        <div
          className="absolute bottom-0 left-[-10%] w-[120%] h-full"
          style={parallaxStyle(20, 200)}
        >
          <Image
            src={appleTreeImage.imageUrl}
            alt={appleTreeImage.description}
            data-ai-hint={appleTreeImage.imageHint}
            fill
            className="object-contain object-bottom opacity-80"
            priority
          />
        </div>
      )}
    </div>
  );
};

export default Background;
