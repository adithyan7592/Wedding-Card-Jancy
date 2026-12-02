# Wedding Invitation — MERN

A crimson & gold digital wedding card. It opens like a book, then shows a scrolling invitation with the couple, the family, a scratch-to-reveal countdown, venue cards with directions, an RSVP form, a blessings wall and WhatsApp sharing.

## Edit the details
Everything lives in **`server/config/wedding.json`**: names, photos, date, venues, map links, family and Bible verses.
- Photos: put the images in `client/public/` (e.g. `groom.jpg`) and set `"photo": "/groom.jpg"`.
- Music (optional): add `client/public/music.mp3`. The music button only appears when the file exists.

## Run locally
```bash
npm run install:all
cp server/.env.example server/.env   # add your MongoDB URI (or leave it blank for the in-memory store)
npm run dev                           # React on :5173, API on :5000
```

## Production
```bash
npm run build      # builds the React app into client/dist
npm start          # Express serves the API + the built site on PORT
```
Deploy to Render, Railway or a VPS as a single Node service. Build command: `npm run install:all && npm run build`. Start command: `npm start`. Set `MONGO_URI` and `ADMIN_KEY`.

## API
| Method | Route | Purpose |
|---|---|---|
| GET  | /api/wedding | wedding details |
| GET/POST | /api/wishes | blessings wall (`{name, message}`) |
| POST | /api/rsvp | RSVP (`{name, phone, guests, attending}`) |
| GET  | /api/rsvp?key=ADMIN_KEY | view all RSVPs |
