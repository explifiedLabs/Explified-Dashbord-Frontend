import React from 'react';
import { Search, Bell, Settings, Moon, Sun, Menu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { BRAND_DARK, BRAND_TINT_4 } from '../../theme/brandColors';

export default function Header({ onMenuClick }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="flex min-h-[60px] flex-wrap items-center gap-3 border-b border-[#e8eaf2] bg-white px-3 py-2 dark:border-dark-border dark:bg-dark-card sm:px-4 lg:flex-nowrap lg:justify-between lg:px-6">
      <div className="flex w-full items-center gap-2 lg:w-auto lg:flex-1">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#e8eaf2] text-[#8a8fa8] transition hover:bg-[#f4f6fb] dark:border-dark-border dark:text-dark-muted dark:hover:bg-dark-border lg:hidden"
        >
          <Menu size={18} />
        </button>
        <div className="flex w-full items-center gap-2 rounded-lg border border-[#e8eaf2] bg-[#fafbfd] px-3 py-2 dark:border-dark-border dark:bg-dark-bg lg:max-w-[450px]">
          <Search size={14} className="text-[#b0b5c9] dark:text-dark-muted" />
          <input
            type="text"
            placeholder="Search analytics, reports..."
            className="w-full border-none bg-transparent text-[12.5px] text-[#1a1d23] outline-none placeholder:text-[#b0b5c9] dark:text-dark-text dark:placeholder:text-dark-muted"
          />
          <span className="hidden text-[11px] text-[#b0b5c9] dark:text-dark-muted sm:inline">⌘K</span>
        </div>
      </div>

      <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8fa8] transition hover:bg-[#f4f6fb] dark:text-dark-muted dark:hover:bg-dark-border"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8fa8] transition hover:bg-[#f4f6fb] dark:text-dark-muted dark:hover:bg-dark-border"
          >
            <Bell size={18} />
          </button>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8fa8] transition hover:bg-[#f4f6fb] dark:text-dark-muted dark:hover:bg-dark-border"
          >
            <Settings size={18} />
          </button>
        </div>

        <div className="mx-1 hidden h-6 w-px bg-[#e8eaf2] dark:bg-dark-border sm:block" />

        <div className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${BRAND_TINT_4}, ${BRAND_DARK})` }}
          >
            A
          </div>
          <div className="hidden leading-tight sm:block">
            <p className="text-[12.5px] font-semibold text-[#1a1d23] dark:text-dark-text">Admin User</p>
            <p className="text-[10.5px] text-[#8a8fa8] dark:text-dark-muted">admin@explified.com</p>
          </div>
        </div>
      </div>
    </header>
  );
}
