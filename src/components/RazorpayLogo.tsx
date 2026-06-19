'use client';

import React from 'react';

interface RazorpayLogoProps {
  className?: string;
  fill?: string;
}

export const RazorpayLogo: React.FC<RazorpayLogoProps> = ({ 
  className = 'w-6 h-6', 
  fill = 'currentColor' 
}) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill={fill} 
      xmlns="http://www.w3.org/2000/svg"
      role="img"
    >
      <title>Razorpay</title>
      <path d="M22.436 0l-11.91 7.773-1.174 4.276 6.625-4.297L11.65 24h4.391l6.395-24zM14.26 10.098L3.389 17.166 1.564 24h9.008l3.688-13.902Z" />
    </svg>
  );
};
