import Link from "next/link";

const LOCALITIES = [
  "Station Chowk", "Hospital Road", "Supriya Road", "Kamalnath Nagar",
  "Baswaria", "Chhawani", "Purani Gudri", "Ujjain Tola",
  "Belbagh", "Nazni Chowk", "Lal Bazar", "Majhaulia Road",
];

const CLASSES = [
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6",
  "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12",
];

export default function HomePage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-[#16217B] via-[#272D96] to-[#5643B8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block bg-white/10 border border-white/20 text-xs font-semibold uppercase px-3.5 py-1.5 rounded-full text-amber-300">
              Top Rated Home Tuition in Bettiah
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight">
              Top Rated Home Tuition for Every Student
            </h1>
            <p className="text-white/85 text-base sm:text-lg max-w-xl">
              Personalised 1-to-1 home tuition from verified teachers for Classes 1–12, CBSE, ICSE, Bihar Board, IIT-JEE &amp; NEET.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/find-tutor" className="bg-white text-[#16217B] hover:bg-amber-300 transition px-7 py-3.5 rounded-full font-bold text-sm shadow-lg">
                Find a Home Tutor →
              </Link>
              <Link href="/register-tutor" className="bg-[#6355D8] hover:bg-[#5244C7] border border-white/25 text-white transition px-7 py-3.5 rounded-full font-semibold text-sm">
                Register as a Tutor
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/10 border border-white/20 p-4 rounded-3xl">
            <div className="rounded-2xl bg-[#0E165C] p-6 space-y-4">
              <span className="bg-amber-300 text-[#16217B] text-xs font-extrabold px-3 py-1 rounded-full">1-TO-1 FOCUS</span>
              <p className="font-serif text-2xl font-bold">“Dedicated 1-on-1 mentorship right at your home.”</p>
              <div className="bg-white text-gray-900 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Free Demo Class</p>
                  <p className="text-sm font-bold text-[#16217B]">Classes 1 to 12 • All Subjects</p>
                </div>
                <Link href="/find-tutor" className="bg-[#6355D8] text-white text-xs font-bold px-4 py-2 rounded-full">Book Now</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0E1656] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm font-medium">
            <div>✓ 100% Verified Tutors</div>
            <div>✓ Dedicated 1-to-1 Learning</div>
            <div>✓ CBSE, ICSE &amp; Bihar Board</div>
            <div>✓ Free Trial Class Available</div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-indigo-100 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#6355D8] uppercase">For Parents &amp; Students</span>
            <h2 className="font-serif text-2xl font-bold text-[#141D6B] mt-2">Search &amp; Request a Tutor</h2>
            <p className="text-gray-600 text-sm mt-3">Share your child’s class, subjects, and locality in Bettiah for a free demo class.</p>
          </div>
          <Link href="/find-tutor" className="mt-6 w-full text-center bg-[#6355D8] hover:bg-[#4F41C4] text-white font-semibold py-3 rounded-full text-sm">
            Fill Tutor Request Form
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-indigo-100 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-[#6355D8] uppercase">For Teachers</span>
            <h2 className="font-serif text-2xl font-bold text-[#141D6B] mt-2">Register as a Tutor</h2>
            <p className="text-gray-600 text-sm mt-3">Join our verified tutor network in Bettiah. Submit your qualification and preferred areas.</p>
          </div>
          <Link href="/register-tutor" className="mt-6 w-full text-center bg-[#141D6B] hover:bg-[#0E1656] text-white font-semibold py-3 rounded-full text-sm">
            Fill Tutor Registration Form
          </Link>
        </div>
      </section>

      <section id="areas" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-12">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141D6B] mb-5">Choose Your Class</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {CLASSES.map((cls) => (
              <Link key={cls} href={`/find-tutor?class=${encodeURIComponent(cls)}`} className="bg-white hover:bg-[#16217B] hover:text-white border border-indigo-100 rounded-xl py-3 px-4 text-center text-sm font-semibold text-[#141D6B] transition">
                {cls}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141D6B] mb-5">Areas We Serve in Bettiah</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {LOCALITIES.map((area) => (
              <Link key={area} href={`/find-tutor?area=${encodeURIComponent(area)}`} className="bg-white hover:border-[#6355D8] border border-indigo-100 rounded-2xl p-4 text-sm font-semibold text-gray-800 shadow-sm">
                📍 {area}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#141D6B] text-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div><p className="font-serif text-4xl font-bold text-amber-300">10+</p><p className="text-xs sm:text-sm text-white/80 mt-1">Years Experience</p></div>
          <div><p className="font-serif text-4xl font-bold text-amber-300">500+</p><p className="text-xs sm:text-sm text-white/80 mt-1">Students Guided</p></div>
          <div><p className="font-serif text-4xl font-bold text-amber-300">180+</p><p className="text-xs sm:text-sm text-white/80 mt-1">Verified Tutors</p></div>
          <div><p className="font-serif text-4xl font-bold text-amber-300">97%</p><p className="text-xs sm:text-sm text-white/80 mt-1">Parent Satisfaction</p></div>
        </div>
      </section>
    </main>
  );
}
