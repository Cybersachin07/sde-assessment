export default function RsvpBar() {
  return (
    <section className="bg-gradient-to-b from-[#E5E5E5] to-[#CFCFCF] py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row gap-4 items-center">
        <div className="flex-1 w-full">
          <input
            type="email"
            placeholder="Enter your work email to confirm your attendance"
            className="w-full px-4 py-3 rounded-md border border-gray-300 bg-transparent"
          />
        </div>

        <button className="bg-[#F5AB40] text-white px-8 py-3 rounded-md font-bold whitespace-nowrap">
          RSVP Now
        </button>
      </div>
    </section>
  );
}
