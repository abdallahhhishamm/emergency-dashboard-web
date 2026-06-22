import React from "react";

// 🚗💥 Accident - Two cars colliding head on
export const CarCrashIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {/* Left car */}
    <path d="M2 14h7v-2.5L7.5 8H4L2 11.5V14z" fill="currentColor" stroke="none" opacity="0.9"/>
    <circle cx="3.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="7.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/>
    {/* Right car (mirrored) */}
    <path d="M22 14h-7v-2.5L16.5 8H20l2 3.5V14z" fill="currentColor" stroke="none" opacity="0.9"/>
    <circle cx="20.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/>
    <circle cx="16.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/>
    {/* Crash sparks center */}
    <line x1="12" y1="7" x2="12" y2="11" strokeWidth="2"/>
    <line x1="10" y1="9" x2="14" y2="9" strokeWidth="2"/>
    <line x1="10.5" y1="7.5" x2="13.5" y2="11.5" strokeWidth="1.5"/>
    <line x1="13.5" y1="7.5" x2="10.5" y2="11.5" strokeWidth="1.5"/>
  </svg>
);

// 🔥 Fire - Solid flame
export const SolidFireIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C12 2 7 7 7 12.5C7 15.5 9.2 18 12 18C14.8 18 17 15.5 17 12.5C17 10.5 16 9 15 8C15 9.5 14 10.5 13 11C14 9.5 12 5 12 2Z"/>
    <path d="M12 22C9 22 6 19.5 6 16C6 13 7.5 11 9 10C9 11.5 9.5 12.5 10.5 13C9.5 11.5 10 8 12 6C12 9 14 11 14 13.5C14 14.5 13.5 15.5 12.5 16C13.5 15 14 13.5 13 12.5C13 14 12.5 15.5 12 16C13.5 16 15 14.5 15 13C16 14 16.5 15 16.5 16.5C16.5 19.5 14.5 22 12 22Z"/>
  </svg>
);

// 🏥 Medical - First aid cross
export const MedicalBagIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm6 11h-3v3h-2v-3H8v-2h3v-3h2v3h3v2z"/>
  </svg>
);

// Legacy CarIcon (single car, kept for Fleet page)
export const CarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16C5.67 16 5 15.33 5 14.5S5.67 13 6.5 13 8 13.67 8 14.5 7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5S16.67 13 17.5 13s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
  </svg>
);
