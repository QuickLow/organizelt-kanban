# OrganizeIt — Mini Kanban Board

Aplikasi manajemen tugas sederhana berbasis **Next.js** dan siap deploy ke **Vercel**, dibuat untuk membantu tim kecil (5 orang) melacak progres tugas secara visual tanpa tenggelam di chat.

## Fitur Utama

- **3 Kolom Permanen**:
  - `Akan Dikerjakan`
  - `Sedang Dikerjakan`
  - `Selesai`
- **CRUD Kartu Tugas Sederhana**:
  - **Buat**: Tambah tugas baru cukup dengan **Judul Tugas** (otomatis masuk ke kolom *Akan Dikerjakan*).
  - **Edit**: Ubah judul tugas langsung di dalam kartu.
  - **Hapus**: Hapus tugas dengan konfirmasi cepat di dalam kartu.
- **Pindah Status Dua Cara**:
  - Gunakan **dropdown status** langsung di dalam kartu (mudah di desktop maupun mobile/tablet).
  - Atau gunakan **drag-and-drop** antar kolom.
- **Penyimpanan Lokal Otomatis**: Tugas tersimpan di `localStorage` browser sehingga tidak hilang saat halaman di-refresh.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Deploy ke Vercel

Proyek ini tidak membutuhkan konfigurasi environment variable tambahan. Hubungkan repositori ke Vercel atau jalankan `vercel` CLI untuk langsung men-deploy.
