import React from 'react';
import { CalendarDays, SlidersHorizontal, Download, Activity, TrendingUp, TrendingDown, Target, Zap, BarChart3, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  BRAND_DARK,
  BRAND_MID,
  DELTA_NEGATIVE,
  DELTA_NEGATIVE_BG,
  DELTA_POSITIVE,
  DELTA_POSITIVE_BG,
  GRADIENT_HERO,
} from '../theme/brandColors';
import { VTRACK_DARK, VTRACK_MID, VTRACK_LIGHT, VTRACK_SOFT } from '../theme/sectionThemes';

import { trackerStats, trackers } from '../utils/vtrackerData';
import TrackerList from '../components/vtracker/TrackerList';

const metricCard = 'overflow-hidden border-l-[6px] rounded-[12px] border border-[#e8eaf2] bg-white p-4 shadow-sm dark:border-dark-border dark:bg-dark-card';
const baseCard = 'overflow-hidden rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]';

export default function VTracker() {
  return (
    <div className="space-y-5">
      <div className="sticky top-3 z-20 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-sm" style={{ backgroundColor: VTRACK_DARK }}>
            <Target size={20} />
          </div>
          <div>
            <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">V Tracker</h1>
            <p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Track goals and KPIs</p>
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition">
            <CalendarDays size={13} />Q1 2026
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition">
            <SlidersHorizontal size={13} />Filter
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition">
            <Download size={13} />Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {trackerStats.map((stat) => (
          <div key={stat.title} className={metricCard} style={{ borderLeftColor: VTRACK_DARK }}>
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#1a1d23] dark:text-dark-text">
              <span className="inline-flex items-center gap-1.5">
                <stat.icon size={13} className="text-[#1a1d23] dark:text-dark-text" />
                {stat.title}
              </span>
            </div>
            <div className="text-[28px] font-bold leading-none tracking-[-0.7px] text-[#1a1d23] dark:text-dark-text">
              {stat.value}
              <span
                className={`ml-2 rounded-[5px] px-1.5 py-0.5 align-middle text-[11px] font-semibold ${
                  stat.positive ? 'dark:bg-green-500/20 dark:text-green-300' : 'dark:bg-red-500/20 dark:text-red-300'
                }`}
                style={
                  stat.positive
                    ? { backgroundColor: DELTA_POSITIVE_BG, color: DELTA_POSITIVE }
                    : { backgroundColor: DELTA_NEGATIVE_BG, color: DELTA_NEGATIVE }
                }
              >
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <TrackerList trackers={trackers} />

        <div className="space-y-4">
          <div className={baseCard} style={{ borderLeftColor: `${VTRACK_DARK}33` }}>
            <div className="mb-3 flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">
              <CheckCircle2 size={13} style={{ color: VTRACK_LIGHT }} />
              Summary
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-lg p-3" style={{ backgroundColor: `${VTRACK_DARK}10` }}>
                <span className="text-[12px] text-[#8a8fa8] dark:text-dark-muted">Exceeding Goals</span>
                <span className="text-[14px] font-bold" style={{ color: VTRACK_DARK }}>1</span>
              </div>
              <div className="flex items-center justify-between rounded-lg p-3" style={{ backgroundColor: `${VTRACK_MID}15` }}>
                <span className="text-[12px] text-[#8a8fa8] dark:text-dark-muted">On Track</span>
                <span className="text-[14px] font-bold" style={{ color: VTRACK_MID }}>3</span>
              </div>
              <div className="flex items-center justify-between rounded-lg p-3" style={{ backgroundColor: '#f0fdf4', color: '#166534' }}>
                <span className="text-[12px] text-[#8a8fa8] dark:text-dark-muted">At Risk</span>
                <span className="text-[14px] font-bold">1</span>
              </div>
              <div className="flex items-center justify-between rounded-lg p-3" style={{ backgroundColor: `${VTRACK_LIGHT}15`, color: VTRACK_LIGHT }}>
                <span className="text-[12px] text-[#8a8fa8] dark:text-dark-muted">Behind</span>
                <span className="text-[14px] font-bold">1</span>
              </div>
            </div>
            <div className="mt-4 border-t border-[#e8eaf2] pt-4 dark:border-dark-border">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-[#8a8fa8] dark:text-dark-muted font-medium">Network Latency</span>
                <span className="font-bold text-[#064E3B]">24ms</span>
              </div>
            </div>
          </div>

          <div className={baseCard} style={{ borderLeftColor: `${VTRACK_DARK}33` }}>
            <div className="mb-3 flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">
              <AlertCircle size={13} style={{ color: VTRACK_MID }} />
              Attention Needed
            </div>
            
            <div className="space-y-2">
              <div className="rounded-lg border border-[#d1fae5] dark:border-[#064e3b]/30 bg-[#f0fdf4] dark:bg-[#064e3b]/10 p-3">
                <p className="text-[12px] font-medium text-[#1a1d23] dark:text-dark-text">User Acquisition</p>
                <p className="text-[11px] text-[#8a8fa8] dark:text-dark-muted">38% behind target - needs review</p>
              </div>
              <div className="rounded-lg border border-[#ecfdf5] dark:border-[#10b981]/30 bg-[#f0fdf4] dark:bg-[#10b981]/10 p-3">
                <p className="text-[12px] font-medium text-[#1a1d23] dark:text-dark-text">NPS Score</p>
                <p className="text-[11px] text-[#8a8fa8] dark:text-dark-muted">30% below target threshold</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
