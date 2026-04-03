import React from 'react'
import { RefreshCcw } from 'lucide-react'
import { FLAG_DARK, FLAG_MID } from '../../theme/sectionThemes'

export default function DomainListPanel({
  loading,
  domains,
  selectedDomainId,
  onSelect,
  onRefresh,
}) {
  return (
    <div className="rounded-[12px] border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl border-l-[6px] dark:border-white/10 dark:bg-dark-card/60" style={{ borderLeftColor: `${FLAG_DARK}55` }}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">Tracked Domains</h2>
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-1 rounded-md border border-[#e8eaf2] px-2 py-1 text-[11px] font-medium text-[#616a82] hover:bg-white dark:border-dark-border dark:bg-dark-card dark:text-dark-muted dark:hover:bg-dark-border"
        >
          <RefreshCcw size={12} />
          Refresh
        </button>
      </div>
      <div className="space-y-2">
        {loading ? <p className="text-xs text-[#8a8fa8] dark:text-dark-muted">Loading domains...</p> : null}
        {!loading && domains.length === 0 ? <p className="text-xs text-[#8a8fa8] dark:text-dark-muted">No domains found.</p> : null}
        {domains.map((domain) => (
          <button
            key={domain._id}
            type="button"
            onClick={() => onSelect(domain._id)}
            className={`w-full rounded-lg border px-3 py-2 text-left transition ${
              selectedDomainId === domain._id ? 'text-white' : 'text-[#1a1d23] hover:bg-white dark:text-dark-text dark:hover:bg-dark-border'
            }`}
            style={
              selectedDomainId === domain._id
                ? { borderColor: FLAG_DARK, background: `linear-gradient(135deg, ${FLAG_DARK}, ${FLAG_MID})` }
                : { borderColor: '#e8eaf2', backgroundColor: 'rgba(255,255,255,0.75)' }
            }
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold">{domain.domain}</p>
              <span
                className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                  selectedDomainId === domain._id ? 'bg-white/20 text-white' : 'bg-[#EEF2FF] text-[#3730A3]'
                }`}
              >
                {domain.isActive ? 'ACTIVE' : 'INACTIVE'}
              </span>
            </div>
            <p className={`mt-1 break-all text-[10px] ${selectedDomainId === domain._id ? 'text-white/80' : 'text-[#8a8fa8] dark:text-dark-muted'}`}>
              {domain.apiKey || 'No API key'}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
