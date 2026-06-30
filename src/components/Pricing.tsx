import { Check, Star } from "lucide-react";
import Reveal from "./Reveal";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/mo",
    desc: "For small teams testing the waters.",
    features: ["Up to 500 AI resolutions/mo", "1 channel", "Knowledge base sync", "Basic analytics", "Community support"],
    highlighted: false,
    cta: "Start free",
  },
  {
    name: "Growth",
    price: "$149",
    period: "/mo",
    desc: "For scaling support teams.",
    features: ["Up to 5,000 resolutions/mo", "All channels", "Smart triage & routing", "Sentiment detection", "50+ languages", "Priority support"],
    highlighted: true,
    cta: "Start 14-day trial",
  },
  {
    name: "Scale",
    price: "Custom",
    period: "",
    desc: "For high-volume & enterprise.",
    features: ["Unlimited resolutions", "Custom AI actions & API", "SSO & SOC 2 report", "Dedicated success manager", "99.9% uptime SLA", "On-prem option"],
    highlighted: false,
    cta: "Talk to sales",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-accent">Pricing</span>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Pricing that pays for itself</h2>
        <p className="mt-4 text-slate-400">
          Most teams save more in the first week than NeuroDesk costs in a month. Start free, upgrade
          when it's working.
        </p>
      </Reveal>

      <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.08}>
            <div
              className={`relative flex h-full flex-col rounded-3xl p-8 ${
                plan.highlighted
                  ? "glass-strong border-2 border-accent/50 shadow-[0_0_50px_-12px_rgba(236,72,153,0.5)] lg:-translate-y-3"
                  : "border border-white/10 bg-white/[0.03]"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-1.5 text-xs font-bold text-white">
                  <Star className="h-3.5 w-3.5" /> Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
              <p className="mt-1 text-sm text-slate-400">{plan.desc}</p>
              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-4xl font-bold text-white">{plan.price}</span>
                <span className="mb-1 text-slate-400">{plan.period}</span>
              </div>
              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-neon-violet">
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-8 ${plan.highlighted ? "btn-primary" : "btn-ghost"} w-full`}
              >
                {plan.cta}
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
