import React from 'react';
import { RefreshCw, Plug, CheckCircle2, AlertCircle, Clock, CreditCard, Zap, ShoppingCart, BarChart3, Mail } from 'lucide-react';
import { BRAND_DARK } from '../../theme/brandColors';
import { INTEGRATION_GRADIENT_BAR } from '../../theme/sectionThemes';

const integrations = [
  {
    name: 'Stripe',
    icon: CreditCard,
    iconBg: '#635bff',
    category: 'Finance & billing',
    description: 'Card payments, invoicing, and subscription revenue sync into Explified.',
    status: 'connected',
    lastSync: '2 min ago',
    rate: 40,
    profit: 650.0,
  },
  {
    name: 'Zapier',
    icon: Zap,
    iconBg: '#ff4a00',
    category: 'Automation',
    description: 'Trigger workflows when CMS events fire (new user, publish, form).',
    status: 'connected',
    lastSync: '12 min ago',
    rate: 80,
    profit: 720.5,
  },
  {
    name: 'Shopify',
    icon: ShoppingCart,
    iconBg: '#96bf48',
    category: 'Commerce',
    description: 'Product catalog and orders; inventory counts for dashboard KPIs.',
    status: 'paused',
    lastSync: '2 days ago',
    rate: 20,
    profit: 432.25,
  },
  {
    name: 'Google Analytics',
    icon: BarChart3,
    iconBg: '#f9ab00',
    category: 'Analytics',
    description: 'Web traffic and conversion data for Explified marketing pages.',
    status: 'connected',
    lastSync: '1 hr ago',
    rate: 65,
    profit: 580.75,
  },
  {
    name: 'Mailchimp',
    icon: Mail,
    iconBg: '#ffe01b',
    category: 'Marketing',
    description: 'Audience lists and campaign performance for newsletter cohorts.',
    status: 'error',
    lastSync: 'Failed',
    rate: 55,
    profit: 340.0,
  },
];

function StatusBadge({ status }) {
  if (status === 'connected') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
        <CheckCircle2 size={10} />
        Connected
      </span>
    );
  }
  if (status === 'paused') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
        <Clock size={10} />
        Paused
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-400">
      <AlertCircle size={10} />
      Needs attention
    </span>
  );
}

export default function IntegrationsList() {
  return (
    <div className="rounded-[12px] border border-white/60 bg-white/40 p-5 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 border-l-[6px]" style={{ borderLeftColor: `${BRAND_DARK}33` }}>
      <div className="mb-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
            style={{ background: `linear-gradient(135deg, ${BRAND_DARK}, #55A0A9)` }}
          >
            <Plug size={18} />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-[#1a1d23] dark:text-dark-text">Connected apps</h3>
            <p className="mt-1 max-w-xl text-[11px] leading-relaxed text-[#8a8fa8] dark:text-dark-muted">
              Each integration pulls or pushes data into Explified. Use the sync column to see freshness; rate reflects how
              much of the allocated quota this app is using this month.
            </p>
          </div>
        </div>
        <button
          type="button"
          className="shrink-0 self-start text-[11px] font-semibold hover:underline"
          style={{ color: BRAND_DARK }}
        >
          Manage integrations
        </button>
      </div>

      <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#8a8fa8] dark:text-dark-muted">
        <RefreshCw size={12} />
        Live sync overview
      </div>

      <div className="hidden gap-3 border-b border-[#e8eaf2] pb-2 text-[10px] font-semibold uppercase tracking-wider text-[#8a8fa8] dark:border-dark-border dark:text-dark-muted lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] lg:px-2">
        <span className="pl-8">Application</span>
        <span>Status</span>
        <span>Last sync</span>
        <span>Rate</span>
        <span className="text-right">Profit</span>
      </div>

      <div className="space-y-2">
        {integrations.map((item) => (
          <div
            key={item.name}
            className="rounded-xl border border-white/40 bg-white/20 px-3 py-3 backdrop-blur-md transition hover:bg-white/40 dark:border-white/5 dark:bg-dark-bg/40 lg:px-4"
          >
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  defaultChecked={item.status === 'connected'}
                  className="mt-1 h-4 w-4 rounded border-[#e8eaf2] dark:border-dark-border"
                  style={{ accentColor: BRAND_DARK }}
                  aria-label={`Select ${item.name}`}
                />
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg shadow-sm"
                  style={{ backgroundColor: `${item.iconBg}22` }}
                >
                  <item.icon size={18} style={{ color: item.iconBg }} />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text">{item.name}</p>
                  <p className="text-[10px] font-medium uppercase tracking-wide text-[#8a8fa8] dark:text-dark-muted">
                    {item.category}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#616a82] dark:text-dark-muted">{item.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:justify-start">
                <StatusBadge status={item.status} />
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-[#616a82] dark:text-dark-muted lg:justify-start">
                <Clock size={12} className="shrink-0 opacity-70" />
                {item.lastSync}
              </div>

              <div className="flex items-center gap-2 lg:max-w-[140px]">
                <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-[#f1f3f8] dark:bg-dark-border">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${item.rate}%`, background: INTEGRATION_GRADIENT_BAR }}
                  />
                </div>
                <span className="w-9 shrink-0 text-[10px] text-[#8a8fa8] dark:text-dark-muted">{item.rate}%</span>
              </div>

              <div className="text-left text-[13px] font-semibold text-[#1a1d23] dark:text-dark-text lg:text-right">
                ${item.profit.toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
