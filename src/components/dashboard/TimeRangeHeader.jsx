import React from 'react';
import { SlidersHorizontal, Download } from 'lucide-react';
import { BRAND_DARK, BRAND_TINT_3 } from '../../theme/brandColors';

export default function TimeRangeHeader({ title, timeRange, onTimeRangeChange }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-2">
      <h1 className="text-[20px] font-bold text-[#1a1d23] dark:text-dark-text">{title}</h1>
      <div className="flex items-center gap-2">
        <div className="flex rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card p-0.5">
          <button
            type="button"
            onClick={() => onTimeRangeChange('7D')}
            className={`rounded-[5px] px-3 py-1.5 text-xs font-medium transition ${
              timeRange === '7D'
                ? 'text-white'
                : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
            }`}
            style={timeRange === '7D' ? { backgroundColor: BRAND_DARK } : {}}
          >
            7D
          </button>
          <button
            type="button"
            onClick={() => onTimeRangeChange('30D')}
            className={`rounded-[5px] px-3 py-1.5 text-xs font-medium transition ${
              timeRange === '30D'
                ? 'text-white'
                : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
            }`}
            style={timeRange === '30D' ? { backgroundColor: BRAND_TINT_3 } : {}}
          >
            30D
          </button>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border transition"
        >
          <SlidersHorizontal size={13} />
          Filter
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border transition"
        >
          <Download size={13} />
          Export
        </button>
      </div>
    </div>
  );
}
