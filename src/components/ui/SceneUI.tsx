'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { universeStore, SceneId } from '@/store/universeStore';
import {
  SKILLS,
  PROJECTS,
  TIMELINE,
  CONTACT_LINKS,
  TERMINAL_LINES,
  type Skill,
  type Project,
} from '@/data/portfolio';

// ─── Shared fade + slide transition ──────────────────────────────────────────
const V = {
  initial: { opacity: 0,  y: 20  },
  animate: { opacity: 1,  y: 0,  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as any } },
  exit:    { opacity: 0,  y: -20, transition: { duration: 0.35, ease: [0.4, 0, 1, 1] as any } },
};

// ─── Root component ───────────────────────────────────────────────────────────
export default function SceneUI() {
  const [scene, setScene]               = useState<SceneId>('hero');
  const [hoveredSkillId, setHovSkill]   = useState<string | null>(null);
  const [activeProjectId, setActivePrj] = useState<string | null>(null);

  useEffect(() => {
    return universeStore.subscribe(() => {
      const s = universeStore.getState();
      setScene(s.currentScene);
      setHovSkill(s.hoveredSkill);
      setActivePrj(s.activeProject);
    });
  }, []);

  const skill   = SKILLS.find((s) => s.id === hoveredSkillId)   ?? null;
  const project = PROJECTS.find((p) => p.id === activeProjectId) ?? null;

  return (
    // z-10 → above canvas (z-0) but below nav (z-50)
    // pointer-events: none by default; interactive children opt-in
    <div className="fixed inset-0" style={{ zIndex: 10, pointerEvents: 'none' }}>
      <AnimatePresence mode="wait">

        {scene === 'hero' && (
          <motion.section key="hero" {...V}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <HeroUI />
          </motion.section>
        )}

        {scene === 'about' && (
          <motion.section key="about" {...V}
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
          >
            <AboutUI />
          </motion.section>
        )}

        {scene === 'skills' && (
          <motion.section key="skills" {...V}
            className="absolute inset-0 flex flex-col items-center justify-between py-12 px-6"
          >
            <SkillsUI skill={skill} />
          </motion.section>
        )}

        {scene === 'projects' && (
          <motion.section key="projects" {...V}
            className="absolute inset-0 flex flex-col items-center justify-between py-12 px-6"
            style={{ pointerEvents: project ? 'auto' : 'none' }}
          >
            <ProjectsUI
              project={project}
              onClose={() => universeStore.getState().setActiveProject(null)}
            />
          </motion.section>
        )}

        {scene === 'experience' && (
          <motion.section key="experience" {...V}
            className="absolute inset-0 flex flex-col items-center justify-between py-12 px-6"
          >
            <ExperienceUI />
          </motion.section>
        )}

        {scene === 'contact' && (
          <motion.section key="contact" {...V}
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
            style={{ pointerEvents: 'auto' }}
          >
            <ContactUI />
          </motion.section>
        )}

      </AnimatePresence>
    </div>
  );
}

