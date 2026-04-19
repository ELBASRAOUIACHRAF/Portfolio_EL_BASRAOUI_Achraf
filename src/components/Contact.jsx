// src/components/Contact.jsx
import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MapPin, Phone, CheckCircle, AlertCircle } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const contactInfo = [
  { icon: Mail,    label: 'Email',    value: 'achraf.elbasraoui@gmail.com', href: 'mailto:achraf.elbasraoui@gmail.com' },
  { icon: Phone,   label: 'Téléphone', value: '+212 6 91 76 36 87',         href: 'tel:+212691763687' },
  { icon: MapPin,  label: 'Localisation', value: 'Khouribga, Maroc',        href: null },
];

const socialLinks = [
  { icon: Github,   label: 'GitHub',   href: 'https://github.com/ELBASRAOUIACHRAF' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/achraf-el-basraoui' },
];

export default function Contact() {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const [form,   setForm]   = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate async send (wire up to EmailJS or Formspree in production)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <section id="contact" className="py-28 px-6 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-surface/40 pointer-events-none" />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,229,204,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs text-cyan mb-3">// 04. contact</p>
          <h2 className="section-heading mx-auto">Travaillons ensemble</h2>
          <p className="font-sans text-text/60 mt-4 max-w-lg mx-auto">
            Disponible pour un stage ou une collaboration. N'hésitez pas à me contacter.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: info */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="card-glass p-6 glow flex-1">
              <h3 className="font-mono text-sm text-cyan mb-6">Informations</h3>

              <div className="flex flex-col gap-5">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded border border-cyan/20 bg-cyan/5
                                    flex items-center justify-center flex-shrink-0">
                      <Icon size={13} className="text-cyan" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-muted mb-0.5">{label}</div>
                      {href ? (
                        <a
                          href={href}
                          className="font-sans text-sm text-text hover:text-cyan transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="font-sans text-sm text-text">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <div className="font-mono text-xs text-muted mb-4">Retrouvez-moi sur</div>
                <div className="flex gap-3">
                  {socialLinks.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 font-mono text-xs px-4 py-2
                                 rounded border border-border text-muted
                                 hover:border-cyan/40 hover:text-cyan transition-all"
                    >
                      <Icon size={12} />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Availability badge */}
            <div className="card-glass p-5 flex items-center gap-4">
              <div className="relative flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-cyan" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-cyan animate-ping opacity-50" />
              </div>
              <div>
                <div className="font-mono text-xs text-white">Disponible maintenant</div>
                <div className="font-sans text-[11px] text-muted">Recherche d'un stage de fin d'année</div>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="card-glass p-6 md:p-8 glow">
              <h3 className="font-mono text-sm text-cyan mb-6">Envoyer un message</h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field
                    label="Nom"
                    name="name"
                    type="text"
                    placeholder="Votre nom"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <Field
                  label="Sujet"
                  name="subject"
                  type="text"
                  placeholder="Ex: Proposition de stage"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
                <div>
                  <label className="font-mono text-[10px] text-muted uppercase tracking-wider mb-1.5 block">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Votre message..."
                    value={form.message}
                    onChange={handleChange}
                    required
                    className="w-full bg-bg border border-border rounded-lg px-4 py-3
                               font-sans text-sm text-text placeholder:text-muted/50
                               focus:outline-none focus:border-cyan/50 focus:bg-cyan/2
                               transition-all resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary flex items-center justify-center gap-2 w-full
                             disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-cyan/30 border-t-cyan
                                      rounded-full animate-spin" />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      <Send size={13} />
                      Envoyer le message
                    </>
                  )}
                </button>

                {/* Feedback */}
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 font-mono text-xs text-cyan
                               bg-cyan/5 border border-cyan/20 rounded-lg px-4 py-3"
                  >
                    <CheckCircle size={13} />
                    Message envoyé avec succès !
                  </motion.div>
                )}
                {status === 'error' && (
                  <div className="flex items-center gap-2 font-mono text-xs text-red-400
                                  bg-red-400/5 border border-red-400/20 rounded-lg px-4 py-3">
                    <AlertCircle size={13} />
                    Une erreur est survenue. Réessayez.
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type, placeholder, value, onChange, required }) {
  return (
    <div>
      <label className="font-mono text-[10px] text-muted uppercase tracking-wider mb-1.5 block">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-bg border border-border rounded-lg px-4 py-3
                   font-sans text-sm text-text placeholder:text-muted/50
                   focus:outline-none focus:border-cyan/50
                   transition-all"
      />
    </div>
  );
}