import { useEffect, useRef, useState } from 'react';
import { googleCalUrl } from '../utils';
import { Rings } from './Ornaments';
import { burst, vibrate } from '../effects';
import { scratchStart, scratchLevel, scratchStop, chime } from '../sound';

function useCountdown(target) {
  const calc = () => {
    const d = Math.max(0, new Date(target) - new Date());
    return {
      Days: Math.floor(d / 864e5),
      Hours: Math.floor((d / 36e5) % 24),
      Minutes: Math.floor((d / 6e4) % 60),
      Seconds: Math.floor((d / 1e3) % 60),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id); }, [target]);
  return t;
}

// ── Interactive gold-foil scratch card ──────────────────────────
// sparkles under the finger, scratch sound, haptics, live progress,
// then foil dissolves + confetti + chime when 50% is cleared.
function ScratchCard({ children }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const last = useRef(null);
  const moves = useRef(0);
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [sparks, setSparks] = useState([]);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    // offsetWidth ignores CSS transforms (the card zooms in on scroll)
    const width = c.offsetWidth, height = c.offsetHeight;
    const dpr = window.devicePixelRatio || 1;
    c.width = width * dpr; c.height = height * dpr;
    ctx.scale(dpr, dpr);

    const g = ctx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, '#8a6a22'); g.addColorStop(0.25, '#ecd388');
    g.addColorStop(0.5, '#b8902f'); g.addColorStop(0.75, '#f5df98'); g.addColorStop(1, '#94722a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 1;
    for (let i = -height; i < width; i += 6) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + height, height); ctx.stroke(); }
    // little hearts pattern
    ctx.fillStyle = 'rgba(125,16,35,.10)'; ctx.font = '14px serif';
    for (let y = 18; y < height; y += 30) for (let x = (y / 30) % 2 ? 10 : 25; x < width; x += 30) ctx.fillText('♥', x, y);
    ctx.fillStyle = '#5a3d0c'; ctx.textAlign = 'center';
    ctx.font = '600 14px Cinzel, serif';
    ctx.fillText('SCRATCH & REVEAL', width / 2, height / 2 - 2);
    ctx.font = 'italic 15px "Cormorant Garamond", serif';
    ctx.fillText('the day we say “I do”', width / 2, height / 2 + 20);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = '#000'; // fully opaque = fully erases
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 44;
  }, []);

  const pos = (e) => {
    const c = canvasRef.current;
    const r = c.getBoundingClientRect();
    const k = c.offsetWidth / r.width; // undo any CSS scale
    return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
  };

  const spark = (p) => {
    const id = Math.random();
    setSparks((s) => [...s.slice(-14), { id, ...p, dx: (Math.random() - 0.5) * 60, dy: -20 - Math.random() * 40 }]);
    setTimeout(() => setSparks((s) => s.filter((k) => k.id !== id)), 700);
  };

  const measure = () => {
    const c = canvasRef.current;
    const { data } = c.getContext('2d').getImageData(0, 0, c.width, c.height);
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 80) { total++; if (data[i] === 0) clear++; }
    const pct = Math.round((clear / total) * 100);
    setProgress(pct);
    if (pct >= 50 && !done) finish();
  };

  const finish = () => {
    setDone(true); scratchStop(); chime(); vibrate([30, 60, 30, 60, 80]);
    const r = wrapRef.current.getBoundingClientRect();
    burst({ x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight, count: 140 });
  };

  const down = (e) => {
    if (done) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setStarted(true);
    last.current = pos(e);
    scratchStart();
    move(e);
  };

  const move = (e) => {
    if (!last.current || done) return;
    const p = pos(e);
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath(); ctx.moveTo(last.current.x, last.current.y); ctx.lineTo(p.x + 0.1, p.y); ctx.stroke();
    const dist = Math.hypot(p.x - last.current.x, p.y - last.current.y);
    scratchLevel(dist / 120);
    last.current = p;
    moves.current++;
    if (moves.current % 3 === 0) spark(p);
    if (moves.current % 8 === 0) { vibrate(6); measure(); }
  };

  const up = () => { if (!last.current) return; last.current = null; scratchStop(); measure(); };

  return (
    <div ref={wrapRef} className={`scratch ${started ? 'scratch--started' : ''} ${done ? 'scratch--done' : ''}`}>
      <div className="scratch__under">{children}</div>
      <canvas ref={canvasRef} className="scratch__foil"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      {!started && <span className="scratch__hint" aria-hidden="true">☝</span>}
      {sparks.map((s) => (
        <span key={s.id} className="spark" style={{ left: s.x, top: s.y, '--dx': `${s.dx}px`, '--dy': `${s.dy}px` }} />
      ))}
      <div className="scratch__bar"><span style={{ width: `${done ? 100 : Math.min(100, progress * 2)}%` }} /></div>
    </div>
  );
}

export default function Countdown({ data }) {
  const t = useCountdown(data.dateISO);
  const ev = data.events[0];
  return (
    <div className="countdown">
      <ScratchCard>
              <Rings size={40} className="scratch__rings" />
        <p className="script scratch__title">Save the Date</p>
        <div className="sd">
          <span className="sd__side">{data.dayLabel}</span>
          <span className="sd__day">28</span>
          <span className="sd__side">2026</span>
        </div>
        <p className="sd__month">December</p>
        <p className="scratch__time">{ev.time} · {ev.venue}</p>
      </ScratchCard>

      <div className="tiles">
        {Object.entries(t).map(([k, v]) => (
          <div className="tile" key={k}>
            <span className="tile__n" key={v}>{String(v).padStart(2, '0')}</span>
            <span className="tile__l">{k}</span>
          </div>
        ))}
      </div>

      <a className="btn btn--ghost" target="_blank" rel="noreferrer"
        href={googleCalUrl({ ...ev, title: `Wedding of ${data.groom.name} & ${data.bride.name}` })}>
        <CalIcon /> Add to Google Calendar
      </a>
    </div>
  );
}

export const CalIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);