// ─── Reusable section title ───────────────────────────────────────────────────
function SectionTitle({
  label, title, color,
}: { label: string; title: string; color: string }) {
  return (
    <div className="text-center select-none mb-2">
      <p className="text-xs tracking-[0.4em] font-mono uppercase mb-2" style={{ color }}>
        {label}
      </p>
      <h2
        className="text-4xl font-display font-bold"
        style={{
          background: `linear-gradient(135deg, #ffffff 30%, ${color} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {title}
      </h2>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function HeroUI() {
  return (
    <div className="text-center select-none max-w-2xl px-4">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-xs tracking-[0.4em] text-[#00d4ff] mb-4 font-mono uppercase"
      >
        Entering the Digital Universe
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-6xl md:text-8xl font-display font-bold leading-none mb-6"
        style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 50%, #a855f7 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        ZAKARIA
        <br />
        OUALMAM
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-base text-[rgba(255,255,255,0.55)] font-mono tracking-widest mb-10"
      >
        Technical Team Lead &amp; Mobile / Full-Stack Developer
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[rgba(0,212,255,0.5)] font-mono tracking-[0.4em]">
          SCROLL TO EXPLORE
        </span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-[#00d4ff] to-transparent"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </div>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function AboutUI() {
  return (
    <div className="text-center select-none max-w-2xl w-full px-4">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="text-xs tracking-[0.4em] text-[#a855f7] mb-4 font-mono uppercase"
      >
        — Digital Identity —
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-4xl md:text-5xl font-display font-bold mb-6"
        style={{
          background: 'linear-gradient(135deg, #ffffff 30%, #a855f7 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        About Me
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-6 mb-5"
        style={{ background: 'rgba(168,85,247,0.04)', border: '1px solid rgba(168,85,247,0.2)' }}
      >
        <p className="text-[rgba(255,255,255,0.75)] leading-relaxed font-light text-base">
          I'm a passionate{' '}
          <span className="text-[#00d4ff] font-medium">Technical Team Lead</span> and{' '}
          <span className="text-[#a855f7] font-medium">Mobile & Full-Stack Developer</span>{' '}
          who builds products that matter — from concept to deployment. I lead with empathy,
          architect with precision, and ship with excellence.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="grid grid-cols-3 gap-3"
      >
        {[
          { label: 'Team Lead', value: 'HAQQI',       icon: '⚡' },
          { label: 'Mindset',   value: 'End-to-End',  icon: '🔭' },
          { label: 'Focus',     value: 'Mobile + Web', icon: '📱' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl p-4 text-center"
            style={{ background: 'rgba(0,212,255,0.04)', border: '1px solid rgba(0,212,255,0.15)' }}
          >
            <div className="text-2xl mb-1">{item.icon}</div>
            <div className="text-[#00d4ff] font-mono text-xs tracking-widest uppercase">{item.label}</div>
            <div className="text-white font-semibold text-sm mt-1">{item.value}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────
function SkillsUI({ skill }: { skill: Skill | null }) {
  return (
    <>
      <SectionTitle label="— Skills Galaxy —" title="Expertise" color="#06ffd4" />

      <div className="w-full max-w-md min-h-[120px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {skill ? (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0,  scale: 1 }}
              exit={{    opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="glass rounded-2xl p-5 text-center w-full"
              style={{ border: `1px solid ${skill.color}40` }}
            >
              <div className="text-3xl mb-2">{skill.icon}</div>
              <h3 className="text-xl font-bold mb-1" style={{ color: skill.color }}>
                {skill.name}
              </h3>
              <p className="text-[rgba(255,255,255,0.6)] text-sm mb-3">{skill.desc}</p>
              <div className="relative h-1 bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{ background: skill.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </div>
              <p className="text-xs text-right mt-1 font-mono" style={{ color: skill.color }}>
                {skill.level}%
              </p>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-mono text-[rgba(0,212,255,0.4)] tracking-widest"
            >
              hover a sphere to inspect
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function ProjectsUI({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <>
      <SectionTitle label="— Portals —" title="Projects" color="#a855f7" />

      <div className="w-full max-w-lg min-h-[160px] flex items-end justify-center">
        <AnimatePresence mode="wait">
          {project ? (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1,    y: 0  }}
              exit={{    opacity: 0, scale: 0.92,  y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-2xl p-6 w-full select-none"
              style={{ border: `1px solid ${project.color}33`, pointerEvents: 'auto' }}
            >
              <div className="flex items-start gap-4 mb-4">
                <span className="text-4xl">{project.icon}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-white">{project.name}</h3>
                  <p className="text-sm font-mono" style={{ color: project.color }}>
                    {project.role}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-[rgba(255,255,255,0.3)] hover:text-white transition-colors text-xl leading-none"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
              <p className="text-[rgba(255,255,255,0.65)] text-sm leading-relaxed mb-4">
                {project.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-3 py-1 rounded-full"
                    style={{
                      background: `${project.color}18`,
                      border: `1px solid ${project.color}40`,
                      color: project.color,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs font-mono text-[rgba(168,85,247,0.4)] tracking-widest pb-4"
            >
              click a portal to open
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────
function ExperienceUI() {
  return (
    <div className="w-full max-w-2xl">
      <div className="text-center mb-8">
        <SectionTitle label="— Timeline Axis —" title="Experience" color="#00d4ff" />
      </div>
      <div className="space-y-4">
        {TIMELINE.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0  }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="glass rounded-xl p-4 select-none"
            style={{ border: `1px solid ${item.color}30` }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{item.icon}</span>
              <span className="text-xs font-mono" style={{ color: item.color }}>{item.year}</span>
            </div>
            <h3 className="text-white font-bold">{item.company}</h3>
            <p className="font-mono text-xs mb-2" style={{ color: item.color }}>{item.role}</p>
            <p className="text-[rgba(255,255,255,0.55)] text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function ContactUI() {
  const [name,    setName]    = useState('');
  const [message, setMessage] = useState('');
  const [sent,    setSent]    = useState(false);
  const [sending, setSending] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSending(true);
    setTimeout(() => { setSent(true); setSending(false); }, 1500);
  };

  return (
    <div className="w-full max-w-xl select-none">
      {/* Section title */}
      <div className="text-center mb-6">
        <SectionTitle label="— Terminal —" title="Contact" color="#00d4ff" />
      </div>

      {/* Terminal window */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: '1px solid rgba(0,212,255,0.25)', background: 'rgba(0,5,15,0.85)' }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ borderBottom: '1px solid rgba(0,212,255,0.1)', background: 'rgba(0,212,255,0.05)' }}
        >
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
          <span className="ml-4 text-xs font-mono text-[rgba(255,255,255,0.3)]">
            zakaria@universe ~ contact
          </span>
        </div>

        {/* Body */}
        <div className="p-5">
          {/* Boot lines */}
          <div className="mb-4 font-mono text-sm space-y-1">
            {TERMINAL_LINES.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: line.delay, duration: 0.4 }}
                style={{ color: line.color }}
              >
                {line.text}
              </motion.p>
            ))}
          </div>

          {/* Contact links */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl p-3 text-center transition-all duration-300 hover:scale-105"
                style={{
                  background: `${link.color}0A`,
                  border:     `1px solid ${link.color}30`,
                }}
              >
                <div className="text-xl mb-1">{link.icon}</div>
                <div className="text-xs font-mono font-semibold mb-0.5" style={{ color: link.color }}>
                  {link.label}
                </div>
                <div className="text-[10px] text-[rgba(255,255,255,0.4)] font-mono truncate">
                  {link.value}
                </div>
              </a>
            ))}
          </div>

          {/* Form */}
          {!sent ? (
            <form onSubmit={handleSend} className="space-y-3">
              <div className="flex items-center gap-2 font-mono">
                <span className="text-[#00d4ff] text-sm flex-shrink-0">user@</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="your_name"
                  className="flex-1 bg-transparent border-b border-[rgba(0,212,255,0.3)] text-white text-sm font-mono py-1 outline-none placeholder-[rgba(255,255,255,0.2)] focus:border-[#00d4ff] transition-colors"
                />
              </div>
              <div className="relative font-mono">
                <span className="absolute top-2 left-0 text-[#a855f7] text-sm">{'>'}</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  rows={3}
                  className="w-full bg-transparent border border-[rgba(168,85,247,0.2)] rounded-lg text-white text-sm font-mono p-2 pl-6 outline-none placeholder-[rgba(255,255,255,0.2)] focus:border-[#a855f7] transition-colors resize-none"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={sending}
                className="w-full py-2.5 rounded-xl font-mono text-sm font-semibold transition-all"
                style={{
                  background: sending
                    ? 'rgba(0,212,255,0.1)'
                    : 'linear-gradient(135deg, rgba(0,212,255,0.15) 0%, rgba(168,85,247,0.15) 100%)',
                  border: '1px solid rgba(0,212,255,0.4)',
                  color: '#00d4ff',
                }}
              >
                {sending ? '> Transmitting...' : '> Send Transmission_'}
                {!sending && <span className="terminal-cursor ml-1">█</span>}
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4 font-mono"
            >
              <p className="text-[#06ffd4] text-lg mb-1">✓ Transmission Received</p>
              <p className="text-[rgba(255,255,255,0.5)] text-sm">
                Message delivered to Zakaria&apos;s digital core.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
