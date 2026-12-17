// The GTM engine artwork (4K re-render, cut out to a transparent background), brought to
// life with its own parts: light pulses travel along the real beam lines (lifted from the
// artwork), each real lens brightens and glows in turn (from the supplied lens layer),
// and the workflow icons light up in order. The engine itself stays still, on a glossy
// floor with a faint reflection and a soft halo behind it. All motion stops for visitors
// who ask for reduced motion (see the ge- rules in index.css).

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

export default function GtmEngine() {
  return (
    <div className="ge-stage relative mx-auto w-full max-w-[760px] select-none pb-[18%]">
      {/* halo behind the engine */}
      <div aria-hidden="true" className="ge-halo pointer-events-none absolute left-[8%] right-[8%] top-[8%] h-[70%] rounded-[50%]" />
      {/* shadow on the floor */}
      <div aria-hidden="true" className="ge-shadow pointer-events-none absolute left-[10%] right-[10%] top-[70%] h-[12%] rounded-[50%]" />

      <div className="relative">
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
