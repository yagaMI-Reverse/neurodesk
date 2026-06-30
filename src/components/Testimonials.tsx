import { Star } from "lucide-react";
import Reveal from "./Reveal";

const quotes = [
  {
    quote: "NeuroDesk handles 68% of our inbound on day one. Our team finally spends time on the hard, interesting cases instead of password resets.",
    name: "Mara Liang",
    role: "Head of Support, Globex",
    initials: "ML",
    tint: "from-primary to-accent",
  },
  {
    quote: "We went from a 6-hour first response to 11 seconds — at night, on weekends, in five languages. CSAT actually went up.",
    name: "Daniel Okoro",
    role: "VP CX, Initech",
    initials: "DO",
    tint: "from-secondary to-neon-cyan",
  },
  {
    quote: "Setup took an afternoon. It reads our docs, knows our product, and escalates with full context. It feels like hiring 10 agents.",
    name: "Sofia Reyes",
    role: "Founder, Lumio",
    initials: "SR",
    tint: "from-accent to-primary",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-neon-violet">Loved by teams</span>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Results customers can feel</h2>
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {quotes.map((q, i) => (
          <Reveal key={q.name} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
              <div className="flex gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-slate-200">
                "{q.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${q.tint} font-display text-sm font-bold text-white`}>
                  {q.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{q.name}</span>
                  <span className="block text-xs text-slate-400">{q.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
