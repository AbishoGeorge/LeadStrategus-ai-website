import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Brain,
  CheckCircle2,
  Compass,
  FileText,
  Globe,
  Layers,
  MessageSquare,
  RefreshCw,
  ScanSearch,
  Search,
  SlidersHorizontal,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

// Landing page for the GTM engine service, built around the "Small teams. Serious
// outbound." poster and the GTM Engineering Field Guide (eight connected workflows,
// the GTM Lens, practitioner judgement, AI and automation, commercial memory).

type Item = { icon: LucideIcon; title: string; text: string };

const INPUTS: Item[] = [
  { icon: Globe, title: 'External Intelligence', text: 'Public evidence on markets, accounts and buyers: initiatives, hiring, filings, news and technology.' },
  { icon: FileText, title: 'Commercial Memory', text: 'What you already know: past deals, proven capabilities, decision rules and what has worked before.' },
  { icon: Layers, title: 'AI Models & Applied Prompting', text: 'AI agents that research, reason and draft, guided by instructions built on your commercial logic.' },
  { icon: RefreshCw, title: 'Workflow Engineering', text: 'Connected, repeatable workflows that move evidence and decisions from one step to the next.' },
];

const OUTPUTS: Item[] = [
  { icon: Search, title: 'Account & Buyer Intelligence', text: 'A sourced account universe with the evidence behind each account and the people who matter.' },
  { icon: Target, title: 'Pursuit Strategy & Messaging', text: 'A ranked pursuit plan and approved, value-led messages for each priority account.' },
  { icon: Users, title: 'Meetings & Pipeline Progression', text: 'Supervised outreach that creates conversations and moves qualified opportunities forward.' },
  { icon: TrendingUp, title: 'Validated Learning', text: 'Every outcome is recorded, so targeting, research and messaging improve with each cycle.' },
];

type Flow = { n: string; name: string; icon: LucideIcon; q: string; asset: string; text: string };

const STAGES: { stage: string; flows: Flow[] }[] = [
  {
    stage: 'Define',
    flows: [
      { n: '01', name: 'Business Discovery', icon: Search, q: 'Why do buyers choose us?', asset: 'Commercial blueprint', text: 'Define your offering, proven capabilities, buyer outcomes and delivery constraints.' },
      { n: '02', name: 'ICP & Segmentation', icon: Users, q: 'Where can we compete and win?', asset: 'Pursuit criteria', text: 'Identify target segments and defensible criteria for which accounts to pursue.' },
    ],
  },
  {
    stage: 'Investigate',
    flows: [
      { n: '03', name: 'Account Discovery', icon: Layers, q: 'Which accounts qualify?', asset: 'Validated account universe', text: 'Build a sourced universe of accounts that match your pursuit criteria.' },
      { n: '04', name: 'Signal Research', icon: ScanSearch, q: 'What evidence exists?', asset: 'Evidence & hypotheses', text: 'Investigate public initiatives, requirements and gaps in the evidence.' },
    ],
  },
  {
    stage: 'Decide',
    flows: [
      { n: '05', name: 'Prioritisation', icon: SlidersHorizontal, q: 'Where should effort go?', asset: 'Ranked pursuit strategy', text: 'Allocate depth of pursuit by evidence, opportunity value and credible access.' },
      { n: '06', name: 'Pursuit Intelligence', icon: Compass, q: 'Who, how and why engage?', asset: 'Contextual pursuit brief', text: 'Produce account context, stakeholder hypotheses and a focused meeting brief.' },
    ],
  },
  {
    stage: 'Engage',
    flows: [
      { n: '07', name: 'Messaging', icon: MessageSquare, q: 'Why should they engage?', asset: 'Approved buyer-value assets', text: 'Prepare value-led messages and contextual invitations, approved before they go out.' },
      { n: '08', name: 'Launch & Learning', icon: RefreshCw, q: 'What happened; what changes?', asset: 'Outcomes & validated learning', text: 'Run approved campaigns; record meetings, progression, cost and learning.' },
    ],
  },
];

