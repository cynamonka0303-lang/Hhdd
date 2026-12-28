// React Bits, https://github.com/DavidHDev/react-bits (licencja w LICENSE.md)
// Zmiany: polskie napisy (`labels`), pozycje to przyciski z `onSelect`, bieżąca ma `aria-current`, zamiast linków społecznościowych są `actions`,
// nie ma logo, zamknięty panel jest `inert`, działa Esc, fokus wraca na przycisk, można zamknąć w trakcie otwierania, a ograniczony ruch pomija animacje.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './StaggeredMenu.css';

const LABELS = ['Menu', 'Zamknij'];
const quiet = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const StaggeredMenu = ({
  position = 'right',
  colors = ['#B497CF', '#5227FF'],
  items = [],
  actions = [],
  labels = LABELS,
  title = 'Menu',
  className = '',
  accentColor = '#5227FF',
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose
}) => {
  const [open, setOpen] = useState(false);
  const [textLines, setTextLines] = useState(labels);
  const openRef = useRef(false);
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const iconRef = useRef(null);
  const textWrapRef = useRef(null);
  const textInnerRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const openTlRef = useRef(null);
  const closeTweenRef = useRef(null);
  const spinTweenRef = useRef(null);
  const textCycleAnimRef = useRef(null);
  const offscreen = position === 'left' ? -100 : 100;

  const layers = () => Array.from(preLayersRef.current?.children ?? []);
  const parts = () => {
    const panel = panelRef.current;
    return {
      itemEls: Array.from(panel.querySelectorAll('.sm-panel-itemLabel')),
      numberEls: Array.from(panel.querySelectorAll('.sm-panel-number')),
      actionEls: Array.from(panel.querySelectorAll('.sm-action'))
    };
  };
  const hideParts = () => {
    const { itemEls, numberEls, actionEls } = parts();
    gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    gsap.set(numberEls, { opacity: 0 });
    gsap.set(actionEls, { y: 25, opacity: 0 });
  };

  // szerokość przycisku idzie za napisem
  const fit = useCallback((label, duration) => {
    const line = Array.from(textInnerRef.current?.children ?? []).find(el => el.textContent === label);
    if (line) gsap.to(textWrapRef.current, { width: Math.ceil(line.offsetWidth), duration, ease: 'power3.inOut', overwrite: true });
  }, []);
  useLayoutEffect(() => {
    let alive = true;
    const now = () => alive && fit(labels[openRef.current ? 1 : 0], 0);
    now();
    document.fonts?.ready.then(now);
    return () => void (alive = false);
  }, [labels, fit]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set([panelRef.current, ...layers()], { xPercent: offscreen, autoAlpha: 0 });
      gsap.set(iconRef.current, { rotate: 0, transformOrigin: '50% 50%' });
      gsap.set(textInnerRef.current, { yPercent: 0 });
      hideParts();
    });
    return () => {
      openTlRef.current?.kill();
      closeTweenRef.current?.kill();
      spinTweenRef.current?.kill();
      textCycleAnimRef.current?.kill();
      ctx.revert();
    };
  }, [offscreen]);

  const playOpen = useCallback(() => {
    const panel = panelRef.current;
    const pre = layers();
    const { itemEls, numberEls, actionEls } = parts();
    openTlRef.current?.kill();
    closeTweenRef.current?.kill();
    hideParts();
    gsap.set([panel, ...pre], { autoAlpha: 1 });
    const tl = gsap.timeline();
    pre.forEach((el, i) => tl.to(el, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07));
    const panelStart = pre.length ? (pre.length - 1) * 0.07 + 0.08 : 0;
    const itemsStart = panelStart + 0.1;
    tl.to(panel, { xPercent: 0, duration: 0.65, ease: 'power4.out' }, panelStart);
    tl.to(itemEls, { yPercent: 0, rotate: 0, duration: 0.9, ease: 'power4.out', stagger: 0.045 }, itemsStart);
    tl.to(numberEls, { opacity: 1, duration: 0.5, ease: 'power2.out', stagger: 0.045 }, itemsStart + 0.12);
    tl.to(actionEls, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.08 }, itemsStart + 0.4);
    if (quiet()) tl.progress(1);
    openTlRef.current = tl;
  }, []);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    closeTweenRef.current?.kill();
    const all = [...layers(), panelRef.current];
    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: quiet() ? 0 : 0.32,
      ease: 'power3.in',
      onComplete: () => {
        gsap.set(all, { autoAlpha: 0 });
        hideParts();
      }
    });
  }, [offscreen]);

  const animateIcon = useCallback(opening => {
    spinTweenRef.current?.kill();
    spinTweenRef.current = gsap.to(iconRef.current, {
      rotate: opening ? 225 : 0,
      duration: quiet() ? 0 : opening ? 0.8 : 0.35,
      ease: opening ? 'power4.out' : 'power3.inOut'
    });
  }, []);

  const animateText = useCallback(
    opening => {
      const [closed, opened] = labels;
      const seq = opening ? [closed, opened, closed, opened] : [opened, closed, opened, closed];
      setTextLines(seq);
      fit(opening ? opened : closed, quiet() ? 0 : 0.45);
      textCycleAnimRef.current?.kill();
      textCycleAnimRef.current = gsap.fromTo(
        textInnerRef.current,
        { yPercent: 0 },
        { yPercent: -75, duration: quiet() ? 0 : 0.75, ease: 'power4.out' }
      );
    },
    [labels, fit]
  );

  const change = useCallback(
    target => {
      if (openRef.current === target) return;
      openRef.current = target;
      setOpen(target);
      if (target) {
        onMenuOpen?.();
        playOpen();
      } else {
        onMenuClose?.();
        playClose();
        toggleBtnRef.current?.focus({ preventScroll: true });
      }
      animateIcon(target);
      animateText(target);
    },
    [playOpen, playClose, animateIcon, animateText, onMenuOpen, onMenuClose]
  );

  useEffect(() => {
    if (!open) return undefined;
    const onKey = e => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      change(false);
    };
    const onDown = e => {
      if (closeOnClickAway && !panelRef.current.contains(e.target) && !toggleBtnRef.current.contains(e.target)) change(false);
    };
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, closeOnClickAway, change]);

  // zniknięcie menu w trakcie (obrót telefonu) nie może zostawić zablokowanej strony
  const closeRef = useRef(onMenuClose);
  closeRef.current = onMenuClose;
  useEffect(() => () => void (openRef.current && closeRef.current?.()), []);

  const choose = action => {
    change(false);
    action?.();
  };

  return (
    <div
      ref={rootRef}
      className={`staggered-menu-wrapper ${className}`}
      style={{ '--sm-accent': accentColor }}
      data-position={position}
      data-open={open || undefined}
    >
      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {colors.map((c, i) => (
          <div key={i} className="sm-prelayer" style={{ background: c }} />
        ))}
      </div>
      <button
        ref={toggleBtnRef}
        className="sm-toggle"
        aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
        aria-expanded={open}
        aria-controls="staggered-menu-panel"
        onClick={() => change(!openRef.current)}
        type="button"
      >
        <span ref={textWrapRef} className="sm-toggle-textWrap" aria-hidden="true">
          <span ref={textInnerRef} className="sm-toggle-textInner">
            {textLines.map((l, i) => (
              <span className="sm-toggle-line" key={i}>
                {l}
              </span>
            ))}
          </span>
        </span>
        <span ref={iconRef} className="sm-icon" aria-hidden="true">
          <span className="sm-icon-line" />
          <span className="sm-icon-line sm-icon-line-v" />
        </span>
      </button>
      <div
        id="staggered-menu-panel"
        ref={panelRef}
        className="staggered-menu-panel"
        role="dialog"
        aria-label={title}
        inert={!open}
        data-lenis-prevent=""
      >
        <ol className="sm-panel-list">
          {items.map((it, i) => (
            <li className="sm-panel-itemWrap" key={it.label}>
              <button type="button" className="sm-panel-item" aria-current={it.current ? 'step' : undefined} onClick={() => choose(it.onSelect)}>
                <span className="sm-panel-number" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="sm-panel-clip">
                  <span className="sm-panel-itemLabel">{it.label}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        {actions.length > 0 && (
          <div className="sm-actions">
            {actions.map(a => (
              <button type="button" className="sm-action" key={a.label} onClick={() => choose(a.onSelect)}>
                {a.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaggeredMenu;
