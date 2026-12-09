import { useEffect, useRef, useState } from 'react';

// Fades an element in once as it enters the viewport. Content stays visible
// if IntersectionObserver is unavailable; reduced motion is handled in CSS.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (seen || !ref.current) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setSeen(true); io.disconnect(); } },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen]);

  return (
    <Tag ref={ref} className={`reveal ${seen ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
