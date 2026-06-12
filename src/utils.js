export function formatUSD(val) {
  if (val == null) return '—'
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD',
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  }).format(val)
}

export function formatIDR(val) {
  if (val == null) return '—'
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR',
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(val)
}

export function formatGram(pricePerOz, idr) {
  // 1 troy oz = 31.1035 g
  if (pricePerOz == null || idr == null) return null
  return (pricePerOz / 31.1035) * idr
}

export function formatTime(date) {
  if (!date) return ''
  return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}
