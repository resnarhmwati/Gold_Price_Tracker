import { formatUSD, formatIDR, formatGram } from '../utils'

export function PriceCard({ metal, data, idr, isActive, onClick }) {
  const price   = data?.price ?? null
  const change  = data?.change ?? null
  const pct     = data?.changePct ?? null
  const priceIDR = price != null && idr ? price * idr : null
  const gramIDR  = formatGram(price, idr)

  const isUp   = change != null && change > 0
  const isDown = change != null && change < 0

  return (
    <button onClick={onClick} style={{ ...styles.card, ...(isActive ? styles.cardActive : {}) }}>
      <div style={styles.top}>
        <div style={styles.nameRow}>
          <span style={styles.emoji}>{metal.emoji}</span>
          <div>
            <p style={styles.name}>{metal.name}</p>
            <p style={styles.symbol}>{metal.symbol}</p>
          </div>
        </div>
        {pct != null && (
          <span style={{ ...styles.badge, ...(isUp ? styles.badgeUp : isDown ? styles.badgeDown : styles.badgeFlat) }}>
            {isUp ? '▲' : isDown ? '▼' : '—'} {Math.abs(pct).toFixed(3)}%
          </span>
        )}
      </div>

      <div style={styles.priceBlock}>
        {price != null ? (
          <>
            <p style={styles.priceUSD}>{formatUSD(price)}<span style={styles.unit}>/oz</span></p>
            {priceIDR && <p style={styles.priceIDR}>{formatIDR(priceIDR)}<span style={styles.unit}>/oz</span></p>}
            {gramIDR && <p style={styles.priceGram}>{formatIDR(gramIDR)}<span style={styles.unit}>/gram</span></p>}
          </>
        ) : (
          <p style={styles.placeholder}>Memuat...</p>
        )}
      </div>

      {change != null && (
        <p style={{ ...styles.changeRow, color: isUp ? 'var(--green)' : isDown ? 'var(--red)' : 'var(--text-3)' }}>
          {isUp ? '+' : ''}{formatUSD(change)} dari fetch sebelumnya
        </p>
      )}
    </button>
  )
}

const styles = {
  card: {
    background: 'var(--surface)',
    border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '18px',
    textAlign: 'left',
    width: '100%',
    boxShadow: 'var(--shadow)',
    transition: 'border-color 0.15s',
    cursor: 'pointer',
  },
  cardActive: {
    borderColor: 'var(--gold)',
    background: 'var(--gold-light)',
  },
  top: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '14px',
  },
  nameRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  emoji: {
    fontSize: '24px',
    lineHeight: 1,
  },
  name: {
    fontWeight: '600',
    color: 'var(--text-1)',
    fontSize: '15px',
  },
  symbol: {
    fontSize: '11px',
    color: 'var(--text-3)',
    letterSpacing: '0.5px',
    marginTop: '1px',
  },
  badge: {
    fontSize: '11px',
    fontWeight: '600',
    padding: '3px 8px',
    borderRadius: '99px',
    letterSpacing: '0.2px',
  },
  badgeUp:   { background: 'var(--green-light)', color: 'var(--green)' },
  badgeDown: { background: 'var(--red-light)',   color: 'var(--red)'   },
  badgeFlat: { background: 'var(--border-light)',color: 'var(--text-3)' },
  priceBlock: {
    marginBottom: '10px',
  },
  priceUSD: {
    fontSize: '22px',
    fontWeight: '700',
    color: 'var(--text-1)',
    letterSpacing: '-0.5px',
    marginBottom: '2px',
  },
  priceIDR: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'var(--gold)',
    marginBottom: '2px',
  },
  priceGram: {
    fontSize: '12px',
    color: 'var(--text-2)',
  },
  unit: {
    fontSize: '11px',
    fontWeight: '400',
    color: 'var(--text-3)',
    marginLeft: '2px',
  },
  changeRow: {
    fontSize: '11px',
    borderTop: '1px solid var(--border-light)',
    paddingTop: '8px',
    marginTop: '2px',
  },
  placeholder: {
    color: 'var(--text-3)',
    fontSize: '13px',
    padding: '8px 0',
  },
}
