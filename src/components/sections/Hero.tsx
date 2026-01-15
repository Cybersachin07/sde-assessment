"use client";

export default function Hero() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[693px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1C4EF1]/70 to-[#112D8E]/90" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          {/* Logo */}
          <img
            src="/images/simplilearn-logo.svg"
            alt="Simplilearn"
            className="h-10"
          />

          {/* Invite Row */}
          <div className="mt-16 flex items-center gap-4">
            <span className="bg-cyan-300 text-[#25286A] px-4 py-1 rounded-md font-bold">
              Invite-Only
            </span>
            <span className="text-cyan-300 text-lg font-semibold">
              An Executive Roundtable · Lunch
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-6 max-w-3xl text-[46px] leading-[62px] font-extrabold text-[#F5AB40]">
            The Skills That Matter Next:
            <br />
            Preparing Your Workforce & Leaders for the AI Era
          </h1>

          {/* Meta Info */}
          <div className="mt-6 flex flex-col gap-2 text-white font-semibold">
            <div className="flex items-center gap-2">
              📅 <span>February 20, 2026</span>
            </div>
            <div className="flex items-center gap-2">
              📍 <span>Chamberlain’s Steak & Fish House, Dallas</span>
            </div>
          </div>

          {/* RSVP */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 max-w-xl">
            <input
              type="email"
              placeholder="Enter your work email to confirm your attendance"
              className="flex-1 px-4 py-3 rounded-md bg-transparent border border-white/40 text-white placeholder-white/60"
            />
            <button className="bg-[#F5AB40] text-white px-6 py-3 rounded-md font-bold">
              RSVP Now
            </button>
          </div>
        </div>
      </section>

      {/* ================= WHAT WE’LL EXPLORE ================= */}
      
    </>
  );
}
