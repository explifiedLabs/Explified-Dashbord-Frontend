import React from 'react';
import { BarChart3, TrendingUp, TrendingDown } from 'lucide-react';
import { BRAND_DARK, DELTA_NEGATIVE } from '../../theme/brandColors';
import { VTRACK_DARK, VTRACK_MID } from '../../theme/sectionThemes';
import { getStatusColor, getProgressColor } from '../../utils/vtrackerData';

const metricCard = 'rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]';

export default function TrackerList({ trackers }) {
  return (
    <div className={`${metricCard}`} style={{ borderLeftColor: `${VTRACK_DARK}33` }}>
      <div className="mb-4 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">
          <BarChart3 size={13} className="text-[#8a8fa8] dark:text-dark-muted" />
          Active Trackers
        </div>
        <button type="button" className="text-[11.5px] font-semibold" style={{ color: VTRACK_MID }}>
          + Add Tracker
        </button>
      </div>

      <div className="space-y-4">
        {trackers.map((tracker, index) => {
          const statusStyle = getStatusColor(tracker.status);
          const isStyleObj = typeof statusStyle === 'object';
          
          return (
            <div key={index} className="rounded-lg border border-[#e8eaf2] dark:border-dark-border p-4 transition hover:border-[#d0d5e3] dark:hover:border-dark-muted bg-white dark:bg-dark-bg">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">{tracker.name}</h3>
                <div className="flex items-center gap-2">
                  {tracker.trend === 'up' ? (
                    <TrendingUp size={14} style={{ color: VTRACK_MID }} />
                  ) : (
                    <TrendingDown size={14} style={{ color: DELTA_NEGATIVE }} />
                  )}
                  <span 
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${isStyleObj ? '' : statusStyle}`}
                    style={isStyleObj ? statusStyle : {}}
                  >
                    {tracker.status}
                  </span>
                </div>
              </div>
              
              <div className="mb-2 flex flex-col gap-1 text-[11px] text-[#8a8fa8] dark:text-dark-muted sm:flex-row sm:items-center sm:justify-between">
                <span>Progress: {tracker.progress}%</span>
                <span>Target: {tracker.target} | Current: {tracker.current}</span>
              </div>
              
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#f1f3f8] dark:bg-dark-border">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${tracker.progress}%`, backgroundColor: getProgressColor(tracker.progress) }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
