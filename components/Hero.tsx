import Link from "next/link";

const PHONE = "(505) 555-0142";

export default function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden pt-24 pb-20 lg:pt-36 lg:pb-32">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#c41e3a]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#d97706]/5 blur-3xl" />
        {/* Subtle hex grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hex" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
              <path d="M30 2L56 17v30L30 62 4 47V17z" fill="none" stroke="#fff" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hex)"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#c41e3a]/10 border border-[#c41e3a]/20 text-[#e02248] text-xs font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-[#c41e3a] rounded-full animate-pulse" />
            Albuquerque&apos;s Most Trusted Pest Control
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            We Eliminate Pests.{" "}
            <span className="gradient-text">You Reclaim Your Home.</span>
          </h1>

          <p className="text-lg text-[#9ca3af] leading-relaxed mb-8 max-w-2xl">
            Desert Shield Pest Control delivers fast, effective treatments that protect your family and property from New Mexico&apos;s toughest pests — scorpions, termites, roaches, rodents, and more. Same-day service available.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-[#c41e3a] hover:bg-[#e02248] text-white font-bold text-base px-8 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-[#c41e3a]/25 active:scale-[0.98]"
            >
              Get Free Inspection
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <a
              href={`tel:${PHONE.replace(/\D/g, "")}`}
              className="inline-flex items-center justify-center gap-2 bg-[#111118] hover:bg-[#17171f] border border-[#1e1e2a] hover:border-[#d97706]/40 text-white font-bold text-base px-8 py-4 rounded-xl transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
              </svg>
              {PHONE}
            </a>
          </div>

          {/* Social proof */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#d97706" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <span className="text-white font-semibold text-sm">5.0</span>
              <span className="text-[#9ca3af] text-sm">· 200+ Google Reviews</span>
            </div>
            <div className="w-px h-5 bg-[#1e1e2a] hidden sm:block" />
            <div className="flex items-center gap-2 text-[#9ca3af] text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Licensed & Insured in NM
            </div>
            <div className="w-px h-5 bg-[#1e1e2a] hidden sm:block" />
            <div className="flex items-center gap-2 text-[#9ca3af] text-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
              </svg>
              Same-Day Service Available
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
