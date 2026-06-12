# Gold Tracker 🥇

React app untuk memantau harga emas, perak, dan platina secara real-time.

## API yang Digunakan

| API | Fungsi | Key |
|-----|--------|-----|
| [gold-api.com](https://gold-api.com) | Harga XAU, XAG, XPT | ❌ Tidak perlu |
| [frankfurter.dev](https://frankfurter.dev) | Kurs USD → IDR | ❌ Tidak perlu |

Kedua API sepenuhnya **gratis, tanpa API key, tanpa rate limit** untuk real-time.

## Fitur

- Harga emas, perak, platina dalam USD & IDR
- Harga per gram (IDR) otomatis dihitung
- Badge naik/turun vs fetch sebelumnya
- Sparkline chart dari riwayat sesi (tersimpan di localStorage)
- Kalkulator konversi gram/oz → IDR/USD
- Auto-refresh tiap 60 detik
- Kurs USD/IDR real-time

## Cara Jalankan

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Build

```bash
npm run build
```
