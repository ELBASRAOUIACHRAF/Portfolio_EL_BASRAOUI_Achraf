// src/components/Hero.jsx
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, ArrowDown } from 'lucide-react';

const TYPING_STRINGS = [
  'Data Engineer',
  'Full-Stack Developer',
  'ML Engineer',
  'Problem Solver',
];

function TypingEffect() {
  const [displayText, setDisplayText] = useState('');
  const [stringIndex, setStringIndex] = useState(0);
  const [charIndex, setCharIndex]     = useState(0);
  const [deleting, setDeleting]       = useState(false);

  useEffect(() => {
    const current = TYPING_STRINGS[stringIndex];
    const speed   = deleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayText(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        } else {
          setCharIndex((c) => c + 1);
        }
      } else {
        setDisplayText(current.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) {
          setDeleting(false);
          setCharIndex(0);
          setStringIndex((s) => (s + 1) % TYPING_STRINGS.length);
        } else {
          setCharIndex((c) => c - 1);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, stringIndex]);

  return (
    <span className="text-cyan">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden
                 bg-grid bg-grid pt-16"
    >
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[600px] h-[600px] rounded-full
                        bg-radial-gradient opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(0,229,204,0.12) 0%, transparent 70%)' }}
        />
      </div>

      {/* Decorative corner lines */}
      <div className="absolute top-24 left-8 w-16 h-16 border-l-2 border-t-2 border-cyan/20 rounded-tl-lg" />
      <div className="absolute bottom-24 right-8 w-16 h-16 border-r-2 border-b-2 border-cyan/20 rounded-br-lg" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        {/* Status badge */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                          border border-cyan/20 bg-cyan/5 font-mono text-xs text-cyan">
            <span className="w-2 h-2 rounded-full bg-cyan animate-pulse-slow" />
            Disponible pour un stage
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="font-mono text-5xl sm:text-7xl font-bold text-white leading-tight mb-4"
        >
          Achraf
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-cyan2">
            El Basraoui
          </span>
        </motion.h1>

        {/* Typing */}
        <motion.div
          variants={item}
          className="font-mono text-xl sm:text-2xl text-muted mb-6 h-8"
        >
          <TypingEffect />
        </motion.div>

        {/* Description */}
        <motion.p
          variants={item}
          className="font-sans text-base sm:text-lg text-text/70 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Étudiant-ingénieur en Informatique & Ingénierie des Données à l'ENSA Khouribga.
          Je conçois des pipelines Big Data, des architectures Full-Stack et des modèles ML
          qui transforment les données brutes en décisions.
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={item} className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Voir mes projets →
          </button>
          <a
            href="/CV_WithAll_infos.pdf"
            download
            className="btn-ghost"
          >
            ↓ Télécharger CV
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div variants={item} className="flex justify-center gap-4">
          {[
            { icon: Github,   href: 'https://github.com/ELBASRAOUIACHRAF', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com/in/achraf-el-basraoui', label: 'LinkedIn' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 font-mono text-xs text-muted
                         hover:text-cyan transition-colors group"
            >
              <Icon size={16} className="group-hover:scale-110 transition-transform" />
              {label}
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-muted">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={14} className="text-cyan/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}