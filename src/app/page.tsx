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
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-br from-[#16217B] via-[#272D96] to-[#5643B8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block bg-white/10 border border-white/20 text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full text-amber-300">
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

          <div className="lg:col-span-5">
            <div className="bg-white/10 border border-white/20 p-4 rounded-3xl shadow-2xl">
              <div className="rounded-2xl bg-[#0E165C] p-6 space-y-5">
                <div className="flex justify-between items-center text-xs">
                  <span className="bg-amber-300 text-[#16217B] font-extrabold px-3 py-1 rounded-full">1-TO-1 FOCUS</span>
                  <span className="text-white/80">Bettiah, Bihar</span>
                </div>
                <p className="font-serif text-2xl font-bold leading-snug">
                  “Dedicated 1-on-1 mentorship right at your home.”
                </p>
                <div className="bg-white text-gray-900 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Free Demo Class</p>
                    <p className="text-sm font-bold text-[#16217B]">Classes 1 to 12 • All Subjects</p>
                  </div>
                  <Link href="/find-tutor" className="bg-[#6355D8] text-white text-xs font-bold px-4 py-2 rounded-full">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TRUST STRIP */}
        <div className="bg-[#0E1656] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm font-medium">
            <div>✓ 100% Verified Tutors</div>
            <div>✓ Dedicated 1-to-1 Learning</div>
            <div>✓ CBSE, ICSE &amp; Bihar Board</div>
            <div>✓ Free Trial Class Available</div>
          </div>
        </div>
      </section>

      {/* 2. STUDENT & TUTOR ACTION CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-[#141D6B] text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300">Why Choose Us</span>
            <h2 className="font-serif text-3xl font-bold mt-2">Learning can be exciting with the right mentor</h2>
            <ul className="mt-5 space-y-2.5 text-sm text-white/90">
              <li>✓ Personalised study plan &amp; doubt clearing</li>
              <li>✓ Regular weekly tests &amp; parent feedback</li>
              <li>✓ Flexible morning &amp; evening timings</li>
            </ul>
          </div>
          <Link href="/find-tutor" className="mt-8 self-start bg-white text-[#141D6B] px-6 py-2.5 rounded-full text-sm font-bold">
            Request a Tutor
          </Link>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-7 shadow-sm border border-indigo-100 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-[#6355D8] uppercase">For Parents &amp; Students</span>
              <h3 className="font-serif text-2xl font-bold text-[#141D6B] mt-2">Search &amp; Request a Tutor</h3>
              <p className="text-gray-600 text-sm mt-3">Share your child’s class, subjects, and locality in Bettiah for a free demo class.</p>
            </div>
            <Link href="/find-tutor" className="mt-8 w-full text-center bg-[#6355D8] hover:bg-[#4F41C4] text-white font-semibold py-3 rounded-full text-sm shadow">
              Fill Tutor Request Form
            </Link>
          </div>

          <div className="bg-white rounded-3xl p-7 shadow-sm border border-indigo-100 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-[#6355D8] uppercase">For Teachers</span>
              <h3 className="font-serif text-2xl font-bold text-[#141D6B] mt-2">Register as a Tutor</h3>
              <p className="text-gray-600 text-sm mt-3">Join our verified tutor network in Bettiah. Submit your qualification and preferred areas.</p>
            </div>
            <Link href="/register-tutor" className="mt-8 w-full text-center bg-[#141D6B] hover:bg-[#0E1656] text-white font-semibold py-3 rounded-full text-sm shadow">
              Fill Tutor Registration Form
            </Link>
          </div>
        </div>
      </section>

      {/* 3. PROGRAMS & HOW IT WORKS */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 pb-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-indigo-100 shadow-sm">
            <span className="text-xs font-extrabold text-[#6355D8] bg-[#F1EFFC] px-3 py-1 rounded-full">01 • Foundation</span>
            <h3 className="font-serif text-xl font-bold text-[#141D6B] mt-3">Classes 1 to 5</h3>
            <p className="text-sm text-gray-600 mt-2">Strong basics in English, Maths, Hindi, EVS, and daily homework support.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-indigo-100 shadow-sm">
            <span className="text-xs font-extrabold text-[#6355D8] bg-[#F1EFFC] px-3 py-1 rounded-full">02 • Board Focus</span>
            <h3 className="font-serif text-xl font-bold text-[#141D6B] mt-3">Classes 6 to 10</h3>
            <p className="text-sm text-gray-600 mt-2">NCERT mastery, weekly tests, and CBSE/ICSE/BSEB board exam preparation.</p>
          </div>
          <div className="bg-[#6355D8] text-white rounded-2xl p-6 shadow-md">
            <span className="text-xs uppercase font-bold text-amber-300">Senior &amp; Entrance</span>
            <h3 className="font-serif text-xl font-bold mt-2">Classes 11–12, JEE &amp; NEET</h3>
            <p className="text-sm text-white/85 mt-2">Dedicated subject specialists for Physics, Chemistry, Maths, Biology &amp; Commerce.</p>
          </div>
          <div className="bg-[#EAE6F8] text-[#141D6B] rounded-2xl p-6">
            <span className="text-xs uppercase font-bold text-[#6355D8]">Safe &amp; Trusted</span>
            <h3 className="font-serif text-xl font-bold mt-2">Verified Local Tutors</h3>
            <p className="text-sm text-gray-700 mt-2">Document and qualification verification before every home visit.</p>
          </div>
        </div>

        <div className="lg:col-span-4 bg-[#141D6B] text-white rounded-2xl p-7 flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-2xl font-bold">How It Works</h3>
            <div className="mt-5 space-y-4 text-sm">
              <div><span className="text-amber-300 font-bold">01.</span> Fill the Tutor Request Form</div>
              <div><span className="text-amber-300 font-bold">02.</span> Take a Free Demo Class at Home</div>
              <div><span className="text-amber-300 font-bold">03.</span> Start Regular 1-to-1 Tuition</div>
            </div>
          </div>
          <Link href="/find-tutor" className="mt-6 w-full text-center bg-white text-[#141D6B] font-bold py-3 rounded-full text-sm">
            Get Started Now
          </Link>
        </div>
      </section>

      {/* 4. CLASS & BETTIAH AREAS GRID */}
      <section id="areas" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-12">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#141D6B] mb-5">Choose Your Class</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {CLASSES.map((cls) => (
              <Link key={cls} href={`/find-tutor?class=${encodeURIComponent(cls)}`} className="bg-white hover:bg-[#16217B] hover:text-white border border-indigo-100 rounded-xl py-3 px-4 text-center text-sm font-semibold text-[#141D6B] transition shadow-sm">
                {cls}
              </Link>
            ))}
          </div>
        </div>

        <div>