const PILLARS: Item[] = [
  { icon: Brain, title: 'Commercial intelligence', text: 'Every account decision is grounded in sourced evidence, with fact kept apart from inference.' },
  { icon: UserCheck, title: 'Practitioner judgement', text: 'AI proposes; experienced practitioners challenge, enrich and explicitly approve before anything reaches a buyer.' },
  { icon: Workflow, title: 'Engineered execution', text: 'AI and automation run the connected workflows, so a small team operates with the reach of a large one.' },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

function SideList({ label, items, align }: { label: string; items: Item[]; align: 'left' | 'right' }) {
  return (
    <div>
      <p className={`text-xs font-semibold tracking-[0.14em] uppercase text-brand-red-400 mb-4 ${align === 'right' ? 'lg:text-right' : ''}`}>
        {label}
      </p>
      <ul className="grid grid-cols-2 lg:grid-cols-1 gap-3">
        {items.map(({ icon: Icon, title }) => (
          <li
            key={title}
            className={`relative z-10 flex items-center gap-3 rounded-xl border border-white/10 bg-[#0d1a30] px-3 py-3 ${align === 'right' ? 'lg:flex-row-reverse lg:text-right' : ''}`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-300">
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className="text-sm font-semibold leading-snug text-white">{title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Where things sit on the engine image, as % of its width / height.
const LENS_SPOTS = [
  { x: 38.5, color: 'rgba(80,170,255,0.9)' },
  { x: 56.4, color: 'rgba(52,230,170,0.85)' },
  { x: 73.4, color: 'rgba(170,120,255,0.9)' },
];
const NODE_X = [12.9, 23.4, 33.8, 44.2, 54.7, 65, 75.7, 86.2];

/** The engine from the poster, with light, lens and workflow animations on top. */
function EngineVisual() {
  return (
    <div className="oe-float relative mx-auto w-full max-w-[715px]">
      {/* data streaming in from the inputs and out to the outputs (large screens) */}
      <div aria-hidden="true" className="oe-streams oe-streams-in absolute right-full top-[20%] hidden h-[36%] w-16 lg:block xl:w-24">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ top: `${10 + i * 20}%`, animationDelay: `${i * 0.35}s` }} />)}
      </div>
      <div aria-hidden="true" className="oe-streams oe-streams-out absolute left-full top-[20%] hidden h-[36%] w-16 lg:block xl:w-24">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ top: `${10 + i * 20}%`, animationDelay: `${0.2 + i * 0.35}s` }} />)}
      </div>

      <picture>
        <source type="image/webp" srcSet="/outbound-engine/gtm-engine.webp" />
        <img
          src="/outbound-engine/gtm-engine.jpg"
          width={715}
          height={540}
          alt="The LeadStrategus GTM engine: practitioner judgement over the GTM Lens with three lenses (customer situation, relative value, commercial progression), eight connected GTM workflows, and AI and automation with commercial memory at its base"
          className="oe-engine-img block h-auto w-full"
        />
      </picture>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* light travelling through the tube */}
        <div className="absolute left-[4%] top-[25%] h-[24%] w-[86%] overflow-hidden rounded-[40%]">
          <span className="oe-beam" />
          <span className="oe-beam oe-beam-2" />
        </div>
        {/* the three lenses glow in turn */}
        {LENS_SPOTS.map((l, i) => (
          <span
            key={l.x}
            className="oe-lens"
            style={{ left: `${l.x}%`, background: `radial-gradient(closest-side, ${l.color}, transparent)`, animationDelay: `${i * 1.2}s` }}
          />
        ))}
        {/* the eight workflows light up one after another */}
        {NODE_X.map((x, i) => (
          <span key={x} className="oe-node" style={{ left: `${x}%`, animationDelay: `${i * 0.45}s` }} />
        ))}
      </div>
    </div>
  );
}

