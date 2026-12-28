// Zastępuje pakiet @gsap/react: tyle z hooka useGSAP, ile używa SplitText z React Bits
import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
export function useGSAP(fn, { dependencies = [], scope } = {}) {
  useLayoutEffect(() => { const k = gsap.context(fn, scope); return () => k.revert(); }, dependencies);
}
useGSAP.register = () => {}; useGSAP.headless = true;
