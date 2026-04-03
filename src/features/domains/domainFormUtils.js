export const parseCsv = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

export const joinCsv = (value) => (Array.isArray(value) ? value.join(', ') : '')

export const emptyDomainForm = {
  domain: '',
  allowedOriginsCsv: '',
  excludePathsCsv: '',
  customEventsCsv: '',
  trackLoggedInOnly: false,
  isActive: true,
}

export const toDomainPayload = (form) => ({
  domain: form.domain.trim(),
  allowedOrigins: parseCsv(form.allowedOriginsCsv),
  settings: {
    trackLoggedInOnly: Boolean(form.trackLoggedInOnly),
    excludePaths: parseCsv(form.excludePathsCsv),
    customEvents: parseCsv(form.customEventsCsv),
  },
})
