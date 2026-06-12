import { useState } from 'react'
import { useGoldPrice } from './hooks/useGoldPrice'
import { PriceCard } from './components/PriceCard'
import { MiniChart } from './components/MiniChart'
import { Converter } from './components/Converter'
import { formatTime } from './utils'

export default function App() {
  const { prices, idr, history, lastUpdate, status, errorMsg, metals, refetch } = useGoldPrice()
  const [active, setActive] = useState('XAU')

  const activeData    = prices[active]
  const activeHistory = history[active] || []
  const activeMetal   = metals.find(m => m.symbol === active)

  return (
    <div style={s.root}>
      <div style={s.container}>

        {/* Header */}
        <header style={s.header}>
          <div>
            <h1 style={s.title}>🥇 Gold Tracker</h1>
            <p style={s.subtitle}>Harga logam mulia · Real-time</p>
          </div>
          <div style={s.headerRight}>
            {lastUpdate && (
              <p style={s.updateTime}>Update {formatTime(lastUpdate)}</p>
            )}
            <button
              onClick={refetch}
              disabled={status === 'loading'}
              style={{ ...s.refreshBtn, ...(status === 'loading' ? s.refreshBtnDisabled : {}) }}
            >
              {status === 'loading' ? '⟳ Memuat...' : '⟳ Refresh'}
            </button>
          </div>
        </header>

        {/* Error banner */}
        {status === 'error' && (
          <div style={s.errorBanner}>
            ⚠️ {errorMsg}
          </div>
        )}

        {/* IDR rate info */}
        {idr && (
          <div style={s.fxBadge}>
            <span style={s.fxDot} />
            <span>Kurs USD/IDR: <strong>Rp {Math.round(idr).toLocaleString('id-ID')}</strong></span>
            <span style={s.fxSource}>via frankfurter.dev</span>
          </div>
        )}

        {/* Price cards */}
        <div style={s.cards}>
          {metals.map(m => (
            <PriceCard
              key={m.symbol}
              metal={m}
              data={prices[m.symbol]}
              idr={idr}
              isActive={active === m.symbol}
              onClick={() => setActive(m.symbol)}
            />
          ))}
        </div>

        {/* Chart section */}
        <div style={s.chartCard}>
          <div style={s.chartHeader}>
            <div>
              <p style={s.chartTitle}>{activeMetal?.emoji} {activeMetal?.name} — Riwayat Sesi Ini</p>
              <p style={s.chartSub}>{activeMetal?.symbol}/USD · diperbarui tiap 60 detik</p>
            </div>
            {activeData?.price && (
              <p style={s.chartPrice}>${activeData.price.toFixed(2)}</p>
            )}
          </div>
          <MiniChart data={activeHistory} />
        </div>

        {/* Converter */}
        <Converter priceUSD={activeData?.price} idr={idr} />

        {/* Footer */}
        <div style={s.footer}>
          <p>Data: <a href="https://gold-api.com" target="_blank" rel="noopener" style={s.link}>gold-api.com</a> · Kurs: <a href="https://frankfurter.dev" target="_blank" rel="noopener" style={s.link}>frankfurter.dev</a></p>
          <p style={{ marginTop: '3px', color: 'var(--text-3)' }}>Hanya untuk referensi, bukan saran investasi.</p>
        </div>
      </div>
    </div>
  )
}

const s = {
  root: {
    minHeight: '100vh',
    background: 'var(--bg)',
    padding: '20px 16px 48px',
  },
  container: {
    maxWidth: '620px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingBottom: '4px',
    flexWrap: 'wrap',
    gap: '8px',
  },
  title: {
    fontSize: '20px',
    fontWeight: '700',
    color: 'var(--text-1)',
    letterSpacing: '-0.3px',
  },
  subtitle: {
    fontSize: '12px',
    color: 'var(--text-3)',
    marginTop: '2px',
  },
  headerRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '4px',
  },
  updateTime: {
    fontSize: '11px',
    color: 'var(--text-3)',
  },
  refreshBtn: {
    background: 'var(--surface)',
    border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    padding: '5px 12px',
    fontSize: '12px',
    fontWeight: '500',
    color: 'var(--text-2)',
  },
  refreshBtnDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
  errorBanner: {
    background: '#FDF0EE',
    border: '1.5px solid #F5C6C0',
    borderRadius: 'var(--radius-sm)',
    padding: '10px 14px',
    fontSize: '13px',
    color: 'var(--red)',
    fontWeight: '500',
  },
  fxBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    fontSize: '12px',
    color: 'var(--text-2)',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    padding: '7px 12px',
  },
  fxDot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: 'var(--green)',
    flexShrink: 0,
  },
  fxSource: {
    marginLeft: 'auto',
    color: 'var(--text-3)',
    fontSize: '11px',
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: '10px',
  },
  chartCard: {
    background: 'var(--surface)',
    border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: '18px 18px 12px',
    boxShadow: 'var(--shadow)',
  },
  chartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '14px',
  },
  chartTitle: {
    fontWeight: '600',
    fontSize: '14px',
    color: 'var(--text-1)',
  },
  chartSub: {
    fontSize: '11px',
    color: 'var(--text-3)',
    marginTop: '2px',
  },
  chartPrice: {
    fontSize: '18px',
    fontWeight: '700',
    color: 'var(--gold)',
    letterSpacing: '-0.3px',
  },
  footer: {
    textAlign: 'center',
    fontSize: '11px',
    color: 'var(--text-2)',
    marginTop: '8px',
    lineHeight: 1.6,
  },
  link: {
    color: 'var(--gold)',
    textDecoration: 'none',
  },
}
