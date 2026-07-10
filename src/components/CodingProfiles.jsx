import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { codingProfiles } from '../data/portfolio';

export default function CodingProfiles() {
  return (
    <section id="profiles" className="section-pad bg-slate-50/80 dark:bg-white/[0.025]">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Coding Profiles" title="Consistent practice across building and problem solving." align="center">
          Recruiters can quickly explore my repositories, DSA practice, competitive programming profile, and consolidated
          coding activity from these cards.
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {codingProfiles.map((profile, index) => {
            const Icon = profile.icon;
            return (
              <motion.a
                key={profile.href}
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className="glass-panel group block p-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={{ y: -8 }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-berry/20 text-slate-950 ring-1 ring-white/20 transition group-hover:scale-105 dark:text-white">
                    <Icon size={23} />
                  </div>
                  <ArrowUpRight size={18} className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-200" />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-slate-950 dark:text-white">{profile.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{profile.description}</p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

