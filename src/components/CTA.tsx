import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Demo only — wire to your backend/CRM here.
    setSent(true);
  };

  return (
    <section id="cta" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-16 text-center sm:px-12">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/25 via-bg to-accent/20" />
        <div className="absolute -left-10 top-0 -z-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -right-10 bottom-0 -z-10 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />

        <span className="chip mx-auto">
          <Sparkles aria-hidden className="h-4 w-4 text-accent" /> Live in 5 minutes
        </span>
        <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">
          Give your customers instant answers — <span className="text-gradient">tonight</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-slate-300">
          Start free, no credit card. Connect a channel and watch NeuroDesk resolve its first ticket
          in minutes.
        </p>

        {sent ? (
          <div className="mx-auto mt-9 flex max-w-md items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-4 text-emerald-300">
            <CheckCircle2 className="h-5 w-5" />
            Thanks! We'll send your setup link to <span className="font-semibold">{email}</span>.
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="cta-email" className="sr-only">Work email</label>
            <input
              id="cta-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="h-12 flex-1 rounded-xl border border-white/15 bg-white/5 px-4 text-white placeholder:text-slate-500 focus:border-accent/50 focus:outline-none"
            />
            <button type="submit" className="btn-primary h-12 shrink-0">
              Start free <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        )}
        <p className="mt-4 text-xs text-slate-500">Join 2,000+ teams automating support with NeuroDesk.</p>
      </div>
    </section>
  );
}
