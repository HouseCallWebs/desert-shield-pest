"use client";

import Link from "next/link";
import { useState } from "react";

const PHONE = "(505) 555-0142";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/95 backdrop-blur-md border-b border-[#1e1e2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg gradient-red-amber flex items-center justify-center flex-shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                <path d="M12 2v20M3 7l9 5 9-5" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <div className="text-white font-bold text-sm lg:text-base leading-tight">Desert Shield</div>
              <div className="text-[#d97706] text-xs font-medium tracking-widest uppercase leading-tight">Pest Control</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/services" className="text-[#9ca3af] hover:text-white text-sm font-medium transition-colors">Services</Link>
            <Link href="/#why-us" className="text-[#9ca3af] hover:text-white text-sm font-medium transition-colors">Why Us</Link>
            <Link href="/#reviews" className="text-[#9ca3af] hover:text-white text-sm font-medium transition-colors">Reviews</Link>
            <Link href="/service-areas" className="text-[#9ca3af] hover:text-white text-sm font-medium transition-colors">Service Areas</Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${PHONE.replace(/\D/g, "")}`}
              className="flex items-center gap-2 text-[#d97706] font-semibold text-sm hover:text-[#f59e0b] transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
              </svg>
              {PHONE}
            </a>
            <Link
              href="/#contact"
              className="bg-[#c41e3a] hover:bg-[#e02248] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              Free Inspection
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-[#9ca3af] hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {open ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-[#1e1e2a] bg-[#0a0a0f]">
          <div className="px-4 py-4 space-y-1">
            <Link href="/services" onClick={() => setOpen(false)} className="block py-3 text-[#9ca3af] hover:text-white font-medium border-b border-[#1e1e2a]">Services</Link>
            <Link href="/#why-us" onClick={() => setOpen(false)} className="block py-3 text-[#9ca3af] hover:text-white font-medium border-b border-[#1e1e2a]">Why Us</Link>
            <Link href="/#reviews" onClick={() => setOpen(false)} className="block py-3 text-[#9ca3af] hover:text-white font-medium border-b border-[#1e1e2a]">Reviews</Link>
            <Link href="/service-areas" onClick={() => setOpen(false)} className="block py-3 text-[#9ca3af] hover:text-white font-medium border-b border-[#1e1e2a]">Service Areas</Link>
            <div className="pt-4 space-y-3">
              <a href={`tel:${PHONE.replace(/\D/g, "")}`} className="flex items-center gap-2 text-[#d97706] font-semibold">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                </svg>
                {PHONE}
              </a>
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="block w-full text-center bg-[#c41e3a] hover:bg-[#e02248] text-white font-semibold px-5 py-3 rounded-lg transition-colors"
              >
                Get Free Inspection
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
