import Link from "next/link";
import { Phone, Mail, MapPin, GraduationCap } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/15">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-6 h-6 text-amber-300" />
            <span className="font-serif text-xl font-bold">{SITE_CONFIG.name}</span>
          </div>
          <p className="text-sm text-white/75 leading-relaxed">
            Trusted 1-to-1 home tuition matching parents with verified, experienced teachers across {SITE_CONFIG.city}.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-amber-300 mb-3 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/find-tutor" className="hover:text-white">Request a Tutor</Link></li>
            <li><Link href="/register-tutor" className="hover:text-white">Join as a Tutor</Link></li>
            <li><Link href="/#areas" className="hover:text-white">Service Areas</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-amber-300 mb-3 text-sm uppercase tracking-wider">Classes & Boards</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Classes 1 to 8 (All Subjects)</li>
            <li>Classes 9 & 10 (CBSE / ICSE / BSEB)</li>
            <li>Classes 11 & 12 (Science & Commerce)</li>
            <li>IIT-JEE & NEET Foundation</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-amber-300 mb-3 text-sm uppercase tracking-wider">Contact Us</h4>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-300 shrink-0" />
              <a href={`tel:${SITE_CONFIG.phone}`}>{SITE_CONFIG.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{SITE_CONFIG.email}</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <span>Serving all localities in {SITE_CONFIG.city}, Bihar</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-white/60 gap-3">
        <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
        <div className="flex gap-5">
          <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
