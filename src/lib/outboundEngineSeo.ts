// Structured data (schema.org) for /your-outbound-engine, for search engines and AI answer
// engines. It describes only what the page says: keep it in step with src/pages/OutboundEngine.tsx.
const SITE = 'https://leadstrategus.ai';
const URL = `${SITE}/your-outbound-engine`;
const ORG = `${SITE}/#org`;
const SERVICE = `${URL}#service`;

export const OUTBOUND_ENGINE_TITLE = 'Outbound Engine for Small B2B Teams: GTM Engineering | LeadStrategus';
export const OUTBOUND_ENGINE_DESCRIPTION =
  'We engineer a signal-based outbound engine for small B2B teams: eight connected GTM workflows, run with AI and approved by practitioners, from account research to meetings.';
export const OUTBOUND_ENGINE_IMAGE = `${SITE}/outbound-engine/og-image.jpg`;

const WORKFLOWS: [stage: string, name: string, question: string, asset: string, text: string][] = [
  ['Define', 'Business Discovery', 'Why do buyers choose us?', 'Commercial blueprint', 'Define your offering, proven capabilities, buyer outcomes and delivery constraints.'],
  ['Define', 'ICP & Segmentation', 'Where can we compete and win?', 'Pursuit criteria', 'Identify target segments and defensible criteria for which accounts to pursue.'],
  ['Investigate', 'Account Discovery', 'Which accounts qualify?', 'Validated account universe', 'Build a sourced universe of accounts that match your pursuit criteria.'],
  ['Investigate', 'Signal Research', 'What evidence exists?', 'Evidence & hypotheses', 'Investigate public initiatives, requirements and gaps in the evidence.'],
  ['Decide', 'Prioritisation', 'Where should effort go?', 'Ranked pursuit strategy', 'Allocate depth of pursuit by evidence, opportunity value and credible access.'],
  ['Decide', 'Pursuit Intelligence', 'Who, how and why engage?', 'Contextual pursuit brief', 'Produce account context, stakeholder hypotheses and a focused meeting brief.'],
  ['Engage', 'Messaging', 'Why should they engage?', 'Approved buyer-value assets', 'Prepare value-led messages and contextual invitations, approved before they go out.'],
  ['Engage', 'Launch & Learning', 'What happened; what changes?', 'Outcomes & validated learning', 'Run approved campaigns; record meetings, progression, cost and learning.'],
];

export const OUTBOUND_ENGINE_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: OUTBOUND_ENGINE_TITLE,
      description: OUTBOUND_ENGINE_DESCRIPTION,
      inLanguage: 'en',
      isPartOf: { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: 'LeadStrategus' },
      about: { '@id': SERVICE },
      mainEntity: { '@id': SERVICE },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      primaryImageOfPage: { '@type': 'ImageObject', url: OUTBOUND_ENGINE_IMAGE, width: 1200, height: 630 },
      publisher: { '@id': ORG },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Your Outbound Engine', item: URL },
      ],
    },
    {
      '@type': 'Service',
      '@id': SERVICE,
      name: 'Your Outbound Engine',
      alternateName: ['GTM engineering for small B2B teams', 'Signal-based outbound engine', 'Outbound engine as a service'],
      serviceType: 'GTM engineering and signal-based B2B outbound',
      description:
        'Get the outbound capability of the smartest tech-enabled companies, without building a large GTM team. LeadStrategus engineers your B2B GTM engine: commercial intelligence, the GTM Lens (customer situation, relative value, commercial progression), eight connected workflows and practitioner judgement, run with AI and automation. AI proposes; experienced practitioners challenge, enrich and approve before anything reaches a buyer.',
      url: URL,
      image: OUTBOUND_ENGINE_IMAGE,
      provider: { '@id': ORG },
      audience: { '@type': 'BusinessAudience', audienceType: 'Small B2B sales and marketing teams' },
      about: ['GTM engineering', 'Outbound sales', 'Signal-based selling', 'Account-based marketing', 'B2B lead generation', 'AI agents for sales'].map(
        (name) => ({ '@type': 'Thing', name })
      ),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Eight connected workflows. One commercial system.',
        itemListElement: WORKFLOWS.map(([stage, name, question, asset, text], i) => ({
          '@type': 'Offer',
          position: i + 1,
          itemOffered: {
            '@type': 'Service',
            name: `${String(i + 1).padStart(2, '0')} ${name}`,
            category: stage,
            description: `${question} ${text} Output: ${asset}.`,
          },
        })),
      },
      potentialAction: { '@type': 'CommunicateAction', name: 'Build your GTM engine with us', target: `${SITE}/contact` },
    },
  ],
};
