// Zastępuje pakiet motion/react: tyle, ile potrzebuje TrueFocus z React Bits, a animuje GSAP
import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { gsap } from 'gsap';
const mq = matchMedia('(prefers-reduced-motion: reduce)');
const sluchaj = f => { mq.addEventListener('change', f); return () => mq.removeEventListener('change', f); };
export const useReducedMotion = () => useSyncExternalStore(sluchaj, () => mq.matches);
function Span({ initial, animate, transition, ...reszta }) {
  const r = useRef(null), pierwszy = useRef(true), cel = JSON.stringify(animate);
  useLayoutEffect(() => {
    if (pierwszy.current) { pierwszy.current = false; gsap.set(r.current, initial); }
    const a = gsap.to(r.current, { ...JSON.parse(cel), duration: transition.duration, ease: transition.type === 'spring' ? 'back.out(1.7)' : 'power3.inOut', overwrite: true });
    return () => a.kill();
  }, [cel]);
  return <span ref={r} {...reszta} />;
}
export const motion = { span: Span };
