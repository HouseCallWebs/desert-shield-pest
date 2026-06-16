const reviews = [
  {
    name: "Sandra M.",
    location: "Rio Rancho, NM",
    rating: 5,
    text: "We had a serious scorpion problem after moving into our new home — found three in the first week alone. Desert Shield came out the next morning, treated the perimeter, and sealed up every crack they could find. We haven't seen a single one since. Absolutely worth every penny.",
    service: "Scorpion Control",
  },
  {
    name: "Marcus T.",
    location: "Albuquerque, NM",
    rating: 5,
    text: "Called at 8am about a roach problem in our kitchen and they had a technician at my door by noon. The tech was professional, thorough, and took the time to explain exactly what he was doing and why. Two weeks later, completely gone. This is how pest control should work.",
    service: "Roach Elimination",
  },
  {
    name: "Lisa & David F.",
    location: "Corrales, NM",
    rating: 5,
    text: "Desert Shield treated our home for termites last spring. The process was clear, they gave us a detailed report, and the bait stations they installed give us real peace of mind. Their follow-up visit was just as thorough as the first. Highly recommend to any homeowner in the area.",
    service: "Termite Treatment",
  },
  {
    name: "Roberto G.",
    location: "Bernalillo, NM",
    rating: 5,
    text: "As a property manager I need a pest company I can trust to show up, do the job right, and communicate clearly with my tenants. Desert Shield has been that company for over a year. Fast, effective, and always professional. I've already recommended them to two other property managers.",
    service: "General Pest Control",
  },
  {
    name: "Angela W.",
    location: "Cedar Crest, NM",
    rating: 5,
    text: "We had mice getting into our garage and pantry and I was at my wit's end. The Desert Shield team found every entry point I never would have spotted, sealed them all, and set up a monitoring system. No more mice, no more stress. Veteran-owned businesses like this deserve all our support.",
    service: "Rodent Control",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#d97706" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="text-[#d97706] text-sm font-semibold uppercase tracking-widest mb-3">
            Customer Reviews
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Real Results from Real Neighbors
          </h2>
          <div className="flex items-center justify-center gap-3">
            <StarRating count={5} />
            <span className="text-white font-bold">5.0</span>
            <span className="text-[#9ca3af]">based on 200+ Google reviews</span>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className={`bg-[#111118] border border-[#1e1e2a] rounded-2xl p-6 hover:border-[#c41e3a]/20 transition-all ${
                i === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-9 h-9 rounded-full gradient-red-amber flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {r.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{r.name}</div>
                      <div className="text-[#9ca3af] text-xs">{r.location}</div>
                    </div>
                  </div>
                </div>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 opacity-20">
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" fill="#d97706"/>
                  <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" fill="#d97706"/>
                </svg>
              </div>

              <StarRating count={r.rating} />

              <p className="text-[#9ca3af] text-sm leading-relaxed mt-3 mb-4">
                &ldquo;{r.text}&rdquo;
              </p>

              <div className="inline-block bg-[#c41e3a]/10 border border-[#c41e3a]/20 text-[#e02248] text-xs font-semibold px-3 py-1 rounded-full">
                {r.service}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
