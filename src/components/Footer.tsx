import { Sparkles } from "lucide-react";

const cols = [
  { title: "Product", links: ["Features", "Integrations", "Pricing", "Changelog", "API"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Customers", "Contact"] },
  { title: "Resources", links: ["Docs", "Help center", "Status", "Security", "Community"] },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_2fr]">
          <div>
            <a href="#hero" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <span className="font-brand text-lg font-bold tracking-wider text-white">NEURODESK</span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-slate-400">
              The AI support agent that resolves tickets before a human ever sees them.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="font-display text-sm font-semibold text-white">{c.title}</h4>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-slate-400 transition-colors hover:text-white">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} NeuroDesk. A portfolio concept project.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-white">Privacy</a>
            <a href="#" className="transition-colors hover:text-white">Terms</a>
            <a href="#" className="transition-colors hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
