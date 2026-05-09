import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Faculty & Staff | LBM CBSE School for Girls",
  description:
    "Meet the dedicated faculty and staff of LBM CBSE School for Girls — qualified, caring and committed educators.",
};

const departments = [
  { name: "Languages", subjects: ["English", "Malayalam", "Hindi", "Arabic"] },
  {
    name: "Sciences",
    subjects: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Computer Science",
    ],
  },
  {
    name: "Humanities",
    subjects: ["Social Science", "History", "Geography", "Economics"],
  },
  {
    name: "Islamic Studies",
    subjects: [
      "Quran & Tajweed",
      "Islamic Studies",
      "Seerah",
      "Arabic Language",
    ],
  },
  {
    name: "Arts & Physical Ed",
    subjects: ["Arts & Craft", "Physical Education", "Music"],
  },
  {
    name: "Pre-Primary",
    subjects: [
      "Early Childhood Education",
      "Montessori",
      "Activity-Based Learning",
    ],
  },
];

const values = [
  {
    title: "Qualified Educators",
    desc: "All subject teachers are B.Ed or equivalent qualified, with CBSE-specific training and subject expertise.",
  },
  {
    title: "Islamic Character",
    desc: "Every staff member at LBM shares the school&apos;s commitment to Islamic values — modelling adab and taqwa for students.",
  },
  {
    title: "Continuous Growth",
    desc: "Teachers participate in regular training, CBSE workshops and peer learning to stay current with best practices.",
  },
  {
    title: "Student-Centered",
    desc: "Small class sizes allow individual attention. Our teachers know every student by name — and by nature.",
  },
];

export default function FacultyPage() {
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
            <span className="text-gray-400">Faculty & Staff</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Faculty{" "}
                <span className="text-gold-400 font-semibold">& Staff</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg">
                Our teachers are the heart of LBM. Qualified, experienced and
                deeply invested in every student&apos;s growth — academically
                and spiritually.
              </p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-7 hover:border-gold-500/15 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold-500/40" />
                <span className="text-gold-500 text-[10px] font-body tracking-[0.25em] uppercase">
                  Surah Ta-Ha — Quran 20:114
                </span>
              </div>
              <p
                className="font-arabic text-4xl md:text-5xl text-gold-300 leading-loose mb-4"
                dir="rtl"
                lang="ar"
              >
                وَقُل رَّبِّ زِدْنِي عِلْمًا
              </p>
              <p className="text-gray-300 font-body text-sm italic leading-relaxed mb-1">
                &ldquo;And say: My Lord, increase me in knowledge.&rdquo;
              </p>
              <p className="text-gray-600 text-xs font-body">
                Surah Ta-Ha, Quran 20:114 — a prayer Allah taught the Prophet ﷺ
                himself
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-14 pt-8 border-t border-white/8">
            {[
              { value: "CBSE", label: "Qualified" },
              { value: "6", label: "Departments" },
              { value: "Girls", label: "Focused" },
              { value: "Islamic", label: "Values" },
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

      {/* PHOTO */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative h-72 rounded-2xl overflow-hidden">
              <Image
                src="/images/female_teachers.jpg"
                alt="Female Faculty"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-forest-950/70 to-transparent p-5">
                <p className="font-display text-white text-lg font-semibold">
                  Academic Faculty
                </p>
                <p className="text-gold-400 text-xs font-body">
                  CBSE Qualified Educators
                </p>
              </div>
            </div>
            <div className="relative h-72 rounded-2xl overflow-hidden">
              <Image
                src="/images/male_teachers.jpg"
                alt="Male Faculty"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-forest-950/70 to-transparent p-5">
                <p className="font-display text-white text-lg font-semibold">
                  Islamic Studies Faculty
                </p>
                <p className="text-gold-400 text-xs font-body">
                  Quran, Tajweed & Arabic
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Departments
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            Academic <span className="font-semibold">Departments</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map(({ name, subjects }) => (
              <div
                key={name}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-forest-200 hover:shadow-sm transition-all duration-200"
              >
                <h3 className="font-display text-xl font-semibold text-forest-900 mb-4">
                  {name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 bg-forest-50 border border-forest-100 rounded-full text-xs font-body text-forest-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 bg-forest-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500/50" />
            <span className="text-gold-500 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Our Commitment
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-white mb-10">
            What We{" "}
            <span className="text-gold-400 font-semibold">Stand For</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {values.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-white/5 border border-white/8 rounded-2xl p-6"
              >
                <h3 className="font-display text-xl font-semibold text-white mb-2">
                  {title}
                </h3>
                <p
                  className="text-gray-400 font-body text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: desc }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
