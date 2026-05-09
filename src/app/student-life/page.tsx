import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Student Life | LBM CBSE School for Girls",
  description:
    "Life at LBM — events, co-curricular activities, Islamic programmes and the vibrant school community.",
};

const activities = [
  {
    title: "Annual Day",
    desc: "A celebration of student talent — performances, awards, exhibitions and community gathering at the close of each academic year.",
  },
  {
    title: "Islamic Quiz",
    desc: "Inter-class and inter-school Islamic knowledge competitions covering Quran, Hadith, Seerah and Fiqh — rewarding students who invest in their deen.",
  },
  {
    title: "Science Fair",
    desc: "Students from Class VI upward present original science projects — encouraging curiosity, experimentation and independent thinking.",
  },
  {
    title: "Literary Events",
    desc: "Debate, elocution, essay writing and storytelling in English, Malayalam and Arabic — building communication skills and confidence.",
  },
  {
    title: "Sports & Athletics",
    desc: "Regular physical education, sports day, indoor games and athletic events. A healthy body is part of the holistic LBM student.",
  },
  {
    title: "Arts & Crafts",
    desc: "Drawing, calligraphy, Islamic geometry and creative arts — nurturing the aesthetic side of every student beyond academics.",
  },
  {
    title: "Mawlid Programmes",
    desc: "Respectful commemoration of the Prophet&apos;s birth (peace be upon him) — poetry, Seerah recitation and nasheeds within school.",
  },
  {
    title: "Parent Interactions",
    desc: "Regular parent-teacher meetings, open days and school events that keep families connected to their child&apos;s growth and progress.",
  },
];

export default function StudentLifePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-130 flex items-end pt-28 pb-20 bg-forest-950 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-forest-950 to-forest-900" />
        <div className="absolute top-1/2 right-12 w-80 h-80 rounded-full border border-gold-500/10 -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-1/2 right-12 w-52 h-52 rounded-full border border-gold-500/6 -translate-y-1/2 translate-x-12 pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-xs font-body text-gray-500 mb-8">
            <Link href="/" className="hover:text-gold-400 transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <span className="text-gray-400">Student Life</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Life at <span className="text-gold-400 font-semibold">LBM</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg">
                School is more than class time. At LBM, students grow through
                events, competitions, Islamic programmes and a community that
                genuinely cares about every girl.
              </p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-7 hover:border-gold-500/15 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold-500/40" />
                <span className="text-gold-500 text-[10px] font-body tracking-[0.25em] uppercase">
                  Surah Al-Inshirah — Quran 94:5
                </span>
              </div>
              <p
                className="font-arabic text-4xl md:text-5xl text-gold-300 leading-loose mb-4"
                dir="rtl"
                lang="ar"
              >
                فَإِنَّ مَعَ الْعُسْرِ يُسْرًا
              </p>
              <p className="text-gray-300 font-body text-sm italic leading-relaxed mb-1">
                &ldquo;Indeed, with hardship comes ease.&rdquo;
              </p>
              <p className="text-gray-600 text-xs font-body">
                Surah Al-Inshirah, Quran 94:5 — a reminder for every student on
                every challenging day
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-14 pt-8 border-t border-white/8">
            {[
              { value: "8+", label: "Annual Events" },
              { value: "Islamic", label: "Daily Practice" },
              { value: "Sports", label: "& Arts" },
              { value: "Hifz", label: "After School" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-display text-2xl font-semibold text-gold-400">
                  {value}
                </p>
                <p className="text-[10px] font-body text-gray-500 uppercase tracking-widest mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* PHOTO GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            <div className="relative h-64 rounded-2xl overflow-hidden md:col-span-2">
              <Image
                src="/images/students.jpeg"
                alt="LBM Students"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
              <div className="absolute inset-0 bg-forest-950/20" />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden">
              <Image
                src="/images/event.jpeg"
                alt="School Event"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="relative h-48 rounded-2xl overflow-hidden">
              <Image
                src="/images/students1.jpeg"
                alt="Students"
                fill
                className="object-cover"
                sizes="33vw"
              />
            </div>
            <div className="relative h-48 rounded-2xl overflow-hidden">
              <Image
                src="/images/event2.jpeg"
                alt="Student Exhibition"
                fill
                className="object-cover"
                sizes="33vw"
              />
            </div>
            <div className="relative h-48 rounded-2xl overflow-hidden">
              <Image
                src="/images/students2.jpeg"
                alt="Students Group"
                fill
                className="object-cover"
                sizes="33vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Activities & Events
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            Beyond the <span className="font-semibold">Classroom</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activities.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-forest-200 hover:shadow-sm transition-all duration-200"
              >
                <div className="w-1 h-8 bg-gold-500/60 rounded-full mb-4" />
                <h3 className="font-display text-lg font-semibold text-forest-900 mb-2">
                  {title}
                </h3>
                <p
                  className="text-xs font-body text-gray-500 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: desc }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ISLAMIC PHOTO */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative h-80 rounded-3xl overflow-hidden">
              <Image
                src="/images/students1.jpeg"
                alt="Islamic Education"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-forest-950/60 to-transparent" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  Community
                </span>
              </div>
              <h2 className="font-display text-3xl font-light text-forest-900 mb-4">
                A School That Feels Like{" "}
                <span className="font-semibold">Home</span>
              </h2>
              <p className="text-gray-600 font-body text-sm leading-relaxed mb-4">
                LBM students describe their school not as a place they attend
                but a community they belong to. The bonds formed here — between
                students, teachers and families — last well beyond graduation.
              </p>
              <p className="text-gray-600 font-body text-sm leading-relaxed">
                Our school environment is safe, nurturing and distinctly Islamic
                — where a girl can be fully herself, grow in confidence and be
                surrounded by positive influence every single day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
