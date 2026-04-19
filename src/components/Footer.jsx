// src/components/Footer.jsx
import { Github, Linkedin, Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Terminal size={13} className="text-cyan" />
          <span className="font-mono text-xs text-muted">
            achraf.elbasraoui © {new Date().getFullYear()}
          </span>
        </div>

        <div className="font-mono text-xs text-muted/50">
          Built with React · Vite · Tailwind · Framer Motion
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/ELBASRAOUIACHRAF"
            target="_blank"
            rel="noreferrer"
            className="text-muted hover:text-cyan transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href="https://linkedin.com/in/achraf-el-basraoui"
            target="_blank"
            rel="noreferrer"
            className="text-muted hover:text-cyan transition-colors"
          >
            <Linkedin size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}