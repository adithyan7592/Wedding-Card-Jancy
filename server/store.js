// Data layer: MongoDB when MONGO_URI is set, otherwise an in-memory fallback
// so the card still runs locally without a database.
const mongoose = require('mongoose');
const Wish = require('./models/Wish');
const Rsvp = require('./models/Rsvp');

let useMongo = false;
const mem = { wishes: [], rsvps: [] };

async function connect(uri) {
  if (!uri) {
    console.warn('⚠  MONGO_URI not set – using in-memory store (data resets on restart)');
    return;
  }
  await mongoose.connect(uri);
  useMongo = true;
  console.log('✓ MongoDB connected');
}

const store = {
  async listWishes() {
    if (useMongo) return Wish.find().sort({ createdAt: -1 }).limit(100).lean();
    return mem.wishes.slice(0, 100);
  },
  async addWish(data) {
    if (useMongo) return (await Wish.create(data)).toObject();
    const w = { _id: String(Date.now()), ...data, createdAt: new Date() };
    mem.wishes.unshift(w);
    return w;
  },
  async addRsvp(data) {
    if (useMongo) return (await Rsvp.create(data)).toObject();
    const r = { _id: String(Date.now()), ...data, createdAt: new Date() };
    mem.rsvps.unshift(r);
    return r;
  },
  async listRsvps() {
    if (useMongo) return Rsvp.find().sort({ createdAt: -1 }).lean();
    return mem.rsvps;
  },
};

module.exports = { connect, store };
