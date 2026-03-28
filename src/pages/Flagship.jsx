import React from 'react';
import { Star, Rocket, SlidersHorizontal, Download } from 'lucide-react';

import { BRAND_DARK, BRAND_MID, BRAND_TINT_4 } from '../theme/brandColors';
import { flagshipApps } from '../utils/flagshipData';

export default function Flagship() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/40 bg-white/60 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] backdrop-blur-md dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg text-white" style={{ backgroundColor: BRAND_DARK }}>
            <Rocket size={20} />
          </div>
          <div>
            <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">Flagship Command</h1>
            <p className="text-[11px] font-medium" style={{ color: BRAND_MID }}>Data up to date</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border transition">
            <SlidersHorizontal size={13} />Filter
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border transition">
            <Download size={13} />Export
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card p-4">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#e8eaf2] dark:border-dark-border">
              <th className="py-2 text-left text-xs font-semibold text-[#b0b5c9] dark:text-dark-muted">PRODUCT</th>
              <th className="py-2 text-left text-xs font-semibold text-[#b0b5c9] dark:text-dark-muted">CATEGORY</th>
              <th className="py-2 text-left text-xs font-semibold text-[#b0b5c9] dark:text-dark-muted">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {flagshipApps.map((app) => (
              <tr key={app.id} className="border-b border-[#e8eaf2] dark:border-dark-border">
                <td className="py-3 text-sm font-semibold text-[#1a1d23] dark:text-dark-text">{app.name}</td>
                <td className="py-3 text-sm text-[#8a8fa8] dark:text-dark-muted">{app.category}</td>
                <td className="py-3">
                  <span className="rounded-full px-2 py-1 text-[10px] font-bold text-white" style={{ backgroundColor: BRAND_TINT_4 }}>
                    {app.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}