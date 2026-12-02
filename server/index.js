require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const { connect, store } = require('./store');
const wedding = require('./config/wedding.json');

const app = express();
app.use(cors());
app.use(express.json({ limit: '20kb' }));

const clean = (s, n) => String(s || '').replace(/<[^>]*>/g, '').trim().slice(0, n);

// ── API ──────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.get('/api/wedding', (_req, res) => res.json(wedding));

app.get('/api/wishes', async (_req, res, next) => {
  try { res.json(await store.listWishes()); } catch (e) { next(e); }
});

app.post('/api/wishes', async (req, res, next) => {
  try {
    const name = clean(req.body.name, 60);
    const message = clean(req.body.message, 400);
    if (!name || !message) return res.status(400).json({ error: 'Name and message are required' });
    res.status(201).json(await store.addWish({ name, message }));
  } catch (e) { next(e); }
});

app.post('/api/rsvp', async (req, res, next) => {
  try {
    const name = clean(req.body.name, 60);
    if (!name) return res.status(400).json({ error: 'Name is required' });
    const guests = Math.min(20, Math.max(1, parseInt(req.body.guests, 10) || 1));
    const attending = ['both', 'wedding', 'reception', 'no'].includes(req.body.attending)
      ? req.body.attending : 'both';
    res.status(201).json(await store.addRsvp({ name, phone: clean(req.body.phone, 20), guests, attending }));
  } catch (e) { next(e); }
});

// Simple admin view of RSVPs: /api/rsvp?key=ADMIN_KEY
app.get('/api/rsvp', async (req, res, next) => {
  try {
    if (!process.env.ADMIN_KEY || req.query.key !== process.env.ADMIN_KEY)
      return res.status(401).json({ error: 'Unauthorized' });
    res.json(await store.listRsvps());
  } catch (e) { next(e); }
});

// ── Serve React build in production ──────────────────
const dist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

const PORT = process.env.PORT || 5000;
connect(process.env.MONGO_URI)
  .catch((e) => console.error('Mongo connection failed, using memory store:', e.message))
  .finally(() => app.listen(PORT, () => console.log(`✓ Server on http://localhost:${PORT}`)));
