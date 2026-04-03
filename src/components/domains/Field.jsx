import React from 'react'

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-[#6b7280] dark:text-dark-text">{label}</span>
      {hint ? <span className="ml-2 text-[10px] text-[#9ca3af] dark:text-dark-muted">{hint}</span> : null}
      {children}
    </label>
  )
}
