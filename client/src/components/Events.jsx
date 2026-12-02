import { useState } from 'react';
import Reveal from './Reveal';
import { ChurchIcon, GlassIcon } from './Ornaments';
import { CalIcon } from './Countdown';
import { googleCalUrl, copyText } from '../utils';

export default function Events({ data }) {
  const [copied, setCopied] = useState('');
  const copy = async (ev) => {
    await copyText(`${ev.venue}, ${ev.address}\n${ev.mapUrl}`);
    setCopied(ev.key); setTimeout(() => setCopied(''), 1800);
  };

  return (
    <div className="events">
      {data.events.map((ev, i) => (
       <Reveal key={ev.key} delay={i * 140} variant={i ? 'right' : 'left'} className="event">
          <div className="event__icon">{ev.key === 'wedding' ? <ChurchIcon /> : <GlassIcon />}</div>
          <p className="eyebrow eyebrow--sm">{ev.key === 'wedding' ? 'The Ceremony' : 'The Celebration'}</p>
          <h3 className="event__title">{ev.title}</h3>
          <p className="event__time">{data.dateLabel} &nbsp;·&nbsp; {ev.time}</p>
          <div className="event__venue">
            <PinIcon /> <strong>{ev.venue}</strong>
          </div>
          <p className="event__addr">{ev.address}</p>
          <div className="event__actions">
            <a className="btn btn--solid" href={ev.mapUrl} target="_blank" rel="noreferrer">
              <PinIcon /> Get Directions
            </a>
            <div className="row">
              <button className="btn btn--ghost btn--sm" onClick={() => copy(ev)}>
                {copied === ev.key ? '✓ Copied' : 'Copy Address'}
              </button>
              <a className="btn btn--ghost btn--sm" target="_blank" rel="noreferrer"
                href={googleCalUrl({ ...ev, title: `${ev.title} – ${data.groom.name} & ${data.bride.name}` })}>
                <CalIcon /> Save
              </a>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);
