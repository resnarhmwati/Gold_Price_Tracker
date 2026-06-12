export function MiniChart({ data, color = 'var(--gold)' }) {
  if (!data || data.length < 2) {
    return (
      <div style={styles.empty}>
        <p style={styles.emptyText}>Belum ada data historis</p>
        <p style={styles.emptyHint}>Data akan terkumpul setiap 1 menit</p>
      </div>
    )
  }

  const W = 560
  const H = 140
  const PAD = { top: 16, right: 16, bottom: 28, left: 56 }
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom

  const values = data.map(d => d.v)
  const times  = data.map(d => d.t)

  const minV = Math.min(...values)
  const maxV = Math.max(...values)
  const rangeV = maxV - minV || 1

  const xs = values.map((_, i) => PAD.left + (i / (values.length - 1)) * innerW)
  const ys = values.map(v => PAD.top + innerH - ((v - minV) / rangeV) * innerH)

  const linePath = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(' ')
  const areaPath = linePath + ` L${xs[xs.length-1].toFixed(1)},${(PAD.top + innerH).toFixed(1)} L${PAD.left.toFixed(1)},${(PAD.top + innerH).toFixed(1)} Z`

  const last  = values[values.length - 1]
  const first = values[0]
  const isUp  = last >= first
  const lineColor = isUp ? 'var(--green)' : 'var(--red)'

  // Y axis labels — 3 ticks
  const yTicks = [minV, (minV + maxV) / 2, maxV]

  // X axis — show first and last time
  const formatT = ts => new Date(ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={styles.svg} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={lineColor} stopOpacity="0.12" />
          <stop offset="100%" stopColor={lineColor} stopOpacity="0.00" />
        </linearGradient>
      </defs>

      {/* Y grid lines */}
      {yTicks.map((tick, i) => {
        const y = PAD.top + innerH - ((tick - minV) / rangeV) * innerH
        return (
          <g key={i}>
            <line x1={PAD.left} y1={y.toFixed(1)} x2={PAD.left + innerW} y2={y.toFixed(1)}
              stroke="var(--border)" strokeWidth="1" strokeDasharray="3 4" />
            <text x={PAD.left - 6} y={y + 4} textAnchor="end"
              fontSize="10" fill="var(--text-3)">
              {tick.toFixed(0)}
            </text>
          </g>
        )
      })}

      {/* Area fill */}
      <path d={areaPath} fill="url(#areaGrad)" />

      {/* Line */}
      <path d={linePath} fill="none" stroke={lineColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Last dot */}
      <circle cx={xs[xs.length-1].toFixed(1)} cy={ys[ys.length-1].toFixed(1)} r="3.5" fill={lineColor} />

      {/* X axis labels */}
      <text x={PAD.left} y={H - 6} fontSize="10" fill="var(--text-3)">{formatT(times[0])}</text>
      <text x={PAD.left + innerW} y={H - 6} fontSize="10" fill="var(--text-3)" textAnchor="end">
        {formatT(times[times.length - 1])}
      </text>

      {/* Data count */}
      <text x={PAD.left + innerW / 2} y={H - 6} fontSize="10" fill="var(--text-3)" textAnchor="middle">
        {data.length} titik data
      </text>
    </svg>
  )
}

const styles = {
  svg: {
    width: '100%',
    height: 'auto',
    display: 'block',
    overflow: 'visible',
  },
  empty: {
    padding: '32px 16px',
    textAlign: 'center',
  },
  emptyText: {
    color: 'var(--text-2)',
    fontWeight: '500',
    marginBottom: '4px',
  },
  emptyHint: {
    fontSize: '12px',
    color: 'var(--text-3)',
  },
}
