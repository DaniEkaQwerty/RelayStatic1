# Relay Console (Next.js + Vercel KV)

Dashboard -> pilih Sender/Receiver -> Sender tulis teks -> Receiver otomatis dapet (polling tiap 2 detik). API-nya lewat Next.js API route (`pages/api/message.js`) yang nyimpen data di **Vercel KV** — database resmi dari Vercel sendiri, satu ekosistem sama tempat kamu deploy, jadi jauh lebih stabil dibanding layanan pihak ketiga.

## Cara deploy ke Vercel

1. **Push ke GitHub** — push folder ini ke repo baru.
2. **Import ke Vercel** — https://vercel.com/new, pilih repo itu, framework Next.js otomatis kedeteksi, klik Deploy.
3. **Tambah database Vercel KV (WAJIB, biar data tersimpan beneran antar device):**
   - Setelah project ke-deploy, buka project itu di dashboard Vercel
   - Masuk tab **Storage** -> **Create Database** -> pilih **KV** (gratis di tier Hobby)
   - Setelah dibuat, klik **Connect Project**, pilih project ini
   - Vercel otomatis nambahin environment variable `KV_REST_API_URL` dan `KV_REST_API_TOKEN` ke project kamu
   - Buka tab **Deployments**, klik titik tiga (⋯) di deployment terakhir -> **Redeploy**, supaya environment variable barunya kepakai
4. Selesai — buka URL project kamu dari 2 device berbeda, satu pilih Sender, satu pilih Receiver.

## Testing di lokal (opsional)

```
npm install
npm run dev
```
lalu buka `http://localhost:3000`. Tanpa Vercel KV tersambung, otomatis pakai fallback memory sementara (cukup buat cek tampilan doang, data akan hilang tiap restart server).

## Catatan

- Tidak ada fitur tabel maupun "salin ke Excel" — sesuai request, cuma kotak teks polos yang bisa di-select manual.
- Tombol **Reset** ada di Sender maupun Receiver, menghapus pesan yang lagi tersimpan.
- Vercel KV di tier Hobby (gratis) sudah lebih dari cukup untuk pemakaian seperti ini.
