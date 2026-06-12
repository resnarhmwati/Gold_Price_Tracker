import { useState, useEffect, useCallback, useRef } from 'react'

// gold-api.com — free, no key, CORS enabled
const GOLD_API   = 'https://api.gold-api.com/price'
// frankfurter.dev — free exchange rates, no key
const FX_API     = 'https://api.frankfurter.dev/v1/latest?base=USD&symbols=IDR'

const METALS = [
  { symbol: 'XAU', name: 'Emas',   unit: 'oz', emoji: '🥇' },
  { symbol: 'XAG', name: 'Perak',  unit: 'oz', emoji: '🥈' },
  { symbol: 'XPT', name: 'Platina',unit: 'oz', emoji: '⬜' },
]

// localStorage history key
const HISTORY_KEY = 'gold_tracker_history'
const MAX_HISTORY = 48 // max data points

function saveHistory(symbol, usdPerOz) {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    const all = raw ? JSON.parse(raw) : {}
    if (!all[symbol]) all[symbol] = []
    all[symbol].push({ t: Date.now(), v: usdPerOz })
    if (all[symbol].length > MAX_HISTORY) all[symbol] = all[symbol].slice(-MAX_HISTORY)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(all))
  } catch {}
}

function loadHistory(symbol) {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    const all = raw ? JSON.parse(raw) : {}
    return all[symbol] || []
  } catch { return [] }
}

export function useGoldPrice() {
  const [prices, setPrices]     = useState({}) // { XAU: { price, prev, change, changePct }, ... }
  const [idr, setIdr]           = useState(null) // USD -> IDR rate
  const [history, setHistory]   = useState(() =>
    Object.fromEntries(METALS.map(m => [m.symbol, loadHistory(m.symbol)]))
  )
  const [lastUpdate, setLastUpdate] = useState(null)
  const [status, setStatus]     = useState('idle') // idle | loading | ok | error
  const [errorMsg, setErrorMsg] = useState('')
  const prevPrices              = useRef({})

  const fetchAll = useCallback(async () => {
    setStatus('loading')
    try {
      // Fetch all metals + IDR rate in parallel
      const metalFetches = METALS.map(m =>
        fetch(`${GOLD_API}/${m.symbol}`).then(r => { if (!r.ok) throw new Error(r.status); return r.json() })
      )
      const fxFetch = fetch(FX_API).then(r => r.json()).catch(() => null)

      const [fxData, ...metalResults] = await Promise.all([fxFetch, ...metalFetches])

      if (fxData?.rates?.IDR) setIdr(fxData.rates.IDR)

      const next = {}
      metalResults.forEach((data, i) => {
        const sym  = METALS[i].symbol
        const price = data.price ?? data.Price ?? data.rate ?? null
        if (price == null) return
        const prev = prevPrices.current[sym]?.price ?? null
        next[sym] = {
          price,
          prev,
          change:    prev != null ? price - prev : null,
          changePct: prev != null ? ((price - prev) / prev) * 100 : null,
        }
        saveHistory(sym, price)
      })

      prevPrices.current = next
      setPrices(next)
      setHistory(Object.fromEntries(
        METALS.map(m => [m.symbol, loadHistory(m.symbol)])
      ))
      setLastUpdate(new Date())
      setStatus('ok')
      setErrorMsg('')
    } catch (e) {
      setStatus('error')
      setErrorMsg('Gagal mengambil data. Periksa koneksi internet.')
    }
  }, [])

  // Fetch on mount, then every 60 seconds
  useEffect(() => {
    fetchAll()
    const interval = setInterval(fetchAll, 60_000)
    return () => clearInterval(interval)
  }, [fetchAll])

  return { prices, idr, history, lastUpdate, status, errorMsg, metals: METALS, refetch: fetchAll }
}
