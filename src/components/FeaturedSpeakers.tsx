export default function FeaturedSpeakers() {
  return (
    <section className="bg-[#1C4EF1] py-20">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-[#F5AB40] text-3xl font-extrabold mb-12">
          Featured Speakers
        </h2>

        {/* Speaker 1 */}
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          <img
            src="/images/rob-lauber.jpg"
            alt="Rob Lauber"
            className="w-40 h-40 object-cover rounded-lg"
          />
          <div>
            <h3 className="text-cyan-300 text-xl font-bold mb-2">
              Rob Lauber
            </h3>
            <p className="text-white leading-relaxed">
              Rob Lauber is a global workforce and capability-building leader with over
              25 years of experience helping organizations prepare leaders and frontline
              teams for change. Most recently, he served as SVP and Chief Learning Officer
              at McDonald’s, leading learning and development across 37,000+ restaurants
              worldwide. His perspective is especially relevant as organizations rethink
              leadership and capability models in the age of AI.
            </p>
          </div>
        </div>

        {/* Speaker 2 */}
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          <img
            src="/images/krishna-kumar.jpg"
            alt="Krishna Kumar"
            className="w-40 h-40 object-cover rounded-lg"
          />
          <div>
            <h3 className="text-cyan-300 text-xl font-bold mb-2">
              Krishna Kumar
            </h3>
            <p className="text-white leading-relaxed">
              Krishna Kumar is the Founder and CEO of Simplilearn, working closely with
              enterprises navigating workforce transformation driven by AI and digital
              change. At the center of the learning and skills ecosystem, he brings a
              unique perspective on how roles, leadership expectations, and capabilities
              are evolving across industries.
            </p>
          </div>
        </div>

        {/* Speaker 3 */}
        <div className="flex flex-col md:flex-row gap-8 mb-16">
          <img
            src="/images/sudipto-mitra.jpg"
            alt="Sudipto Mitra"
            className="w-40 h-40 object-cover rounded-lg"
          />
          <div>
            <h3 className="text-cyan-300 text-xl font-bold mb-2">
              Sudipto Mitra
            </h3>
            <p className="text-white leading-relaxed">
              Sudipto Mitra is a senior transformation and growth leader with over 20 years
              of experience helping enterprises navigate large-scale change across
              technology, operations, and talent. As Chief Revenue Officer at Simplilearn,
              he works with executive teams to address workforce capability gaps as AI
              reshapes roles and operating models.
            </p>
          </div>
        </div>

        {/* Additional Expert Perspectives */}
        <div className="bg-[#2F7DF6] rounded-xl p-8">
          <h4 className="text-cyan-300 text-lg font-bold mb-3">
            Additional Expert Perspectives
          </h4>
          <p className="text-white leading-relaxed">
            Invited experts from leading consulting and enterprise learning organizations
            will contribute additional insight into how large organizations are evolving
            skills and leadership models in response to AI-driven change.
          </p>
        </div>

      </div>
    </section>
  );
}
