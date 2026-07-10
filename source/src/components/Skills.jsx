import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { skillGroups } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section-pad bg-slate-50/80 dark:bg-white/[0.025]">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Technical Skills" title="A practical stack for modern full-stack and AI products." align="center">
          Skills are grouped by how I use them: programming foundations, frontend and backend systems, AI workflows,
          databases, tooling, and core computer science.
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.title}
                className="glass-panel group overflow-hidden p-6"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={{ y: -8, scale: 1.01 }}
              >
                <div className="relative mb-6 flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white shadow-glow dark:bg-white dark:text-ink">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-xs font-bold text-slate-700 transition group-hover:border-cyan-300 group-hover:text-cyan-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:group-hover:text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
