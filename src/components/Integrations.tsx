import { Plug, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

const apps = [
  { name: "Slack", color: "#4A154B" },
  { name: "Zendesk", color: "#03363D" },
  { name: "Intercom", color: "#1F8DED" },
  { name: "Gmail", color: "#EA4335" },
  { name: "Shopify", color: "#7AB55C" },
  { name: "Salesforce", color: "#00A1E0" },
  { name: "HubSpot", color: "#FF7A59" },
  { name: "WhatsApp", color: "#25D366" },
  { name: "Notion", color: "#8a8a8a" },
  { name: "Stripe", color: "#635BFF" },
  { name: "Jira", color: "#2684FF" },
  { name: "Zapier", color: "#FF4F00" },
];

export default function Integrations() {
  return (
    <section id="integrations" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-widest text-neon-cyan">Integrations</span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Plugs into the stack you <span className="text-gradient">already use</span>
          </h2>
          <p className="mt-4 max-w-lg text-slate-400">
            Connect your help desk, inbox, and CRM in a few clicks. NeuroDesk reads context from every
            tool and acts where your customers already are.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <a href="#cta" className="btn-primary text-base">
              Connect your stack <ArrowRight className="h-5 w-5" />
            </a>
            <span className="inline-flex items-center gap-2 self-center text-sm text-slate-400">
              <Plug className="h-4 w-4 text-neon-cyan" /> REST API & Webhooks
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {apps.map((a, i) => (
              <div
                key={a.name}
                className="glass group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl p-3 transition-all duration-300 hover:-translate-y-1 hover:border-neon-cyan/40"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-base font-bold text-white transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: a.color }}
                  aria-hidden="true"
                >
                  {a.name[0]}
                </span>
                <span className="text-[11px] font-medium text-slate-400">{a.name}</span>
              </div>
            ))}
            <div className="glass flex aspect-square flex-col items-center justify-center rounded-2xl p-3 text-center">
              <span className="font-display text-lg font-bold text-white">60+</span>
              <span className="text-[11px] text-slate-400">more apps</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
