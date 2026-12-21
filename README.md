# Notaku: Nota & Struk untuk UMKM

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Aplikasi web untuk pemilik warung, toko kecil, dan jasa yang ingin bikin nota atau struk dari HP, lalu mengirimnya ke pelanggan lewat WhatsApp. Gratis, tanpa login. Nama aplikasi di situs adalah Notaku; nama repo ini `notaq`.

**Coba langsung: https://notaq.lovable.app**

## Yang bisa dilakukan

- Buat nota dengan item, diskon, dan catatan pelanggan; simpan daftar pelanggan dan preset item agar input lebih cepat.
- Struk bisa dibagikan sebagai gambar atau teks, termasuk kirim ke WhatsApp pelanggan.
- Riwayat semua nota dengan filter, dan halaman detail tiap nota.
- Beranda berisi rekap omset hari ini dan bulan ini, grafik 7 hari, dan laba kotor bila harga modal diisi.
- Pengaturan usaha (nama, logo), backup dan restore data dalam file JSON.
- Bisa dipasang di HP (PWA) dan dibuka lagi tanpa internet setelah dibuka pertama kali.
- Data nota disimpan di browser (IndexedDB) dan tidak dikirim ke server aplikasi. Situs di Lovable menambahkan skrip statistik pengunjung miliknya sendiri.

Catatan penting: Safari iPhone bisa menghapus data situs yang tidak dibuka 7 hari bila belum ditambahkan ke Layar Utama. Pakai fitur backup secara berkala (lihat [AUDIT.md](AUDIT.md)).

## Jalankan di komputer sendiri

Repo ini memakai bun (`bun.lock`).

```bash
git clone https://github.com/alfindigital/notaq.git
cd notaq
bun install
bun run dev
```

Perintah lain: `bun run lint`, `bun run build`.

## Dokumen lain

[ROADMAP.md](ROADMAP.md) (rencana pengembangan) dan [AUDIT.md](AUDIT.md) (hasil audit kode).

## Teknologi

TanStack Start, React, TypeScript, Tailwind CSS, shadcn/ui.

## Lisensi

[MIT](LICENSE)
