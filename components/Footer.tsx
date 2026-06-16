import Link from "next/link";

const PHONE = "(505) 555-0142";
const EMAIL = "info@desertshieldpest.com";

export default function Footer() {
  return (
    <footer className="bg-[#07070b] border-t border-[#1e1e2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg gradient-red-amber flex items-center justify-center flex-shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M12 2v20M3 7l9 5 9-5" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div className="text-white font-bold leading-tight">Desert Shield</div>
                <div className="text-[#d97706] text-xs font-medium tracking-widest uppercase leading-tight">Pest Control</div>
              </div>
            </div>
            <p className="text-[#9ca3af] text-sm leading-relaxed mb-5">
              Protecting Albuquerque homes and businesses from pests since day one. Licensed, insured, and veteran owned.
            </p>
            <div className="space-y-2">
              <a href={`tel:${PHONE.replace(/\D/g, "")}`} className="flex items-center gap-2 text-[#d97706] font-semibold hover:text-[#f59e0b] transition-colors text-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                </svg>
                {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-[#9ca3af] hover:text-white transition-colors text-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                {EMAIL}
              </a>
              <div className="flex items-center gap-2 text-[#9ca3af] text-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                Albuquerque, NM
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                "General Pest Control",
                "Scorpion Control",
                "Termite Treatment",
                "Rodent Control",
                "Bed Bug Treatment",
                "Roach Elimination",
                "Ant Control",
                "Spider Control",
                "Wasp & Bee Removal",
              ].map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-[#9ca3af] hover:text-white transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Service Areas</h3>
            <ul className="space-y-2 text-sm">
              {[
                "Albuquerque",
                "Rio Rancho",
                "Santa Fe",
                "Bernalillo",
                "Corrales",
                "Los Lunas",
                "Belen",
                "Edgewood",
                "Tijeras",
                "Cedar Crest",
              ].map((area) => (
                <li key={area}>
                  <Link href="/service-areas" className="text-[#9ca3af] hover:text-white transition-colors">
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links + CTA */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li><Link href="/#why-us" className="text-[#9ca3af] hover:text-white transition-colors">Why Choose Us</Link></li>
              <li><Link href="/#reviews" className="text-[#9ca3af] hover:text-white transition-colors">Customer Reviews</Link></li>
              <li><Link href="/#contact" className="text-[#9ca3af] hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/service-areas" className="text-[#9ca3af] hover:text-white transition-colors">Service Areas</Link></li>
            </ul>
            <Link
              href="/#contact"
              className="inline-block bg-[#c41e3a] hover:bg-[#e02248] text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors w-full text-center"
            >
              Get Free Inspection
            </Link>
            <div className="mt-4 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#d97706" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
              <span className="text-[#9ca3af] text-xs ml-1">5.0 · Google Reviews</span>
            </div>
          </div>
        </div>

        <div className="section-divider mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#9ca3af] text-xs">
            © {new Date().getFullYear()} Desert Shield Pest Control. All rights reserved. Licensed & Insured in New Mexico.
          </p>
          <p className="text-[#9ca3af] text-xs">
            Albuquerque, NM · NMPCA Licensed
          </p>
        </div>
      </div>
    </footer>
  );
}
