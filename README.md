# Notaku: Nota & Struk untuk UMKM

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Aplikasi web untuk pemilik warung, toko kecil, dan jasa yang ingin bikin nota atau struk dari HP, lalu mengirimnya ke pelanggan lewat WhatsApp. Gratis, tanpa login. Nama aplikasi di situs adalah Notaku; nama repo ini `notaq`.

**Coba langsung: https://nota.alfindigital.com**

## Yang bisa dilakukan

- Buat nota dengan item, diskon, dan catatan pelanggan; simpan daftar pelanggan dan preset item agar input lebih cepat.
- Struk bisa dibagikan sebagai gambar atau teks, termasuk kirim ke WhatsApp pelanggan.
- Riwayat semua nota dengan filter, dan halaman detail tiap nota.
- Beranda berisi jumlah nota, omset, dan laba kotor untuk hari ini atau bulan ini, ditambah grafik 7 hari. Laba dihitung bila harga modal diisi.
- Target omset harian dan bulanan (opsional) tampil sebagai bilah kemajuan. Mulai dari 3 nota, Beranda juga menampilkan catatan singkat seperti item terlaris dan hari paling ramai.
- Pengingat backup muncul bila backup terakhir lebih dari 7 hari dan ada 5 nota baru.
- Halaman pertanyaan umum ada di `/faq`.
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

Kode ini disamakan dengan versi yang tayang pada 30 Desember 2026. Situsnya dibangun di Lovable dan tidak ikut berubah saat repo ini diperbarui.

## Dokumen lain

[ROADMAP.md](ROADMAP.md) (rencana pengembangan) dan [AUDIT.md](AUDIT.md) (hasil audit kode).

## Teknologi

TanStack Start, React, TypeScript, Tailwind CSS, shadcn/ui.

## Lisensi

[MIT](LICENSE)
