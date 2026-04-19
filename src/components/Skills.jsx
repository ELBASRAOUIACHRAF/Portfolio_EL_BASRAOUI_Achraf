// src/components/Skills.jsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skillGroups } from '../data/skills';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

function SkillBar({ name, level, color, delay }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-xs text-text">{name}</span>
        <span className="font-mono text-xs" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1 w-full bg-border rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function SkillCard({ group, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="card-glass p-6 glow"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center
                     text-base border"
          style={{ borderColor: `${group.color}30`, background: `${group.color}10` }}
        >
          {group.icon}
        </div>
        <h3 className="font-mono text-sm font-bold" style={{ color: group.color }}>
          {group.category}
        </h3>
      </div>

      {/* Skill bars */}
      {group.skills.map((skill, i) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          level={skill.level}
          color={group.color}
          delay={0.2 + i * 0.08}
        />
      ))}
    </motion.div>
  );
}

export default function Skills() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-28 px-6 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-surface/30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mb-16"
        >
          <p className="font-mono text-xs text-cyan mb-3">// 02. skills</p>
          <h2 className="section-heading">Compétences</h2>
          <p className="font-sans text-text/60 mt-4 max-w-xl">
            Un stack complet couvrant la donnée, l'IA et le développement web.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.category} group={group} index={i} />
          ))}
        </div>

        {/* Quick tags cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 flex flex-wrap gap-2"
        >
          {[
            'PySpark', 'Delta Lake', 'Airflow', 'Docker', 'PyTorch',
            'LangChain', 'FastAPI', 'React', 'PostgreSQL', 'Power BI',
            'Git', 'Linux', 'Folium', 'Transformers', 'ARIMA',
          ].map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}