// src/components/About.jsx
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, GraduationCap, Briefcase, Users } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stats = [
  { value: '5+',  label: 'Projets réalisés' },
  { value: '6+',  label: 'Langages maîtrisés' },
  { value: '3',   label: 'Langues parlées' },
  { value: '2',   label: 'Années de prépa' },
];

const timeline = [
  {
    icon: GraduationCap,
    title: 'ENSA Khouribga',
    subtitle: 'Cycle Ingénieur — Informatique & Ingénierie des Données',
    date: '2022 – En cours',
    color: '#00E5CC',
  },
  {
    icon: Briefcase,
    title: 'Stage PFA — Groupe OCP',
    subtitle: 'Développeur Full-Stack | React · Node.js · FastAPI · LangChain',
    date: 'Juin – Août 2025',
    color: '#00B4D8',
  },
  {
    icon: Users,
    title: 'Club CODEX — Membre Bureau',
    subtitle: 'Planification & logistique des activités tech',
    date: '2025 – Présent',
    color: '#7C3AED',
  },
];

export default function About() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-28 px-6 relative" ref={ref}>
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-48
                      bg-gradient-to-b from-transparent via-cyan/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mb-16"
        >
          <p className="font-mono text-xs text-cyan mb-3">// 01. about</p>
          <h2 className="section-heading">À propos</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ delay: 0.1 }}
          >
            <p className="font-sans text-text/80 leading-relaxed mb-6">
              Je suis <span className="text-white font-medium">Achraf El Basraoui</span>,
              étudiant-ingénieur polyvalent en deuxième année de cycle ingénieur à l'ENSA Khouribga.
              Ma double expertise en <span className="text-cyan">Génie Logiciel</span> et
              <span className="text-cyan"> Ingénierie des Données</span> me permet de
              couvrir l'ensemble du cycle de vie de la donnée.
            </p>
            <p className="font-sans text-text/80 leading-relaxed mb-8">
              Je conçois des pipelines Big Data robustes, développe des architectures
              Full-Stack sécurisées et implémente des modèles de Machine Learning —
              transformant des flux complexes en solutions décisionnelles performantes et scalables.
            </p>

            {/* Location + Languages */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 font-mono text-xs text-muted">
                <MapPin size={13} className="text-cyan" />
                Khouribga, Maroc
              </div>
              <div className="flex gap-2">
                {['Arabe 🇲🇦', 'Français 🇫🇷', 'Anglais 🇬🇧'].map((l) => (
                  <span key={l} className="tag">{l}</span>
                ))}
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ value, label }) => (
                <div key={label} className="card-glass p-4 glow">
                  <div className="font-mono text-2xl font-bold text-cyan mb-1">{value}</div>
                  <div className="font-sans text-xs text-muted">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: timeline */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            {/* Vertical line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

            <div className="flex flex-col gap-8">
              {timeline.map(({ icon: Icon, title, subtitle, date, color }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  className="flex gap-6 pl-2"
                >
                  {/* Icon node */}
                  <div
                    className="relative z-10 w-10 h-10 rounded-full flex items-center
                               justify-center border flex-shrink-0"
                    style={{ borderColor: `${color}40`, background: `${color}10` }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>

                  {/* Content */}
                  <div className="pt-1">
                    <div className="font-mono text-xs mb-1" style={{ color }}>
                      {date}
                    </div>
                    <h3 className="font-sans font-semibold text-white text-sm mb-1">
                      {title}
                    </h3>
                    <p className="font-sans text-xs text-muted leading-relaxed">
                      {subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}