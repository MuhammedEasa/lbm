import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Facilities | LBM CBSE School for Girls",
  description:
    "World-class facilities at LBM CBSE School for Girls — smart classrooms, labs, library, prayer hall and more.",
};

const facilities = [
  {
    title: "Smart Classrooms",
    desc: "Each classroom is equipped with digital projectors or smart boards, enabling interactive, visual and engaging lessons across all subjects.",
    tag: "Technology",
  },
  {
    title: "Science Laboratory",
    desc: "A fully equipped science lab for Physics, Chemistry and Biology practicals — meeting CBSE lab requirements for Class VI through X.",
    tag: "Science",
  },
  {
    title: "Computer Laboratory",
    desc: "Modern computer lab with internet access, supporting Computer Science, IT practicals and digital literacy for all classes.",
    tag: "Technology",
  },
  {
    title: "Library & Reading Room",
    desc: "A well-stocked library with CBSE textbooks, reference books, Islamic literature, encyclopaedias and a quiet reading room for students.",
    tag: "Learning",
  },
  {
    title: "Prayer Hall (Musalla)",
    desc: "A dedicated, clean prayer space within the school for students and staff — ensuring Salah times are honoured every day without disruption.",
    tag: "Islamic",
  },
  {
    title: "Playground & Sports",
    desc: "Open play area for physical education, sports days, athletics and recess. A healthy outdoor environment for every student.",
    tag: "Sports",
  },
  {
    title: "Safe Transport",
    desc: "School bus routes covering surrounding areas. Safe, supervised transport for students — a priority for working families.",
    tag: "Safety",
  },
  {
    title: "Medical Room",
    desc: "First-aid equipped medical room with trained staff. Basic healthcare, health checks and emergency response built into school operations.",
    tag: "Welfare",
  },
];

export default function FacilitiesPage() {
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
            <span className="text-gray-400">Facilities</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Our{" "}
                <span className="text-gold-400 font-semibold">Facilities</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg">
                Learning happens best in the right environment. LBM invests in
                facilities that support academic focus, Islamic practice and the
                overall wellbeing of every student.
              </p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-7 hover:border-gold-500/15 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold-500/40" />
                <span className="text-gold-500 text-[10px] font-body tracking-[0.25em] uppercase">
                  Surah Al-ʿAlaq — Quran 96:1
                </span>
              </div>
              <p
                className="font-arabic text-4xl md:text-5xl text-gold-300 leading-loose mb-4"
                dir="rtl"
                lang="ar"
              >
                اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ
              </p>
              <p className="text-gray-300 font-body text-sm italic leading-relaxed mb-1">
                &ldquo;Read in the name of your Lord who created.&rdquo;
              </p>
              <p className="text-gray-600 text-xs font-body">
                Surah Al-ʿAlaq, Quran 96:1 — every facility at LBM exists to
                serve this command
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-14 pt-8 border-t border-white/8">
            {[
              { value: "8+", label: "Facilities" },
              { value: "Labs", label: "Science & IT" },
              { value: "Musalla", label: "Prayer Hall" },
              { value: "Safe", label: "Transport" },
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

      {/* CAMPUS PHOTO */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative h-72 md:h-96 rounded-3xl overflow-hidden">
            <Image
              src="/images/campus.jpeg"
              alt="LBM School Campus"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-forest-950/50 to-transparent" />
            <div className="absolute bottom-6 left-8">
              <p className="font-display text-white text-2xl font-light">
                LBM Campus, Ayathil
              </p>
              <p className="text-gold-400 text-xs font-body mt-1">
                Hujjaj Palli Road, Kollam 691004
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FACILITIES GRID */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Infrastructure
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            Built for <span className="font-semibold">Excellence</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {facilities.map(({ title, desc, tag }, i) => (
              <div
                key={title}
                className={`rounded-2xl p-6 border transition-all duration-200 hover:shadow-md ${
                  i === 4
                    ? "bg-forest-900 border-forest-700"
                    : "bg-white border-gray-100 hover:border-forest-200"
                }`}
              >
                <span
                  className={`text-[10px] font-body tracking-[0.2em] uppercase font-semibold mb-3 block ${
                    i === 4 ? "text-gold-500" : "text-gold-600"
                  }`}
                >
                  {tag}
                </span>
                <h3
                  className={`font-display text-xl font-semibold mb-2 ${i === 4 ? "text-white" : "text-forest-900"}`}
                >
                  {title}
                </h3>
                <p
                  className={`text-xs font-body leading-relaxed ${i === 4 ? "text-gray-400" : "text-gray-500"}`}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
