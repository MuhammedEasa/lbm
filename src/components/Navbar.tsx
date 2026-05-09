"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home",              href: "/" },
  { label: "About",             href: "/about" },
  { label: "Academics",         href: "/academics" },
  { label: "Islamic Education", href: "/islamic-education" },
  { label: "Admissions",        href: "/admissions" },
  { label: "Student Life",      href: "/student-life" },
  { label: "Faculty",           href: "/faculty" },
  { label: "Facilities",        href: "/facilities" },
  { label: "Media",             href: "/media" },
  { label: "Fees",              href: "/fees" },
  { label: "Contact",           href: "/contact" },
];

export default function Navbar() {
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // scrolled = white bg → use logo.png
  // not scrolled = dark bg → use logo_white_bg.png
  const logoSrc = scrolled ? "/logo.png" : "/logo_white_bg.png";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/96 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-forest-950/60 backdrop-blur-sm"
      }`}
    >
      <div className={`text-xs py-1.5 px-4 text-center font-body tracking-wide hidden md:block transition-colors duration-500 ${
        scrolled ? "bg-forest-900 text-gold-300" : "bg-black/30 text-gold-300"
      }`}>
        Hujjaj Palli Road, Ayathil, Kollam 691004 &nbsp;|&nbsp; CBSE Affiliated &nbsp;|&nbsp; LKG &ndash; 10th
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 shrink-0">
              <Image
                src={logoSrc}
                alt="LBM CBSE School Logo"
                fill
                className="object-contain rounded-full"
                sizes="40px"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <p className={`font-display font-semibold text-base leading-tight transition-colors duration-500 ${
                scrolled ? "text-forest-900" : "text-white"
              }`}>LBM CBSE School</p>
              <p className="text-[10px] text-gold-500 font-body tracking-widest uppercase leading-tight">for Girls</p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-2 text-xs font-body font-medium tracking-wide transition-colors rounded-md ${
                  scrolled
                    ? "text-gray-700 hover:text-forest-700 hover:bg-forest-50"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/admissions"
              className={`hidden md:inline-flex items-center px-4 py-2 text-xs font-body font-semibold rounded-full transition-all tracking-wide ${
                scrolled
                  ? "bg-forest-800 text-white hover:bg-forest-700"
                  : "bg-gold-500 text-forest-950 hover:bg-gold-400"
              }`}
            >
              Apply Now
            </Link>
            <button
              className={`lg:hidden p-2 transition-colors ${
                scrolled ? "text-gray-700 hover:text-forest-800" : "text-white hover:text-gold-400"
              }`}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4 pt-2 shadow-lg">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 px-3 text-sm font-body text-gray-700 hover:text-forest-800 hover:bg-forest-50 rounded-lg transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/admissions"
            onClick={() => setOpen(false)}
            className="mt-3 block text-center py-2.5 bg-forest-800 text-white text-sm font-semibold rounded-full"
          >
            Apply Now
          </Link>
        </div>
      )}
    </header>
  );
}