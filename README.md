# Relay Console (Next.js + kvdb.io)

Dashboard -> pilih Sender/Receiver -> Sender tulis teks -> Receiver otomatis dapet (polling tiap 2 detik). API-nya lewat Next.js API route (`pages/api/message.js`) yang meneruskan request ke **kvdb.io** — jadi Bucket ID kamu aman di server, tidak kelihatan di kode browser (beda dari versi HTML polos sebelumnya).

## Sudah otomatis terisi

Bucket ID kamu (`EAUt2JLyN2XX2wd6qq3PMT`) sudah saya taruh sebagai default di `pages/api/message.js`, jadi **bisa langsung deploy tanpa setting apapun**. Tapi supaya lebih aman (Bucket ID tidak ikut ke-push ke GitHub secara telanjang di kode), disarankan pindahkan ke Environment Variable:

## Cara deploy ke Vercel

1. **Push ke GitHub** — push folder ini ke repo baru.
2. **Import ke Vercel** — https://vercel.com/new, pilih repo itu, framework Next.js otomatis kedeteksi.
3. **(Opsional tapi disarankan) Set Environment Variable:**
   - Di dashboard project Vercel, masuk **Settings -> Environment Variables**
   - Tambah:
     - Name: `KVDB_BUCKET_ID`
     - Value: `EAUt2JLyN2XX2wd6qq3PMT`
   - Redeploy setelah menambahkannya.
4. Selesai — buka URL project kamu dari 2 device berbeda, satu pilih Sender, satu pilih Receiver.

## Testing di lokal (opsional)

```
npm install
npm run dev
```
lalu buka `http://localhost:3000`. Tidak perlu setting apapun karena Bucket ID sudah ada default-nya di kode.

## Kalau nanti mau ganti Bucket ID

Bikin bucket baru:
```
curl.exe -d "email=kamu@contoh.com" https://kvdb.io
```
(Kalau di PowerShell dan `curl.exe` masih bentrok, pakai:
```powershell
Invoke-WebRequest -Uri "https://kvdb.io" -Method POST -Body "email=kamu@contoh.com"
```
Bucket ID ada di bagian `Content` hasilnya.)

Lalu ganti nilai `KVDB_BUCKET_ID` di Environment Variable Vercel (atau langsung di `pages/api/message.js` kalau tidak pakai env var).

## Catatan

- Tidak ada fitur tabel maupun "salin ke Excel" — sesuai request, cuma kotak teks polos yang bisa di-select manual.
- Tombol **Reset** ada di Sender maupun Receiver, menghapus pesan yang lagi tersimpan.
- kvdb.io itu layanan gratis pihak ketiga tanpa akun berbayar — cukup buat pemakaian ringan/personal. Kalau nanti butuh yang lebih serius/production-grade, bisa upgrade ke Vercel KV atau database lain.
