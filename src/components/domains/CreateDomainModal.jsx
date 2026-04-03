import React from 'react'
import { createPortal } from 'react-dom'
import { Plus, X } from 'lucide-react'
import { FLAG_DARK } from '../../theme/sectionThemes'
import { Field } from './Field'
import { inputClass } from './inputClass'

export default function CreateDomainModal({ open, saving, form, setForm, onClose, onSubmit }) {
  if (!open) return null

  return createPortal(
    <>
      {/* Backdrop as completely separate portal element */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9998,
          backgroundColor: 'rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
        }}
      />

      {/* Modal */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{ pointerEvents: 'auto' }}
          className="w-full max-w-xl rounded-xl border border-white/40 bg-white p-5 shadow-[0_32px_120px_rgba(0,0,0,0.72)] ring-1 ring-black/10 dark:border-white/10 dark:bg-dark-card dark:text-dark-text"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#1a1d23] dark:text-dark-text">Create New Tracking Domain</h3>
              <p className="mt-1 text-xs text-[#8a8fa8] dark:text-dark-muted">Configure domain rules and origin policy before saving</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#e8eaf2] p-1.5 text-[#6b7280] hover:bg-[#f9fafb] dark:border-dark-border dark:bg-dark-card dark:text-dark-muted dark:hover:bg-dark-border"
            >
              <X size={16} />
            </button>
          </div>

          <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={onSubmit}>
            <Field label="Domain" hint="required">
              <input
                required
                type="text"
                placeholder="explified.com"
                value={form.domain}
                onChange={(e) => setForm((prev) => ({ ...prev, domain: e.target.value }))}
                className={inputClass}
              />
            </Field>

            <Field label="Allowed Origins" hint="comma separated">
              <input
                type="text"
                placeholder="https://explified.com, https://admin.explified.com"
                value={form.allowedOriginsCsv}
                onChange={(e) => setForm((prev) => ({ ...prev, allowedOriginsCsv: e.target.value }))}
                className={inputClass}
              />
            </Field>

            <Field label="Exclude Paths" hint="comma separated">
              <input
                type="text"
                placeholder="/admin, /private"
                value={form.excludePathsCsv}
                onChange={(e) => setForm((prev) => ({ ...prev, excludePathsCsv: e.target.value }))}
                className={inputClass}
              />
            </Field>

            <Field label="Custom Events" hint="comma separated">
              <input
                type="text"
                placeholder="signup, checkout_start"
                value={form.customEventsCsv}
                onChange={(e) => setForm((prev) => ({ ...prev, customEventsCsv: e.target.value }))}
                className={inputClass}
              />
            </Field>

            <label className="inline-flex items-center gap-2 rounded-md border border-[#e8eaf2] bg-white px-3 py-2 text-sm md:col-span-2 dark:border-dark-border dark:bg-dark-card dark:text-dark-text">
              <input
                type="checkbox"
                checked={form.trackLoggedInOnly}
                onChange={(e) => setForm((prev) => ({ ...prev, trackLoggedInOnly: e.target.checked }))}
              />
              Track Logged-In Users Only
            </label>

            <div className="md:col-span-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-[#e8eaf2] bg-white px-3 py-2 text-sm font-medium text-[#1a1d23] dark:border-dark-border dark:bg-dark-card dark:text-dark-text"
              >
                Cancel
              </button>
              <button
                disabled={saving}
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-white disabled:opacity-60"
                style={{ backgroundColor: FLAG_DARK }}
              >
                <Plus size={14} />
                Create Domain
              </button>
            </div>
          </form>
        </div>
      </div>
    </>,
    document.body
  )
}