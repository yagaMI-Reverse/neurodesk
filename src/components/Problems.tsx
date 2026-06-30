import { Inbox, Clock, MoonStar, Languages, TrendingDown, Flame } from "lucide-react";
import Reveal from "./Reveal";

const problems = [
  { icon: Inbox, title: "Ticket overload", text: "Volume grows faster than you can hire. Queues pile up and SLAs slip." },
  { icon: Clock, title: "Slow first response", text: "Customers wait hours for answers that are already in your help docs." },
  { icon: MoonStar, title: "No 24/7 coverage", text: "Nights and weekends go unanswered — and that's when churn happens." },
  { icon: Languages, title: "Language barriers", text: "Global customers, but your team only covers one or two languages." },
  { icon: TrendingDown, title: "Zero visibility", text: "You can't see what customers ask about most or where agents get stuck." },
  { icon: Flame, title: "Agent burnout", text: "Your best people spend their day on repetitive, low-value questions." },
];

export default function Problems() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">The problem</span>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          Support doesn't scale by hiring more people
        </h2>
        <p className="mt-4 text-slate-400">
          Every growing company hits the same wall. More customers means more tickets — and a team
          drowning in work a machine could do in seconds.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-white/[0.05]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20 transition-transform duration-300 group-hover:scale-110">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
