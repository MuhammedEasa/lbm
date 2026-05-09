"use client";
import Link from "next/link";
import Image from "next/image";
import HeroVerses from "@/components/HeroVerses";
import {
  BookOpen,
  Star,
  Users,
  Award,
  ArrowRight,
  GraduationCap,
  Heart,
  Building2,
  ChevronRight,
  Phone,
  Mail,
} from "lucide-react";

const stats = [
  { value: "LKG-10", label: "Classes Offered", icon: GraduationCap },
  { value: "CBSE", label: "Board Affiliation", icon: Award },
  { value: "Girls", label: "Only School", icon: Heart },
  { value: "Kollam", label: "Ayathil, Kerala", icon: Building2 },
];

const academics = [
  {
    stage: "Pre-Primary",
    classes: "LKG & UKG",
    desc: "Play-based learning, Montessori approach, language development and early Islamic values.",
  },
  {
    stage: "Primary",
    classes: "Class I - V",
    desc: "Core CBSE: Maths, Science, English, Malayalam and Quran basics.",
  },
  {
    stage: "Middle School",
    classes: "Class VI - VIII",
    desc: "Subject specialisation, lab practicals, Arabic, character building.",
  },
  {
    stage: "Secondary",
    classes: "Class IX - X",
    desc: "Full CBSE board prep, exams, career guidance and Hifz support.",
  },
];

const values = [
  {
    title: "Academic Excellence",
    icon: BookOpen,
    desc: "CBSE curriculum by qualified educators with a consistent record of strong board results.",
  },
  {
    title: "Islamic Identity",
    icon: Star,
    desc: "Quran, Tajweed, Hifz and Islamic studies woven into daily school life.",
  },
  {
    title: "Women Empowerment",
    icon: Users,
    desc: "Exclusively for girls &mdash; building confidence, leadership and deep faith.",
  },
  {
    title: "Holistic Growth",
    icon: Award,
    desc: "Sports, arts, co-curricular activities and values education beyond the textbook.",
  },
];

const islamicTopics = [
  "Quran Recitation",
  "Tajweed Classes",
  "Hifz Programme",
  "Islamic Studies",
  "Arabic Language",
  "Moral Values",
  "Dua & Salah",
  "Seerah",
];