export default function OutboundEngine() {
  return (
    <>
      {/* Hero: headline over the engine, as on the poster */}
      <section id="engine" className="relative scroll-mt-28 overflow-hidden bg-navy-950 text-white">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_10%,rgba(27,95,170,0.45),transparent_50%),radial-gradient(ellipse_at_95%_70%,rgba(200,41,42,0.35),transparent_45%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-24 h-72 bg-[radial-gradient(ellipse_at_center,rgba(56,149,255,0.18),transparent_65%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-red-400 uppercase">B2B / GTM Engineering</p>
            <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Small teams.
              <br />
              <span className="bg-gradient-to-r from-brand-red-400 to-brand-red-500 bg-clip-text text-transparent">Serious outbound.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl">
              Get the outbound capability of the smartest tech-enabled companies, without building a large GTM team.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red-500 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-red-600"
              >
                Build your GTM engine with us <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#workflows"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/20 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
              >
                See how it works <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-14 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)_minmax(0,1fr)] lg:gap-6">
            <SideList label="Engine inputs" items={INPUTS} align="left" />
            <ArrowDown aria-hidden="true" className="mx-auto h-6 w-6 text-sky-400 lg:hidden" />
            <div className="relative">
              <EngineVisual />
            </div>
            <ArrowDown aria-hidden="true" className="mx-auto h-6 w-6 text-sky-400 lg:hidden" />
            <SideList label="Commercial outputs" items={OUTPUTS} align="right" />
          </div>
        </div>
      </section>

      {/* Inputs and outputs, explained */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {[
            { label: 'What goes in', title: 'Engine inputs', items: INPUTS },
            { label: 'What comes out', title: 'Commercial outputs', items: OUTPUTS },
          ].map((col) => (
            <motion.div key={col.title} {...fadeUp}>
              <p className="text-xs font-semibold tracking-[0.14em] text-brand-red-500 uppercase">{col.label}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">{col.title}</h2>
              <ul className="mt-6 space-y-5">
                {col.items.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric-50 text-electric-500">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-navy-900">{title}</h3>
                      <p className="mt-1 text-gray-600">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Eight workflows */}
      <section id="workflows" className="scroll-mt-28 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">Eight connected workflows. One commercial system.</h2>
            <p className="mt-4 text-lg text-gray-600">
              Each workflow answers one commercial question and hands a concrete asset to the next. New evidence reopens
              decisions, and nothing reaches a buyer without explicit practitioner approval.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {STAGES.map(({ stage, flows }) => (
              <motion.div key={stage} {...fadeUp}>
                <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-brand-red-500 uppercase">{stage}</p>
                <div className="space-y-4">
                  {flows.map(({ n, name, icon: Icon, q, asset, text }) => (
                    <article key={n} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-white">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <div>
                          <p className="text-xs font-bold text-electric-500">{n}</p>
                          <h3 className="font-semibold leading-tight text-navy-900">{name}</h3>
                        </div>
                      </div>
                      <p className="mt-4 font-medium italic text-navy-700">{q}</p>
                      <p className="mt-2 text-sm text-gray-600">{text}</p>
                      <p className="mt-4 flex items-start gap-2 rounded-lg bg-electric-50 px-3 py-2 text-sm font-semibold text-navy-900">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />
                        {asset}
                      </p>
                    </article>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">AI proposes. Practitioners decide.</h2>
            <p className="mt-4 text-lg text-gray-600">
              Anyone can buy the same AI tools. The difference is the commercial reasoning built into them, and the judgement
              applied before anything goes out.
            </p>
          </motion.div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <motion.div key={title} {...fadeUp} className="rounded-2xl border border-gray-200 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red-50 text-brand-red-500">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy-900">{title}</h3>
                <p className="mt-2 text-gray-600">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(27,95,170,0.45),transparent_55%),radial-gradient(ellipse_at_85%_100%,rgba(200,41,42,0.4),transparent_50%)]" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                AI gives you the tools.
                <br />
                <span className="text-brand-red-400">We help you engineer the system.</span>
              </h2>
              <p className="mt-5 text-gray-300">Commercial intelligence · Practitioner judgement · Engineered execution</p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red-500 px-7 py-4 font-semibold tracking-wide text-white uppercase transition-colors hover:bg-brand-red-600"
              >
                Build your B2B GTM engine with us <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-6 text-sm text-gray-400">
                Prefer to build it in-house?{' '}
                <Link to="/gtm-workshop" className="font-semibold text-white underline underline-offset-4 hover:text-sky-300">
                  Join the GTM Engineering Workshop
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
