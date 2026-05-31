import React from "react";

export function GeometricDivider() {
  return (
    <div className="w-full flex items-center justify-center py-12 opacity-50">
      <svg width="200" height="20" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 10H80M120 10H200" stroke="currentColor" strokeWidth="1" />
        <rect x="90" y="5" width="10" height="10" transform="rotate(45 90 5)" stroke="currentColor" strokeWidth="1" fill="none" />
        <rect x="110" y="5" width="10" height="10" transform="rotate(45 110 5)" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="100" cy="10" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

export function BackgroundPattern() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.03]">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            <circle cx="20" cy="20" r="1" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
}
