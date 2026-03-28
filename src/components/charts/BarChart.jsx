import React from 'react';
import { BRAND_DARK, BRAND_TINT_2, BRAND_TINT_4 } from '../../theme/brandColors';

export default function BarChart({ data = [], height = 200, showLegend = true, legendItems = [] }) {
  return (
    <div className="flex flex-col">
      <svg 
        viewBox="0 0 500 200" 
        width="100%" 
        height={height} 
        preserveAspectRatio="xMidYMid meet" 
        className="block"
      >
        <defs>
          <linearGradient id="bar-brand-soft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={BRAND_TINT_2} />
            <stop offset="100%" stopColor={BRAND_TINT_4} />
          </linearGradient>
        </defs>

        <line x1="40" y1="30" x2="480" y2="30" stroke="#f0f2f5" strokeWidth="1" />
        <line x1="40" y1="70" x2="480" y2="70" stroke="#f0f2f5" strokeWidth="1" />
        <line x1="40" y1="110" x2="480" y2="110" stroke="#f0f2f5" strokeWidth="1" />
        <line x1="40" y1="150" x2="480" y2="150" stroke="#f0f2f5" strokeWidth="1" />

        <rect x="55" y="90" width="18" height="80" rx="4" fill="url(#bar-brand-soft)" />
        <rect x="76" y="110" width="18" height="60" rx="4" fill={BRAND_DARK} />
        <text x="74" y="185" textAnchor="middle" fill="#8a8fa8" fontSize="11">Mon</text>

        <rect x="120" y="60" width="18" height="110" rx="4" fill="url(#bar-brand-soft)" />
        <rect x="141" y="80" width="18" height="90" rx="4" fill={BRAND_DARK} />
        <text x="139" y="185" textAnchor="middle" fill="#8a8fa8" fontSize="11">Tue</text>

        <rect x="185" y="50" width="18" height="120" rx="4" fill="url(#bar-brand-soft)" />
        <rect x="206" y="70" width="18" height="100" rx="4" fill={BRAND_DARK} />
        <text x="204" y="185" textAnchor="middle" fill="#8a8fa8" fontSize="11">Wed</text>

        <rect x="250" y="75" width="18" height="95" rx="4" fill="url(#bar-brand-soft)" />
        <rect x="271" y="95" width="18" height="75" rx="4" fill={BRAND_DARK} />
        <text x="269" y="185" textAnchor="middle" fill="#8a8fa8" fontSize="11">Thu</text>

        <rect x="315" y="40" width="18" height="130" rx="4" fill="url(#bar-brand-soft)" />
        <rect x="336" y="55" width="18" height="115" rx="4" fill={BRAND_DARK} />
        <text x="334" y="185" textAnchor="middle" fill="#8a8fa8" fontSize="11">Fri</text>

        <rect x="380" y="100" width="18" height="70" rx="4" fill="url(#bar-brand-soft)" />
        <rect x="401" y="120" width="18" height="50" rx="4" fill={BRAND_DARK} />
        <text x="399" y="185" textAnchor="middle" fill="#8a8fa8" fontSize="11">Sat</text>

        <rect x="445" y="115" width="18" height="55" rx="4" fill="url(#bar-brand-soft)" />
        <rect x="466" y="130" width="18" height="40" rx="4" fill={BRAND_DARK} />
        <text x="464" y="185" textAnchor="middle" fill="#8a8fa8" fontSize="11">Sun</text>
      </svg>

      {showLegend && legendItems.length > 0 && (
        <div className="mt-2 flex items-center justify-center gap-4 text-[11px] text-[#8a8fa8]">
          {legendItems.map((item, index) => (
            <span key={index} className="flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-sm ${item.color}`} />
              {item.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
