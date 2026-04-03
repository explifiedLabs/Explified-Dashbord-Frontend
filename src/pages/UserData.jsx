import React, { useState } from 'react';
import { Users, UserPlus, UserCheck, TrendingUp, Search, SlidersHorizontal, Download, MoreVertical, Mail, Shield, Activity } from 'lucide-react';
import {
  DELTA_NEGATIVE,
  DELTA_NEGATIVE_BG,
  DELTA_POSITIVE,
  DELTA_POSITIVE_BG,
} from '../theme/brandColors';
import { USERS_DARK, USERS_MID, USERS_GRADIENT_HERO } from '../theme/sectionThemes';

const metricCard =
  'overflow-hidden border-l-[6px] rounded-[12px] border border-[#e0e7ff] bg-white p-4 shadow-sm dark:border-indigo-900/40 dark:bg-dark-card';

const baseCard =
  'overflow-hidden rounded-[12px] border border-white/60 bg-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]';

import { userStats, users } from '../utils/userData';
import UsersTable from '../components/users/UsersTable';

export default function UserData() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-5">
      <div className="sticky top-3 z-20 flex flex-col gap-4 rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-sm" style={{ backgroundColor: USERS_DARK }}>
            <Users size={22} />
          </div>
          <div>
            <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">User directory</h1>
            <p className="text-[11px] font-medium" style={{ color: USERS_MID }}>
              Accounts, roles, and usage — analytics theme for this section
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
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
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-[7px] px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:opacity-90"
            style={{ backgroundColor: USERS_DARK }}
          >
            <UserPlus size={13} />
            Add User
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {userStats.map((stat) => (
          <div key={stat.title} className={metricCard} style={{ borderLeftColor: USERS_DARK }}>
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

      <div className={`${baseCard} !p-0 overflow-hidden`} style={{ borderLeftColor: `${USERS_DARK}33` }}>
        <div className="flex flex-col gap-3 border-b border-[#e8eaf2] bg-[#f8f9fc] px-4 py-4 dark:border-dark-border dark:bg-dark-bg sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-center gap-2">
            <Users size={14} style={{ color: USERS_DARK }} />
            <h3 className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">All users</h3>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ backgroundColor: `${USERS_DARK}18`, color: USERS_DARK }}
            >
              {users.length}
            </span>
          </div>
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <div className="flex w-full items-center gap-2 rounded-lg border border-[#e8eaf2] bg-white px-3 py-1.5 dark:border-dark-border dark:bg-dark-card sm:w-auto">
              <Search size={13} style={{ color: USERS_MID }} />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border-none bg-transparent text-[12px] text-[#1a1d23] outline-none placeholder:text-[#b0b5c9] dark:bg-transparent dark:text-dark-text dark:placeholder:text-dark-muted sm:w-[200px]"
              />
            </div>
          </div>
        </div>

        <UsersTable users={users} />

        <div className="flex flex-col gap-4 border-t border-[#e8eaf2] px-4 py-4 dark:border-dark-border sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex flex-wrap gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-medium text-[#b0b5c9] dark:text-dark-muted uppercase">Admins</span>
              <span className="text-[14px] font-bold text-[#1a1d23] dark:text-dark-text">3</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-medium text-[#b0b5c9] dark:text-dark-muted uppercase">Creators</span>
              <span className="text-[14px] font-bold text-[#1a1d23] dark:text-dark-text">12</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-medium text-[#b0b5c9] dark:text-dark-muted uppercase">Active Now</span>
              <span className="text-[14px] font-bold" style={{ color: USERS_DARK }}>8</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <button className="rounded-md px-3 py-1.5 text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border transition">
              Previous
            </button>
            <button className="rounded-md px-3 py-1.5 text-[11px] font-medium text-white shadow-sm" style={{ backgroundColor: USERS_DARK }}>
              1
            </button>
            <button className="rounded-md px-3 py-1.5 text-[11px] font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition ml-2">
              Deactivate All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
