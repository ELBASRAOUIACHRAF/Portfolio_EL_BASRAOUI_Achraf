// src/components/Projects.jsx
import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';
import { projects, categories } from '../data/projects';

const categoryColors = {
  'Full-Stack':       '#7C3AED',
  'Data Engineering': '#00E5CC',
  'AI/ML':            '#00B4D8',
};

function ProjectCard({ project, index }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      layout
      className="card-glass group flex flex-col h-full"
    >
      {/* Top accent line */}
      <div
        className="h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-t-xl"
        style={{ background: `linear-gradient(90deg, ${categoryColors[project.category]}, transparent)` }}
      />

      <div className="p-6 flex flex-col flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center border"
            style={{
              borderColor: `${categoryColors[project.category]}30`,
              background:  `${categoryColors[project.category]}10`,
            }}
          >
            <Folder size={16} style={{ color: categoryColors[project.category] }} />
          </div>

          {/* Category badge */}
          <span
            className="font-mono text-[10px] px-2 py-1 rounded border"
            style={{
              color: categoryColors[project.category],
              borderColor: `${categoryColors[project.category]}30`,
              background:  `${categoryColors[project.category]}08`,
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-mono text-base font-bold text-white mb-3 group-hover:text-cyan transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="font-sans text-sm text-text/65 leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((t) => (
            <span key={t} className="tag text-[10px]">{t}</span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-4 border-t border-border">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs text-muted
                       hover:text-cyan transition-colors group/link"
          >
            <Github
              size={13}
              className="group-hover/link:scale-110 transition-transform"
            />
            Voir le code
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-muted
                         hover:text-cyan transition-colors group/link ml-auto"
            >
              <ExternalLink
                size={13}
                className="group-hover/link:scale-110 transition-transform"
              />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const filtered = activeFilter === 'Tous'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="font-mono text-xs text-cyan mb-3">// 03. projects</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="section-heading">Projets</h2>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`font-mono text-xs px-3 py-1.5 rounded border transition-all duration-300 ${
                    activeFilter === cat
                      ? 'border-cyan bg-cyan/10 text-cyan'
                      : 'border-border text-muted hover:border-cyan/40 hover:text-text'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/ELBASRAOUIACHRAF"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost inline-flex items-center gap-2"
          >
            <Github size={14} />
            Voir tous mes projets sur GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}