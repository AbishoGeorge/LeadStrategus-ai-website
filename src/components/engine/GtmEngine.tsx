// The GTM engine artwork (4K re-render, cut out to a transparent background), brought to
// life with its own parts: light pulses travel along the real beam lines (lifted from the
// artwork), each real lens brightens and glows in turn (from the supplied lens layer),
// and the workflow icons light up in order, all on one shared cycle (see timeline.ts). The engine itself stays still, on a glossy
// lit podium in a soft studio setting (backdrop, light-grid floor, halo). All motion stops for visitors
// who ask for reduced motion (see the ge- rules in index.css).

import { delayFor, ENGINE_CYCLE, TIMES } from './timeline';

const DIR = '/outbound-engine';
const IMG = `${DIR}/engine-base.webp`;
// lens boxes as % of the image (left, top, width, height) and glow colour
const LENSES = [
  { box: [35.5, 21.68, 8.2, 29.257], color: '59,155,255' },
  { box: [52.15, 22.206, 8.0, 28.657], color: '31,216,160' },
  { box: [68.7, 22.656, 8.05, 28.132], color: '154,107,255' },
];
const NODES = [16.1, 25.85, 35.8, 45.65, 55.5, 65.3, 75.1, 84.75];
const cycle = { animationDuration: `${ENGINE_CYCLE}s` };

export default function GtmEngine() {
  return (
    <div className="ge-stage relative mx-auto w-full max-w-[760px] select-none pb-[18%]">
      {/* the setting: a soft studio backdrop, a light-grid floor in perspective, and a halo */}
      <div aria-hidden="true" className="ge-backdrop pointer-events-none absolute -inset-x-[22%] -top-[12%] bottom-0" />
      <div aria-hidden="true" className="ge-floor pointer-events-none absolute -inset-x-[40%] top-[60%] h-[70%]" />
      <div aria-hidden="true" className="ge-halo pointer-events-none absolute left-[8%] right-[8%] top-[8%] h-[70%] rounded-[50%]" />

      <div className="relative">
        {/* a lit podium under the base, with a rim light that glows as the workflows run */}
        <div aria-hidden="true" className="ge-podium pointer-events-none absolute -left-[1%] -right-[1%] top-[88%] h-[22%] rounded-[50%] sm:-left-[7%] sm:-right-[7%]">
          <span className="ge-podium-rim absolute inset-0 rounded-[50%]" style={{ ...cycle, animationDelay: delayFor(TIMES.workflows[0], 0.1) }} />
        </div>
        {/* shadow on the podium */}
        <div aria-hidden="true" className="ge-shadow pointer-events-none absolute left-[4%] right-[4%] top-[93%] h-[9%] rounded-[50%]" />
        <img
          src={IMG}
          width={2000}
          height={1333}
          alt="The LeadStrategus GTM engine: practitioner judgement over the GTM Lens with three lenses (customer situation, relative value, commercial progression), eight connected GTM workflows, and AI and automation at its base"
          className="relative block h-auto w-full"
        />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* the beam lines: a soft bloom, and a pulse of light travelling along them */}
          <img src={`${DIR}/engine-beams.webp`} alt="" className="ge-beams-bloom absolute inset-0 h-full w-full" style={{ ...cycle, animationDelay: delayFor(TIMES.lenses[1], 0.5) }} />
          <img src={`${DIR}/engine-beams.webp`} alt="" className="ge-beams-pulse absolute inset-0 h-full w-full" style={cycle} />
          {/* a soft flare where the light leaves the tube */}
          <span className="ge-flare absolute left-[88.5%] top-[37%] h-[16%] w-[9%] rounded-[50%]" style={{ ...cycle, animationDelay: delayFor(TIMES.exit, 0.06) }} />
          {/* the three real lenses brighten and glow in turn */}
          {LENSES.map(({ box: [left, top, w, h], color }, i) => (
            <img
              key={left}
              src={`${DIR}/engine-lens-${i}.webp`}
              alt=""
              className="ge-lens-img absolute"
              style={{ left: `${left}%`, top: `${top}%`, width: `${w}%`, height: `${h}%`, ['--glow' as string]: `rgba(${color},0.85)`, ...cycle, animationDelay: delayFor(TIMES.lenses[i], 0.08) }}
            />
          ))}
          {/* the eight workflows light up one after another */}
          {NODES.map((x, i) => (
            <span
              key={x}
              className="ge-node absolute top-[73.82%] aspect-square w-[4.85%] rounded-full"
              style={{ left: `${x}%`, ...cycle, animationDelay: delayFor(TIMES.workflows[i], 0.05) }}
            />
          ))}
        </div>

        {/* glossy floor: a faded mirror image under the engine */}
        <img src={IMG} alt="" aria-hidden="true" width={2000} height={1333} className="ge-reflection pointer-events-none absolute left-0 top-full block h-auto w-full" />
      </div>
    </div>
  );
}
