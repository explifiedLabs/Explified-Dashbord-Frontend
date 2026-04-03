import React from 'react';
import { Star, Rocket, SlidersHorizontal, Download } from 'lucide-react';

import { BRAND_DARK, BRAND_MID, BRAND_TINT_4 } from '../theme/brandColors';
import { FLAG_DARK } from '../theme/sectionThemes';
import { flagshipApps } from '../utils/flagshipData';

export default function Flagship() {
  return (
    <div className="space-y-5">
      <div className="sticky top-3 z-20 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-sm" style={{ backgroundColor: FLAG_DARK }}>
            <Rocket size={20} />
          </div>
          <div>
            <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">Flagship Command</h1>
            <p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Data up to date</p>
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition">
            <SlidersHorizontal size={13} />Filter
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition">
            <Download size={13} />Export
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px] sm:p-5" style={{ borderLeftColor: `${FLAG_DARK}33` }}>
        <table className="w-full min-w-[520px] border-collapse">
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
                  <span className="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm" style={{ backgroundColor: FLAG_DARK }}>
                    {app.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 flex flex-col gap-4 border-t border-[#e8eaf2] pt-4 dark:border-dark-border sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-4 sm:gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-medium text-[#c0c5d9] dark:text-dark-muted uppercase">Global Reach</span>
              <span className="text-[14px] font-bold text-[#1a1d23] dark:text-dark-text">1.2M+</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-medium text-[#c0c5d9] dark:text-dark-muted uppercase">Uptime Ratio</span>
              <span className="text-[14px] font-bold text-[#1a1d23] dark:text-dark-text">99.98%</span>
            </div>
          </div>
          <button className="text-[11px] font-bold text-[#3730A3] hover:underline">Download Report</button>
        </div>
      </div>
    </div>
  );
}
