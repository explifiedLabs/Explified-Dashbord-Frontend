import React from 'react';
import { BRAND_DARK, BRAND_MID, BRAND_TINT_2 } from '../../theme/brandColors';

export default function LineChart({ height = 180 }) {
  return (
    <svg 
      viewBox="0 0 600 180" 
      width="100%" 
      height={height} 
      preserveAspectRatio="xMidYMid meet" 
      className="block"
    >
      <defs>
        <linearGradient id="line-brand-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={BRAND_DARK} stopOpacity="0.28" />
          <stop offset="100%" stopColor={BRAND_DARK} stopOpacity="0" />
        </linearGradient>
      </defs>

      <line x1="40" y1="30" x2="580" y2="30" stroke="#f0f2f5" strokeWidth="1" />
      <line x1="40" y1="70" x2="580" y2="70" stroke="#f0f2f5" strokeWidth="1" />
      <line x1="40" y1="110" x2="580" y2="110" stroke="#f0f2f5" strokeWidth="1" />
      <line x1="40" y1="150" x2="580" y2="150" stroke="#f0f2f5" strokeWidth="1" />

      <path
        d="M 60,120 L 140,100 L 220,110 L 300,80 L 380,90 L 460,60 L 540,70"
        stroke={BRAND_DARK}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 60,120 L 140,100 L 220,110 L 300,80 L 380,90 L 460,60 L 540,70 L 540,150 L 60,150 Z"
        fill="url(#line-brand-fill)"
      />

      <path
        d="M 60,100 L 140,90 L 220,95 L 300,70 L 380,75 L 460,50 L 540,55"
        stroke={BRAND_MID}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M 60,130 L 140,120 L 220,125 L 300,100 L 380,110 L 460,85 L 540,90"
        stroke={BRAND_TINT_2}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <text x="60" y="168" textAnchor="middle" fill="#8a8fa8" fontSize="10">Mon</text>
      <text x="140" y="168" textAnchor="middle" fill="#8a8fa8" fontSize="10">Tue</text>
      <text x="220" y="168" textAnchor="middle" fill="#8a8fa8" fontSize="10">Wed</text>
      <text x="300" y="168" textAnchor="middle" fill="#8a8fa8" fontSize="10">Thu</text>
      <text x="380" y="168" textAnchor="middle" fill="#8a8fa8" fontSize="10">Fri</text>
      <text x="460" y="168" textAnchor="middle" fill="#8a8fa8" fontSize="10">Sat</text>
      <text x="540" y="168" textAnchor="middle" fill="#8a8fa8" fontSize="10">Sun</text>
    </svg>
  );
}
