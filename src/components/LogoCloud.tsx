const logos = ["Acme", "Globex", "Initech", "Umbrella", "Hooli", "Stark", "Wayne", "Soylent"];

export default function LogoCloud() {
  return (
    <section aria-label="Trusted by" className="border-y border-white/5 py-10">
      <p className="mb-7 text-center text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
        Trusted by 2,000+ support teams
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-14 pr-14">
          {[...logos, ...logos].map((l, i) => (
            <span key={i} className="font-display text-xl font-semibold text-slate-600 transition-colors hover:text-slate-300">
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
