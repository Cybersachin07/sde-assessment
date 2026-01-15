export default function Footer() {
  return (
    <footer>
      {/* CTA STRIP */}
      <section
        className="relative h-[240px] bg-cover bg-bottom"
        style={{
          backgroundImage: "url('/images/footer-bg.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* CTA content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 h-full flex flex-col justify-center">
          <p className="text-white font-semibold mb-3">
            Space is limited.
          </p>

          <div className="flex items-center gap-4 max-w-xl">
            <div className="flex items-center gap-3 bg-white/90 px-4 py-3 rounded w-full">
              <span className="text-gray-500">✉️</span>
              <input
                type="email"
                placeholder="Enter your work email to confirm your attendance"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <button className="bg-[#F5AB40] text-white px-6 py-3 rounded font-semibold whitespace-nowrap">
              RSVP Now
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="absolute bottom-0 w-full px-6 pb-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <img
              src="/images/simplilearn-logo.svg"
              alt="Simplilearn"
              className="h-7"
            />

            <p className="text-xs text-white/70">
              © 2009–2025 · Simplilearn Solutions. All Rights Reserved.
            </p>
          </div>
        </div>
      </section>
    </footer>
  );
}
