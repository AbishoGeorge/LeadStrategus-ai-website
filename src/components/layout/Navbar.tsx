import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import textLogoImg from '../../assets/LeadStrategus_medium.png';
import AnnouncementBar from './AnnouncementBar';

type NavLink = { to: string; label: string; highlight?: boolean };

const navLinks: NavLink[] = [
  { to: '/', label: 'Home' },
  { to: '/your-outbound-engine', label: 'Outbound Engine', highlight: true },
  { to: '/agents', label: 'Agents' },
  { to: '/build', label: 'Custom Build' },
  { to: '/gtm-workshop', label: 'GTM Workshop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

// The highlighted link stands out in red with a live dot, active or not.
function linkClass(link: NavLink, active: boolean) {
  if (link.highlight) {
    return active
      ? 'text-brand-red-600 bg-brand-red-100 ring-1 ring-brand-red-300'
      : 'text-brand-red-600 bg-brand-red-50 ring-1 ring-brand-red-200 hover:bg-brand-red-100';
  }
  return active ? 'text-electric-500 bg-electric-50' : 'text-gray-600 hover:text-navy-900 hover:bg-gray-50';
}

function LinkLabel({ link }: { link: NavLink }) {
  if (!link.highlight) return <>{link.label}</>;
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red-400 opacity-75 motion-reduce:animate-none" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-red-500" />
      </span>
      {link.label}
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-100">
      <AnnouncementBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/WhatsApp_Image_2026-04-15_at_2.26.01_PM.jpeg"
              alt="LeadStrategus icon"
              className="h-9 w-auto"
            />
            <img
              src={textLogoImg}
              alt="LeadStrategus"
              className="h-8 w-auto"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`whitespace-nowrap px-3 py-2 rounded-lg text-sm font-medium transition-colors ${linkClass(link, location.pathname === link.to)}`}
              >
                <LinkLabel link={link} />
              </Link>
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-3">
            <Link
              to="/contact"
              className="px-4 py-2 rounded-xl bg-navy-900 text-white text-sm font-medium hover:bg-navy-800 transition-colors"
            >
              Book a Call
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-50"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${linkClass(link, location.pathname === link.to)}`}
                >
                  <LinkLabel link={link} />
                </Link>
              ))}
              <div className="pt-3 border-t border-gray-100">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center px-4 py-2 rounded-xl bg-navy-900 text-white text-sm font-medium"
                >
                  Book a Call
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
