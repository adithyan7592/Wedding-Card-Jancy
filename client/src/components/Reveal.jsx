import { useEffect, useRef, useState } from 'react';

// Animates children in when scrolled into view.
// variant: 'up' (default) | 'zoom' | 'left' | 'right' | 'blur' | 'flip'
export default function Reveal({ children, delay = 0, variant = 'up', as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal reveal--${variant} ${shown ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
