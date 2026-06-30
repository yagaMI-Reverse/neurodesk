import { Brain, Route, HeartPulse, Globe2, LineChart, UserCog, BookOpen, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-neon-violet">The platform</span>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          One AI agent that <span className="text-gradient">actually closes tickets</span>
        </h2>
        <p className="mt-4 text-slate-400">
          Not a chatbot with a decision tree. NeuroDesk understands intent, pulls from your knowledge
          base, and takes real actions on your behalf.
        </p>
      </Reveal>

      <div className="mt-14 grid auto-rows-[1fr] gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Big feature */}
        <Reveal className="sm:col-span-2">
          <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-primary/15 to-transparent p-7">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl transition-all duration-500 group-hover:bg-primary/30" />
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-white">
              <Brain className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-white">Autonomous resolution</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              Answers questions, processes refunds, updates orders, and escalates edge cases — end to
              end, without a human in the loop.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Refunds", "Order status", "Account changes", "How-to", "Troubleshooting"].map((c) => (
                <span key={c} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <FeatureCard icon={Route} title="Smart triage" text="Classifies, prioritizes, and routes every message to the right queue or agent instantly." delay={0.05} />
        <FeatureCard icon={HeartPulse} title="Sentiment radar" text="Detects frustration in real time and fast-tracks at-risk customers to a human." delay={0.1} />

        {/* Analytics with mini chart */}
        <Reveal className="sm:col-span-2">
          <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7">
            <div className="flex items-start justify-between">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
                  <LineChart className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">Live analytics</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                  See deflection rate, top intents, CSAT and cost saved — updating as conversations happen.
                </p>
              </div>
              <MiniBars />
            </div>
          </div>
        </Reveal>

        <FeatureCard icon={Globe2} title="50+ languages" text="Replies natively in the customer's language — no translation plugins required." delay={0.05} />
        <FeatureCard icon={UserCog} title="Seamless handoff" text="Hands humans the full context, so customers never repeat themselves." delay={0.1} />
        <FeatureCard icon={BookOpen} title="Self-learning KB" text="Syncs with your docs and gets smarter from every resolved conversation." delay={0.15} cta />
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon, title, text, delay = 0, cta = false,
}: { icon: typeof Brain; title: string; text: string; delay?: number; cta?: boolean }) {
  return (
    <Reveal delay={delay}>
      <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-neon-violet/30">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neon-violet/15 text-neon-violet transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
        {cta && (
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-neon-violet opacity-0 transition-opacity group-hover:opacity-100">
            Learn more <ArrowRight className="h-4 w-4" />
          </span>
        )}
      </div>
    </Reveal>
  );
}

function MiniBars() {
  const bars = [40, 64, 52, 80, 70, 96];
  return (
    <div className="hidden items-end gap-1.5 sm:flex" aria-hidden="true">
      {bars.map((h, i) => (
        <span
          key={i}
          className="w-2.5 rounded-t bg-gradient-to-t from-secondary/40 to-accent"
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  );
}
