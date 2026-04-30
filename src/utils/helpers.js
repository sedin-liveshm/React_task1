export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function formatTypeLabel(type = '') {
  if (!type) return 'Info'
  return `${type[0].toUpperCase()}${type.slice(1)}`
}

export function normalizeQuery(value = '') {
  return value.trim().toLowerCase()
}
