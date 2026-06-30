import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, PlayCircle, BadgeCheck, Bot, CheckCircle2, Clock, Zap, Sparkles } from "lucide-react";

/* Count-up that starts when scrolled into view, reduced-motion safe. */
function useCountUp(target: number, inView: boolean, duration = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return n;
}

const tickets = [
  { id: "#4821", text: "Where is my refund?", tag: "Billing" },
  { id: "#4822", text: "Reset my password", tag: "Account" },
  { id: "#4823", text: "Upgrade to Pro plan", tag: "Sales" },
  { id: "#4824", text: "App crashes on export", tag: "Bug" },
];

function DashboardMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const resolved = useCountUp(1284, inView);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % tickets.length), 1600);
    return () => clearInterval(t);
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* glow behind */}
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-primary/30 via-accent/20 to-secondary/30 blur-2xl" />

      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="glass-strong overflow-hidden rounded-2xl shadow-2xl"
      >
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
          <span className="h-3 w-3 rounded-full bg-green-400/70" />
          <span className="ml-3 font-mono text-xs text-slate-400">neurodesk · inbox</span>
          <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> AI live
          </span>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-5">
          {/* stat column */}
          <div className="space-y-3 sm:col-span-2">
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Bot className="h-3.5 w-3.5 text-neon-violet" /> Resolved by AI
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-white">{resolved.toLocaleString()}</div>
              <div className="mt-0.5 text-xs text-emerald-400">+18% this week</div>
              <Sparkline />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Stat icon={<Clock className="h-3.5 w-3.5" />} value="11s" label="Avg reply" />
              <Stat icon={<Zap className="h-3.5 w-3.5" />} value="71%" label="Deflection" />
            </div>
          </div>

          {/* ticket feed */}
          <div className="space-y-2 sm:col-span-3">
            {tickets.map((t, i) => {
              const isResolved = i <= active;
              return (
                <div
                  key={t.id}
                  className={`flex items-center gap-3 rounded-xl border p-3 transition-all duration-500 ${
                    i === active
                      ? "border-accent/40 bg-accent/10"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <span className="font-mono text-xs text-slate-500">{t.id}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-slate-200">{t.text}</p>
                    <span className="text-[11px] text-slate-500">{t.tag}</span>
                  </div>
                  {isResolved ? (
                    <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" /> Resolved
                    </span>
                  ) : (
                    <span className="flex shrink-0 items-center gap-1 text-xs text-slate-400">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-violet" /> AI typing
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* floating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="glass-strong absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-xl px-4 py-3 sm:flex"
      >
        <BadgeCheck className="h-5 w-5 text-neon-cyan" />
        <div>
          <div className="text-xs font-semibold text-white">CSAT 4.9/5</div>
          <div className="text-[11px] text-slate-400">across 38k chats</div>
        </div>
      </motion.div>
    </div>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="flex items-center gap-1.5 text-slate-400">{icon}</div>
      <div className="mt-1 font-mono text-lg font-bold text-white">{value}</div>
      <div className="text-[11px] text-slate-500">{label}</div>
    </div>
  );
}

function Sparkline() {
  return (
    <svg viewBox="0 0 120 32" className="mt-3 h-8 w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 26 L20 22 L40 24 L60 14 L80 16 L100 6 L120 4 L120 32 L0 32Z" fill="url(#spark)" />
      <path d="M0 26 L20 22 L40 24 L60 14 L80 16 L100 6 L120 4" stroke="#a855f7" strokeWidth="2" />
    </svg>
  );
}

const trust = ["No credit card", "14-day Pro trial", "GDPR & SOC 2", "Setup in 5 min"];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-2 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="chip">
            <Sparkles aria-hidden className="h-4 w-4 text-accent" />
            AI support agent · GPT-grade
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            Resolve <span className="text-gradient">70% of tickets</span> before a human ever sees them
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            NeuroDesk reads, triages, and answers customer messages across every channel — instantly.
            Your team only handles what truly needs a human.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#cta" className="btn-primary text-base">
              Start free <ArrowRight className="h-5 w-5" />
            </a>
            <a href="#features" className="btn-ghost text-base">
              <PlayCircle className="h-5 w-5" /> Watch 2-min demo
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm text-slate-400">
                <BadgeCheck className="h-4 w-4 text-neon-violet" />
                {t}
              </li>
            ))}
          </ul>
        </motion.div>

        <DashboardMockup />
      </div>
    </section>
  );
}
