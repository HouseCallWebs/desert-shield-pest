import Link from "next/link";

const services = [
  {
    icon: "🛡️",
    title: "General Pest Control",
    desc: "Comprehensive interior and exterior treatments targeting ants, roaches, spiders, silverfish, and dozens of common household pests.",
    popular: false,
  },
  {
    icon: "🦂",
    title: "Scorpion Control",
    desc: "New Mexico scorpions are a real danger. We apply targeted perimeter barriers and seal entry points to keep these stinging pests out for good.",
    popular: true,
  },
  {
    icon: "🏚️",
    title: "Termite Treatment",
    desc: "Termites silently destroy structural wood. Our liquid barrier and bait station systems eliminate existing colonies and prevent new ones.",
    popular: false,
  },
  {
    icon: "🐀",
    title: "Rodent Control",
    desc: "Mice and rats carry disease and damage wiring. We locate entry points, set strategic traps, and seal your home against re-entry.",
    popular: false,
  },
  {
    icon: "🛏️",
    title: "Bed Bug Treatment",
    desc: "Bed bugs spread fast and are nearly impossible to eliminate without professional help. Our heat and chemical treatments wipe out entire infestations.",
    popular: false,
  },
  {
    icon: "🪳",
    title: "Roach Elimination",
    desc: "German and American cockroaches thrive in New Mexico heat. We use gel baits and residual sprays to break the breeding cycle completely.",
    popular: false,
  },
  {
    icon: "🐜",
    title: "Ant Control",
    desc: "Fire ants, carpenter ants, and odorous house ants respond to different treatments. We identify the species and apply the right solution.",
    popular: false,
  },
  {
    icon: "🕷️",
    title: "Spider Control",
    desc: "Black widow and brown recluse spiders pose real health risks. Our web removal and residual treatments protect every corner of your property.",
    popular: false,
  },
  {
    icon: "🐝",
    title: "Wasp & Bee Removal",
    desc: "We safely remove nests from eaves, attics, and walls. Bee relocation is available when possible — we respect the local ecosystem.",
    popular: false,
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-block text-[#d97706] text-sm font-semibold uppercase tracking-widest mb-3">
            What We Treat
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Full-Spectrum Pest Protection
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-2xl mx-auto">
            From scorpions in the garage to termites in the walls, we handle every pest problem that New Mexico homes face — with treatments that last.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="relative bg-[#111118] border border-[#1e1e2a] rounded-2xl p-6 hover:border-[#c41e3a]/30 card-glow transition-all duration-300 group"
            >
              {s.popular && (
                <div className="absolute top-4 right-4 bg-[#c41e3a] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Most Requested
                </div>
              )}
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#e02248] transition-colors">
                {s.title}
              </h3>
              <p className="text-[#9ca3af] text-sm leading-relaxed mb-4">
                {s.desc}
              </p>
              <Link
                href="/#contact"
                className="text-[#d97706] hover:text-[#f59e0b] text-sm font-semibold inline-flex items-center gap-1 transition-colors"
              >
                Get a Quote
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border border-[#1e1e2a] hover:border-[#c41e3a]/40 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:bg-[#111118]"
          >
            View All Services
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
