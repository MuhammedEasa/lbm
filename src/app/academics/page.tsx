import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Academics | LBM CBSE School for Girls",
  description:
    "CBSE curriculum from LKG to Class 10 at LBM — class-wise breakdown, subjects, approach and academic life.",
};

const stages = [
  {
    level: "Pre-Primary",
    classes: "LKG & UKG",
    age: "3 – 5 years",
    dark: false,
    subjects: [
      "English",
      "Malayalam",
      "Basic Numeracy",
      "Environmental Awareness",
      "Quran Introduction",
      "Arts & Craft",
      "Physical Activity",
    ],
    approach:
      "Play-based and activity-centred learning. Children develop language, motor skills and curiosity through structured play, storytelling and early Islamic value formation. Every child is met at her own pace.",
    highlight: "Foundation of love for learning — before love of marks.",
  },
  {
    level: "Primary",
    classes: "Class I – V",
    age: "6 – 10 years",
    dark: false,
    subjects: [
      "English",
      "Malayalam",
      "Hindi",
      "Mathematics",
      "Environmental Science",
      "Arabic",
      "Quran & Tajweed",
      "Computer Basics",
      "Physical Education",
    ],
    approach:
      "CBSE framework with strong foundation in literacy and numeracy. Islamic education and Arabic introduced formally. Weekly Quran classes with Tajweed from Class I. Science and Maths made hands-on and visual.",
    highlight:
      "Building the habits and curiosity that carry students through life.",
  },
  {
    level: "Middle School",
    classes: "Class VI – VIII",
    age: "11 – 13 years",
    dark: false,
    subjects: [
      "English",
      "Hindi",
      "Mathematics",
      "Science",
      "Social Science",
      "Arabic",
      "Islamic Studies",
      "Computer Science",
      "Physical Education",
    ],
    approach:
      "Subject-specialist teaching. Science and Maths deepen with lab work. Character building, debate, Islamic quiz and leadership activities introduced. Hifz after-school sessions available for interested students.",
    highlight: "The years where character is formed alongside capability.",
  },
  {
    level: "Secondary",
    classes: "Class IX – X",
    age: "14 – 15 years",
    dark: true,
    subjects: [
      "English",
      "Hindi / Malayalam",
      "Mathematics",
      "Science",
      "Social Science",
      "IT / Computer Applications",
      "Arabic (optional)",
      "Physical Education",
    ],
    approach:
      "Full CBSE board preparation. Structured coaching, mock board examinations, syllabus mapping and one-on-one academic support. Career guidance introduced. Students pursuing Hifz receive dedicated after-school support.",
    highlight: "Board-ready, faith-grounded, future-prepared.",
  },
];

const approach = [
  {
    title: "CBSE Framework",
    desc: "All classes follow NCERT syllabus and CBSE guidelines — ensuring national-standard education with full board recognition.",
  },
  {
    title: "Islamic Integration",
    desc: "Islamic studies, Quran and Arabic are core — not add-ons. Woven into the school day at every level.",
  },
  {
    title: "Subject Specialists",
    desc: "Each subject is taught by a qualified, dedicated teacher. B.Ed standard across all academic staff.",
  },
  {
    title: "Continuous Assessment",
    desc: "CCE-based evaluation, periodic tests, project work and board preparation from Class IX onwards.",
  },
  {
    title: "Lab & Practical Work",
    desc: "Fully equipped science lab and computer lab — hands-on learning from Class VI through X.",
  },
  {
    title: "Beyond the Textbook",
    desc: "Science fairs, Islamic quiz, literary competitions, arts, sports and co-curricular programmes at every stage.",
  },
];

const milestones = [
  {
    stage: "LKG",
    achievement: "First words, first numbers, first Quranic sounds",
  },
  {
    stage: "Class I",
    achievement: "Reading, writing, Arabic script introduced",
  },
  {
    stage: "Class V",
    achievement: "Primary completion — solid CBSE foundation",
  },
  {
    stage: "Class VIII",
    achievement: "Middle school — labs, leadership, Tajweed deepens",
  },
  {
    stage: "Class X",
    achievement: "CBSE Board Examination — national recognition",
  },
];

