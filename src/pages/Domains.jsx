import React, { useEffect, useMemo, useState } from 'react'
import { Download, Globe, Plus, SlidersHorizontal } from 'lucide-react'
import { FLAG_DARK, FLAG_LIGHT, FLAG_MID } from '../theme/sectionThemes'
import {
  createTrackingDomain,
  deleteTrackingDomain,
  getTrackingDomainById,
  getTrackingDomains,
  resetTrackingDomainApiKey,
  updateTrackingDomain,
} from '../services/api/trackingDomainsApi'
import { emptyDomainForm, joinCsv, toDomainPayload } from '../features/domains/domainFormUtils'
import DomainListPanel from '../components/domains/DomainListPanel'
import ManageDomainPanel from '../components/domains/ManageDomainPanel'
import CreateDomainModal from '../components/domains/CreateDomainModal'

export default function Domains() {
  const [domains, setDomains] = useState([])
  const [selectedDomainId, setSelectedDomainId] = useState('')
  const [selectedDomain, setSelectedDomain] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [newApiKey, setNewApiKey] = useState('')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [createForm, setCreateForm] = useState(emptyDomainForm)
  const [editForm, setEditForm] = useState(emptyDomainForm)

  const selectedDomainLabel = useMemo(() => {
    const domain = domains.find((item) => item._id === selectedDomainId)
    return domain?.domain || 'No domain selected'
  }, [domains, selectedDomainId])

  const closeCreateModal = () => {
    setIsCreateModalOpen(false)
    setCreateForm(emptyDomainForm)
  }

  const loadDomains = async (keepSelectedId) => {
    setLoading(true)
    setError('')
    try {
      const domainList = await getTrackingDomains()
      const list = Array.isArray(domainList) ? domainList : []
      setDomains(list)
      const validSelected = list.some((item) => item._id === keepSelectedId)
      const nextId = validSelected ? keepSelectedId : list[0]?._id || ''
      setSelectedDomainId(nextId)
    } catch (err) {
      setError(err?.message || 'Failed to load domains')
      setDomains([])
      setSelectedDomainId('')
    } finally {
      setLoading(false)
    }
  }

  const loadSelectedDomain = async (domainId) => {
    if (!domainId) {
      setSelectedDomain(null)
      setEditForm(emptyDomainForm)
      return
    }
    try {
      const data = await getTrackingDomainById(domainId)
      setSelectedDomain(data)
      setEditForm({
        domain: data?.domain || '',
        allowedOriginsCsv: joinCsv(data?.allowedOrigins),
        excludePathsCsv: joinCsv(data?.settings?.excludePaths),
        customEventsCsv: joinCsv(data?.settings?.customEvents),
        trackLoggedInOnly: Boolean(data?.settings?.trackLoggedInOnly),
        isActive: Boolean(data?.isActive),
      })
    } catch (err) {
      setError(err?.message || 'Failed to load selected domain details')
      setSelectedDomain(null)
      setEditForm(emptyDomainForm)
    }
  }

  useEffect(() => {
    loadDomains('')
  }, [])

  useEffect(() => {
    loadSelectedDomain(selectedDomainId)
  }, [selectedDomainId])

  const handleCreate = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccessMessage('')
    setNewApiKey('')
    try {
      const created = await createTrackingDomain(toDomainPayload(createForm))
      closeCreateModal()
      setSuccessMessage('Domain created successfully')
      setNewApiKey(created?.apiKey || '')
      await loadDomains(created?._id || '')
    } catch (err) {
      setError(err?.message || 'Failed to create domain')
    } finally {
      setSaving(false)
    }
  }

  const handleUpdate = async (event) => {
    event.preventDefault()
    if (!selectedDomainId) return
    setSaving(true)
    setError('')
    setSuccessMessage('')
    try {
      const payload = { ...toDomainPayload(editForm), isActive: Boolean(editForm.isActive) }
      await updateTrackingDomain(selectedDomainId, payload)
      setSuccessMessage('Domain updated successfully')
      await loadDomains(selectedDomainId)
      await loadSelectedDomain(selectedDomainId)
    } catch (err) {
      setError(err?.message || 'Failed to update domain')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!selectedDomainId) return
    const confirmed = window.confirm(`Delete domain "${selectedDomainLabel}"?`)
    if (!confirmed) return
    setSaving(true)
    setError('')
    setSuccessMessage('')
    setNewApiKey('')
    try {
      await deleteTrackingDomain(selectedDomainId)
      setSuccessMessage('Domain deleted successfully')
      await loadDomains('')
    } catch (err) {
      setError(err?.message || 'Failed to delete domain')
    } finally {
      setSaving(false)
    }
  }

  const handleResetApiKey = async () => {
    if (!selectedDomainId) return
    setSaving(true)
    setError('')
    setSuccessMessage('')
    setNewApiKey('')
    try {
      const response = await resetTrackingDomainApiKey(selectedDomainId)
      setNewApiKey(response?.apiKey || '')
      setSuccessMessage('API key reset successfully')
      await loadSelectedDomain(selectedDomainId)
    } catch (err) {
      setError(err?.message || 'Failed to reset API key')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="sticky top-3 z-20 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-white/60 bg-white/40 p-4 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-dark-card/60 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-sm" style={{ backgroundColor: FLAG_DARK }}>
            <Globe size={20} />
          </div>
          <div>
            <h1 className="text-[18px] font-bold text-[#1a1d23] dark:text-dark-text">Domains Command</h1>
            <p className="text-[11px] font-medium text-[#8a8fa8] dark:text-dark-muted">Manage tracking domains, rules, origins, and API keys</p>
          </div>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
          <button
            type="button"
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-[7px] px-3 py-1.5 text-xs font-semibold text-white transition"
            style={{ backgroundColor: FLAG_DARK }}
          >
            <Plus size={13} />
            Create Domain
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] bg-white/50 px-3 py-1.5 text-xs font-medium text-[#616a82] transition hover:bg-white">
            <SlidersHorizontal size={13} />
            Filter
          </button>
          <button type="button" className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#e8eaf2] bg-white/50 px-3 py-1.5 text-xs font-medium text-[#616a82] transition hover:bg-white">
            <Download size={13} />
            Export
          </button>
        </div>
      </div>

      {error ? <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
      {successMessage ? <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{successMessage}</div> : null}
      {newApiKey ? (
        <div className="rounded-xl border px-4 py-3 text-sm" style={{ borderColor: `${FLAG_MID}66`, backgroundColor: `${FLAG_LIGHT}1A`, color: FLAG_DARK }}>
          <span className="font-semibold">Latest Generated API Key:</span>
          <div className="mt-1 break-all rounded-md bg-white/80 px-2 py-1 font-mono text-xs">{newApiKey}</div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[320px_1fr]">
        <DomainListPanel
          loading={loading}
          domains={domains}
          selectedDomainId={selectedDomainId}
          onSelect={setSelectedDomainId}
          onRefresh={() => loadDomains(selectedDomainId)}
        />
        <ManageDomainPanel
          saving={saving}
          selectedDomainId={selectedDomainId}
          selectedDomainLabel={selectedDomainLabel}
          selectedDomain={selectedDomain}
          editForm={editForm}
          setEditForm={setEditForm}
          onSubmit={handleUpdate}
          onResetApiKey={handleResetApiKey}
          onDelete={handleDelete}
        />
      </div>

      <CreateDomainModal
        open={isCreateModalOpen}
        saving={saving}
        form={createForm}
        setForm={setCreateForm}
        onClose={closeCreateModal}
        onSubmit={handleCreate}
      />
    </div>
  )
}
