import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "HomeTutor Bettiah | 1-to-1 Verified Home Tutors",
  description: "Find trusted 1-to-1 home tutors in Bettiah or register as a tutor.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased bg-[#F8F7FC] text-gray-900 flex flex-col min-h-screen">
        {/* Top White Navbar matching mockup */}
        <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-[#16217B] text-white font-serif font-bold flex items-center justify-center text-lg">
                HT
              </span>
              <span className="font-serif text-xl font-bold text-[#16217B]">
                HomeTutor <span className="text-[#6355D8]">Bettiah</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600">
              <Link href="/" className="hover:text-[#16217B]">Home</Link>
              <Link href="/#services" className="hover:text-[#16217B]">Programs</Link>
              <Link href="/#areas" className="hover:text-[#16217B]">Areas</Link>
              <Link href="/register-tutor" className="hover:text-[#16217B]">Become a Tutor</Link>
            </nav>

            <div className="flex items-center gap-2.5">
              <Link
                href="/register-tutor"
                className="hidden sm:inline-block text-sm font-semibold text-[#16217B] border border-indigo-200 px-4 py-2 rounded-full hover:bg-indigo-50"
              >
                Tutor Sign Up
              </Link>
              <Link
                href="/find-tutor"
                className="bg-[#6355D8] hover:bg-[#4F41C4] text-white text-sm font-semibold px-5 py-2 rounded-full shadow"
              >
                Find a Tutor
              </Link>
            </div>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        {/* Deep Navy Footer matching mockup */}
        <footer className="bg-[#0E1656] text-white py-12 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/15">
            <div>
              <h3 className="font-serif text-xl font-bold">HomeTutor Bettiah</h3>
              <p className="text-sm text-white/75 mt-2 leading-relaxed">
                Connecting parents in Bettiah with background-verified 1-to-1 home tutors for Classes 1–12, CBSE, ICSE &amp; Bihar Board.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-amber-300 text-sm uppercase tracking-wider mb-3">Quick Links</h4>
              <div className="flex flex-col space-y-2 text-sm text-white/80">
                <Link href="/find-tutor" className="hover:text-white">Request a Home Tutor</Link>
                <Link href="/register-tutor" className="hover:text-white">Register as a Tutor</Link>
                <Link href="/#areas" className="hover:text-white">Localities in Bettiah</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-amber-300 text-sm uppercase tracking-wider mb-3">Contact</h4>
              <p className="text-sm text-white/80">Bettiah, West Champaran, Bihar</p>
              <p className="text-sm text-white/80 mt-1">Phone: +91 98765 43210</p>
            </div>
          </div>
          <p className="max-w-7xl mx-auto pt-6 text-xs text-white/60 text-center">
            © {new Date().getFullYear()} HomeTutor Bettiah. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
