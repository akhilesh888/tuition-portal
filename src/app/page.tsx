import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Users,
  BookOpen,
  Award,
  ArrowRight,
  MapPin,
  Sparkles,
  PhoneCall,
} from "lucide-react";
import { SITE_CONFIG, LOCALITIES, CLASSES, SERVICES } from "@/data/siteData";

export default function HomePage() {
  return (
    <main className="bg-[#F8F7FC] text-gray-900">
      {/* 1. HERO SECTION (Deep Royal Blue -> Purple Gradient matching mockup) */}
      <section className="bg-gradient-to-br from-[#16217B] via-[#272D96] to-[#5643B8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full text-amber-300">
              <Sparkles className="w-3.5 h-3.5" /> Top Rated Home Tuition in {SITE_CONFIG.city}
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight">
              Top Rated Home Tuition for Every Student
            </h1>

            <p className="text-white/85 text-base sm:text-lg max-w-xl leading-relaxed">
              Get personalised 1-to-1 attention at your doorstep from verified, experienced teachers for Classes 1–12, CBSE, ICSE, Bihar Board, IIT-JEE &amp; NEET.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/find-tutor"
                className="bg-white text-[#16217B] hover:bg-amber-300 transition px-7 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-lg inline-flex items-center gap-2"
              >
                Find a Home Tutor <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/register-tutor"
                className="bg-[#6355D8] hover:bg-[#5244C7] border border-white/25 text-white transition px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base"
              >
                Register as a Tutor
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-white/80">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-300" /> Free Demo Class
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-300" /> Background Checked Tutors
              </span>
            </div>
          </div>

          {/* Right Visual Card with Floating Badge (matching top-right mockup card) */}
          <div className="lg:col-span-5">
            <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 p-3 rounded-3xl shadow-2xl">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-tr from-[#0E165C] to-[#3B42B0] flex flex-col justify-between p-6 text-white relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <span className="bg-amber-300 text-[#16217B] text-xs font-extrabold px-3 py-1 rounded-full">
                    1-TO-1 FOCUS
                  </span>
                  <span className="text-xs bg-white/15 px-3 py-1 rounded-full">
                    {SITE_CONFIG.city}, Bihar
                  </span>
                </div>

                <div className="my-auto py-4">
                  <p className="font-serif text-2xl font-bold leading-snug">
                    “Better grades begin with dedicated 1-on-1 mentorship at home.”
                  </p>
                </div>

                {/* Floating White Info Pill Card */}
                <div className="bg-white text-gray-900 rounded-2xl p-4 shadow-lg flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Instant Tutor Matching</p>
                    <p className="text-sm font-bold text-[#16217B]">All Subjects • Classes 1 to 12</p>
                  </div>
                  <Link
                    href="/find-tutor"
                    className="bg-[#6355D8] text-white text-xs font-bold px-3.5 py-2 rounded-full"
                  >
                    Book Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. DARK NAVY TRUST STRIP (4-column bar directly under Hero) */}
        <div className="bg-[#0E1656] border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-300 shrink-0" />
              <span>100% Verified Tutors</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Users className="w-5 h-5 text-amber-300 shrink-0" />
              <span>Dedicated 1-to-1 Learning</span>
            </div>
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-amber-300 shrink-0" />
              <span>CBSE, ICSE &amp; Bihar Board</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-amber-300 shrink-0" />
              <span>Free Trial Class Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. QUICK ACTION SPLIT SECTION (Student Request vs Tutor Registration) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Dark Navy Feature Card (Left — matches Row 2 dark blue card) */}
          <div className="lg:col-span-5 bg-[#141D6B] text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                Why Choose {SITE_CONFIG.name}
              </span>
              <h2 className="font-serif text-3xl font-bold mt-2 leading-tight">
                Learning can be exciting with the right mentor
              </h2>
              <p className="text-white/80 text-sm mt-4 leading-relaxed">
                Whether you are a parent searching for a reliable home teacher or an experienced educator looking for tuition opportunities in {SITE_CONFIG.city}, we make the process simple and transparent.
              </p>

              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                  Personalised study plan tailored to student pace
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                  Regular monthly progress &amp; test feedback
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                  Flexible morning &amp; evening home tuition slots
                </li>
              </ul>
            </div>

            <div className="pt-8 flex flex-wrap gap-3">
              <Link
                href="/find-tutor"
                className="bg-white text-[#141D6B] px-5 py-2.5 rounded-full text-sm font-bold"
              >
                Request a Tutor
              </Link>
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="border border-white/30 px-5 py-2.5 rounded-full text-sm font-medium inline-flex items-center gap-1.5"
              >
                <PhoneCall className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>

          {/* Two Clean White Action Cards (Right — matches Row 2 white cards with purple pill buttons) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Card A: For Parents / Students */}
            <div className="bg-white rounded-3xl p-7 shadow-sm border border-indigo-100 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#6355D8] uppercase tracking-wider">
                  For Parents &amp; Students
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#141D6B] mt-2">
                  Search &amp; Request a Home Tutor
                </h3>
                <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                  Share your child’s class, subjects, and locality. Our academic team will match you with the best tutor near your home.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="text-xs bg-[#F1EFFC] text-[#4A3DB8] px-3 py-1 rounded-full font-medium">
                    Classes 1–12
                  </span>
                  <span className="text-xs bg-[#F1EFFC] text-[#4A3DB8] px-3 py-1 rounded-full font-medium">
                    All Subjects
                  </span>
                  <span className="text-xs bg-[#F1EFFC] text-[#4A3DB8] px-3 py-1 rounded-full font-medium">
                    Home / Online
                  </span>
                </div>
              </div>

              <Link
                href="/find-tutor"
                className="mt-8 w-full text-center bg-[#6355D8] hover:bg-[#4F41C4] transition text-white font-semibold py-3 rounded-full text-sm shadow"
              >
                Fill Tutor Request Form
              </Link>
            </div>

