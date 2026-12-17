import { useEffect, useRef } from 'react';

// The GTM engine artwork (4K re-render, cut out to a transparent background), brought to
// life with its own parts: light pulses travel along the real beam lines (lifted from the
// artwork), each real lens brightens and glows in turn (from the supplied lens layer), a
// reflection moves across the glass capsule only (masked by the glass layer), and the
// workflow icons light up in order. The engine tilts in 3D toward the cursor (and sways on
// its own when idle or on touch screens), sits on a glossy floor with a reflection and a
// shadow that follows the tilt, and has a soft halo behind it. All motion stops for
// visitors who ask for reduced motion (see the ge- rules in index.css).

const DIR = '/outbound-engine';
const IMG = `${DIR}/engine-base.webp`;
// lens boxes as % of the image (left, top, width, height) and glow colour
const LENSES = [
  { box: [35.5, 21.68, 8.2, 29.257], color: '59,155,255' },
  { box: [52.15, 22.206, 8.0, 28.657], color: '31,216,160' },
  { box: [68.7, 22.656, 8.05, 28.132], color: '154,107,255' },
];
const NODES = [16.1, 25.85, 35.8, 45.65, 55.5, 65.3, 75.1, 84.85];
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
          height={1333}
          alt="The LeadStrategus GTM engine: practitioner judgement over the GTM Lens with three lenses (customer situation, relative value, commercial progression), eight connected GTM workflows, and AI and automation at its base"
          className="relative block h-auto w-full"
        />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* the beam lines: a soft bloom, and a pulse of light travelling along them */}
          <img src={`${DIR}/engine-beams.webp`} alt="" className="ge-beams-bloom absolute inset-0 h-full w-full" />
          <img src={`${DIR}/engine-beams.webp`} alt="" className="ge-beams-pulse absolute inset-0 h-full w-full" />
          {/* a reflection that moves across the glass capsule only */}
          <div
            className="ge-sheen absolute inset-0"
            style={{
              WebkitMaskImage: `url(${DIR}/engine-glass-mask.webp), linear-gradient(#000 0 38%, transparent 48%)`,
              maskImage: `url(${DIR}/engine-glass-mask.webp), linear-gradient(#000 0 38%, transparent 48%)`,
            }}
          />
          {/* the three real lenses brighten and glow in turn */}
          {LENSES.map(({ box: [left, top, w, h], color }, i) => (
            <img
              key={left}
              src={`${DIR}/engine-lens-${i}.webp`}
              alt=""
              className="ge-lens-img absolute"
              style={{ left: `${left}%`, top: `${top}%`, width: `${w}%`, height: `${h}%`, ['--glow' as string]: `rgba(${color},0.85)`, animationDelay: `${i * 1.5}s` }}
            />
          ))}
          {/* the eight workflows light up one after another */}
          {NODES.map((x, i) => (
            <span
              key={x}
              className="ge-node absolute top-[73.9%] aspect-square w-[5.4%] rounded-full"
              style={{ left: `${x}%`, animationDuration: `${CYCLE}s`, animationDelay: `${(i / 8) * CYCLE}s` }}
            />
          ))}
        </div>

        {/* glossy floor: a faded mirror image under the engine */}
        <img src={IMG} alt="" aria-hidden="true" width={2000} height={1333} className="ge-reflection pointer-events-none absolute left-0 top-full block h-auto w-full" />
      </div>
    </div>
  );
}
