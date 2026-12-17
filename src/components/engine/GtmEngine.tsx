import { useEffect, useRef } from 'react';

// The GTM engine from the "Small teams. Serious outbound." poster, kept exactly as drawn,
// and given depth around it: it tilts in 3D toward the cursor (and sways slowly on its own
// on touch screens or when the cursor is away), a light sheen moves across the chrome and
// glass as it turns, it sits on a glossy floor with a reflection and a shadow that follows
// the tilt, and a soft halo glows behind it. The lenses glow in turn and the workflow icons
// light up in order. Only transforms and opacity animate. All motion stops for visitors who
// ask for reduced motion (see the ge- rules in index.css).

const IMG = '/outbound-engine/gtm-engine-poster.webp';
const LENSES = [
  { x: 39.7, color: '59,155,255' },
  { x: 57.6, color: '31,216,160' },
  { x: 75.1, color: '154,107,255' },
];
const NODES = [14.3, 24.7, 35.0, 45.8, 55.8, 66.2, 77.8, 88.4];
const CYCLE = 6.4; // seconds for the light to run 01 → 08
const MAX_TILT = 12; // degrees

export default function GtmEngine() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let target = { x: 0, y: 0 };
    let cur = { x: 0, y: 0 };
    let pointerAt = 0; // last time the cursor moved near the engine
    let visible = true;
    let raf = 0;
    const t0 = performance.now();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / (r.width * 0.9);
      const ny = (e.clientY - (r.top + r.height / 2)) / (r.height * 1.1);
      if (Math.abs(nx) > 1.6 || Math.abs(ny) > 1.6) return; // cursor far away: keep idling
      target = { x: Math.max(-1, Math.min(1, nx)), y: Math.max(-1, Math.min(1, ny)) };
      pointerAt = performance.now();
    };

    const tick = (now: number) => {
      // idle: a slow figure-of-eight sway; the cursor takes over while it is near
      if (now - pointerAt > 2500) {
        const t = (now - t0) / 1000;
        target = { x: Math.sin(t * 0.45) * 0.55, y: Math.sin(t * 0.9) * 0.25 };
      }
      cur = { x: cur.x + (target.x - cur.x) * 0.06, y: cur.y + (target.y - cur.y) * 0.06 };
      el.style.setProperty('--ge-rx', `${(-cur.y * MAX_TILT * 0.7).toFixed(3)}deg`);
      el.style.setProperty('--ge-ry', `${(cur.x * MAX_TILT).toFixed(3)}deg`);
      el.style.setProperty('--ge-mx', `${(50 + cur.x * 38).toFixed(2)}%`);
      el.style.setProperty('--ge-my', `${(40 + cur.y * 30).toFixed(2)}%`);
      el.style.setProperty('--ge-sx', `${(-cur.x * 18).toFixed(2)}px`);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={stage} className="ge-stage relative mx-auto w-full max-w-[760px] select-none pb-[18%]">
      {/* halo behind the engine */}
      <div aria-hidden="true" className="ge-halo pointer-events-none absolute left-[8%] right-[8%] top-[8%] h-[70%] rounded-[50%]" />
      {/* shadow on the floor, shifting with the tilt */}
      <div aria-hidden="true" className="ge-shadow pointer-events-none absolute left-[10%] right-[10%] top-[70%] h-[12%] rounded-[50%]" />

      <div className="ge-tilt relative">
        <img
          src={IMG}
          width={2000}
          height={1469}
          alt="The LeadStrategus GTM engine: practitioner judgement over the GTM Lens with three lenses (customer situation, relative value, commercial progression), eight connected GTM workflows, and AI and automation at its base"
          className="relative block h-auto w-full"
        />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* a light sheen that moves across the chrome and glass, on the engine only */}
          <div className="ge-sheen absolute inset-0" style={{ WebkitMaskImage: `url(${IMG})`, maskImage: `url(${IMG})` }} />
          {/* the three lenses glow in turn */}
          {LENSES.map((l, i) => (
            <span
              key={l.x}
              className="ge-lens absolute top-[36.5%] h-[34%] w-[13%] rounded-[50%]"
              style={{
                left: `${l.x}%`,
                background: `radial-gradient(closest-side, rgba(${l.color},0.55), rgba(${l.color},0.18) 55%, transparent)`,
                animationDelay: `${i * 1.5}s`,
              }}
            />
          ))}
          {/* the eight workflows light up one after another */}
          {NODES.map((x, i) => (
            <span
              key={x}
              className="ge-node absolute top-[73.2%] aspect-square w-[5.6%] rounded-full"
              style={{ left: `${x}%`, animationDuration: `${CYCLE}s`, animationDelay: `${(i / 8) * CYCLE}s` }}
            />
          ))}
        </div>

        {/* glossy floor: a faded mirror image under the engine */}
        <img src={IMG} alt="" aria-hidden="true" width={2000} height={1469} className="ge-reflection pointer-events-none absolute left-0 top-full block h-auto w-full" />
      </div>
    </div>
  );
}
