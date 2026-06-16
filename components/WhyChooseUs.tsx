const reasons = [
  {
    number: "01",
    title: "Results Guaranteed or We Come Back",
    desc: "Every treatment comes with our re-service guarantee. If pests return between scheduled visits, we come back and retreat at no additional charge — period.",
    color: "#c41e3a",
  },
  {
    number: "02",
    title: "Treatments Safe for Your Family & Pets",
    desc: "We use EPA-registered, low-toxicity products applied by trained technicians. Your kids can play in the yard and your pets can stay home — no two-week evacuation required.",
    color: "#d97706",
  },
  {
    number: "03",
    title: "Local Experts Who Know Desert Pests",
    desc: "We've been protecting Albuquerque and the surrounding communities for years. We know the pests specific to New Mexico's climate, terrain, and seasons — and exactly how to stop them.",
    color: "#c41e3a",
  },
  {
    number: "04",
    title: "Veteran Owned, Community Focused",
    desc: "Desert Shield is veteran owned and operated. We built this company on the same values we served with: integrity, reliability, and showing up when it counts.",
    color: "#d97706",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#07070b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <div className="text-[#d97706] text-sm font-semibold uppercase tracking-widest mb-3">
              Why Desert Shield
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
              Not Just Another Pest Company.<br />
              <span className="gradient-text">Your Neighbors&apos; First Call.</span>
            </h2>
            <p className="text-[#9ca3af] text-lg leading-relaxed mb-8">
              There&apos;s no shortage of pest control companies in New Mexico. What&apos;s rare is one that answers the phone, shows up on time, and backs every treatment with a real guarantee. That&apos;s us.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1e1e2a]">
              {[
                { value: "5,000+", label: "Homes Protected" },
                { value: "200+", label: "5-Star Reviews" },
                { value: "100%", label: "Satisfaction Rate" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl lg:text-3xl font-bold gradient-text">{s.value}</div>
                  <div className="text-[#9ca3af] text-sm mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: reasons */}
          <div className="space-y-5">
            {reasons.map((r) => (
              <div
                key={r.number}
                className="flex gap-5 bg-[#111118] border border-[#1e1e2a] rounded-2xl p-6 hover:border-[#c41e3a]/20 transition-all"
              >
                <div
                  className="text-2xl font-black opacity-20 flex-shrink-0 w-10 leading-tight"
                  style={{ color: r.color }}
                >
                  {r.number}
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1.5">{r.title}</h3>
                  <p className="text-[#9ca3af] text-sm leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
