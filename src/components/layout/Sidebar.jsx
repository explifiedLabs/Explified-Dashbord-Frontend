import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutGrid,
  BarChart3,
  Play,
  Star,
  Users,
  Activity,
  ChevronLeft,
} from 'lucide-react';

import { BRAND_DARK, BRAND_TINT_1 } from '../../theme/brandColors';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutGrid },
  { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  { name: 'YouTube', path: '/youtube', icon: Play },
  { name: 'Flagship', path: '/flagship', icon: Star },
  { name: 'User Data', path: '/users', icon: Users },
  { name: 'V Tracker', path: '/v-tracker', icon: Activity },
];

function NavItem({ icon: Icon, label, isActive }) {
  return (
    <div
      className={`group flex items-center gap-3 rounded-lg px-4 py-2.5 text-[14px] font-medium transition-all duration-200 ${isActive
          ? 'text-white'
          : 'text-[#6b7280] dark:text-dark-muted hover:bg-[#f7f8fc] dark:hover:bg-dark-border hover:text-[#1a1d23] dark:hover:text-dark-text'
        }`}
      style={isActive ? { backgroundColor: '#1E293B' } : {}}
    >
      <Icon
        size={18}
        className={`transition-colors ${isActive ? 'text-white' : 'text-[#9ca3af] dark:text-dark-muted group-hover:text-[#6b7280] dark:group-hover:text-dark-text'
          }`}
      />
      <span>{label}</span>
    </div>
  );
}

export default function Sidebar({ isOpen = false, onClose = () => {} }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-[#0f172a]/40 transition-opacity duration-200 lg:hidden ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-full w-[240px] shrink-0 flex-col border-r border-[#e8eaf2] bg-white transition-transform duration-200 dark:border-dark-border dark:bg-dark-card lg:static lg:z-auto lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[60px] items-center justify-between border-b border-[#e8eaf2] px-4 dark:border-dark-border">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Explified"
              className="h-8 w-8 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div
              className="hidden h-8 w-8 items-center justify-center rounded-lg"
              style={{ display: 'none', backgroundColor: BRAND_TINT_1 }}
            >
              <span className="text-sm font-bold text-white">E</span>
            </div>
            <span className="text-[17px] font-bold text-[#1a1d23] dark:text-dark-text">Explified</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[#e8eaf2] text-[#8a8fa8] transition hover:bg-[#f7f8fc] dark:border-dark-border dark:text-dark-muted dark:hover:bg-dark-border"
          >
            <ChevronLeft size={14} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {menuItems.map((item) => (
            <NavLink key={item.name} to={item.path} className="block" onClick={onClose}>
              {({ isActive }) => (
                <NavItem icon={item.icon} label={item.name} isActive={isActive} />
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-[#e8eaf2] px-4 py-4 dark:border-dark-border">
          <div className="rounded-lg p-3" style={{ backgroundColor: `${BRAND_TINT_1}18` }}>
            <p className="text-[11px] font-medium" style={{ color: BRAND_DARK }}>Explified Analytics</p>
            <p className="mt-1 text-[10px] text-[#8a8fa8] dark:text-dark-muted">
              Powerful insights for your business
            </p>
          </div>
          <p className="mt-3 text-center text-[10px] text-[#b0b5c9] dark:text-dark-muted">© 2026 Explified</p>
        </div>
      </aside>
    </>
  );
}
