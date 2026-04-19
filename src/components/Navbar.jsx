// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal } from 'lucide-react';

const navLinks = [
  { label: 'Accueil',      href: '#hero' },
  { label: 'À propos',     href: '#about' },
  { label: 'Compétences',  href: '#skills' },
  { label: 'Projets',      href: '#projects' },
  { label: 'Contact',      href: '#contact' },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [activeLink,  setActiveLink]  = useState('#hero');
  const [mobileOpen,  setMobileOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setActiveLink(href);
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-bg/80 backdrop-blur-xl border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav('#hero')}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded border border-cyan/40 bg-cyan/5 flex items-center justify-center group-hover:border-cyan group-hover:bg-cyan/10 transition-all">
              <Terminal size={14} className="text-cyan" />
            </div>
            <span className="font-mono text-sm text-white">
              achraf<span className="text-cyan">.</span>dev
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`relative font-mono text-xs px-4 py-2 rounded transition-all duration-300 ${
                  activeLink === link.href
                    ? 'text-cyan'
                    : 'text-muted hover:text-text'
                }`}
              >
                {activeLink === link.href && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 rounded bg-cyan/5 border border-cyan/20"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </div>

          {/* CV Button */}
          <a
            href="/CV_WithAll_infos.pdf"
            download
            className="hidden md:flex btn-primary items-center gap-2 text-xs"
          >
            <span>↓</span> CV
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-text hover:text-cyan transition-colors"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => handleNav(link.href)}
                className="font-mono text-2xl text-text hover:text-cyan transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
            <a
              href="/CV_WithAll_infos.pdf"
              download
              className="btn-primary mt-4"
              onClick={() => setMobileOpen(false)}
            >
              ↓ Télécharger CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}