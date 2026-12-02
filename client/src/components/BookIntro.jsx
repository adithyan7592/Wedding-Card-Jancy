import { useState } from 'react';
import { Rings, Divider } from './Ornaments';
import Petals from './Petals';
import { sealCrack, chime } from '../sound';
import { vibrate } from '../effects';

// Gate-fold invitation: satin ribbon + gold wax seal → seal breaks →
// ribbon slides away → two doors swing open from the centre → card zooms in.
export default function BookIntro({ data, onStart, onOpened }) {
  const [stage, setStage] = useState('closed'); // closed → unseal → opening → leaving
  const initials = `${data.groom.name[0]}${data.bride.name[0]}`;

  const open = () => {
    if (stage !== 'closed') return;
    onStart && onStart();          // start music inside the tap (required on iPhone)
    sealCrack(); vibrate([12, 40, 18]);
    setStage('unseal');
    setTimeout(() => { setStage('opening'); chime(); }, 900);
    setTimeout(() => setStage('leaving'), 3600);
    setTimeout(onOpened, 4500);
  };

  // Front design, shared by both doors (each door shows one half of it)
  const Face = () => (
    <div className="gf__face">
      <div className="gf__lace" />
      <div className="gf__frame">
        <p className="gf__kicker">The Wedding Celebration of</p>
        <p className="gf__names">{data.groom.name}<span>&amp;</span>{data.bride.name}</p>
        <p className="gf__date">28 · December · 2026</p>
      </div>
    </div>
  );

  return (
    <div className={`intro intro--${stage}`}>
      <Petals count={14} />

      <div className="intro__top">
        <p className="eyebrow">You are cordially invited</p>
        <p className="intro__sub">Wedding Invitation</p>
      </div>

      <div className="gf-stage" onClick={open} role="button" tabIndex={0} aria-label="Open invitation"
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && open()}>
        <div className="gf">
          {/* inside card */}
          <div className="gf__inner">
            <div className="gf__inner-frame">
              <Rings size={46} className="crimson" />
              <p className="eyebrow eyebrow--sm">Together with their families</p>
              <h2 className="script gf__inner-names">
                {data.groom.name}<span className="amp">&amp;</span>{data.bride.name}
              </h2>
              <Divider className="gold" />
              <p className="gf__inner-date">Monday · 28 · 12 · 2026</p>
            </div>
          </div>

          {/* doors */}
          <div className="gf__door gf__door--l">
            <div className="gf__door-front"><Face /></div>
            <div className="gf__door-back" />
          </div>
          <div className="gf__door gf__door--r">
            <div className="gf__door-front"><Face /></div>
            <div className="gf__door-back" />
          </div>

          {/* ribbon + seal */}
          <div className="gf__ribbon gf__ribbon--l" />
          <div className="gf__ribbon gf__ribbon--r" />
          <div className="gf__seal">
            <span className="gf__seal-glow" />
            <span className="gf__seal-ring" />
            <span className="gf__seal-txt">{initials}</span>
            <span className="gf__seal-crack" />
          </div>
        </div>
      </div>

      <button className={`tap-btn ${stage !== 'closed' ? 'hide' : ''}`} onClick={open}>
        <span className="tap-dot" /> Tap the seal to open
      </button>

      {stage === 'opening' && <Petals count={40} burst />}
    </div>
  );
}
