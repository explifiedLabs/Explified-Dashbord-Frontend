import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Download,
  Play,
  Eye,
  ThumbsUp,
  MessageSquare,
  Users,
  TrendingUp,
  Clock,
  Video,
} from 'lucide-react';
import {
  BRAND_DARK,
  BRAND_TINT_3,
  DELTA_NEGATIVE,
  DELTA_NEGATIVE_BG,
  DELTA_POSITIVE,
  DELTA_POSITIVE_BG,
} from '../theme/brandColors';
import { YT_GRADIENT, YT_RED, YT_RED_DARK, YT_RED_DEEP, YT_RED_BORDER } from '../theme/sectionThemes';

import { channelStats, recentVideos } from '../utils/youtubeData';
import ViewsTrendChart from '../components/youtube/ViewsTrendChart';

const metricCard =
  'overflow-hidden border-l-[6px] rounded-[12px] border border-[#fde8e8] bg-white p-4 shadow-sm dark:border-red-900/40 dark:bg-dark-card';

export default function YouTube() {
  const [timeRange, setTimeRange] = useState('7 D');

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md ring-1 ring-black/5"
            style={{ backgroundColor: YT_RED }}
            title="YouTube"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
              <path
                fill="currentColor"
                d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-5.8 31 31 0 0 0-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-[18px] font-bold tracking-tight text-[#1a1d23] dark:text-dark-text">YouTube Analytics</h1>
            <p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Channel performance</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card p-0.5">
            <button
              type="button"
              onClick={() => setTimeRange('7 D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${
                timeRange === '7 D' ? `text-white bg-[${YT_RED}]` : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
              }`}
              style={timeRange === '7 D' ? { backgroundColor: YT_RED } : {}}
            >
              7 D
            </button>
            <button
              type="button"
              onClick={() => setTimeRange('15 D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${
                timeRange === '15 D' ? `text-white bg-[${YT_RED}]` : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
              }`}
              style={timeRange === '15 D' ? { backgroundColor: YT_RED } : {}}
            >
              15 D
            </button>
            <button
              type="button"
              onClick={() => setTimeRange('30 D')}
              className={`rounded-[5px] px-4 py-1.5 text-xs font-semibold transition ${
                timeRange === '30 D' ? `text-white bg-[${YT_RED}]` : 'text-[#616a82] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border'
              }`}
              style={timeRange === '30 D' ? { backgroundColor: YT_RED } : {}}
            >
              30 D
            </button>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition"
          >
            <SlidersHorizontal size={13} />
            Filter
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] dark:border-dark-border bg-white/50 backdrop-blur-md dark:bg-dark-card px-3 py-1.5 text-xs font-medium text-[#616a82] dark:text-dark-muted hover:bg-white dark:hover:bg-dark-border transition"
          >
            <Download size={13} />
            Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {channelStats.map((stat) => (
          <div
            key={stat.title}
            className={`${metricCard} border-[#fde8e8] dark:border-red-900/40`}
            style={{ borderLeftColor: YT_RED }}
          >
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#1a1d23] dark:text-dark-text">
              <span className="inline-flex items-center gap-1.5">
                <stat.icon size={16} className="text-[#1a1d23] dark:text-dark-text" />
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

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="rounded-[12px] border border-white/60 bg-white/40 p-5 shadow-[0_8px_32px_0_rgba(255,100,100,0.04)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]" style={{ borderLeftColor: `${YT_RED}33` }}>
          <div className="mb-4 flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">
              <Video size={13} style={{ color: YT_RED }} />
              Recent Videos
            </div>
            <button type="button" className="text-[11.5px] font-semibold" style={{ color: YT_RED_DARK }}>
              View All
            </button>
          </div>

          <div className="space-y-3">
            {recentVideos.map((video, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-lg border border-[#fde8e8] bg-[#fffafa] p-3 transition hover:border-[#f8b4b4] dark:border-red-900/35 dark:bg-dark-bg"
              >
                <div
                  className="flex h-14 w-20 items-center justify-center rounded-md"
                  style={{ background: YT_GRADIENT }}
                >
                  <Play size={20} className="text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">{video.title}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#8a8fa8] dark:text-dark-muted">
                    <span className="flex items-center gap-1">
                      <Eye size={11} style={{ color: YT_RED }} />
                      {video.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <ThumbsUp size={11} style={{ color: YT_RED }} />
                      {video.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare size={11} style={{ color: YT_RED }} />
                      {video.comments}
                    </span>
                  </div>
                </div>
                <div
                  className="rounded px-2 py-1 text-[10px] font-medium text-white"
                  style={{ background: YT_GRADIENT }}
                >
                  {video.duration}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-around border-t border-[#fde8e8] pt-5 dark:border-red-900/10">
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted">Watch Time</p>
              <p className="text-[15px] font-bold text-[#1a1d23] dark:text-dark-text">4.2k</p>
            </div>
            <div className="h-8 w-px bg-[#fde8e8] dark:bg-red-900/10" />
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted">Avg. Views</p>
              <p className="text-[15px] font-bold text-[#1a1d23] dark:text-dark-text">15.8k</p>
            </div>
            <div className="h-8 w-px bg-[#fde8e8] dark:bg-red-900/10" />
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted">Retention</p>
              <p className="text-[15px] font-bold text-[#1a1d23] dark:text-dark-text">64%</p>
            </div>
          </div>
        </div>

        <ViewsTrendChart />
      </div>
    </div>
  );
}
