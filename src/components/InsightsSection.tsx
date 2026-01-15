export default function InsightsSection() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <h2 className="text-[#F5AB40] text-3xl font-extrabold mb-6">
            Go behind the curtain with real <br />
            examples and high-scale insights
          </h2>

          <p className="font-semibold mb-6">You’ll walk away with:</p>

          <ul className="space-y-4 text-gray-800">
            {[
              "A clear view of the leadership & workforce capabilities that will matter most over the next 24–36 months.",
              "Insights from high-scale operating environments including the former CLO of McDonald’s on what truly scales and what breaks under pressure.",
              "Signals for where capability gaps may already be forming in your organization.",
              "Peer-validated perspectives from leaders running workforce, talent, and transformation ecosystems at scale.",
              "Actionable insights you can take straight into your next exec meeting.",
            ].map((item, index) => (
              <li key={index} className="flex gap-4">
                <span className="w-[3px] bg-[#F5AB40] mt-1 rounded-sm" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* RSVP */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md">
            <input
              type="email"
              placeholder="Enter your work email to confirm your attendance"
              className="flex-1 px-4 py-3 border rounded-md"
            />
            <button className="bg-[#F5AB40] text-white px-6 py-3 rounded-md font-semibold">
              RSVP Now
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img
            src="/images/chess.png"
            alt="Strategic insights"
            className="max-w-sm"
          />
        </div>

      </div>
    </section>
  );
}
