// The GTM engine from the "Small teams. Serious outbound." poster: the poster's own artwork
// (cut out with a transparent background, so it sits on the light page), with two quiet effects laid
// exactly over it: the lenses glow in turn and the workflow icons light up in order. Positions are % of the image.
// Only opacity and transforms animate, so the motion stays smooth; it stops for visitors
// who ask for reduced motion (see the ge- rules in index.css).

const LENSES = [
  { x: 39.7, color: '59,155,255' },
  { x: 57.6, color: '31,216,160' },
  { x: 75.1, color: '154,107,255' },
];
const NODES = [14.3, 24.7, 35.0, 45.8, 55.8, 66.2, 77.8, 88.4];
const CYCLE = 6.4; // seconds for the light to run 01 → 08

export default function GtmEngine() {
  return (
    <div className="ge relative mx-auto w-full max-w-[760px] select-none">
      <picture>
        <img
          src="/outbound-engine/gtm-engine-poster.webp"
          width={2000}
          height={1469}
          alt="The LeadStrategus GTM engine: practitioner judgement over the GTM Lens with three lenses (customer situation, relative value, commercial progression), eight connected GTM workflows, and AI and automation at its base"
          className="block h-auto w-full drop-shadow-[0_24px_30px_rgba(11,26,50,0.14)]"
        />
      </picture>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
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
    </div>
  );
}
