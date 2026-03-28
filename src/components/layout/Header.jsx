import React from 'react';
import { Search, Bell, Settings, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { BRAND_DARK, BRAND_TINT_4 } from '../../theme/brandColors';

export default function Header() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="flex h-[60px] items-center justify-between border-b border-[#e8eaf2] dark:border-dark-border bg-white dark:bg-dark-card px-6">
      <div className="flex w-full max-w-[280px] items-center gap-2 rounded-lg border border-[#e8eaf2] dark:border-dark-border bg-[#fafbfd] dark:bg-dark-bg px-3 py-2">
        <Search size={14} className="text-[#b0b5c9] dark:text-dark-muted" />
        <input
          type="text"
          placeholder="Search analytics, reports..."
          className="w-full border-none bg-transparent text-[12.5px] text-[#1a1d23] dark:text-dark-text placeholder:text-[#b0b5c9] dark:placeholder:text-dark-muted outline-none"
        />
        <span className="text-[11px] text-[#b0b5c9] dark:text-dark-muted">⌘K</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8fa8] dark:text-dark-muted transition hover:bg-[#f4f6fb] dark:hover:bg-dark-border"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8fa8] dark:text-dark-muted transition hover:bg-[#f4f6fb] dark:hover:bg-dark-border"
        >
          <Bell size={18} />
        </button>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#8a8fa8] dark:text-dark-muted transition hover:bg-[#f4f6fb] dark:hover:bg-dark-border"
        >
          <Settings size={18} />
        </button>

        <div className="mx-2 h-6 w-px bg-[#e8eaf2] dark:bg-dark-border" />

        <div className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${BRAND_TINT_4}, ${BRAND_DARK})` }}
          >
            A
          </div>
          <div className="leading-tight">
            <p className="text-[12.5px] font-semibold text-[#1a1d23] dark:text-dark-text">Admin User</p>
            <p className="text-[10.5px] text-[#8a8fa8] dark:text-dark-muted">admin@explified.com</p>
          </div>
        </div>
      </div>
    </header>
  );
}
