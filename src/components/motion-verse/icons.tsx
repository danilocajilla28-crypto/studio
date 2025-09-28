import React from 'react';

export const AppleIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M17.5,2.05C17.5,2.05,17.5,2.05,17.5,2.05C16.5,1.55,15.2,1,14,1c-1.5,0-2.8,0.55-3.8,1.35C9.25,1.55,8,1,6.5,1 C4.5,1,2.5,2.05,2.5,4.5S4,8.5,6,8.5c1.45,0,2.5-0.8,3.5-1.5c1,0.7,2.05,1.5,3.5,1.5c2,0,3.5-4,3.5-6.5 C16.5,2.05,17.5,2.05,17.5,2.05z" />
    <path d="M12 10.15c-2.85 0-5.35 1.8-5.35 4.8 0 2.95 2.25 5.7 5.35 5.7 3.1 0 5.35-2.75 5.35-5.7 0-3-2.5-4.8-5.35-4.8z"/>
  </svg>
);

export const LeafIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M17 8C8 10 5.5 16.5 5.5 16.5S9 13 17 11V8z" />
    <path d="M17 8c0-4.42-3.58-8-8-8S1 3.58 1 8c0 2.42 1.08 4.59 2.75 6.03C5.53 15.61 8.61 17 12 17s6.47-1.39 8.25-2.97C21.92 12.59 23 10.42 23 8c0-4.42-3.58-8-8-8-1.58 0-3.04.46-4.25 1.25S5.23 3.16 5.5 3.5C6.41 5.15 8.5 7 11 7h6z" />
  </svg>
);
