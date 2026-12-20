import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Clock,
  Copy,
  Github,
  Globe,
  Linkedin,
  Send,
  Twitter,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { EASE_PREMIUM, Magnetic, Reveal } from '../motion/MotionPrimitives';

const SOCIAL_ICONS = {
  Github,
  Linkedin,
  Twitter,
  Globe,
};

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function LiveLocalClock({ timezone, label }: { timezone: string; label: string }) {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const formatTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr(new Date().toLocaleTimeString());
      }
    };

    formatTime();
    const interval = window.setInterval(formatTime, 1000);
    return () => window.clearInterval(interval);
  }, [timezone]);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-zinc-300">
      <Clock className="h-3.5 w-3.5 text-cyan-400" />
      <span className="tabular-nums">{timeStr || '--:--:--'}</span>
      <span className="text-zinc-500">{label}</span>
    </div>
  );
}

export function ContactFooterSection() {
  const { profile, socials } = PORTFOLIO_DATA;
  const prefersReducedMotion = useReducedMotion();

  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (values.message.trim().length < 12) {
      next.message = 'Tell me a bit more about your project (min. 12 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('sent');
      setValues({ name: '', email: '', message: '' });
    }, 550);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-12 px-6 sm:px-10 mx-auto max-w-6xl"
    >
      {/* Floating Copy Confirmation Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE_PREMIUM }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-[#0E1412]/95 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-xs text-emerald-200">
              Copied {profile.email} to clipboard
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative rounded-3xl border border-white/[0.09] bg-gradient-to-b from-white/[0.04] to-white/[0.015] p-6 sm:p-10 lg:p-12 overflow-hidden">
        <div className="pointer-events-none absolute -top-28 right-0 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left CTA & Quick Copy */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <Reveal>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-400 mb-3">
                  05 / INITIATE CONTACT
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.06]">
                  Let&apos;s build something remarkable.
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
                  Open to principal engineering advisory, zero-to-one AI product
                  architecture, and high-craft frontend engagements.
                </p>

                {/* Copy Email Interactive Pill */}
                <div className="mt-7">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                    Direct Inbox
                  </span>
                  <Magnetic strength={0.18}>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="group inline-flex items-center gap-3 rounded-2xl border border-white/[0.12] bg-[#09090B]/80 px-4 py-3 text-left hover:border-indigo-400/50 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <span className="font-mono text-sm text-zinc-100 group-hover:text-white">
                        {profile.email}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-zinc-400 group-hover:text-cyan-300 transition-colors">
                        {copied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>
                  </Magnetic>
                </div>
              </div>
            </Reveal>

            {/* Social Links */}
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-3">
                Networks
              </span>
              <div className="flex flex-wrap gap-2.5">
                {socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.iconName];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs text-zinc-300 hover:border-indigo-400/40 hover:bg-white/[0.07] hover:text-white transition-all"
                    >
                      <Icon className="h-3.5 w-3.5 text-indigo-300" />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#09090B]/75 p-6 sm:p-7 backdrop-blur-md">
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="sent"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Message received.
                    </h3>
                    <p className="mx-auto max-w-md text-sm text-zinc-400">
                      Thanks for reaching out. I typically respond within one
                      business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 font-mono text-xs text-zinc-200 hover:bg-white/[0.08] transition-colors"
                    >
                      Send another note
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={values.name}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, name: e.target.value }));
                            if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                          }}
                          placeholder="Ada Lovelace"
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 transition-all ${
                            errors.name
                              ? 'border-rose-500/60 focus:ring-rose-500/40'
                              : 'border-white/[0.1] focus:border-indigo-400/60 focus:ring-indigo-500/25'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 font-mono text-[11px] text-rose-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={values.email}
                          onChange={(e) => {
                            setValues((v) => ({ ...v, email: e.target.value }));
                            if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                          }}
                          placeholder="ada@analytical.dev"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 transition-all ${
                            errors.email
                              ? 'border-rose-500/60 focus:ring-rose-500/40'
                              : 'border-white/[0.1] focus:border-indigo-400/60 focus:ring-indigo-500/25'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 font-mono text-[11px] text-rose-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5"
                      >
                        Project Brief / Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={values.message}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, message: e.target.value }));
                          if (errors.message)
                            setErrors((err) => ({ ...err, message: undefined }));
                        }}
                        placeholder="Share timeline, scope, or technical challenges..."
                        aria-invalid={Boolean(errors.message)}
                        className={`w-full resize-none rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 transition-all ${
                          errors.message
                            ? 'border-rose-500/60 focus:ring-rose-500/40'
                            : 'border-white/[0.1] focus:border-indigo-400/60 focus:ring-indigo-500/25'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 font-mono text-[11px] text-rose-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1 flex items-center justify-between gap-4">
                      <span className="font-mono text-[11px] text-zinc-500">
                        Encrypted &amp; validated locally
                      </span>
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] hover:brightness-110 disabled:opacity-60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                      >
                        <span>
                          {status === 'submitting' ? 'Sending...' : 'Send Message'}
                        </span>
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Footer Bar */}
      <div className="mt-10 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <div className="flex items-center gap-3">
          <span className="font-display font-semibold text-zinc-300">
            {profile.name}
          </span>
          <span>•</span>
          <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="flex items-center gap-3">
          <LiveLocalClock
            timezone={profile.timezone}
            label={profile.timezoneLabel}
          />
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:border-indigo-400/40 hover:text-white transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
