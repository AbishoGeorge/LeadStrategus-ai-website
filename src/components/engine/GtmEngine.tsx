import {
  Compass,
  Cpu,
  Database,
  Layers,
  MessageSquare,
  RefreshCw,
  ScanSearch,
  Search,
  SlidersHorizontal,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';

// The GTM engine from the "Small teams. Serious outbound." poster, drawn as an SVG so it
// stays sharp at any size and the light can travel through it. Text and icons are HTML
// laid over the drawing in the same 900 x 620 coordinate space. All motion is CSS or SVG
// path animation (no animated blurs), so it stays smooth; it stops for reduced motion.

const W = 900;
const H = 620;
const px = (x: number) => `${(x / W) * 100}%`;
const py = (y: number) => `${(y / H) * 100}%`;

const CY = 200; // beam centre line
const LENSES = [
  { x: 405, name: 'Customer Situation', q: 'Why this customer? Why now?', hi: '#e0f2ff', mid: '#5fb4ff', lo: '#1c5fd6', glow: '#3b9bff' },
  { x: 530, name: 'Relative Value', q: 'Why us over the alternatives?', hi: '#e6fff5', mid: '#4ee0b0', lo: '#05906a', glow: '#1fd8a0' },
  { x: 655, name: 'Commercial Progression', q: 'Who, how and what next?', hi: '#f1ebff', mid: '#b99bff', lo: '#6d32e6', glow: '#9a6bff' },
];

const FLOWS: { n: string; name: string; icon: LucideIcon }[] = [
  { n: '01', name: 'Business Discovery', icon: Search },
  { n: '02', name: 'ICP & Segmentation', icon: Users },
  { n: '03', name: 'Account Discovery', icon: Layers },
  { n: '04', name: 'Signal Research', icon: ScanSearch },
  { n: '05', name: 'Prioritisation', icon: SlidersHorizontal },
  { n: '06', name: 'Pursuit Intelligence', icon: Compass },
  { n: '07', name: 'Messaging', icon: MessageSquare },
  { n: '08', name: 'Launch & Learning', icon: RefreshCw },
];
const TRACK_Y = 452;
const NODE_X = FLOWS.map((_, i) => 188 + i * (576 / 7));
const TRACK_SECONDS = 6.4; // one pass along the track (89.3% of the cycle), then a short rest
const NODE_DELAY = (i: number) => (i / 7) * TRACK_SECONDS * 0.893 - 0.25;

// Light paths: in through the mouth, through the lenses, out past the far end.
const SPREAD = [-3, -2, -1, 0, 1, 2, 3];
const BEAM_IN = SPREAD.map((d) => `M-10 ${CY + d * 34} C60 ${CY + d * 26}, 120 ${CY + d * 12}, 205 ${CY + d * 6}`);
const BEAM_CORE = SPREAD.map((d) => `M205 ${CY + d * 6} C360 ${CY + d * 5}, 600 ${CY + d * 4}, 790 ${CY + d * 7}`);
const BEAM_OUT = SPREAD.map((d) => `M790 ${CY + d * 7} C830 ${CY + d * 11}, 870 ${CY + d * 20}, 915 ${CY + d * 30}`);
const BEAM_FULL = SPREAD.map(
  (d) =>
    `M-10 ${CY + d * 34} C60 ${CY + d * 26}, 120 ${CY + d * 12}, 205 ${CY + d * 6} C360 ${CY + d * 5}, 600 ${CY + d * 4}, 790 ${CY + d * 7} C830 ${CY + d * 11}, 870 ${CY + d * 20}, 915 ${CY + d * 30}`,
);

function Lens({ l, i }: { l: (typeof LENSES)[number]; i: number }) {
  return (
    <g>
      <ellipse cx={l.x} cy={CY} rx="40" ry="84" fill={`url(#ge-halo-${i})`} className="ge-halo" style={{ animationDelay: `${i * 1.5}s` }} />
      <ellipse cx={l.x + 3} cy={CY + 2} rx="21" ry="60" fill={l.lo} opacity="0.35" />
      <ellipse cx={l.x} cy={CY} rx="20" ry="59" fill={`url(#ge-lens-${i})`} />
      <ellipse cx={l.x} cy={CY} rx="20" ry="59" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.6" />
      <ellipse cx={l.x} cy={CY} rx="14" ry="52" fill="none" stroke={l.lo} strokeOpacity="0.35" strokeWidth="1" />
      <path d={`M${l.x - 9} ${CY - 40} Q${l.x - 13} ${CY - 8} ${l.x - 9} ${CY + 18}`} fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <circle cx={l.x + 7} cy={CY - 30} r="2.5" fill="#ffffff" opacity="0.9" />
      <line x1={l.x} y1={CY + 60} x2={l.x} y2={CY + 76} stroke="#334766" strokeWidth="1.4" />
      <circle cx={l.x} cy={CY + 77} r="2.2" fill="#334766" />
    </g>
  );
}

export default function GtmEngine() {
  return (
    <div
      className="ge relative mx-auto w-full max-w-[820px] select-none [container-type:inline-size]"
      style={{ aspectRatio: `${W} / ${H}` }}
      role="img"
      aria-label="The LeadStrategus GTM engine: practitioner judgement over the GTM Lens with three lenses (customer situation, relative value, commercial progression), eight connected GTM workflows, and AI and automation with commercial memory at its base"
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="ge-chrome-v" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fdfefe" />
            <stop offset="0.18" stopColor="#c9d2de" />
            <stop offset="0.42" stopColor="#f7f9fc" />
            <stop offset="0.62" stopColor="#aab6c6" />
            <stop offset="0.82" stopColor="#e9eef4" />
            <stop offset="1" stopColor="#7f8ca0" />
          </linearGradient>
          <linearGradient id="ge-chrome-h" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6f7d92" />
            <stop offset="0.06" stopColor="#dfe5ed" />
            <stop offset="0.2" stopColor="#ffffff" />
            <stop offset="0.5" stopColor="#cfd7e2" />
            <stop offset="0.8" stopColor="#ffffff" />
            <stop offset="0.94" stopColor="#dfe5ed" />
            <stop offset="1" stopColor="#6f7d92" />
          </linearGradient>
          <linearGradient id="ge-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.35" stopColor="#b8c3d1" />
            <stop offset="0.55" stopColor="#f5f7fa" />
            <stop offset="0.8" stopColor="#8592a6" />
            <stop offset="1" stopColor="#dde3eb" />
          </linearGradient>
          <linearGradient id="ge-deck" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d3dbe6" />
          </linearGradient>
          <linearGradient id="ge-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9eef4" />
            <stop offset="0.5" stopColor="#c3ccd8" />
            <stop offset="1" stopColor="#9aa6b8" />
          </linearGradient>
          <linearGradient id="ge-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f5f8fc" />
            <stop offset="0.5" stopColor="#e4ebf5" />
            <stop offset="1" stopColor="#cdd8e8" />
          </linearGradient>
          <radialGradient id="ge-glass-shade" cx="0.5" cy="0.5" r="0.6">
            <stop offset="0.7" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="1" stopColor="#7d8ca3" stopOpacity="0.35" />
          </radialGradient>
          <linearGradient id="ge-red" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff5a52" />
            <stop offset="0.45" stopColor="#d8231f" />
            <stop offset="1" stopColor="#8f1215" />
          </linearGradient>
          <linearGradient id="ge-navy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#24406e" />
            <stop offset="0.5" stopColor="#10264a" />
            <stop offset="1" stopColor="#0B1A32" />
          </linearGradient>
          <linearGradient id="ge-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a72c8" />
            <stop offset="0.5" stopColor="#14509a" />
            <stop offset="1" stopColor="#0d3a73" />
          </linearGradient>
          <radialGradient id="ge-tunnel" cx="0.62" cy="0.5" r="0.7">
            <stop offset="0" stopColor="#e6f6ff" />
            <stop offset="0.18" stopColor="#7cc8ff" />
            <stop offset="0.5" stopColor="#1f6fe0" />
            <stop offset="0.85" stopColor="#0c2f78" />
            <stop offset="1" stopColor="#081a40" />
          </radialGradient>
          <linearGradient id="ge-beam" x1="-10" y1="0" x2="915" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#3aa2ff" stopOpacity="0" />
            <stop offset="0.12" stopColor="#3aa2ff" />
            <stop offset="0.42" stopColor="#3aa2ff" />
            <stop offset="0.56" stopColor="#22d3a6" />
            <stop offset="0.7" stopColor="#8b5cf6" />
            <stop offset="0.86" stopColor="#3b82f6" />
            <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="ge-dot" r="0.5">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.35" stopColor="#bfe6ff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#3aa2ff" stopOpacity="0" />
          </radialGradient>
          {LENSES.map((l, i) => (
            <radialGradient key={`l${i}`} id={`ge-lens-${i}`} cx="0.35" cy="0.32" r="0.85">
              <stop offset="0" stopColor={l.hi} />
              <stop offset="0.45" stopColor={l.mid} />
              <stop offset="1" stopColor={l.lo} />
            </radialGradient>
          ))}
          {LENSES.map((l, i) => (
            <radialGradient key={`h${i}`} id={`ge-halo-${i}`} r="0.5">
              <stop offset="0" stopColor={l.glow} stopOpacity="0.75" />
              <stop offset="1" stopColor={l.glow} stopOpacity="0" />
            </radialGradient>
          ))}
          <radialGradient id="ge-node-glow-fill" r="0.5">
            <stop offset="0.45" stopColor="#3b9bff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#3b9bff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ge-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0B1A32" stopOpacity="0.22" />
            <stop offset="1" stopColor="#0B1A32" stopOpacity="0" />
          </linearGradient>
          <clipPath id="ge-window">
            <rect x="212" y="104" width="566" height="196" rx="98" />
          </clipPath>
          <clipPath id="ge-tunnel-clip">
            <ellipse cx="182" cy={CY} rx="52" ry="118" />
          </clipPath>
          {BEAM_FULL.map((d, i) => (
            <path key={i} id={`ge-path-${i}`} d={d} />
          ))}
          <path id="ge-track-path" d={`M${NODE_X[0]} ${TRACK_Y} H${NODE_X[7]}`} />
        </defs>

        {/* floor shadow and reflection */}
        <ellipse cx="460" cy="582" rx="380" ry="20" fill="#0B1A32" opacity="0.14" />
        <path d="M120 576 H800 L770 620 H150 Z" fill="url(#ge-floor)" opacity="0.6" />

        {/* light arriving at the mouth, behind the machine */}
        <g opacity="0.75">
          {BEAM_IN.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="url(#ge-beam)" strokeWidth={i === 3 ? 2.4 : 1.4} strokeLinecap="round" opacity="0.55" />
          ))}
        </g>

        {/* pedestal */}
        <path d="M150 318 H770 Q796 318 806 344 L838 548 Q842 572 816 572 H104 Q78 572 82 548 L114 344 Q124 318 150 318 Z" fill="url(#ge-face)" />
        <path d="M150 318 H770 Q796 318 806 344 L812 362 H108 L114 344 Q124 318 150 318 Z" fill="url(#ge-deck)" />
        <path d="M108 362 H812" stroke="#ffffff" strokeWidth="2" />
        <path d="M82 548 Q78 572 104 572 H816 Q842 572 838 548" fill="none" stroke="#6f7d92" strokeWidth="2" />
        <path d="M114 344 L82 548 M806 344 L838 548" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="2" />
        <path d="M206 300 Q190 318 196 340 H262 Q254 318 262 300 Z" fill="url(#ge-chrome-h)" />
        <path d="M676 300 Q668 318 676 340 H742 Q748 318 732 300 Z" fill="url(#ge-chrome-h)" />

        <rect x="176" y="378" width="568" height="38" rx="19" fill="url(#ge-navy)" />
        <rect x="178" y="380" width="564" height="12" rx="6" fill="#ffffff" opacity="0.08" />
        <rect x="140" y="424" width="640" height="88" rx="18" fill="#ffffff" stroke="#b9c4d3" strokeWidth="1.5" />
        <rect x="144" y="428" width="632" height="10" rx="5" fill="#eef2f7" />
        <line x1={NODE_X[0]} y1={TRACK_Y} x2={NODE_X[7]} y2={TRACK_Y} stroke="#b8d3f5" strokeWidth="3" strokeLinecap="round" />
        <path d={`M${NODE_X[0]} ${TRACK_Y} H${NODE_X[7]}`} fill="none" stroke="#2f86ff" strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray="12 88" className="ge-track" />
        {NODE_X.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={TRACK_Y} r="36" fill="url(#ge-node-glow-fill)" className="ge-node-glow" style={{ animationDelay: `${NODE_DELAY(i)}s` }} />
            <circle cx={x} cy={TRACK_Y} r="20" fill="#ffffff" stroke="#9fc2ee" strokeWidth="2" />
            <circle cx={x} cy={TRACK_Y} r="20" fill="none" stroke="#2f86ff" strokeWidth="2.6" className="ge-node-ring" style={{ animationDelay: `${NODE_DELAY(i)}s` }} />
          </g>
        ))}
        <circle r="6" fill="url(#ge-dot)" className="ge-particle">
          <animateMotion dur={`${TRACK_SECONDS}s`} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.893;1" calcMode="linear">
            <mpath href="#ge-track-path" />
          </animateMotion>
        </circle>
        <rect x="140" y="520" width="640" height="40" rx="12" fill="url(#ge-blue)" />
        <rect x="142" y="522" width="636" height="14" rx="7" fill="#ffffff" opacity="0.14" />
        <line x1="460" y1="528" x2="460" y2="552" stroke="#ffffff" strokeOpacity="0.4" />

        {/* capsule: chrome shell around a glass window */}
        <rect x="168" y="62" width="646" height="280" rx="140" fill="url(#ge-chrome-v)" />
        <rect x="168" y="62" width="646" height="280" rx="140" fill="none" stroke="#7d8aa0" strokeWidth="1.2" />
        <rect x="212" y="104" width="566" height="196" rx="98" fill="url(#ge-glass)" />
        <g clipPath="url(#ge-window)">
          <rect x="212" y="104" width="566" height="196" fill="url(#ge-glass-shade)" />
          {BEAM_CORE.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="url(#ge-beam)" strokeWidth={i === 3 ? 3.2 : 1.8} strokeLinecap="round" opacity={i === 3 ? 0.75 : 0.45} />
          ))}
          <path d={BEAM_CORE[3]} fill="none" stroke="url(#ge-beam)" strokeWidth="34" strokeLinecap="round" opacity="0.12" />
          <path d={BEAM_CORE[3]} fill="none" stroke="url(#ge-beam)" strokeWidth="14" strokeLinecap="round" opacity="0.16" />
          <path d="M290 122 Q495 106 700 122" fill="none" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" opacity="0.8" />
          <path d="M300 286 Q495 298 690 286" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <g className="ge-sheen">
            <rect x="0" y="100" width="60" height="210" fill="#ffffff" opacity="0.35" transform="skewX(-20)" />
          </g>
        </g>
        <rect x="212" y="104" width="566" height="196" rx="98" fill="none" stroke="#8796ab" strokeWidth="1.5" />
        <rect x="216" y="108" width="558" height="188" rx="94" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />
        <path d="M300 74 Q495 64 690 74" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
        <path d="M300 330 Q495 340 690 330" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />

        {/* red hood: practitioner judgement over everything */}
        <path d="M232 110 C246 62, 300 40, 372 40 H690 C752 40, 800 62, 818 112 L790 120 C772 86, 738 74, 690 74 H372 C318 74, 282 86, 262 118 Z" fill="url(#ge-red)" />
        <path d="M250 96 C270 62, 316 48, 372 48 H690 C740 48, 778 64, 800 96" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        <path d="M262 118 C282 86, 318 74, 372 74 H690 C738 74, 772 86, 790 120" fill="none" stroke="#5c0b0d" strokeWidth="1.5" opacity="0.5" />

        {LENSES.map((l, i) => (
          <Lens key={l.x} l={l} i={i} />
        ))}
        <line x1="467" y1="286" x2="467" y2="318" stroke="#9aa6b8" strokeWidth="1" />
        <line x1="592" y1="286" x2="592" y2="318" stroke="#9aa6b8" strokeWidth="1" />

        {/* the mouth: a chrome cylinder with a glowing tunnel */}
        <ellipse cx="190" cy={CY} rx="84" ry="152" fill="#5a6880" />
        <ellipse cx="182" cy={CY} rx="82" ry="150" fill="url(#ge-rim)" />
        <ellipse cx="182" cy={CY} rx="82" ry="150" fill="none" stroke="#6f7d92" strokeWidth="1.5" />
        <ellipse cx="180" cy={CY} rx="72" ry="138" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.85" />
        <ellipse cx="182" cy={CY} rx="56" ry="122" fill="#2c3a52" />
        <ellipse cx="184" cy={CY} rx="52" ry="118" fill="url(#ge-tunnel)" />
        <g clipPath="url(#ge-tunnel-clip)">
          {[0.86, 0.7, 0.54, 0.38].map((k, i) => (
            <ellipse key={k} cx={184 + (1 - k) * 34} cy={CY} rx={52 * k} ry={118 * k} fill="none" stroke="#a9dcff" strokeWidth="1.2" opacity={0.35 + i * 0.1} />
          ))}
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={184 + Math.cos(a) * 54}
                y1={CY + Math.sin(a) * 120}
                x2={212}
                y2={CY + Math.sin(a) * 10}
                stroke="#d6f0ff"
                strokeWidth="1.4"
                className="ge-tunnel-line"
                style={{ animationDelay: `${(i % 7) * 0.22}s` }}
              />
            );
          })}
          <ellipse cx="214" cy={CY} rx="16" ry="34" fill="#ffffff" opacity="0.85" className="ge-core" />
        </g>
        <path d="M128 92 Q112 200 128 308" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />

        {/* light leaving the far end */}
        <g opacity="0.8">
          {BEAM_OUT.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="url(#ge-beam)" strokeWidth={i === 3 ? 2.6 : 1.5} strokeLinecap="round" opacity="0.6" />
          ))}
        </g>

        {/* moving light: pulses and particles along the whole path */}
        {BEAM_FULL.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#ffffff"
            strokeWidth={i === 3 ? 3 : 2}
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="6 94"
            className="ge-pulse"
            style={{ animationDelay: `${-i * 0.55}s`, animationDuration: `${3.4 + (i % 3) * 0.35}s` }}
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <circle key={i} r={i % 3 === 0 ? 6 : 4.5} fill="url(#ge-dot)" className="ge-particle">
            <animateMotion dur={`${3.6 + (i % 4) * 0.5}s`} begin={`${-i * 0.47}s`} repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.6 1">
              <mpath href={`#ge-path-${(i * 3) % 7}`} />
            </animateMotion>
          </circle>
        ))}
      </svg>

      {/* labels and icons */}
      <div className="absolute inset-0 leading-tight">
        <p className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.7cqw] whitespace-nowrap font-semibold text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]" style={{ left: px(525), top: py(57) }}>
          <UserCheck className="h-[2.2cqw] w-[2.2cqw]" />
          <span className="text-[clamp(10px,2.2cqw,18px)]">Practitioner Judgement</span>
        </p>
        <p className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center" style={{ left: px(530), top: py(124) }}>
          <span className="block text-[clamp(13px,3.1cqw,27px)] font-extrabold tracking-tight text-navy-900">The GTM Lens&trade;</span>
          <span className="hidden text-[clamp(7px,1cqw,9px)] font-semibold tracking-[0.22em] text-gray-500 uppercase sm:block">Commercial decision methodology</span>
        </p>
        {LENSES.map((l) => (
          <p key={l.name} className="absolute w-[13.6cqw] -translate-x-1/2 text-center" title={l.q} style={{ left: px(l.x), top: py(281) }}>
            <span className="block text-[clamp(8px,1.6cqw,13.5px)] font-bold text-navy-900">{l.name}</span>
          </p>
        ))}
        <p className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(9px,2cqw,16px)] font-semibold text-white" style={{ left: px(460), top: py(397) }}>
          Eight Connected GTM Workflows
        </p>
        {FLOWS.map(({ n, name, icon: Icon }, i) => (
          <div key={n} className="absolute flex w-[9cqw] -translate-x-1/2 flex-col items-center text-center" style={{ left: px(NODE_X[i]), top: py(TRACK_Y - 9.5) }}>
            <Icon className="h-[2.1cqw] w-[2.1cqw] text-navy-900" />
            <span className="mt-[1.5cqw] text-[clamp(8px,1.2cqw,10px)] font-bold text-electric-500">{n}</span>
            <span className="hidden text-[clamp(8.5px,1.15cqw,10px)] font-medium text-navy-800 sm:block">{name}</span>
          </div>
        ))}
        <p className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.7cqw] whitespace-nowrap font-semibold text-white" style={{ left: px(300), top: py(540) }}>
          <Cpu className="h-[2cqw] w-[2cqw]" />
          <span className="text-[clamp(9px,1.9cqw,15px)]">AI &amp; Automation</span>
        </p>
        <p className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.7cqw] whitespace-nowrap font-semibold text-white" style={{ left: px(620), top: py(540) }}>
          <Database className="h-[2cqw] w-[2cqw]" />
          <span className="text-[clamp(9px,1.9cqw,15px)]">Commercial Memory</span>
        </p>
      </div>
    </div>
  );
}
