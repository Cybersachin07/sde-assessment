export default function WhatWeExplore() {
  const items = [
    {
      title: "Skills Decay",
      desc: "Every 2–3 years faster for technical skills",
      icon: "⏳",
    },
    {
      title: "Leaders + AI Co-Pilots",
      desc: "Requires sensemaking and systems thinking",
      icon: "📊",
    },
    {
      title: "Manager Role Shift",
      desc: "Orchestrating people + AI agents",
      icon: "🌳",
    },
    {
      title: "Frontline Capability",
      desc: "Now depends on digital fluency",
      icon: "🛡️",
    },
    {
      title: "Core Human Capabilities",
      desc: "Analytical reasoning and scenario planning",
      icon: "🧠",
    },
    {
      title: "Winning Organizations",
      desc: "Predict skills ahead of demand",
      icon: "🚀",
    },
  ];

  return (
    <section className="bg-[rgba(205,220,251,0.5)] py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl font-extrabold text-[#F5AB40]">
          What We’ll Explore
        </h2>

        <p className="mt-4 text-black text-lg">
          The critical shifts every enterprise must plan for:
        </p>

        {/* Cards Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-[0_4px_34px_rgba(0,0,0,0.15)] p-6"
            >
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-md bg-blue-100 text-blue-600 text-2xl">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="mt-4 text-xl font-bold text-black">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-gray-700">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
