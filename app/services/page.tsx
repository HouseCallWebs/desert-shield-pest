import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pest Control Services | Desert Shield Pest Control Albuquerque",
  description:
    "Desert Shield Pest Control offers scorpion control, termite treatment, rodent removal, bed bug treatment, roach elimination, ant control, spider control, and wasp removal in Albuquerque and surrounding New Mexico cities.",
};

const services = [
  {
    slug: "general",
    emoji: "🛡️",
    title: "General Pest Control",
    tagline: "Comprehensive protection against the pests you see — and the ones you don't.",
    description:
      "Our General Pest Control program is the foundation of a pest-free home. We treat the interior and exterior of your property using residual products that continue working long after we leave. Baseboards, entry points, plumbing penetrations, and exterior perimeter zones are all addressed in a single visit.",
    whatWeTreat: ["Ants", "Cockroaches", "Silverfish", "Earwigs", "Centipedes", "Crickets", "Boxelder Bugs", "Pill Bugs"],
    howItWorks: [
      "Full interior inspection and targeted treatment of all activity zones",
      "Exterior perimeter spray along the foundation, eaves, and window frames",
      "Crack-and-crevice treatment at entry points and plumbing penetrations",
      "Follow-up visit included if pests return within 30 days",
    ],
    highlight: "Best for homeowners who want proactive protection, not just reactive treatments.",
  },
  {
    slug: "scorpion",
    emoji: "🦂",
    title: "Scorpion Control",
    tagline: "New Mexico's most feared pest deserves a specialist.",
    description:
      "Bark scorpions are the most venomous scorpion in North America — and they're common throughout Albuquerque and the surrounding area. Our scorpion program uses UV inspection lights, targeted chemical barriers, exclusion sealing, and ongoing monitoring to make your home hostile to these dangerous arachnids.",
    whatWeTreat: ["Bark Scorpions", "Desert Hairy Scorpions", "Striped Tail Scorpions"],
    howItWorks: [
      "UV light inspection to locate all active hiding and entry zones",
      "Targeted residual application along foundation, block walls, and landscaping",
      "Caulk and seal all gaps, cracks, and utility penetrations",
      "Monthly maintenance program available for high-risk properties",
    ],
    highlight: "Most requested service in the Albuquerque metro. Same-day response available.",
    popular: true,
  },
  {
    slug: "termite",
    emoji: "🏚️",
    title: "Termite Treatment",
    tagline: "Termites destroy homes from the inside out. Stop them before they cost you thousands.",
    description:
      "Subterranean termites are responsible for more structural damage in the U.S. than floods and fire combined. By the time you spot them, they've often been feeding for months. Our termite treatment uses both liquid barrier applications and Sentricon bait stations to eliminate active colonies and create a lasting protective zone around your home.",
    whatWeTreat: ["Subterranean Termites", "Desert Subterranean Termites", "Arid-Land Subterranean Termites"],
    howItWorks: [
      "Full structural inspection — inside, outside, attic, and crawl space",
      "Liquid termiticide applied to all soil contact points around the foundation",
      "Bait stations installed at strategic intervals along the perimeter",
      "Annual inspection to verify the colony has been eliminated and monitor for new activity",
    ],
    highlight: "Transferable termite warranties available — a smart investment when selling your home.",
  },
  {
    slug: "rodent",
    emoji: "🐀",
    title: "Rodent Control",
    tagline: "Mice and rats don't just damage property — they put your family's health at risk.",
    description:
      "Mice can squeeze through a gap the size of a dime, and rats chew through wiring, insulation, and even plastic pipes. Beyond the damage, they carry hantavirus, salmonella, and dozens of other pathogens. Our rodent control program finds every entry point, eliminates the current population, and seals your home so they can't return.",
    whatWeTreat: ["House Mice", "Deer Mice", "Norway Rats", "Roof Rats", "Pack Rats"],
    howItWorks: [
      "Thorough inspection to identify entry points, nesting areas, and travel paths",
      "Strategic trap placement in attic, crawl space, garage, and exterior",
      "Exclusion — sealing holes with hardware cloth, steel wool, and foam",
      "Removal of trapped rodents and sanitation recommendations",
    ],
    highlight: "We fix the root cause. Our exclusion work means rodents can't get back in.",
  },
  {
    slug: "bed-bugs",
    emoji: "🛏️",
    title: "Bed Bug Treatment",
    tagline: "Bed bugs are expert hiders. You need expert eliminators.",
    description:
      "Bed bugs hide in mattress seams, box springs, headboards, electrical outlets, and even picture frames. DIY treatments push them deeper into walls and furniture without solving the infestation. Our protocol combines thorough inspection, chemical treatment, and follow-up confirmation visits to verify complete elimination.",
    whatWeTreat: ["Common Bed Bugs (Cimex lectularius)", "Tropical Bed Bugs"],
    howItWorks: [
      "Detailed inspection of all sleeping areas, furniture, and adjacent rooms",
      "Residual and contact chemical application to all harborage areas",
      "Mattress and box spring encasements recommended",
      "Follow-up inspection at 14 days to confirm treatment success",
    ],
    highlight: "Don't try to live with bed bugs. One treatment session handles most infestations.",
  },
  {
    slug: "roach",
    emoji: "🪳",
    title: "Roach Elimination",
    tagline: "Roaches spread disease and multiply fast. Let's end the cycle.",
    description:
      "German cockroaches can produce 300+ offspring in a single year. Once established in a kitchen or bathroom, they're nearly impossible to eliminate without professional-grade products. We use gel baits, residual sprays, and growth regulators to stop reproduction and eliminate every life stage — eggs included.",
    whatWeTreat: ["German Cockroaches", "American Cockroaches", "Oriental Cockroaches", "Smoky Brown Cockroaches"],
    howItWorks: [
      "Inspection to identify species and locate all harboring areas",
      "Gel bait applied inside cabinet hinges, under appliances, and in voids",
      "Residual insecticide applied to perimeter zones and entry points",
      "Insect growth regulator (IGR) to prevent juvenile roaches from reproducing",
    ],
    highlight: "Species-specific treatment means faster results and longer-lasting control.",
  },
  {
    slug: "ants",
    emoji: "🐜",
    title: "Ant Control",
    tagline: "Different ants require completely different treatment strategies.",
    description:
      "Spraying the ants you can see does nothing to kill the colony — and can actually make things worse by causing queens to split and form new colonies. We identify the species first, then apply the right bait or treatment that workers carry back to eliminate the entire nest.",
    whatWeTreat: ["Fire Ants", "Carpenter Ants", "Odorous House Ants", "Pavement Ants", "Harvester Ants", "Argentine Ants"],
    howItWorks: [
      "Species identification — critical to choosing the right treatment",
      "Targeted bait placement along foraging trails and near nest sites",
      "Exterior perimeter treatment to stop new colonies from entering",
      "Carpenter ant wall void treatment if structural nesting is suspected",
    ],
    highlight: "We treat the colony, not just the workers you see marching across your counter.",
  },
  {
    slug: "spiders",
    emoji: "🕷️",
    title: "Spider Control",
    tagline: "Most spiders are harmless. The ones in New Mexico aren't always.",
    description:
      "Black widows and brown recluse spiders are both found throughout New Mexico — and both deliver bites that can cause serious medical complications. Our spider control program removes existing webs and egg sacs, applies residual treatments to harborage areas, and reduces the insect populations spiders feed on.",
    whatWeTreat: ["Black Widows", "Brown Recluse", "Wolf Spiders", "House Spiders", "Cellar Spiders", "Hobo Spiders"],
    howItWorks: [
      "Physical removal of all webs, egg sacs, and visible spiders",
      "Residual treatment of eaves, corners, garages, and storage areas",
      "Interior treatment of basement, closets, and attic spaces",
      "General pest reduction to eliminate the food source drawing spiders in",
    ],
    highlight: "Spider populations drop dramatically when their food supply is cut off. We do both.",
  },
  {
    slug: "wasp-bee",
    emoji: "🐝",
    title: "Wasp & Bee Removal",
    tagline: "Nests in the wrong place become a serious safety hazard. We handle them safely.",
    description:
      "Paper wasps, yellow jackets, and mud daubers frequently build nests under eaves, in attic spaces, and inside wall voids. Honey bees are a protected species where possible — we offer live relocation through our licensed beekeeper partners. All work is done in full protective equipment so you stay safely inside.",
    whatWeTreat: ["Paper Wasps", "Yellow Jackets", "Bald-Faced Hornets", "Mud Daubers", "Honey Bees (removal/relocation)"],
    howItWorks: [
      "Inspection to locate the nest and assess colony size and species",
      "Treatment or removal — chemical for wasps and hornets, physical relocation for honey bees when possible",
      "Nest removal once the colony is eliminated or relocated",
      "Entry point sealing to prevent new colonies from building in the same location",
    ],
    highlight: "We never just treat and leave. Nest removal is included in every job.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-bg pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-block text-[#d97706] text-sm font-semibold uppercase tracking-widest mb-3">
              Our Services
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
              Every Pest Treatment <span className="gradient-text">Albuquerque Needs</span>
            </h1>
            <p className="text-[#9ca3af] text-lg leading-relaxed mb-8">
              From scorpions to termites to bed bugs — Desert Shield offers the full range of residential and commercial pest control services for New Mexico homes and businesses. Every treatment is backed by our re-service guarantee.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#c41e3a] hover:bg-[#e02248] text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all"
              >
                Get Free Inspection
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

      {/* Services list */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {services.map((s, i) => (
              <div
                key={s.slug}
                id={s.slug}
                className={`grid lg:grid-cols-2 gap-8 bg-[#111118] border rounded-2xl overflow-hidden ${
                  s.popular ? "border-[#c41e3a]/30" : "border-[#1e1e2a]"
                }`}
              >
                {/* Left: main content */}
                <div className={`p-7 lg:p-10 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  {s.popular && (
                    <div className="inline-block bg-[#c41e3a] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                      Most Requested
                    </div>
                  )}
                  <div className="text-4xl mb-3">{s.emoji}</div>
                  <h2 className="text-2xl font-bold text-white mb-2">{s.title}</h2>
                  <p className="text-[#d97706] font-medium text-sm mb-4">{s.tagline}</p>
                  <p className="text-[#9ca3af] text-sm leading-relaxed mb-6">{s.description}</p>

                  <div className="bg-[#0a0a0f] border border-[#1e1e2a] rounded-xl p-4 mb-6">
                    <div className="text-[#9ca3af] text-xs font-semibold uppercase tracking-wider mb-2">What We Treat</div>
                    <div className="flex flex-wrap gap-2">
                      {s.whatWeTreat.map((p) => (
                        <span key={p} className="bg-[#111118] border border-[#1e1e2a] text-[#9ca3af] text-xs px-3 py-1 rounded-full">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 bg-[#c41e3a] hover:bg-[#e02248] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
                  >
                    Schedule Treatment
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </div>

                {/* Right: how it works */}
                <div className={`bg-[#0d0d14] p-7 lg:p-10 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="text-[#d97706] text-xs font-semibold uppercase tracking-widest mb-5">How It Works</div>
                  <ol className="space-y-4">
                    {s.howItWorks.map((step, idx) => (
                      <li key={idx} className="flex gap-4">
                        <div className="w-6 h-6 rounded-full bg-[#c41e3a]/10 border border-[#c41e3a]/20 text-[#c41e3a] text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <p className="text-[#9ca3af] text-sm leading-relaxed">{step}</p>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-6 pt-6 border-t border-[#1e1e2a]">
                    <div className="flex items-start gap-3">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                        <path d="m9 12 2 2 4-4"/>
                      </svg>
                      <p className="text-[#9ca3af] text-xs leading-relaxed italic">{s.highlight}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#07070b] border-t border-[#1e1e2a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Not Sure Which Treatment You Need?</h2>
          <p className="text-[#9ca3af] text-lg mb-8">
            Tell us what you&apos;re seeing and we&apos;ll recommend the right solution. Free inspections, no pressure, honest advice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-[#c41e3a] hover:bg-[#e02248] text-white font-bold px-8 py-4 rounded-xl transition-all"
            >
              Schedule Free Inspection
            </Link>
            <a
              href="tel:5055550142"
              className="inline-flex items-center justify-center gap-2 border border-[#1e1e2a] hover:border-[#d97706]/40 text-[#d97706] font-semibold px-8 py-4 rounded-xl transition-all hover:bg-[#111118]"
            >
              Call (505) 555-0142
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
