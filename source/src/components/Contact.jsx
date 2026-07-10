import { Mail, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { contactLinks, profile } from '../data/portfolio';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
    window.setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="section-pad">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Contact" title="Get in touch" />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            className="glass-panel p-7"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
          >
            <h3 className="font-display text-2xl font-black text-slate-950 dark:text-white">Reach me directly</h3>
            <div className="mt-6 space-y-4">
              <a href={`mailto:${profile.email}`} className="contact-row">
                <Mail size={20} />
                <span>{profile.email}</span>
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="contact-row">
                <Phone size={20} />
                <span>{profile.phone}</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('#') ? undefined : '_blank'}
                    rel="noreferrer"
                    className="social-card"
                  >
                    <Icon size={18} />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            className="glass-panel grid gap-4 p-7"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="form-field">
                <span>Name</span>
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label className="form-field">
                <span>Email</span>
                <input type="email" name="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label className="form-field">
              <span>Subject</span>
              <input type="text" name="subject" placeholder="Opportunity, collaboration, or project idea" required />
            </label>
            <label className="form-field">
              <span>Message</span>
              <textarea name="message" rows="5" placeholder="Write a short message..." required />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-card transition hover:-translate-y-1 hover:shadow-glow dark:bg-white dark:text-ink"
            >
              Send Message
              <Send size={17} />
            </button>
            {sent ? (
              <p className="rounded-2xl border border-mint/30 bg-mint/10 px-4 py-3 text-sm font-semibold text-emerald-700 dark:text-mint">
                Message captured on the frontend. Please use email for direct delivery.
              </p>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
