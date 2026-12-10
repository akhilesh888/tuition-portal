import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="bg-navy text-white py-4 px-6 flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight">HomeTutor</span>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/find-tutor" className="bg-white text-navy px-4 py-2 rounded-full font-semibold">
            Find a Tutor
          </Link>
          <Link href="/register-tutor" className="border border-white/40 px-4 py-2 rounded-full hover:bg-white/10">
            Register as Tutor
          </Link>
        </nav>
      </header>

      <section className="bg-gradient-to-br from-[#4B3F9E] to-navy text-white py-20 px-6 text-center flex-1 flex flex-col justify-center">
        <h1 className="text-4xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight">
          Personalised 1-to-1 Home Tuition for Every Student
        </h1>
        <p className="mt-4 text-white/85 max-w-xl mx-auto text-lg">
          Connect with verified, experienced home tutors for Classes 1–12, CBSE, ICSE, Bihar Board, IIT-JEE & NEET.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/find-tutor" className="bg-white text-navy px-7 py-3.5 rounded-full font-semibold shadow-lg">
            Request a Home Tutor
          </Link>
          <Link href="/register-tutor" className="bg-indigoBrand border border-white/30 text-white px-7 py-3.5 rounded-full font-semibold">
            Join as a Tutor
          </Link>
        </div>
      </section>
    </main>
  );
}