export default function AcademicsPage() {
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
            <span className="text-gray-400">Academics</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Academics at{" "}
                <span className="text-gold-400 font-semibold">LBM</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg">
                CBSE education from LKG to Class 10 — structured, rigorous and
                enriched with Islamic values at every stage of a girl&apos;s
                learning journey.
              </p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-7 hover:border-gold-500/15 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold-500/40" />
                <span className="text-gold-500 text-[10px] font-body tracking-[0.25em] uppercase">
                  Surah Al-Mujadila — Quran 58:11
                </span>
              </div>
              <p
                className="font-arabic text-4xl md:text-5xl text-gold-300 leading-loose mb-4"
                dir="rtl"
                lang="ar"
              >
                يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا وَالَّذِينَ أُوتُوا الْعِلْمَ
                دَرَجَاتٍ
              </p>
              <p className="text-gray-300 font-body text-sm italic leading-relaxed mb-1">
                &ldquo;Allah will raise those who have believed and those given
                knowledge, by degrees.&rdquo;
              </p>
              <p className="text-gray-600 text-xs font-body">
                Surah Al-Mujadila, Quran 58:11
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-14 pt-8 border-t border-white/8">
            {[
              { value: "LKG–10", label: "Classes" },
              { value: "CBSE", label: "Curriculum" },
              { value: "Girls", label: "Only School" },
              { value: "Kollam", label: "Kerala" },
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

      {/* JOURNEY STRIP */}
      <section className="py-12 bg-forest-900 border-b border-forest-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {milestones.map(({ stage, achievement }, i) => (
              <div key={stage} className="flex items-center gap-4">
                <div className="text-center">
                  <p className="font-display text-xl font-semibold text-gold-400">
                    {stage}
                  </p>
                  <p className="text-[10px] font-body text-gray-500 mt-0.5 max-w-30 text-center leading-tight">
                    {achievement}
                  </p>
                </div>
                {i < milestones.length - 1 && (
                  <ChevronRight
                    size={16}
                    className="text-forest-700 shrink-0 hidden sm:block"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLASS STAGES */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Class-wise Breakdown
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-14">
            Four Stages of <span className="font-semibold">Learning</span>
          </h2>
          <div className="space-y-5">
            {stages.map(
              ({
                level,
                classes,
                age,
                dark,
                subjects,
                approach,
                highlight,
              }) => (
                <div
                  key={level}
                  className={`rounded-2xl border p-8 ${dark ? "bg-forest-900 border-forest-700" : "bg-cream border-gray-100"}`}
                >
                  <div className="grid lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-3">
                      <p
                        className={`font-body text-xs tracking-[0.2em] uppercase font-semibold mb-1 ${dark ? "text-gold-500" : "text-gold-600"}`}
                      >
                        {level}
                      </p>
                      <p
                        className={`font-display text-3xl font-semibold mb-1 ${dark ? "text-white" : "text-forest-900"}`}
                      >
                        {classes}
                      </p>
                      <p
                        className={`text-sm font-body mb-4 ${dark ? "text-gray-400" : "text-gray-500"}`}
                      >
                        {age}
                      </p>
                      <div
                        className={`text-xs font-body italic leading-relaxed px-3 py-2 rounded-lg border-l-2 ${dark ? "border-gold-500 text-gray-300 bg-white/5" : "border-gold-500 text-gray-600 bg-white"}`}
                      >
                        {highlight}
                      </div>
                    </div>
                    <div className="lg:col-span-5">
                      <p
                        className={`font-body text-xs uppercase tracking-widest mb-3 ${dark ? "text-gray-500" : "text-gray-400"}`}
                      >
                        Subjects
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {subjects.map((s) => (
                          <span
                            key={s}
                            className={`px-3 py-1 rounded-full text-xs font-body font-medium ${
                              dark
                                ? "bg-white/8 text-gray-300"
                                : "bg-white border border-gray-200 text-gray-700"
                            }`}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="lg:col-span-4">
                      <p
                        className={`font-body text-xs uppercase tracking-widest mb-2 ${dark ? "text-gray-500" : "text-gray-400"}`}
                      >
                        Approach
                      </p>
                      <p
                        className={`font-body text-sm leading-relaxed ${dark ? "text-gray-300" : "text-gray-600"}`}
                      >
                        {approach}
                      </p>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* CLASSROOM PHOTO */}
      <section className="py-10 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden">
            <Image
              src="/images/classroom.jpeg"
              alt="LBM Classroom"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-linear-to-r from-forest-950/70 via-forest-950/30 to-transparent" />
            <div className="absolute left-8 top-1/2 -translate-y-1/2">
              <p className="font-display text-2xl md:text-3xl text-white font-light max-w-xs leading-snug">
                Where curiosity becomes{" "}
                <span className="text-gold-400 font-semibold">knowledge</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Pedagogy
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            How We <span className="font-semibold">Teach</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {approach.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-forest-200 hover:shadow-md transition-all duration-200"
              >
                <div className="w-1.5 h-6 bg-gold-500 rounded-full mb-4" />
                <h3 className="font-display text-xl font-semibold text-forest-900 mb-2">
                  {title}
                </h3>
                <p className="text-sm font-body text-gray-500 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-forest-900">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-3xl font-light text-white mb-1">
              Ready to enrol?
            </h3>
            <p className="text-gray-400 font-body text-sm">
              Admissions open for all classes — LKG to Class 10.
            </p>
          </div>
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold-500 hover:bg-gold-400 text-forest-950 font-body font-bold text-sm rounded-full transition-colors shrink-0"
          >
            View Admissions <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
