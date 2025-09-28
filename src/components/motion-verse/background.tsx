"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Background = () => {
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

  const parallaxStyle = (factor: number) => ({
    transform: `translate(${mousePosition.x / -factor}px, ${mousePosition.y / -factor}px)`,
    transition: 'transform 0.2s ease-out',
  });

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#0c0a18] to-background">
      <div 
        className="absolute inset-0 opacity-50"
        style={{ 
            backgroundImage: 'url(/stars.svg)',
            backgroundSize: 'cover',
            ...parallaxStyle(50) 
        }} 
      />
      <div 
        className="absolute inset-0 opacity-20"
        style={{ 
            backgroundImage: 'url(/twinkling.svg)',
            backgroundSize: 'cover',
            animation: 'move-twink-back 200s linear infinite',
            ...parallaxStyle(30)
        }}
      />
      {appleTreeImage && (
        <div
          className="absolute bottom-0 left-0 w-full h-full"
          style={parallaxStyle(20)}
        >
          <Image
            src={appleTreeImage.imageUrl}
            alt={appleTreeImage.description}
            data-ai-hint={appleTreeImage.imageHint}
            fill
            className="object-cover object-bottom opacity-20"
          />
        </div>
      )}
      <style jsx>{`
        @keyframes move-twink-back {
            from {background-position:0 0;}
            to {background-position:-10000px 5000px;}
        }
      `}</style>
    </div>
  );
};

export default Background;
