import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { aboutTimeline } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="About Me" title="A developer story built around curiosity, craft, and useful AI.">
          I am a B.Tech Computer Science student passionate about software engineering, full-stack development,
          Agentic AI, Generative AI, problem solving, and continuous learning. I care about building applications
          that are understandable, useful, and strong enough to grow beyond a classroom prototype.
        </SectionHeading>

        <div className="relative grid gap-6 lg:grid-cols-4">
          <div className="absolute left-6 top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-cyan-400 via-mint to-berry lg:block" />
          {aboutTimeline.map((entry, index) => {
            const Icon = entry.icon;
            return (
              <motion.article
                key={entry.title}
                className="glass-panel group relative p-6"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
              >
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-berry/20 text-cyan-700 ring-1 ring-cyan-400/20 transition group-hover:scale-105 dark:text-cyan-200">
                  <Icon size={23} />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">{entry.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{entry.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

