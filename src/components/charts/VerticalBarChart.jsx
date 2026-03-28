import React from 'react';
import { BRAND_DARK, BRAND_MID, BRAND_TINT_1 } from '../../theme/brandColors';

export default function VerticalBarChart({ height = 130, highlightDay = 'Tue', highlightValue = '1,847' }) {
  return (
    <svg 
      viewBox="0 0 300 130" 
      width="100%" 
      height={height} 
      preserveAspectRatio="xMidYMid meet" 
      className="block"
    >
      <defs>
        <linearGradient id="vert-brand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={BRAND_MID} />
          <stop offset="100%" stopColor={BRAND_DARK} />
        </linearGradient>
      </defs>
      
      <rect x="15" y="95" width="28" height="20" rx="4" fill={`${BRAND_TINT_1}50`} />
      <text x="29" y="122" textAnchor="middle" fill="#b0b5c9" fontSize="9">Sun</text>
      
      <rect x="53" y="70" width="28" height="45" rx="4" fill={`${BRAND_TINT_1}50`} />
      <text x="67" y="122" textAnchor="middle" fill="#b0b5c9" fontSize="9">Mon</text>
      
      <rect x="91" y="25" width="28" height="90" rx="4" fill="url(#vert-brand)" />
      <text x="105" y="122" textAnchor="middle" fill={BRAND_DARK} fontSize="9" fontWeight="700">{highlightDay}</text>
      <text x="105" y="18" textAnchor="middle" fill="#1a1d23" fontSize="9" fontWeight="700">{highlightValue}</text>
      
      <rect x="129" y="55" width="28" height="60" rx="4" fill={`${BRAND_TINT_1}50`} />
      <text x="143" y="122" textAnchor="middle" fill="#b0b5c9" fontSize="9">Wed</text>
      
      <rect x="167" y="65" width="28" height="50" rx="4" fill={`${BRAND_TINT_1}50`} />
      <text x="181" y="122" textAnchor="middle" fill="#b0b5c9" fontSize="9">Thu</text>
      
      <rect x="205" y="80" width="28" height="35" rx="4" fill={`${BRAND_TINT_1}50`} />
      <text x="219" y="122" textAnchor="middle" fill="#b0b5c9" fontSize="9">Fri</text>
      
      <rect x="243" y="75" width="28" height="40" rx="4" fill={`${BRAND_TINT_1}50`} />
      <text x="257" y="122" textAnchor="middle" fill="#b0b5c9" fontSize="9">Sat</text>
    </svg>
  );
}
