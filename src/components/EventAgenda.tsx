export default function EventAgenda() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#00EFFF] to-[#1C4EF1]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-white text-3xl font-extrabold mb-12">
          Event Agenda
        </h2>

        {/* Agenda Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Card 1 */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-sm text-gray-500 mb-2">
              12:00 PM – 12:30 PM
            </p>
            <h3 className="text-lg font-bold text-[#25286A] mb-2">
              Welcome & Networking Lunch
            </h3>
            <p className="text-gray-700">
              Join peers and industry leaders for an informal networking lunch
              as we kick off the executive roundtable.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-sm text-gray-500 mb-2">
              12:30 PM – 1:15 PM
            </p>
            <h3 className="text-lg font-bold text-[#25286A] mb-2">
              Workforce Transformation in the AI Era
            </h3>
            <p className="text-gray-700">
              A deep discussion on how AI is reshaping roles, leadership models,
              and organizational capabilities.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-sm text-gray-500 mb-2">
              1:15 PM – 1:45 PM
            </p>
            <h3 className="text-lg font-bold text-[#25286A] mb-2">
              Executive Roundtable Discussion
            </h3>
            <p className="text-gray-700">
              An interactive session where leaders share real-world challenges,
              insights, and strategies.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <p className="text-sm text-gray-500 mb-2">
              1:45 PM – 2:00 PM
            </p>
            <h3 className="text-lg font-bold text-[#25286A] mb-2">
              Closing Remarks & Next Steps
            </h3>
            <p className="text-gray-700">
              Key takeaways, final reflections, and guidance on what comes next.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
