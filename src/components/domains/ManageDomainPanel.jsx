import React from 'react'
import { KeyRound, Save, Trash2 } from 'lucide-react'
import { FLAG_DARK, FLAG_LIGHT, FLAG_MID } from '../../theme/sectionThemes'
import { Field } from './Field'
import { inputClass } from './inputClass'

export default function ManageDomainPanel({
  saving,
  selectedDomainId,
  selectedDomainLabel,
  selectedDomain,
  editForm,
  setEditForm,
  onSubmit,
  onResetApiKey,
  onDelete,
}) {
  return (
    <div className="rounded-[12px] border border-white/60 bg-white/40 p-5 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl border-l-[6px] dark:border-white/10 dark:bg-dark-card/60" style={{ borderLeftColor: `${FLAG_DARK}55` }}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-[#1a1d23] dark:text-dark-text">Manage Domain Settings</h2>
          <p className="mt-1 text-xs text-[#8a8fa8] dark:text-dark-muted">Selected: {selectedDomainLabel}</p>
        </div>
        <span className="rounded-full px-2.5 py-1 text-[10px] font-bold text-white" style={{ backgroundColor: FLAG_DARK }}>
          Settings
        </span>
      </div>

      {!selectedDomainId ? (
        <p className="text-sm text-[#8a8fa8] dark:text-dark-muted">Select a domain from the left panel to edit settings.</p>
      ) : (
        <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={onSubmit}>
          <Field label="Domain" hint="main tracked host">
            <input
              required
              type="text"
              value={editForm.domain}
              onChange={(e) => setEditForm((prev) => ({ ...prev, domain: e.target.value }))}
              className={inputClass}
            />
          </Field>

          <Field label="Allowed Origins" hint="comma separated">
            <input
              type="text"
              value={editForm.allowedOriginsCsv}
              onChange={(e) => setEditForm((prev) => ({ ...prev, allowedOriginsCsv: e.target.value }))}
              className={inputClass}
            />
          </Field>

          <Field label="Exclude Paths" hint="comma separated">
            <input
              type="text"
              value={editForm.excludePathsCsv}
              onChange={(e) => setEditForm((prev) => ({ ...prev, excludePathsCsv: e.target.value }))}
              className={inputClass}
            />
          </Field>

          <Field label="Custom Events" hint="comma separated">
            <input
              type="text"
              value={editForm.customEventsCsv}
              onChange={(e) => setEditForm((prev) => ({ ...prev, customEventsCsv: e.target.value }))}
              className={inputClass}
            />
          </Field>

          <label className="inline-flex items-center gap-2 rounded-md border border-[#e8eaf2] bg-white px-3 py-2 text-sm dark:border-dark-border dark:bg-dark-card dark:text-dark-text">
            <input
              type="checkbox"
              checked={editForm.trackLoggedInOnly}
              onChange={(e) => setEditForm((prev) => ({ ...prev, trackLoggedInOnly: e.target.checked }))}
            />
            Track Logged-In Only
          </label>

          <label className="inline-flex items-center gap-2 rounded-md border border-[#e8eaf2] bg-white px-3 py-2 text-sm dark:border-dark-border dark:bg-dark-card dark:text-dark-text">
            <input
              type="checkbox"
              checked={editForm.isActive}
              onChange={(e) => setEditForm((prev) => ({ ...prev, isActive: e.target.checked }))}
            />
            Domain Active
          </label>

          <div className="md:col-span-2 rounded-md border border-[#e8eaf2] bg-white px-3 py-2 dark:border-dark-border dark:bg-dark-card">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6b7280] dark:text-dark-muted">Current API Key</p>
            <p className="mt-1 break-all rounded bg-[#F8FAFF] px-2 py-1 font-mono text-xs text-[#1a1d23] dark:bg-white/5 dark:text-dark-text">{selectedDomain?.apiKey || 'Not available'}</p>
          </div>

          <div className="md:col-span-2 flex flex-wrap gap-2">
            <button
              disabled={saving}
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-white disabled:opacity-60"
              style={{ backgroundColor: FLAG_DARK }}
            >
              <Save size={14} />
              Save Changes
            </button>
            <button
              disabled={saving}
              type="button"
              onClick={onResetApiKey}
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium disabled:opacity-60 dark:bg-dark-card dark:text-dark-text"
              style={{ borderColor: `${FLAG_MID}66`, color: FLAG_DARK, backgroundColor: `${FLAG_LIGHT}1A` }}
            >
              <KeyRound size={14} />
              Reset API Key
            </button>
            <button
              disabled={saving}
              type="button"
              onClick={onDelete}
              className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 disabled:opacity-60 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200"
            >
              <Trash2 size={14} />
              Delete Domain
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
