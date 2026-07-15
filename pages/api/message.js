// Bucket ID kvdb.io kamu. Idealnya taruh di Environment Variable Vercel bernama
// KVDB_BUCKET_ID, tapi kalau belum di-set, kode ini otomatis pakai nilai default
// di bawah supaya tetap jalan.
const BUCKET_ID = process.env.KVDB_BUCKET_ID || 'EAUt2JLyN2XX2wd6qq3PMT';
const MESSAGE_KEY = 'latest_message';
const KVDB_URL = `https://kvdb.io/${BUCKET_ID}/${MESSAGE_KEY}`;

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { text } = req.body || {};

    if (!text || typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Field "text" wajib diisi dan tidak boleh kosong.' });
    }

    const payload = {
      id: Date.now() + '_' + Math.random().toString(36).slice(2, 8),
      text: text,
      time: Date.now(),
    };

    try {
      const kvRes = await fetch(KVDB_URL, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (!kvRes.ok) {
        return res.status(502).json({ error: 'kvdb.io menolak permintaan.', status: kvRes.status });
      }
      return res.status(200).json({ ok: true, message: payload });
    } catch (err) {
      return res.status(500).json({ error: 'Gagal menyimpan pesan.', detail: String(err) });
    }
  }

  if (req.method === 'GET') {
    try {
      const kvRes = await fetch(KVDB_URL);
      if (kvRes.status === 404) {
        return res.status(200).json({ message: null });
      }
      if (!kvRes.ok) {
        return res.status(502).json({ error: 'kvdb.io menolak permintaan.', status: kvRes.status });
      }
      const raw = await kvRes.text();
      let parsed = null;
      try {
        parsed = JSON.parse(raw);
      } catch (e) {
        parsed = { id: 'raw', text: raw, time: Date.now() };
      }
      return res.status(200).json({ message: parsed });
    } catch (err) {
      return res.status(500).json({ error: 'Gagal mengambil pesan.', detail: String(err) });
    }
  }

  if (req.method === 'DELETE') {
    try {
      await fetch(KVDB_URL, { method: 'DELETE' });
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ error: 'Gagal reset pesan.', detail: String(err) });
    }
  }

  res.setHeader('Allow', ['GET', 'POST', 'DELETE']);
  res.status(405).json({ error: 'Method not allowed' });
}
