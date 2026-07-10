import { ArrowDownRight, Mail, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import heroImage from '../assets/hero-ai-workspace.png';
import { profile } from '../data/portfolio';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.18 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden pt-32">
      <div className="absolute inset-0 -z-20 bg-mesh-light dark:bg-mesh-dark" />
      <img
        src={heroImage}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40 mix-blend-multiply dark:opacity-60 dark:mix-blend-screen"
        loading="eager"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/75 via-white/90 to-white dark:from-ink/80 dark:via-ink/75 dark:to-ink" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-t from-white to-transparent dark:from-ink" />

      <motion.div
        className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-6xl content-center gap-10 px-4 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <div>
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-white/60 px-4 py-2 text-sm font-semibold text-slate-700 shadow-card backdrop-blur-xl dark:border-cyan-300/20 dark:bg-white/10 dark:text-cyan-100"
          >
            <Sparkles size={16} className="text-cyan-500" />
            Building software, AI workflows, and real-world projects
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-black leading-[1.02] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p variants={item} className="mt-5 max-w-2xl text-xl font-semibold text-slate-800 dark:text-slate-100">
            {profile.headline}
          </motion.p>
          <motion.p variants={item} className="mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
            {profile.heroDescription}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-card transition hover:-translate-y-1 hover:shadow-glow dark:bg-white dark:text-ink"
            >
              View Projects
              <ArrowDownRight size={18} className="transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/75 px-6 py-3 text-sm font-bold text-slate-800 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-700 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:text-cyan-200"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div variants={item} className="hidden lg:block" />
      </motion.div>
    </section>
  );
}
