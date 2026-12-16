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
// stays sharp at any size and the light can really travel through it. Text and icons are
// HTML laid over the drawing, positioned in the same 800 x 560 coordinate space.

const W = 800;
const H = 560;
const px = (x: number) => `${(x / W) * 100}%`;
const py = (y: number) => `${(y / H) * 100}%`;

const LENSES = [
  { x: 330, name: 'Customer Situation', q: 'Why this customer? Why now?', a: '#7dd3fc', b: '#1d6fd8', glow: '#3b9bff' },
  { x: 455, name: 'Relative Value', q: 'Why us over the alternatives?', a: '#a7f3d0', b: '#059669', glow: '#10d39a' },
  { x: 580, name: 'Commercial Progression', q: 'Who, how and what next?', a: '#ddd6fe', b: '#7c3aed', glow: '#9b6bff' },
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
const NODE_X = FLOWS.map((_, i) => 140 + i * (520 / 7));
const BEAM_Y = 186;
// light enters at the mouth and leaves through the far end of the tube
const BEAMS = [-14, -7, 0, 7, 14].map((d) => `M150 ${BEAM_Y + d * 1.6} C260 ${BEAM_Y + d * 0.9}, 560 ${BEAM_Y + d * 0.5}, 790 ${BEAM_Y + d * 1.8}`);

export default function GtmEngine() {
  // Always rendered so the server and browser markup match; CSS stops the motion
  // (and hides the moving particles) for visitors who ask for reduced motion.
  const animate = true;

  return (
    <div
      className="ge relative mx-auto w-full max-w-[780px] select-none [container-type:inline-size]"
      style={{ aspectRatio: `${W} / ${H}` }}
      role="img"
      aria-label="The LeadStrategus GTM engine: practitioner judgement over the GTM Lens with three lenses (customer situation, relative value, commercial progression), eight connected GTM workflows, and AI and automation with commercial memory at its base"
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="ge-chrome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.3" stopColor="#d7dee8" />
            <stop offset="0.5" stopColor="#f6f8fb" />
            <stop offset="0.78" stopColor="#9aa7b9" />
            <stop offset="1" stopColor="#e5eaf1" />
          </linearGradient>
          <linearGradient id="ge-chrome-h" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8d9bb0" />
            <stop offset="0.12" stopColor="#f4f6fa" />
            <stop offset="0.5" stopColor="#dfe5ee" />
            <stop offset="0.88" stopColor="#f4f6fa" />
            <stop offset="1" stopColor="#8d9bb0" />
          </linearGradient>
          <linearGradient id="ge-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="0.55" stopColor="#eef4fc" stopOpacity="0.92" />
            <stop offset="1" stopColor="#d9e5f5" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="ge-red" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ef4444" />
            <stop offset="1" stopColor="#a61b1c" />
          </linearGradient>
          <linearGradient id="ge-navy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c3259" />
            <stop offset="1" stopColor="#0B1A32" />
          </linearGradient>
          <linearGradient id="ge-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#124585" />
            <stop offset="0.5" stopColor="#1B5FAA" />
            <stop offset="1" stopColor="#124585" />
          </linearGradient>
          <radialGradient id="ge-mouth" cx="0.6" cy="0.5" r="0.65">
            <stop offset="0" stopColor="#7cc4ff" />
            <stop offset="0.45" stopColor="#1d5fd0" />
            <stop offset="1" stopColor="#0b1a32" />
          </radialGradient>
          <linearGradient id="ge-beam" x1="150" y1="0" x2="790" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#38bdf8" />
            <stop offset="0.3" stopColor="#3b82f6" />
            <stop offset="0.48" stopColor="#10b981" />
            <stop offset="0.68" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
          {LENSES.map((l, i) => (
            <radialGradient key={l.x} id={`ge-lens-${i}`} cx="0.38" cy="0.35" r="0.75">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor={l.a} />
              <stop offset="1" stopColor={l.b} />
            </radialGradient>
          ))}
          <filter id="ge-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="ge-soft" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <clipPath id="ge-body">
            <rect x="118" y="52" width="600" height="268" rx="134" />
          </clipPath>
          <clipPath id="ge-mouth-clip">
            <ellipse cx="160" cy={BEAM_Y} rx="40" ry="112" />
          </clipPath>
          {BEAMS.map((d, i) => (
            <path key={i} id={`ge-beam-${i}`} d={d} />
          ))}
        </defs>

        {/* floor shadow */}
        <ellipse cx="400" cy="532" rx="340" ry="16" fill="#0B1A32" opacity="0.16" filter="url(#ge-soft)" />

        {/* plinth */}
        <path d="M78 520 L96 336 Q100 318 120 318 H680 Q700 318 704 336 L722 520 Z" fill="url(#ge-chrome-h)" stroke="#a9b4c4" strokeWidth="1.5" />
        <path d="M96 336 Q100 318 120 318 H680 Q700 318 704 336" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.9" />
        <rect x="160" y="328" width="480" height="34" rx="17" fill="url(#ge-navy)" />
        <rect x="104" y="370" width="592" height="84" rx="16" fill="#ffffff" stroke="#c9d3e0" strokeWidth="1.5" />
        <line x1={NODE_X[0]} y1="396" x2={NODE_X[7]} y2="396" stroke="#bcd3f2" strokeWidth="2.5" strokeLinecap="round" />
        {animate && (
          <line x1={NODE_X[0]} y1="396" x2={NODE_X[7]} y2="396" stroke="#1B5FAA" strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray="14 86" className="ge-track" />
        )}
        {NODE_X.map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="396" r="17" fill="#ffffff" stroke="#9cc0ec" strokeWidth="2" />
            {animate && <circle cx={x} cy="396" r="17" fill="none" stroke="#2f86ff" strokeWidth="3" className="ge-node" style={{ animationDelay: `${i * 0.45}s` }} />}
          </g>
        ))}
        <rect x="104" y="462" width="592" height="42" rx="12" fill="url(#ge-blue)" />
        <line x1="400" y1="470" x2="400" y2="496" stroke="#ffffff" strokeOpacity="0.35" />

        {/* capsule body: glass with a chrome rim */}
        <rect x="118" y="52" width="600" height="268" rx="134" fill="url(#ge-glass)" />
        <g clipPath="url(#ge-body)">
          {/* practitioner judgement cap */}
          <path d="M100 40 H740 V96 Q420 82 100 96 Z" fill="url(#ge-red)" />
          <path d="M100 96 Q420 82 740 96" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" />

          {/* the light beam: a soft base, then bright pulses travelling along it */}
          <g opacity="0.9">
            {BEAMS.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="url(#ge-beam)" strokeWidth={i === 2 ? 5 : 2.5} strokeLinecap="round" opacity={i === 2 ? 0.55 : 0.35} />
            ))}
          </g>
          <path d={BEAMS[2]} fill="none" stroke="url(#ge-beam)" strokeWidth="26" opacity="0.18" filter="url(#ge-soft)" />
          {animate &&
            BEAMS.map((d, i) => (
              <path
                key={`p${i}`}
                d={d}
                fill="none"
                stroke="#ffffff"
                strokeWidth={i === 2 ? 4 : 2.5}
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray="7 93"
                className="ge-pulse"
                filter="url(#ge-glow)"
                style={{ animationDelay: `${i * 0.42}s` }}
              />
            ))}

          {/* glass sheen */}
          <path d="M210 112 Q420 96 640 112" fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" opacity="0.55" />
          {animate && (
            <g className="ge-sheen">
              <rect x="0" y="52" width="70" height="268" fill="#ffffff" opacity="0.3" transform="skewX(-18)" />
            </g>
          )}
        </g>
        <rect x="118" y="52" width="600" height="268" rx="134" fill="none" stroke="url(#ge-chrome)" strokeWidth="12" />
        <rect x="124" y="58" width="588" height="256" rx="128" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" />

        {/* lenses */}
        {LENSES.map((l, i) => (
          <g key={l.x}>
            <ellipse cx={l.x} cy={BEAM_Y + 8} rx="28" ry="64" fill={l.glow} opacity="0.35" filter="url(#ge-soft)" className={animate ? 'ge-lens-glow' : undefined} style={{ animationDelay: `${i * 1.2}s` }} />
            <ellipse cx={l.x} cy={BEAM_Y + 8} rx="19" ry="50" fill={`url(#ge-lens-${i})`} stroke="#ffffff" strokeWidth="2" opacity="0.92" />
            <ellipse cx={l.x - 6} cy={BEAM_Y - 12} rx="4.5" ry="16" fill="#ffffff" opacity="0.7" />
            <line x1={l.x} y1={BEAM_Y + 58} x2={l.x} y2={BEAM_Y + 70} stroke="#0B1A32" strokeWidth="1.5" />
          </g>
        ))}

        {/* tube mouth, where the inputs enter */}
        <ellipse cx="160" cy={BEAM_Y} rx="40" ry="112" fill="url(#ge-mouth)" />
        <g clipPath="url(#ge-mouth-clip)">
          {[-80, -56, -32, -10, 10, 32, 56, 80].map((d, i) => (
            <line key={d} x1="118" y1={BEAM_Y + d} x2="205" y2={BEAM_Y + d * 0.5} stroke="#bfe3ff" strokeWidth="1.6" opacity="0.75" className={animate ? 'ge-mouth-line' : undefined} style={{ animationDelay: `${i * 0.18}s` }} />
          ))}
        </g>
        <ellipse cx="160" cy={BEAM_Y} rx="44" ry="116" fill="none" stroke="url(#ge-chrome-h)" strokeWidth="14" />
        <ellipse cx="160" cy={BEAM_Y} rx="51" ry="123" fill="none" stroke="#8d9bb0" strokeWidth="1.5" opacity="0.8" />

        {/* particles riding the beam */}
        {animate &&
          [0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} r={i % 2 ? 2.4 : 3.2} fill="#ffffff" filter="url(#ge-glow)" className="ge-particle">
              <animateMotion dur={`${2.6 + (i % 3) * 0.4}s`} begin={`${i * 0.45}s`} repeatCount="indefinite">
                <mpath href={`#ge-beam-${i % 5}`} />
              </animateMotion>
            </circle>
          ))}
      </svg>

      {/* labels and icons, in the same coordinate space */}
      <div className="absolute inset-0 text-[1.6cqw] leading-tight">
        <p className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.6cqw] whitespace-nowrap font-semibold text-white" style={{ left: px(430), top: py(72) }}>
          <UserCheck className="h-[2.1cqw] w-[2.1cqw]" />
          <span className="text-[clamp(10px,2.1cqw,16px)]">Practitioner Judgement</span>
        </p>
        <p className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center" style={{ left: px(440), top: py(116) }}>
          <span className="block text-[clamp(13px,3.2cqw,26px)] font-extrabold text-navy-900">The GTM Lens&trade;</span>
          <span className="hidden text-[clamp(7px,1.1cqw,9px)] font-semibold tracking-[0.2em] text-gray-500 uppercase sm:block">Commercial decision methodology</span>
        </p>
        {LENSES.map((l) => (
          <p key={l.name} className="absolute w-[15cqw] -translate-x-1/2 text-center" style={{ left: px(l.x), top: py(262) }}>
            <span className="block text-[clamp(9px,1.75cqw,14px)] font-bold text-navy-900">{l.name}</span>
            <span className="mt-0.5 hidden text-[clamp(9px,1.35cqw,11px)] italic text-gray-500 sm:block">{l.q}</span>
          </p>
        ))}
        <p className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(9px,1.9cqw,15px)] font-semibold text-white" style={{ left: px(400), top: py(345) }}>
          Eight Connected GTM Workflows
        </p>
        {FLOWS.map(({ n, name, icon: Icon }, i) => (
          <div key={n} className="absolute flex w-[9.4cqw] -translate-x-1/2 flex-col items-center text-center" style={{ left: px(NODE_X[i]), top: py(396 - 9.5) }}>
            <Icon className="h-[2.4cqw] w-[2.4cqw] text-navy-900" />
            <span className="mt-[1.6cqw] text-[clamp(8px,1.25cqw,10px)] font-bold text-electric-500">{n}</span>
            <span className="hidden text-[clamp(9px,1.3cqw,10.5px)] font-medium text-navy-800 sm:block">{name}</span>
          </div>
        ))}
        <p className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.6cqw] whitespace-nowrap font-semibold text-white" style={{ left: px(252), top: py(483) }}>
          <Cpu className="h-[2cqw] w-[2cqw]" />
          <span className="text-[clamp(9px,1.9cqw,15px)]">AI &amp; Automation</span>
        </p>
        <p className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.6cqw] whitespace-nowrap font-semibold text-white" style={{ left: px(548), top: py(483) }}>
          <Database className="h-[2cqw] w-[2cqw]" />
          <span className="text-[clamp(9px,1.9cqw,15px)]">Commercial Memory</span>
        </p>
      </div>
    </div>
  );
}
