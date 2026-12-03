import { useEffect, useRef, useState } from 'react';
import wedding from '@config/wedding.json';
import BookIntro from './components/BookIntro';
import Petals from './components/Petals';
import Reveal from './components/Reveal';
import Countdown from './components/Countdown';
import Events from './components/Events';
import Wishes from './components/Wishes';
import Rsvp from './components/Rsvp';
import { Cross, Rings, Divider, FloralCorner } from './components/Ornaments';
import { copyText } from './utils';
import SplitText from './components/SplitText';

export default function App() {
  const [data, setData] = useState(wedding);
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [hasMusic, setHasMusic] = useState(Boolean(wedding.music));
  const [scrollPct, setScrollPct] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);
  const audio = useRef(null);

  // Fresh details from the API (falls back to bundled config)
  useEffect(() => {
    fetch('/api/wedding').then((r) => r.ok && r.json()).then((d) => d && d.bride && setData(d)).catch(() => {});
  }, []);

  // ── Background music ──
  useEffect(() => {
    if (!data.music) return setHasMusic(false);
    const a = new Audio(data.music);
    a.loop = true; a.preload = 'auto'; a.volume = 0;
    a.addEventListener('error', () => setHasMusic(false));
    audio.current = a;
    // pause when the tab/app goes to background, resume when back
    const vis = () => { if (document.hidden) a.pause(); else if (a.dataset.on === '1') a.play().catch(() => {}); };
    document.addEventListener('visibilitychange', vis);
    return () => { a.pause(); document.removeEventListener('visibilitychange', vis); };
  }, [data.music]);

  const fadeTo = (a, target, ms = 1500) => {
    const start = a.volume, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      a.volume = Math.min(1, Math.max(0, start + (target - start) * k));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // called INSIDE the tap on the seal → allowed to autoplay on iPhone/Android
  const startMusic = () => {
    const a = audio.current; if (!a) return;
    a.currentTime = 0; a.volume = 0;
    a.play().then(() => { a.dataset.on = '1'; setMusicOn(true); fadeTo(a, 0.55, 2500); }).catch(() => {});
  };

  // ── Scroll progress + parallax ──
  useEffect(() => {
    if (!opened) return;
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setScrollPct(h > 0 ? (scrollY / h) * 100 : 0);
      document.documentElement.style.setProperty('--sy', scrollY);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [opened]);

  const handleOpened = () => {
    setOpened(true);
    window.scrollTo(0, 0);
  };

  const toggleMusic = () => {
    const a = audio.current; if (!a) return;
    if (musicOn) { a.dataset.on = '0'; fadeTo(a, 0, 400); setTimeout(() => a.pause(), 420); setMusicOn(false); }
    else { a.play().then(() => { a.dataset.on = '1'; setMusicOn(true); fadeTo(a, 0.55, 800); }).catch(() => {}); }
  };

  const replay = () => {
    if (audio.current) { audio.current.pause(); audio.current.dataset.on = '0'; }
    setMusicOn(false);
    window.scrollTo({ top: 0 });
    setOpened(false);
  };

  const shareText = `You're warmly invited to the wedding of ${data.groom.name} & ${data.bride.name} on ${data.dateLabel}. ${window.location.href}`;

  if (!opened) return <BookIntro data={data} onStart={startMusic} onOpened={handleOpened} />;

  const couple = [
    { ...data.groom, role: 'The Groom' },
    { ...data.bride, role: 'The Bride' },
  ];

  return (
    <main className="invite">
      <div className="progress" style={{ width: `${scrollPct}%` }} />
      <Petals count={16} />

      <div className="fab">
        {hasMusic && (
          <button onClick={toggleMusic} aria-label="Toggle music" className={musicOn ? 'on' : ''}>
            {musicOn ? <span className="eq"><i /><i /><i /></span> : '♪'}
          </button>
        )}
        <button onClick={replay} aria-label="Replay">↺</button>
      </div>

      {/* ── HERO ───────────────────────────── */}
      <section className="hero">
        <FloralCorner className="fc tl" />
        <FloralCorner className="fc tr" flip />
        <div className="arch">
          <Reveal><Cross size={20} className="crimson" /></Reveal>
          <Reveal delay={120}><p className="eyebrow">With the blessings of God Almighty</p></Reveal>
          <Reveal delay={240}>
            <p className="lede">Together with our families, we joyfully invite you to celebrate the sacrament of Holy Matrimony of</p>
          </Reveal>
          <h1 className="script name"><SplitText text={data.groom.name} delay={500} /></h1>
          <Reveal delay={900} variant="zoom"><span className="script amp-big">&amp;</span></Reveal>
          <h1 className="script name"><SplitText text={data.bride.name} delay={1100} /></h1>
          <Reveal delay={700}><Divider className="gold" /></Reveal>
          <Reveal delay={800}>
            <p className="hero__date">{data.dayLabel}, {data.dateLabel}</p>
            <p className="hero__venue">{data.events[0].time} · {data.events[0].venue}, Karottukara</p>
          </Reveal>
          <div className="scroll-hint">Scroll<span /></div>
        </div>
      </section>

      {/* ── VERSE ──────────────────────────── */}
      <section className="section section--wine">
        <Reveal variant="blur">
          <Rings size={52} className="gold" />
          <p className="verse">“{data.verse.text}”</p>
          <p className="verse__ref">{data.verse.ref}</p>
        </Reveal>
      </section>

      {/* ── COUPLE ─────────────────────────── */}
      <section className="section">
        <Reveal><p className="eyebrow">Two souls · One covenant</p></Reveal>
        <Reveal><h2 className="h2">The Couple</h2></Reveal>
        <div className="couple">
          {couple.map((p, i) => (
            <Reveal key={p.role} delay={i * 160} variant={i ? 'right' : 'left'} className="person">
              <div className="portrait">
                {p.photo
  ? <img src={p.photo} alt={p.fullName} width="240" height="240" loading="lazy" decoding="async" />
  : <span className="script">{p.name[0]}</span>}
              </div>
              <p className="eyebrow eyebrow--sm">{p.role}</p>
              <h3 className="person__name">{p.fullName}</h3>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FAMILY ─────────────────────────── */}
      <section className="section section--blush">
        <Reveal><p className="eyebrow">With love &amp; prayers</p></Reveal>
        <Reveal><h2 className="h2">Our Family</h2></Reveal>
        <Reveal variant="flip" className="card family">
          <p className="family__house">{data.family.house}</p>
          <p className="family__addr">{data.family.address}</p>
          <Divider className="gold" />
          <ul>
            {data.family.members.map((m) => (
              <li key={m.name}><strong>{m.name}</strong><span>{m.relation}</span></li>
            ))}
          </ul>
          <p className="family__note">{data.family.note}</p>
        </Reveal>
      </section>

      {/* ── SAVE THE DATE ──────────────────── */}
      <section className="section">
        <Reveal><p className="eyebrow">Save the blessed day</p></Reveal>
        <Reveal><h2 className="h2">Wedding Countdown</h2></Reveal>
        <Reveal variant="zoom"><Countdown data={data} /></Reveal>
      </section>

      {/* ── EVENTS ─────────────────────────── */}
      <section className="section section--blush">
        <Reveal><p className="eyebrow">Ceremony &amp; Venue</p></Reveal>
        <Reveal><h2 className="h2">Where &amp; When</h2></Reveal>
        <Events data={data} />
      </section>

      {/* ── VERSE 2 ────────────────────────── */}
      <section className="section section--wine">
        <Reveal variant="blur">
          <Cross size={18} className="gold" />
          <p className="verse">“{data.verse2.text}”</p>
          <p className="verse__ref">{data.verse2.ref}</p>
        </Reveal>
      </section>

      {/* ── RSVP ───────────────────────────── */}
      <section className="section">
        <Reveal><p className="eyebrow">Kindly let us know</p></Reveal>
        <Reveal><h2 className="h2">Will you join us?</h2></Reveal>
        <Reveal><Rsvp /></Reveal>
      </section>

      {/* ── WISHES ─────────────────────────── */}
      <section className="section section--blush">
        <Reveal><p className="eyebrow">Wedding blessings</p></Reveal>
        <Reveal><h2 className="h2">Send your Wishes</h2></Reveal>
        <Reveal><Wishes /></Reveal>
      </section>

      {/* ── CLOSING ────────────────────────── */}
      <section className="section closing">
        <FloralCorner className="fc bl" />
        <FloralCorner className="fc br" flip />
        <Reveal><Divider className="gold" /></Reveal>
        <Reveal><p className="closing__text">{data.closing}</p></Reveal>
        <Reveal variant="zoom"><p className="script closing__sign">{data.groom.name} &amp; {data.bride.name}</p></Reveal>
        <Reveal className="closing__actions">
          <a className="btn btn--wa" target="_blank" rel="noreferrer"
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}>Share on WhatsApp</a>
          <div className="row">
            <button className="btn btn--ghost btn--sm"
              onClick={async () => { await copyText(window.location.href); setLinkCopied(true); setTimeout(() => setLinkCopied(false), 1800); }}>
              {linkCopied ? '✓ Link copied' : 'Copy Link'}
            </button>
            <button className="btn btn--ghost btn--sm" onClick={replay}>↺ Replay</button>
          </div>
        </Reveal>
        <p className="footer-note">Made with love · {data.dateLabel}</p>
      </section>
    </main>
  );
}