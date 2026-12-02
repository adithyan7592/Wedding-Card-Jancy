// Hand-drawn SVG ornaments (no external images needed)

export const Cross = ({ size = 28, className = '' }) => (
  <svg className={className} width={size} height={size * 1.35} viewBox="0 0 40 54" fill="none">
    <path d="M17 2h6v14h14v6H23v30h-6V22H3v-6h14z" fill="currentColor" />
    <path d="M20 0v54M0 19h40" stroke="currentColor" strokeOpacity=".25" strokeWidth=".6" />
  </svg>
);

export const Rings = ({ size = 56, className = '' }) => (
  <svg className={className} width={size} height={size * 0.62} viewBox="0 0 90 56" fill="none">
    <circle cx="33" cy="32" r="20" stroke="currentColor" strokeWidth="3.2" />
    <circle cx="57" cy="32" r="20" stroke="currentColor" strokeWidth="3.2" />
    <path d="M52 8l5-6 5 6-5 4z" fill="currentColor" />
  </svg>
);

export const Divider = ({ className = '' }) => (
  <svg className={`divider ${className}`} viewBox="0 0 240 24" fill="none">
    <path d="M0 12h92M148 12h92" stroke="currentColor" strokeWidth=".8" />
    <path d="M120 3l9 9-9 9-9-9z" stroke="currentColor" strokeWidth="1" />
    <circle cx="120" cy="12" r="2.2" fill="currentColor" />
    <circle cx="100" cy="12" r="1.6" fill="currentColor" />
    <circle cx="140" cy="12" r="1.6" fill="currentColor" />
  </svg>
);

// Rose + leaves cluster used in corners
export const FloralCorner = ({ className = '', flip = false }) => (
  <svg
    className={`floral ${className}`}
    viewBox="0 0 200 200"
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
  >
    <g fill="none" stroke="#5c7a4a" strokeWidth="1.6" strokeLinecap="round">
      <path d="M6 6c40 10 70 40 84 86" />
      <path d="M6 6c10 40 40 70 86 84" />
    </g>
    {[
      [38, 22, 30], [62, 44, 60], [22, 40, -20], [46, 66, -40], [80, 70, 30], [70, 90, 70],
    ].map(([x, y, r], i) => (
      <path key={i} d="M0 0c8-10 22-10 26 0-4 10-18 10-26 0z" fill="#6f8f57"
        transform={`translate(${x} ${y}) rotate(${r})`} opacity=".9" />
    ))}
    <Rose x={92} y={92} s={1.25} />
    <Rose x={50} y={40} s={0.8} tone="#b02a3c" />
    <Rose x={34} y={84} s={0.65} tone="#c9445a" />
    <circle cx="112" cy="58" r="4" fill="#d6a74a" />
    <circle cx="58" cy="112" r="4" fill="#d6a74a" />
    <circle cx="122" cy="76" r="2.6" fill="#d6a74a" />
  </svg>
);

const Rose = ({ x, y, s = 1, tone = '#8e1529' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r="22" fill={tone} />
    <path d="M-16 4c4-16 28-18 32-2-8 14-26 14-32 2z" fill="#6a0d1d" opacity=".55" />
    <path d="M-10-6c8-10 22-6 22 6-8 6-18 6-22-6z" fill="#c2384f" opacity=".75" />
    <path d="M-6 2c2-8 14-8 14 0-4 5-10 5-14 0z" fill="#5a0b18" />
    <path d="M-20-2c2 14 18 22 32 14" stroke="#f3c9cf" strokeOpacity=".5" fill="none" strokeWidth="1.2" />
  </g>
);

export const ChurchIcon = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M32 4v10M28 8h8" />
    <path d="M22 26l10-12 10 12v32H22z" />
    <path d="M8 58V38l14-10M56 58V38L42 28" />
    <path d="M4 58h56" />
    <path d="M28 58V46a4 4 0 0 1 8 0v12" />
    <circle cx="32" cy="32" r="3.5" />
  </svg>
);

export const GlassIcon = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M16 6h14l-1 14a6 6 0 0 1-12 0z" />
    <path d="M23 26v24M16 52h14" />
    <path d="M34 6h14l-1 14a6 6 0 0 1-12 0z" />
    <path d="M41 26v24M34 52h14" />
    <path d="M30 12l4 0" />
    <path d="M52 4l4-3M54 8h5M10 4L6 1M8 8H3" />
  </svg>
);
