import { useMemo } from 'react';

// Gently falling rose petals
export default function Petals({ count = 18, burst = false }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 9 + Math.random() * 12,
        delay: burst ? Math.random() * 1.2 : Math.random() * 14,
        dur: burst ? 4 + Math.random() * 3 : 10 + Math.random() * 10,
        drift: (Math.random() - 0.5) * 160,
        spin: 180 + Math.random() * 540,
        hue: ['#a3182e', '#c2384f', '#8b1426', '#d65a6c', '#e8a3ad'][i % 5],
      })),
    [count, burst]
  );

  return (
    <div className={`petals ${burst ? 'petals--burst' : ''}`} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.8,
            background: `radial-gradient(circle at 30% 30%, ${p.hue}, ${p.hue}cc 60%, #5a0b18 120%)`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            '--drift': `${p.drift}px`,
            '--spin': `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}
