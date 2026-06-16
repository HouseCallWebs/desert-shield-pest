import Link from "next/link";

const areas = [
  { name: "Albuquerque", desc: "Our home base — full service coverage across all quadrants.", featured: true },
  { name: "Rio Rancho", desc: "Same-day availability for the entire Rio Rancho area.", featured: true },
  { name: "Santa Fe", desc: "Serving Santa Fe and surrounding neighborhoods.", featured: false },
  { name: "Bernalillo", desc: "Complete residential and commercial coverage.", featured: false },
  { name: "Corrales", desc: "Rural and acreage properties welcome.", featured: false },
  { name: "Los Lunas", desc: "Covering the Valencia County area.", featured: false },
  { name: "Belen", desc: "Fast response times throughout Belen.", featured: false },
  { name: "Edgewood", desc: "Serving the East Mountains communities.", featured: false },
  { name: "Tijeras", desc: "East Mountain foothills protection.", featured: false },
  { name: "Cedar Crest", desc: "High-desert homes need smart pest control.", featured: false },
];

export default function ServiceAreasSection() {
  return (
    <section id="service-areas" className="py-20 lg:py-28 bg-[#07070b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left */}
          <div>
            <div className="text-[#d97706] text-sm font-semibold uppercase tracking-widest mb-3">
              Coverage Area
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5 leading-tight">
              Protecting Homes Across Central New Mexico
            </h2>
            <p className="text-[#9ca3af] text-lg leading-relaxed mb-8">
              Desert Shield covers Albuquerque and every surrounding city in the greater metro. Whether you&apos;re in the North Valley or the East Mountains, our technicians reach you fast — usually the same day.
            </p>

            <div className="bg-[#111118] border border-[#1e1e2a] rounded-2xl p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#c41e3a]/10 border border-[#c41e3a]/20 flex items-center justify-center flex-shrink-0 text-[#c41e3a]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                  </svg>
                </div>
                <div>
                  <div className="text-white font-bold text-sm mb-1">Same-Day Service Available</div>
                  <div className="text-[#9ca3af] text-sm">Call before noon and we&apos;ll have a technician at your door that afternoon. Weekend appointments available.</div>
                </div>
              </div>
            </div>

            <div className="bg-[#111118] border border-[#1e1e2a] rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#d97706]/10 border border-[#d97706]/20 flex items-center justify-center flex-shrink-0 text-[#d97706]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <div className="text-white font-bold text-sm mb-1">Don&apos;t See Your City?</div>
                  <div className="text-[#9ca3af] text-sm">Call us at <a href="tel:5055550142" className="text-[#d97706] font-semibold">(505) 555-0142</a> — we may still be able to reach you. Coverage is expanding regularly.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: area cards */}
          <div>
            <div className="grid grid-cols-2 gap-3">
              {areas.map((a) => (
                <Link
                  key={a.name}
                  href="/service-areas"
                  className={`group relative bg-[#111118] border rounded-xl p-4 transition-all hover:border-[#c41e3a]/30 hover:bg-[#17171f] ${
                    a.featured ? "border-[#c41e3a]/30 col-span-1" : "border-[#1e1e2a]"
                  }`}
                >
                  {a.featured && (
                    <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[#c41e3a]" />
                  )}
                  <div className="flex items-center gap-2 mb-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span className="text-white font-bold text-sm group-hover:text-[#e02248] transition-colors">{a.name}</span>
                  </div>
                  <p className="text-[#9ca3af] text-xs leading-snug">{a.desc}</p>
                </Link>
              ))}
            </div>

            <div className="mt-5">
              <Link
                href="/service-areas"
                className="flex items-center justify-center gap-2 w-full bg-[#111118] hover:bg-[#17171f] border border-[#1e1e2a] hover:border-[#c41e3a]/30 text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-all"
              >
                View All Service Areas
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
