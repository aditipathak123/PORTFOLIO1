import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { navItems, profile } from '../data/portfolio';

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-50 px-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/20 bg-white/70 px-4 py-3 shadow-card backdrop-blur-2xl dark:border-white/10 dark:bg-ink/70">
        <a href="#home" className="flex items-center gap-3" onClick={closeMenu} aria-label="Go to home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-cyan-400 via-mint to-berry text-sm font-black text-ink shadow-glow">
            AP
          </span>
          <span className="hidden font-display text-sm font-bold text-slate-950 dark:text-white sm:block">
            {profile.name}
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-950/5 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-300 hover:text-cyan-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-100 dark:hover:text-cyan-200"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-white/10 dark:bg-white/10 dark:text-white"
            aria-label="Toggle navigation menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open ? (
        <motion.div
          className="mx-auto mt-3 max-w-6xl rounded-2xl border border-white/20 bg-white/90 p-3 shadow-card backdrop-blur-2xl lg:hidden dark:border-white/10 dark:bg-ink/95"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-950/5 dark:text-slate-100 dark:hover:bg-white/10"
            >
              {item.label}
            </a>
          ))}
        </motion.div>
      ) : null}
    </motion.header>
  );
}
