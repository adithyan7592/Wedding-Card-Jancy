import { useEffect, useState } from 'react';
import { getWishes, postWish } from '../api';
import { burst } from '../effects';

export default function Wishes() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: '', message: '' });
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [err, setErr] = useState('');

  useEffect(() => { getWishes().then(setList); }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return setErr('Please add your name and a few words.');
    setErr(''); setState('sending');
    try {
      const w = await postWish(form);
      setList((l) => [w, ...l]);
      setForm({ name: '', message: '' });
      setState('sent');
      burst({ y: 0.6, count: 70 });
      setTimeout(() => setState('idle'), 2500);
    } catch (e2) { setErr(e2.message); setState('error'); }
  };

  return (
    <div className="wishes">
      <form className="card form" onSubmit={submit}>
        <input placeholder="Your name" maxLength={60} value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <textarea placeholder="Your blessings & prayers for the couple…" rows={3} maxLength={400}
          value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        {err && <p className="form__err">{err}</p>}
        <button className="btn btn--solid" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : state === 'sent' ? '♥ Blessing sent' : '♥ Send your blessings'}
        </button>
      </form>

      {list.length > 0 && (
        <div className="wish-list">
          <p className="eyebrow eyebrow--sm">Blessings from loved ones</p>
          {list.slice(0, 30).map((w) => (
            <blockquote className="wish" key={w._id}>
              <p>“{w.message}”</p>
              <cite>— {w.name}</cite>
            </blockquote>
          ))}
        </div>
      )}
    </div>
  );
}
