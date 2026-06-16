import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Service Areas | Pest Control Albuquerque, Rio Rancho, Santa Fe & More",
  description:
    "Desert Shield Pest Control serves Albuquerque, Rio Rancho, Santa Fe, Bernalillo, Corrales, Los Lunas, Belen, Edgewood, Tijeras, Cedar Crest, and surrounding New Mexico communities. Same-day service available.",
};

const areas = [
  {
    name: "Albuquerque",
    state: "NM",
    description:
      "As our home city, Albuquerque gets our fastest response times and broadest coverage — from the North Valley and Westside to the Heights and South Valley. We know every neighborhood and the specific pest pressures each one faces.",
    pests: ["Bark Scorpions", "Subterranean Termites", "German Roaches", "Pack Rats"],
    featured: true,
    keywords: "pest control Albuquerque NM",
  },
  {
    name: "Rio Rancho",
    state: "NM",
    description:
      "Rio Rancho's rapid growth has brought new construction, newer landscaping, and a surge in scorpion and ant activity. We serve Rio Rancho's east and west corridors with same-day availability on most days.",
    pests: ["Scorpions", "Fire Ants", "Roof Rats", "Termites"],
    featured: true,
    keywords: "pest control Rio Rancho NM",
  },
  {
    name: "Santa Fe",
    state: "NM",
    description:
      "Santa Fe's high-altitude desert brings its own pest challenges — including spider infestations in older adobe homes and rodent activity during cooler months. Our Santa Fe team handles it all.",
    pests: ["Black Widows", "Mice", "Wasps", "Cockroaches"],
    featured: false,
    keywords: "pest control Santa Fe NM",
  },
  {
    name: "Bernalillo",
    state: "NM",
    description:
      "The agricultural character of Bernalillo makes rodent pressure particularly high. Pack rats, house mice, and roof rats all find easy shelter in rural properties. We provide exclusion-focused service that closes entry points for good.",
    pests: ["Pack Rats", "House Mice", "Scorpions", "Ants"],
    featured: false,
    keywords: "pest control Bernalillo NM",
  },
  {
    name: "Corrales",
    state: "NM",
    description:
      "Corrales's lush irrigation and acreage properties create ideal conditions for roaches, mosquitoes, and rodents. We work with properties of all sizes — from small horse lots to full ranches.",
    pests: ["Cockroaches", "Rodents", "Wasps", "Spiders"],
    featured: false,
    keywords: "pest control Corrales NM",
  },
  {
    name: "Los Lunas",
    state: "NM",
    description:
      "Los Lunas and the wider Valencia County area sit in one of New Mexico's fastest-growing residential corridors. New construction disturbs pest habitat — expect increased scorpion and termite pressure in recently built neighborhoods.",
    pests: ["Scorpions", "Termites", "Ants", "Rodents"],
    featured: false,
    keywords: "pest control Los Lunas NM",
  },
  {
    name: "Belen",
    state: "NM",
    description:
      "Belen's river corridor and older housing stock make it a prime area for cockroach and rodent infestations. Our Belen clients benefit from the same professional treatments we deliver across the metro.",
    pests: ["Cockroaches", "Mice", "Ants", "Bed Bugs"],
    featured: false,
    keywords: "pest control Belen NM",
  },
  {
    name: "Edgewood",
    state: "NM",
    description:
      "Edgewood's high desert elevation and scrub landscape means heavy spider, scorpion, and rodent activity year-round. Properties here often sit adjacent to undeveloped land — making perimeter protection critical.",
    pests: ["Black Widows", "Scorpions", "Mice", "Wasps"],
    featured: false,
    keywords: "pest control Edgewood NM",
  },
  {
    name: "Tijeras",
    state: "NM",
    description:
      "Tucked into the Tijeras Canyon, this community sees significant spider and wasp activity in warmer months. Pine trees and dense vegetation create perfect nesting habitat for wasps and hornets.",
    pests: ["Wasps", "Hornets", "Spiders", "Ants"],
    featured: false,
    keywords: "pest control Tijeras NM",
  },
  {
    name: "Cedar Crest",
    state: "NM",
    description:
      "Cedar Crest's forested mountain setting makes it unique among our service areas — and so does its pest population. Wood-boring beetles, wood ants, and roof rats are all common. Our East Mountain technicians know exactly what to look for.",
    pests: ["Wood Ants", "Roof Rats", "Black Widows", "Beetles"],
    featured: false,
    keywords: "pest control Cedar Crest NM",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-bg pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block text-[#d97706] text-sm font-semibold uppercase tracking-widest mb-3">
              Where We Serve
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
              Protecting Homes Across{" "}
              <span className="gradient-text">Central New Mexico</span>
            </h1>
            <p className="text-[#9ca3af] text-lg leading-relaxed mb-8">
              Desert Shield Pest Control serves Albuquerque and every major surrounding community — from Rio Rancho to Santa Fe, Bernalillo to Cedar Crest. Our technicians know New Mexico pests because we live here too.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#c41e3a] hover:bg-[#e02248] text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all"
              >
                Schedule in My Area
              </Link>
              <a
                href="tel:5055550142"
                className="inline-flex items-center justify-center gap-2 border border-[#1e1e2a] hover:border-[#d97706]/40 text-[#d97706] font-semibold text-sm px-7 py-3.5 rounded-xl transition-all hover:bg-[#111118]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                </svg>
                (505) 555-0142
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick map-style grid */}
      <section className="py-8 bg-[#07070b] border-b border-[#1e1e2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {areas.map((a) => (
              <a
                key={a.name}
                href={`#${a.name.toLowerCase().replace(/\s+/g, "-")}`}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full border transition-all hover:border-[#c41e3a]/40 hover:bg-[#111118] ${
                  a.featured
                    ? "border-[#c41e3a]/30 bg-[#c41e3a]/5 text-white"
                    : "border-[#1e1e2a] text-[#9ca3af]"
                }`}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                {a.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed areas */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {areas.map((a) => (
              <div
                key={a.name}
                id={a.name.toLowerCase().replace(/\s+/g, "-")}
                className={`bg-[#111118] border rounded-2xl p-7 lg:p-10 grid lg:grid-cols-3 gap-8 hover:border-[#c41e3a]/20 transition-all ${
                  a.featured ? "border-[#c41e3a]/30" : "border-[#1e1e2a]"
                }`}
              >
                {/* Left: name + desc */}
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg gradient-red-amber flex items-center justify-center flex-shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-white font-bold text-xl">{a.name}, {a.state}</h2>
                      {a.featured && (
                        <span className="text-[#d97706] text-xs font-semibold">Primary Service Area</span>
                      )}
                    </div>
                  </div>
                  <p className="text-[#9ca3af] text-sm leading-relaxed mb-5">{a.description}</p>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#d97706] hover:text-[#f59e0b] transition-colors"
                  >
                    Request service in {a.name}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>

                {/* Right: common pests */}
                <div className="bg-[#0a0a0f] border border-[#1e1e2a] rounded-xl p-5">
                  <div className="text-[#9ca3af] text-xs font-semibold uppercase tracking-wider mb-3">
                    Common Pests in This Area
                  </div>
                  <ul className="space-y-2">
                    {a.pests.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-white text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#c41e3a] flex-shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-4 border-t border-[#1e1e2a]">
                    <a
                      href="tel:5055550142"
                      className="flex items-center justify-center gap-2 w-full bg-[#c41e3a]/10 hover:bg-[#c41e3a]/20 border border-[#c41e3a]/20 text-[#e02248] font-semibold text-sm py-2.5 rounded-lg transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                      </svg>
                      Call Now: (505) 555-0142
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why local matters */}
      <section className="py-16 bg-[#07070b] border-t border-[#1e1e2a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-[#d97706] text-sm font-semibold uppercase tracking-widest mb-3">Local Expertise</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5 leading-tight">
                We Know New Mexico Pests Because We Live Here
              </h2>
              <p className="text-[#9ca3af] text-lg leading-relaxed mb-6">
                Chain pest control companies send technicians trained on pests from other states. Desert Shield techs grew up dealing with bark scorpions, desert subterranean termites, and pack rats. That local knowledge translates directly to faster results and better long-term control.
              </p>
              <p className="text-[#9ca3af] leading-relaxed mb-8">
                Our service area stretches from Santa Fe in the north to Belen in the south — all within a single call and typically a same-day response. We don't subcontract. Every technician you meet is a Desert Shield employee, trained in-house and accountable to us.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 bg-[#c41e3a] hover:bg-[#e02248] text-white font-bold px-7 py-3.5 rounded-xl transition-all"
              >
                Get a Free Inspection
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Miles of Coverage", value: "150+" },
                { label: "Cities Served", value: "10+" },
                { label: "Years in Business", value: "8+" },
                { label: "Local Technicians", value: "100%" },
              ].map((s) => (
                <div key={s.label} className="bg-[#111118] border border-[#1e1e2a] rounded-2xl p-6 text-center">
                  <div className="text-3xl font-black gradient-text mb-2">{s.value}</div>
                  <div className="text-[#9ca3af] text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-[#1e1e2a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Don&apos;t See Your City Listed?</h2>
          <p className="text-[#9ca3af] text-lg mb-8">
            Our coverage area is always growing. Call us and we&apos;ll tell you if we can reach you — often we can. Same-day service depends on your location and call time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:5055550142"
              className="inline-flex items-center justify-center gap-2 bg-[#c41e3a] hover:bg-[#e02248] text-white font-bold px-8 py-4 rounded-xl transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
              </svg>
              Call (505) 555-0142
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 border border-[#1e1e2a] hover:border-[#d97706]/40 text-[#d97706] font-semibold px-8 py-4 rounded-xl transition-all hover:bg-[#111118]"
            >
              Submit an Inquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
