"use client";

import { useState, FormEvent } from "react";

const PHONE = "(505) 555-0142";
const EMAIL = "info@desertshieldpest.com";

const pestTypes = [
  "Scorpions",
  "Termites",
  "Rodents (Mice/Rats)",
  "Cockroaches",
  "Bed Bugs",
  "Ants",
  "Spiders",
  "Wasps / Bees",
  "General Pest Control",
  "Other / Not Sure",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#07070b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left: info */}
          <div>
            <div className="text-[#d97706] text-sm font-semibold uppercase tracking-widest mb-3">
              Contact Us
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5 leading-tight">
              Ready to Take Back Your Home?
            </h2>
            <p className="text-[#9ca3af] text-lg leading-relaxed mb-8">
              Fill out the form and we&apos;ll call you within one business hour to schedule your free inspection. Same-day appointments are available when you call before noon.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z"/>
                    </svg>
                  ),
                  label: "Phone",
                  value: PHONE,
                  href: `tel:5055550142`,
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                  ),
                  label: "Email",
                  value: EMAIL,
                  href: `mailto:${EMAIL}`,
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                    </svg>
                  ),
                  label: "Hours",
                  value: "Mon–Sat 7am–7pm, Sun by appointment",
                  href: null,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4 bg-[#111118] border border-[#1e1e2a] rounded-xl p-4">
                  <div className="w-10 h-10 rounded-lg bg-[#c41e3a]/10 border border-[#c41e3a]/20 flex items-center justify-center text-[#c41e3a] flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[#9ca3af] text-xs mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-white font-semibold text-sm hover:text-[#d97706] transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-white font-semibold text-sm">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Guarantee badge */}
            <div className="bg-[#111118] border border-[#d97706]/20 rounded-2xl p-5">
              <div className="flex items-start gap-3">
                <div className="text-2xl flex-shrink-0">🛡️</div>
                <div>
                  <div className="text-white font-bold text-sm mb-1">100% Satisfaction Guarantee</div>
                  <div className="text-[#9ca3af] text-sm">If you&apos;re not completely satisfied after your first treatment, we&apos;ll come back and retreat for free. No questions asked.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-[#111118] border border-[#1e1e2a] rounded-2xl p-6 lg:p-8">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                </div>
                <h3 className="text-white font-bold text-xl mb-2">We&apos;ll Be in Touch Soon!</h3>
                <p className="text-[#9ca3af] text-sm mb-6">Your inspection request has been received. Expect a call within one business hour to confirm your appointment.</p>
                <a
                  href="tel:5055550142"
                  className="inline-flex items-center gap-2 bg-[#c41e3a] hover:bg-[#e02248] text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
                >
                  Or Call Us Now: {PHONE}
                </a>
              </div>
            ) : (
              <>
                <h3 className="text-white font-bold text-xl mb-1">Get Your Free Inspection</h3>
                <p className="text-[#9ca3af] text-sm mb-6">No obligation. We&apos;ll assess your property and give you an honest recommendation.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#9ca3af] text-xs font-medium mb-1.5 uppercase tracking-wider">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Jane Smith"
                        className="w-full bg-[#0a0a0f] border border-[#1e1e2a] focus:border-[#c41e3a] focus:outline-none text-white placeholder-[#4b5563] text-sm px-4 py-3 rounded-xl transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[#9ca3af] text-xs font-medium mb-1.5 uppercase tracking-wider">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="(505) 000-0000"
                        className="w-full bg-[#0a0a0f] border border-[#1e1e2a] focus:border-[#c41e3a] focus:outline-none text-white placeholder-[#4b5563] text-sm px-4 py-3 rounded-xl transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#9ca3af] text-xs font-medium mb-1.5 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full bg-[#0a0a0f] border border-[#1e1e2a] focus:border-[#c41e3a] focus:outline-none text-white placeholder-[#4b5563] text-sm px-4 py-3 rounded-xl transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[#9ca3af] text-xs font-medium mb-1.5 uppercase tracking-wider">What Pest Are You Dealing With? *</label>
                    <select
                      required
                      defaultValue=""
                      className="w-full bg-[#0a0a0f] border border-[#1e1e2a] focus:border-[#c41e3a] focus:outline-none text-white text-sm px-4 py-3 rounded-xl transition-colors appearance-none"
                    >
                      <option value="" disabled>Select pest type...</option>
                      {pestTypes.map((p) => (
                        <option key={p} value={p} className="bg-[#111118]">{p}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#9ca3af] text-xs font-medium mb-1.5 uppercase tracking-wider">Tell Us More (Optional)</label>
                    <textarea
                      rows={4}
                      placeholder="Describe your situation — where you're seeing pests, how long it's been going on, etc."
                      className="w-full bg-[#0a0a0f] border border-[#1e1e2a] focus:border-[#c41e3a] focus:outline-none text-white placeholder-[#4b5563] text-sm px-4 py-3 rounded-xl transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#c41e3a] hover:bg-[#e02248] disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold text-base py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-[#c41e3a]/25 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Request Free Inspection
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="text-[#4b5563] text-xs text-center">
                    By submitting, you agree to be contacted by Desert Shield Pest Control. We never share your information.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
