import { useState } from 'react'
import { formatUSD, formatIDR } from '../utils'

const TROY_OZ = 31.1035

export function Converter({ priceUSD, idr }) {
  const [amount, setAmount]   = useState('')
  const [unit, setUnit]       = useState('gram') // 'gram' | 'oz'
  const [currency, setCurrency] = useState('IDR') // 'IDR' | 'USD'

  if (!priceUSD) return null

  function handleInput(e) {
    setAmount(e.target.value.replace(/[^0-9.,]/g, ''))
  }

  const numAmount = parseFloat(String(amount).replace(',', '.')) || 0
  const amountInOz = unit === 'gram' ? numAmount / TROY_OZ : numAmount
  const valueUSD   = amountInOz * priceUSD
  const valueIDR   = idr ? valueUSD * idr : null

  const resultStr = currency === 'IDR'
    ? (valueIDR != null ? formatIDR(valueIDR) : '—')
    : formatUSD(valueUSD)

  return (
    <div style={styles.wrap}>
      <p style={styles.label}>Kalkulator</p>
      <div style={styles.row}>
        <input
          type="text"
          inputMode="decimal"
          placeholder="0"
          value={amount}
          onChange={handleInput}
          style={styles.input}
        />
        <select value={unit} onChange={e => setUnit(e.target.value)} style={styles.select}>
          <option value="gram">gram</option>
          <option value="oz">troy oz</option>
        </select>
        <span style={styles.eq}>=</span>
        <select value={currency} onChange={e => setCurrency(e.target.value)} style={styles.select}>
          <option value="IDR">IDR</option>
          <option value="USD">USD</option>
        </select>
      </div>
      <p style={styles.result}>
        {numAmount > 0 ? resultStr : <span style={{ color: 'var(--text-3)' }}>Masukkan jumlah</span>}
      </p>
    </div>
  )
}

const styles = {
  wrap: {
    background: 'var(--gold-light)',
    border: '1.5px solid #E8D49A',
    borderRadius: 'var(--radius)',
    padding: '16px 18px',
  },
  label: {
    fontSize: '11px',
    fontWeight: '600',
    color: 'var(--gold)',
    textTransform: 'uppercase',
    letterSpacing: '0.6px',
    marginBottom: '10px',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap',
  },
  input: {
    width: '100px',
    border: '1.5px solid #D4B96A',
    borderRadius: 'var(--radius-sm)',
    padding: '7px 10px',
    outline: 'none',
    background: 'var(--surface)',
    color: 'var(--text-1)',
    fontWeight: '600',
    fontSize: '15px',
  },
  select: {
    border: '1.5px solid #D4B96A',
    borderRadius: 'var(--radius-sm)',
    padding: '7px 10px',
    outline: 'none',
    background: 'var(--surface)',
    color: 'var(--text-2)',
    fontWeight: '500',
  },
  eq: {
    color: 'var(--text-3)',
    fontWeight: '500',
    fontSize: '16px',
  },
  result: {
    marginTop: '10px',
    fontSize: '20px',
    fontWeight: '700',
    color: 'var(--gold)',
    letterSpacing: '-0.3px',
  },
}
