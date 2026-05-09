import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import YoutubeIcon from "@/components/YoutubeIcon";
const quickLinks = [
  "About",
  "Academics",
  "Islamic Education",
  "Admissions",
  "Fees",
  "Contact",
];
const schoolLinks = [
  "Student Life",
  "Faculty & Staff",
  "Facilities",
  "Media Center",
  "Policies",
];

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-gray-300 font-body">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <div className="relative w-11 h-11 shrink-0">
              <Image
                src="/logo_white_bg.png"
                alt="LBM School Logo"
                fill
                className="object-contain rounded-full"
                sizes="44px"
              />
            </div>
            <div>
              <p className="font-display text-white text-base font-semibold leading-tight">
                LBM CBSE School
              </p>
              <p className="text-[10px] text-gold-500 tracking-widest uppercase">
                for Girls
              </p>
            </div>
          </div>
          <p className="text-base text-gold-400 italic font-display leading-snug mb-3">
            &ldquo;In the Light of Islam&rdquo;
          </p>
          <p className="text-xs text-gray-500 leading-relaxed mb-5">
            Latheefa Beevi Memorial CBSE School for Girls &mdash; nurturing
            minds with knowledge and faith since our founding.
          </p>
          <a
            href="https://www.youtube.com/@AlHafizsahadMedia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-800/50 text-red-400 hover:bg-red-900/20 transition-colors text-xs font-medium"
          >
            <YoutubeIcon size={14} />
            LBM CBSE SCHOOL FOR GIRLS
          </a>
        </div>

        <div>
          <h4 className="text-gold-400 font-display text-lg font-semibold mb-4">
            Quick Links
          </h4>
          {quickLinks.map((l) => (
            <Link
              key={l}
              href={`/${l.toLowerCase().replace(/ /g, "-")}`}
              className="block text-sm text-gray-400 hover:text-white py-1.5 transition-colors border-b border-white/5 last:border-0"
            >
              {l}
            </Link>
          ))}
        </div>

        <div>
          <h4 className="text-gold-400 font-display text-lg font-semibold mb-4">
            School Life
          </h4>
          {schoolLinks.map((l) => (
            <Link
              key={l}
              href={`/${l.toLowerCase().replace(/[& ]+/g, "-").replace(/-+/g, "-")}`}
              className="block text-sm text-gray-400 hover:text-white py-1.5 transition-colors border-b border-white/5 last:border-0"
            >
              {l}
            </Link>
          ))}
          <div className="mt-6 p-4 rounded-xl bg-forest-900/60 border border-forest-800">
            <p
              className="text-gold-400 font-display text-lg leading-tight mb-1"
              dir="rtl"
            >
              وَقُل رَّبِّ زِدْنِي عِلْمًا
            </p>
            <p className="text-[10px] text-gray-500 leading-relaxed">
              &ldquo;And say: My Lord, increase me in knowledge.&rdquo; — Quran
              20:114
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-gold-400 font-display text-lg font-semibold mb-4">
            Contact Us
          </h4>
          <div className="space-y-3.5">
            <div className="flex gap-2.5 items-start">
              <MapPin size={14} className="text-gold-500 mt-0.5 shrink-0" />
              <p className="text-xs text-gray-400 leading-relaxed">
                Hujjaj Palli Road, Ayathil,
                <br />
                Kollam 691004, Kerala
              </p>
            </div>
            <div className="flex gap-2.5 items-center">
              <Phone size={14} className="text-gold-500 shrink-0" />
              <div>
                <a
                  href="tel:+919562596666"
                  className="block text-xs text-gray-400 hover:text-white transition-colors"
                >
                  +91 95625 96666
                </a>
                <a
                  href="tel:+919895122818"
                  className="block text-xs text-gray-400 hover:text-white transition-colors"
                >
                  +91 98951 22818
                </a>
              </div>
            </div>
            <div className="flex gap-2.5 items-center">
              <Mail size={14} className="text-gold-500 shrink-0" />
              <a
                href="mailto:lbmcbseschool@gmail.com"
                className="text-xs text-gray-400 hover:text-white transition-colors"
              >
                lbmcbseschool@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-forest-900 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="text-xs text-gray-600">
          &copy; {new Date().getFullYear()} LBM CBSE School for Girls. All
          rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/policies"
            className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
          >
            Our Policies
          </Link>
          <span className="text-gray-700 text-xs">
            CBSE Affiliated | Kollam, Kerala
          </span>
        </div>
      </div>
    </footer>
  );
}
