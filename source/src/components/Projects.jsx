import { ExternalLink, Github, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Featured Projects" title="Project work shaped around automation, usability, and impact.">
          These are not just repository links. Each project reflects how I think through workflows, user problems,
          technical integration, and clean product experiences.
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                key={project.title}
                className="glass-panel group relative overflow-hidden p-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.58, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.accent}`} />
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl transition group-hover:bg-berry/15" />

                <div className="relative flex items-start justify-between gap-5">
                  <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${project.accent} text-ink shadow-glow`}>
                    <Icon size={26} />
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-bold text-slate-800 transition hover:-translate-y-0.5 hover:border-slate-950 hover:bg-slate-950 hover:text-white dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-ink"
                  >
                    <Github size={17} />
                    GitHub
                  </a>
                </div>

                <div className="relative mt-8">
                  <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-200">
                    <Sparkles size={14} />
                    Featured build
                  </p>
                  <h3 className="font-display text-2xl font-black text-slate-950 dark:text-white">{project.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
                </div>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-950 px-3 py-2 text-xs font-bold text-white dark:bg-white dark:text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="relative mt-7 inline-flex items-center gap-2 text-sm font-bold text-cyan-700 transition hover:gap-3 dark:text-cyan-200"
                >
                  View repository
                  <ExternalLink size={16} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
