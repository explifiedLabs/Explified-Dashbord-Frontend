import React, { useState } from 'react';
import { LayoutDashboard } from 'lucide-react';
import { BRAND_DARK } from '../theme/brandColors';

/**
 * Company mark for the main dashboard. Drop `public/company-logo.png` (square, transparent)
 * to replace the fallback icon + teal gradient.
 */
export default function CompanyLogo({ className = 'h-10 w-10', iconClassName = 'h-5 w-5' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${className}`}
        style={{ backgroundColor: BRAND_DARK }}
        title="Explified"
      >
        <LayoutDashboard className={iconClassName} />
      </div>
    );
  }

  return (
    <img
      src="/company-logo.png"
      alt="Explified"
      className={`shrink-0 rounded-xl object-contain ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
