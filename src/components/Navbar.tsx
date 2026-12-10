"use client";
import { useState } from "react";
import Link from "next/link";
import { Phone, Menu, X, GraduationCap } from "lucide-react";
import { SITE_CONFIG } from "@/data/siteData";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight block leading-none">
              {SITE_CONFIG.name}
            </span>
            <span className="text-[11px] text-white/70 tracking-wide">
              1-to-1 Verified Tutors
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/90">
          <Link href="/" className="hover:text-amber-300 transition">Home</Link>
          <Link href="/#services" className="hover:text-amber-300 transition">Services</Link>
          <Link href="/#areas" className="hover:text-amber-300 transition">Areas</Link>
          <Link href="/#reviews" className="hover:text-amber-300 transition">Reviews</Link>
          <Link href="/register-tutor" className="text-amber-300 hover:underline font-semibold">
            Register as Tutor
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className="flex items-center gap-1.5 text-sm text-white/90 hover:text-white"
          >
            <Phone className="w-4 h-4 text-amber-300" />
            <span>{SITE_CONFIG.phone}</span>
          </a>
          <Link
            href="/find-tutor"
            className="bg-white text-navy hover:bg-amber-300 transition px-5 py-2.5 rounded-full text-sm font-bold shadow"
          >
            Find a Tutor
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-lg hover:bg-white/10"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="lg:hidden bg-navy border-t border-white/10 px-6 py-5 space-y-4 text-sm">
          <Link href="/" onClick={() => setOpen(false)} className="block py-1">Home</Link>
          <Link href="/#services" onClick={() => setOpen(false)} className="block py-1">Services</Link>
          <Link href="/#areas" onClick={() => setOpen(false)} className="block py-1">Areas We Serve</Link>
          <Link href="/#reviews" onClick={() => setOpen(false)} className="block py-1">Parent Reviews</Link>
          <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
            <Link
              href="/find-tutor"
              onClick={() => setOpen(false)}
              className="bg-white text-navy text-center py-2.5 rounded-full font-bold"
            >
              Find a Home Tutor
            </Link>
            <Link
              href="/register-tutor"
              onClick={() => setOpen(false)}
              className="border border-white/40 text-center py-2.5 rounded-full font-semibold"
            >
              Register as a Tutor
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
