import { useState } from 'react';
import { postRsvp } from '../api';
import { burst } from '../effects';

const OPTIONS = [
  ['both', 'Church & Reception'],
  ['wedding', 'Church only'],
  ['reception', 'Reception only'],
  ['no', "Can't make it"],
];

export default function Rsvp() {
  const [f, setF] = useState({ name: '', phone: '', guests: 1, attending: 'both' });
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!f.name.trim()) return setErr('Please enter your name.');
    setBusy(true); setErr('');
    try { await postRsvp(f); setDone(true); if (f.attending !== 'no') burst(); }catch (e2) { setErr(e2.message); }
    setBusy(false);
  };

  if (done)
    return (
      <div className="card rsvp-done">
        <p className="script big">Thank you!</p>
        <p>{f.attending === 'no' ? 'We will miss you — thank you for your prayers.' : 'We can’t wait to celebrate with you.'}</p>
      </div>
    );

  return (
    <form className="card form" onSubmit={submit}>
      <input placeholder="Your name" value={f.name} maxLength={60}
        onChange={(e) => setF({ ...f, name: e.target.value })} />
      <input placeholder="Phone (optional)" value={f.phone} maxLength={20} inputMode="tel"
        onChange={(e) => setF({ ...f, phone: e.target.value })} />
      <div className="chips">
        {OPTIONS.map(([v, l]) => (
          <button type="button" key={v} className={`chip ${f.attending === v ? 'on' : ''}`}
            onClick={() => setF({ ...f, attending: v })}>{l}</button>
        ))}
      </div>
      {f.attending !== 'no' && (
        <div className="stepper">
          <span>Guests</span>
          <button type="button" onClick={() => setF({ ...f, guests: Math.max(1, f.guests - 1) })}>−</button>
          <strong>{f.guests}</strong>
          <button type="button" onClick={() => setF({ ...f, guests: Math.min(20, f.guests + 1) })}>+</button>
        </div>
      )}
      {err && <p className="form__err">{err}</p>}
      <button className="btn btn--solid" disabled={busy}>{busy ? 'Sending…' : 'Confirm attendance'}</button>
    </form>
  );
}
