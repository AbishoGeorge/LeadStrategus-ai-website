import { lazy, Suspense } from 'react';
import type { RouteObject } from 'react-router-dom';
import Layout from './components/layout/Layout';

const Home = lazy(() => import('./pages/Home'));
const Agents = lazy(() => import('./pages/Agents'));
const AgentDetail = lazy(() => import('./pages/AgentDetail'));
const Build = lazy(() => import('./pages/Build'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const UseCases = lazy(() => import('./pages/UseCases'));
const UseCaseDetail = lazy(() => import('./pages/UseCaseDetail'));
const Why = lazy(() => import('./pages/Why'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TrustCenter = lazy(() => import('./pages/TrustCenter'));
const OutboundEngine = lazy(() => import('./pages/OutboundEngine'));
const loadGtmWorkshop = () =>
  Promise.all([import('./pages/GtmWorkshop'), import('./pages/gtm-workshop/loadStyles').then((m) => m.loadGtmStyles())]).then(([page]) => page);
const GtmWorkshop = lazy(loadGtmWorkshop);

// The GTM Workshop page is the heaviest route; fetch it in the background once the
// current page has settled, so opening it from the navbar is instant.
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    idle(() => void loadGtmWorkshop());
  });
}

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-gray-200 border-t-electric-500 rounded-full animate-spin" />
    </div>
  );
}

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Suspense fallback={<PageLoader />}><Home /></Suspense> },
      { path: 'agents', element: <Suspense fallback={<PageLoader />}><Agents /></Suspense> },
      { path: 'agents/:agentId', element: <Suspense fallback={<PageLoader />}><AgentDetail /></Suspense> },
      { path: 'build', element: <Suspense fallback={<PageLoader />}><Build /></Suspense> },
      { path: 'blog', element: <Suspense fallback={<PageLoader />}><Blog /></Suspense> },
      { path: 'blog/:slug', element: <Suspense fallback={<PageLoader />}><BlogPost /></Suspense> },
      { path: 'about', element: <Suspense fallback={<PageLoader />}><About /></Suspense> },
      { path: 'contact', element: <Suspense fallback={<PageLoader />}><Contact /></Suspense> },
      { path: 'faq', element: <Suspense fallback={<PageLoader />}><FAQ /></Suspense> },
      { path: 'use-cases', element: <Suspense fallback={<PageLoader />}><UseCases /></Suspense> },
      { path: 'use-cases/:slug', element: <Suspense fallback={<PageLoader />}><UseCaseDetail /></Suspense> },
      { path: 'why', element: <Suspense fallback={<PageLoader />}><Why /></Suspense> },
      { path: 'tos', element: <Suspense fallback={<PageLoader />}><TermsOfService /></Suspense> },
      { path: 'privacy', element: <Suspense fallback={<PageLoader />}><PrivacyPolicy /></Suspense> },
      { path: 'trust', element: <Suspense fallback={<PageLoader />}><TrustCenter /></Suspense> },
      { path: 'your-outbound-engine', element: <Suspense fallback={<PageLoader />}><OutboundEngine /></Suspense> },
      { path: 'gtm-workshop', element: <Suspense fallback={<PageLoader />}><GtmWorkshop /></Suspense> },
    ],
  },
];