const facilities = [
  "Smart Classrooms",
  "Science Laboratory",
  "Computer Lab",
  "Library & Reading Room",
  "Prayer Hall (Musalla)",
  "Playground",
  "Safe Transport",
  "Medical Room",
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-forest-950">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute inset-0">
          <Image
            src="/images/hero-school.jpeg"
            alt="LBM School Campus"
            fill
            className="object-cover opacity-25"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-forest-950/50 via-forest-950/65 to-forest-950/97" />

        {/* Bismillah top center */}
        <div className="absolute top-24 left-0 right-0 flex justify-center z-10 pointer-events-none">
          <div className="text-center px-6">
            <p
              className="font-arabic  text-2xl md:text-3xl text-gold-400/80 tracking-wider"
              dir="rtl"
              lang="ar"
            >
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
            <p className="text-gold-500/50 text-[10px] font-body tracking-[0.25em] mt-2 uppercase">
              In the name of Allah, the Most Gracious, the Most Merciful
            </p>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-52 pb-20 md:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            {/* Left — school info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-gold-500" />
                <span className="text-gold-400 text-xs font-body tracking-[0.3em] uppercase font-semibold">
                  Est. Ayathil, Kollam
                </span>
              </div>
              <h1 className="font-display font-light text-white leading-[1.05] mb-6">
                <span className="block text-5xl sm:text-6xl md:text-7xl">
                  Latheefa Beevi
                </span>
                <span className="block text-5xl sm:text-6xl md:text-7xl text-gold-400 font-semibold">
                  Memorial
                </span>
                <span className="block text-3xl sm:text-4xl md:text-5xl text-white/80 mt-1">
                  CBSE School for Girls
                </span>
              </h1>
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-8 bg-gold-500/50" />
                <p className="font-display text-xl text-gold-300/90 italic">
                  &ldquo;In the Light of Islam&rdquo;
                </p>
              </div>
              <p className="text-gray-300/80 font-body text-base leading-relaxed max-w-lg mb-10">
                A premier CBSE school exclusively for girls, nurturing academic
                excellence and Islamic identity from LKG through Class 10.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-gold-500 hover:bg-gold-400 text-forest-950 font-body font-bold text-sm rounded-full transition-colors duration-200 tracking-wide"
                >
                  Apply for Admission <ArrowRight size={15} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 border border-white/25 text-white/90 hover:border-white/50 hover:text-white font-body text-sm rounded-full transition-colors duration-200"
                >
                  Discover Our School
                </Link>
              </div>
              <div className="flex flex-wrap gap-6 pt-8 border-t border-white/10">
                <a
                  href="tel:+919562596666"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-body"
                >
                  <Phone size={13} className="text-gold-500" /> +91 95625 96666
                </a>
                <a
                  href="mailto:lbmcbseschool@gmail.com"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-body"
                >
                  <Mail size={13} className="text-gold-500" />{" "}
                  lbmcbseschool@gmail.com
                </a>
              </div>
            </div>

            {/* Right — animated verses */}
            <HeroVerses />
          </div>
        </div>
      </section>
      {/* STATS RIBBON */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="py-8 px-6 text-center group">
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-forest-50 group-hover:bg-forest-100 flex items-center justify-center transition-colors">
                  <Icon size={18} className="text-forest-700" />
                </div>
                <p className="font-display text-2xl font-semibold text-forest-900">
                  {value}
                </p>
                <p className="text-[11px] font-body text-gray-400 mt-1 tracking-wide uppercase">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT — asymmetric editorial layout */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Image column — spans 5 cols, offset */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-130 rounded-3xl overflow-hidden">
                <Image
                  src="/images/hero-school.jpeg"
                  alt="School Building"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-forest-950/60 to-transparent" />
              </div>

              {/* Floating quote card */}
              <div className="absolute -bottom-6 -right-6 bg-forest-900 rounded-2xl p-5 max-w-55 shadow-2xl">
                <p
                  className="text-gold-400 font-arabic  text-xl leading-tight mb-2"
                  dir="rtl"
                >
                  اطْلُبُوا الْعِلْمَ مِنَ الْمَهْدِ إِلَى اللَّحْدِ
                </p>
                <p className="text-gray-400 text-[10px] font-body leading-relaxed">
                  &ldquo;Seek knowledge from the cradle to the grave.&rdquo;
                  <span className="block text-gray-600 mt-1">
                    — Arabic Wisdom
                  </span>
                </p>
              </div>
            </div>

            {/* Text column — spans 6 cols, offset 1 */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  Our Story
                </span>
              </div>

              <h2 className="font-display text-4xl md:text-5xl font-light text-forest-900 leading-tight mb-6">
                Where Knowledge
                <br />
                <span className="font-semibold text-forest-700">
                  Meets Faith
                </span>
              </h2>

              <p className="text-gray-600 font-body text-base leading-relaxed mb-4">
                Founded in cherished memory of Latheefa Beevi, LBM CBSE School
                for Girls stands as a living tribute — a place where the Quran
                and curriculum walk hand in hand. Located in the heart of
                Ayathil, Kollam, we are proud to be one of the region&apos;s
                premier Islamic schools for girls.
              </p>
              <p className="text-gray-600 font-body text-base leading-relaxed mb-8">
                From LKG through Class 10, every child at LBM is guided to grow
                in three dimensions: academic competence, Islamic character, and
                personal confidence.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8 p-5 bg-cream rounded-2xl">
                {[
                  { n: "LKG–10", l: "All Classes" },
                  { n: "CBSE", l: "Curriculum" },
                  { n: "Girls", l: "Only" },
                ].map(({ n, l }) => (
                  <div key={l} className="text-center">
                    <p className="font-display text-2xl font-bold text-forest-900">
                      {n}
                    </p>
                    <p className="text-[11px] font-body text-gray-400 tracking-wide uppercase mt-0.5">
                      {l}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-forest-700 font-body font-semibold text-sm hover:text-forest-900 transition-colors group"
              >
                Learn Our Full Story
                <ChevronRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES — magazine-style cards */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-gold-600 font-body text-xs uppercase tracking-[0.2em] font-semibold">
                Our Foundation
              </span>
              <h2 className="font-display text-4xl font-light text-forest-900 mt-2 leading-tight">
                What Makes LBM
                <br />
                <em className="font-semibold not-italic">Different</em>
              </h2>
            </div>
            <Link
              href="/about"
              className="text-sm text-forest-700 font-body font-semibold hover:text-forest-900 transition-colors flex items-center gap-1.5 shrink-0"
            >
              Full story <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map(({ title, icon: Icon }, i) => (
              <div
                key={title}
                className={`relative p-6 rounded-2xl overflow-hidden group ${
                  i === 0
                    ? "bg-forest-900 text-white"
                    : "bg-white border border-gray-100 hover:border-forest-200"
                } transition-all duration-300 hover:shadow-lg`}
              >
                {i === 0 && (
                  <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage: "url('/patterns/star.svg')",
                      backgroundSize: "40px 40px",
                    }}
                  />
                )}
                <div
                  className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                    i === 0
                      ? "bg-gold-500/20"
                      : "bg-forest-50 group-hover:bg-forest-100"
                  } transition-colors`}
                >
                  <Icon
                    size={18}
                    className={i === 0 ? "text-gold-400" : "text-forest-700"}
                  />
                </div>
                <h3
                  className={`relative z-10 font-display text-xl font-semibold mb-2 ${i === 0 ? "text-white" : "text-forest-900"}`}
                >
                  {title}
                </h3>
                <p
                  className={`relative z-10 text-xs font-body leading-relaxed ${i === 0 ? "text-gray-300" : "text-gray-500"}`}
                >
                  {i === 2
                    ? "Exclusively for girls — building confidence, leadership and deep faith."
                    : values[i].desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMICS — dark section with class cards */}
      <section className="py-24 bg-forest-950 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-500 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  Curriculum
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-light text-white leading-tight mb-6">
                CBSE Classes
                <br />
                <span className="text-gold-400 font-semibold">LKG to 10th</span>
              </h2>
              <p className="text-gray-400 font-body text-base leading-relaxed mb-8">
                Our curriculum is fully aligned with CBSE standards,
                thoughtfully integrated with Islamic values, Arabic language and
                Quranic education at every level.
              </p>

              {/* Quran ayah */}
              <div className="bg-forest-900/80 border border-forest-800 rounded-2xl p-6">
                <p
                  className="text-gold-400 font-arabic  text-2xl leading-relaxed mb-3"
                  dir="rtl"
                >
                  إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ
                </p>
                <p className="text-gray-400 text-sm font-body italic leading-relaxed">
                  &ldquo;Indeed, it is only those with knowledge among His
                  servants who fear Allah.&rdquo;
                </p>
                <p className="text-gray-600 text-xs font-body mt-1">
                  — Quran 35:28
                </p>
              </div>

              <Link
                href="/academics"
                className="inline-flex items-center gap-2 mt-8 text-gold-400 hover:text-gold-300 font-body font-semibold text-sm transition-colors group"
              >
                View Full Curriculum{" "}
                <ChevronRight
                  size={16}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {academics.map(({ stage, classes, desc }, i) => (
                <div
                  key={stage}
                  className="bg-white/5 hover:bg-white/8 border border-white/8 hover:border-gold-500/30 rounded-2xl p-6 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gold-500 font-body text-[10px] tracking-[0.2em] uppercase font-semibold">
                      {stage}
                    </span>
                    <span className="text-white/20 font-display text-3xl font-bold">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="font-display text-xl text-white font-semibold mb-2">
                    {classes}
                  </p>
                  <p className="text-gray-500 text-xs font-body leading-relaxed group-hover:text-gray-400 transition-colors">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ISLAMIC EDUCATION — full width editorial */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  Islamic Education
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-light text-forest-900 leading-tight mb-6">
                Faith Woven Into
                <br />
                <em className="font-semibold not-italic">Every Day</em>
              </h2>
              <p className="text-gray-600 font-body text-base leading-relaxed mb-5">
                At LBM, Islamic education is not a subject — it is a way of
                life. Students learn Quran with Tajweed, memorise Duas, study
                Seerah, and grow with a grounded Islamic identity alongside CBSE
                academics.
              </p>

              <div className="bg-forest-50 border border-forest-100 rounded-2xl p-5 mb-8">
                <p
                  className="text-forest-800 font-arabic  text-2xl leading-snug mb-2"
                  dir="rtl"
                >
                  وَقُل رَّبِّ زِدْنِي عِلْمًا
                </p>
                <p className="text-gray-500 text-xs font-body italic">
                  &ldquo;And say: My Lord, increase me in knowledge.&rdquo; —
                  Quran 20:114
                </p>
              </div>

              <Link
                href="/islamic-education"
                className="inline-flex items-center gap-2 px-6 py-3 bg-forest-800 text-white text-sm font-body font-semibold rounded-full hover:bg-forest-700 transition-colors"
              >
                Explore Islamic Education <ArrowRight size={15} />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-3">
                {islamicTopics.map((item, i) => (
                  <div
                    key={item}
                    className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 ${
                      i % 3 === 0
                        ? "bg-forest-900 border-forest-800 text-white"
                        : "bg-forest-50 border-forest-100 hover:border-forest-200"
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full shrink-0 ${i % 3 === 0 ? "bg-gold-400" : "bg-gold-500"}`}
                    />
                    <span
                      className={`text-sm font-body font-medium ${i % 3 === 0 ? "text-white" : "text-forest-800"}`}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Image placeholder */}
              <div className="mt-4 relative h-48 rounded-2xl overflow-hidden">
                <Image
                  src="/images/islamic.jpg"
                  alt="Islamic Education Class"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-forest-950/40 flex items-center justify-center">
                  <p className="text-white font-display text-lg italic text-center px-6">
                    Building scholars of tomorrow
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-16 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-gold-600 font-body text-xs uppercase tracking-[0.2em] font-semibold">
                Infrastructure
              </span>
              <h2 className="font-display text-4xl font-light text-forest-900 mt-2">
                World-Class <span className="font-semibold">Facilities</span>
              </h2>
            </div>
            <Link
              href="/facilities"
              className="text-sm text-forest-700 font-body font-semibold hover:text-forest-900 transition-colors flex items-center gap-1.5 shrink-0"
            >
              All Facilities <ChevronRight size={14} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            {facilities.map((f) => (
              <span
                key={f}
                className="px-5 py-2.5 rounded-full bg-white border border-gray-200 text-sm font-body text-gray-700 font-medium hover:border-forest-400 hover:text-forest-800 hover:shadow-sm transition-all cursor-default"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA — editorial full bleed */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/cta-bg.jpg"
            alt="School grounds"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-br from-forest-950/95 via-forest-900/90 to-forest-800/85" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-400 text-xs font-body tracking-[0.3em] uppercase font-semibold">
                  Admissions Open
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-light text-white leading-tight mb-5">
                Begin Your Daughter&apos;s
                <br />
                <span className="text-gold-400 font-semibold">
                  Journey With Us
                </span>
              </h2>
              <p className="text-gray-300 font-body text-base leading-relaxed mb-8">
                Secure a seat in LBM&apos;s nurturing, faith-centred
                environment. Admissions for LKG through Class 10 are now open
                for the upcoming academic year.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 text-forest-950 font-body font-bold text-sm rounded-full transition-all"
                >
                  Start Application <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-white/25 text-white hover:border-white/50 font-body text-sm rounded-full transition-all"
                >
                  Contact Admissions
                </Link>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl p-8">
              <p className="text-gold-400/80 font-display text-[11px] tracking-[0.2em] uppercase mb-4">
                Quick Contact
              </p>
              <div className="space-y-4">
                <a
                  href="tel:+919562596666"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-forest-800 flex items-center justify-center shrink-0">
                    <Phone size={14} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                      Primary
                    </p>
                    <p className="text-white font-body text-sm group-hover:text-gold-400 transition-colors">
                      +91 95625 96666
                    </p>
                  </div>
                </a>
                <a
                  href="tel:+919895122818"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-forest-800 flex items-center justify-center shrink-0">
                    <Phone size={14} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                      Secondary
                    </p>
                    <p className="text-white font-body text-sm group-hover:text-gold-400 transition-colors">
                      +91 98951 22818
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:lbmcbseschool@gmail.com"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-forest-800 flex items-center justify-center shrink-0">
                    <Mail size={14} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                      Email
                    </p>
                    <p className="text-white font-body text-sm group-hover:text-gold-400 transition-colors">
                      lbmcbseschool@gmail.com
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
