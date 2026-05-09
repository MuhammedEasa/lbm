import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Islamic Education | LBM CBSE School for Girls",
  description:
    "Quran, Tajweed, Hifz, Arabic and Islamic studies — the spiritual foundation of LBM CBSE School for Girls.",
};

const programmes = [
  {
    n: "01",
    title: "Quran with Tajweed",
    desc: "Every student from Class I learns Quran recitation with correct Tajweed rules — from Qa'ida and Noorani to full Quran reading with proper makhraj and sifaat.",
    detail:
      "Dedicated Quran teachers. Weekly progression. Focus on accuracy, beauty and love for the Quran — not rote speed.",
  },
  {
    n: "02",
    title: "Hifz Programme",
    desc: "Structured after-school Hifz sessions for students who wish to memorise the Quran — conducted by a qualified Hafiz and arranged around the CBSE timetable.",
    detail:
      "LBM is not a full-time Hifz school, but offers serious, consistent support for students pursuing both Hifz and CBSE simultaneously.",
  },
  {
    n: "03",
    title: "Islamic Studies",
    desc: "Formal Islamic Studies covers Aqeedah (creed), Fiqh (jurisprudence), Seerah (Prophetic biography), Hadith study and Islamic history — taught with depth appropriate to each stage.",
    detail:
      "Syllabus progresses Class I through X. Understanding comes first — authentic sources, proper methodology.",
  },
  {
    n: "04",
    title: "Arabic Language",
    desc: "Arabic taught as a living language from Primary level — script, vocabulary, basic grammar and conversational phrases. Classical grammar deepens in middle and secondary school.",
    detail:
      "Goal: students who can read, understand and engage with Quranic Arabic meaningfully — not just phonetically.",
  },
  {
    n: "05",
    title: "Daily Islamic Practice",
    desc: "School day opens with Quran recitation and Dua. Salah times are fully respected. The Musalla is available. Islamic etiquette, manners and adab are embedded into daily school culture.",
    detail:
      "Islamic practice is not enforced as rules — it is lived as values. Students see it modelled by every teacher.",
  },
  {
    n: "06",
    title: "Seerah & Moral Formation",
    desc: "The Prophet&apos;s life (peace be upon him) is studied as a guide for character. Students learn from his honesty, courage, compassion and leadership — for their families and communities.",
    detail:
      "Annual Seerah projects, presentations, nasheed events and Mawlid programmes observed within school.",
  },
];

const quranVerses = [
  {
    arabic: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ",
    translation: "Read in the name of your Lord who created",
    source: "Surah Al-'Alaq — Quran 96:1",
    note: "The very first word revealed — a command to learn.",
  },
  {
    arabic: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    translation: "And say: My Lord, increase me in knowledge",
    source: "Surah Ta-Ha — Quran 20:114",
    note: "A prayer Allah taught the Prophet himself.",
  },
];

const pillars = [
  {
    arabic: "الْقُرْآنُ",
    title: "Quran",
    desc: "The Book of Allah — recited, memorised and understood.",
  },
  {
    arabic: "الْعَقِيدَةُ",
    title: "Aqeedah",
    desc: "Correct Islamic belief as the foundation of everything.",
  },
  {
    arabic: "الْأَخْلَاقُ",
    title: "Akhlaq",
    desc: "Character, manners and Islamic conduct in daily life.",
  },
  {
    arabic: "اللُّغَةُ",
    title: "Arabic",
    desc: "The language of the Quran — taught as a living tongue.",
  },
];

export default function IslamicEducationPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-32 pb-24 bg-forest-950 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-forest-950 to-forest-900" />
        <div className="absolute top-1/2 right-12 w-80 h-80 rounded-full border border-gold-500/10 -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-1/2 right-12 w-52 h-52 rounded-full border border-gold-500/6 -translate-y-1/2 translate-x-12 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-xs font-body text-gray-500 mb-8">
            <Link href="/" className="hover:text-gold-400 transition-colors">
              Home
            </Link>
            <ChevronRight size={12} />
            <span className="text-gray-400">Islamic Education</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Islamic{" "}
                <span className="text-gold-400 font-semibold">Education</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg mb-8">
                At LBM, Islamic education is not a period on the timetable. It
                is the spirit of the entire school — woven into every classroom,
                every interaction, every single day.
              </p>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 hover:bg-gold-400 text-forest-950 font-body font-bold text-sm rounded-full transition-colors"
              >
                Apply Now <ArrowRight size={14} />
              </Link>
            </div>

            <div className="space-y-4">
              {quranVerses.map(({ arabic, translation, source, note }) => (
                <div
                  key={source}
                  className="bg-white/5 border border-white/8 rounded-2xl p-7 hover:border-gold-500/20 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-px w-8 bg-gold-500/40" />
                    <span className="text-gold-500 text-[10px] font-body tracking-[0.2em] uppercase">
                      {source}
                    </span>
                  </div>
                  <p
                    className="font-display text-3xl md:text-4xl text-gold-300 leading-relaxed mb-3"
                    dir="rtl"
                    lang="ar"
                  >
                    {arabic}
                  </p>
                  <p className="text-gray-300 font-body text-sm italic leading-relaxed mb-2">
                    &ldquo;{translation}&rdquo;
                  </p>
                  <p className="text-gray-600 text-xs font-body">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOUR PILLARS */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            {pillars.map(({ arabic, title, desc }) => (
              <div
                key={title}
                className="px-6 py-6 text-center group hover:bg-forest-50 transition-colors"
              >
                <p
                  className="font-arabic text-3xl text-forest-800/70 group-hover:text-forest-800 transition-colors mb-1"
                  dir="rtl"
                  lang="ar"
                >
                  {arabic}
                </p>
                <p className="font-display text-lg font-semibold text-forest-900 mb-1">
                  {title}
                </p>
                <p className="text-xs font-body text-gray-400 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Programmes
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            Six Pillars of Islamic{" "}
            <span className="font-semibold">Learning</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {programmes.map(({ n, title, desc, detail }, i) => (
              <div
                key={title}
                className={`rounded-2xl p-8 border transition-all duration-200 hover:shadow-md ${
                  i === 0
                    ? "bg-forest-900 border-forest-700"
                    : "bg-white border-gray-100 hover:border-forest-200"
                }`}
              >
                <span
                  className={`text-[10px] font-body tracking-[0.2em] uppercase font-semibold mb-3 block ${i === 0 ? "text-gold-500" : "text-gold-600"}`}
                >
                  {n}
                </span>
                <h3
                  className={`font-display text-2xl font-semibold mb-3 ${i === 0 ? "text-white" : "text-forest-900"}`}
                >
                  {title}
                </h3>
                <p
                  className={`font-body text-sm leading-relaxed mb-4 ${i === 0 ? "text-gray-300" : "text-gray-600"}`}
                >
                  {desc}
                </p>
                <div
                  className={`border-t pt-4 ${i === 0 ? "border-white/10" : "border-gray-100"}`}
                >
                  <p
                    className={`font-body text-xs leading-relaxed ${i === 0 ? "text-gray-500" : "text-gray-400"}`}
                  >
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO */}
      <section className="py-10 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative h-72 rounded-3xl overflow-hidden">
            <Image
              src="/images/islamic.jpg"
              alt="Islamic Education at LBM"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-linear-to-r from-forest-950/80 via-forest-950/40 to-transparent" />
            <div className="absolute left-10 top-1/2 -translate-y-1/2 max-w-sm">
              <p className="font-display text-2xl text-white font-light leading-snug">
                Growing in{" "}
                <span className="text-gold-400 font-semibold">faith</span> and
                knowledge — together
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* IDENTITY STATEMENT */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-10 bg-gold-500/50" />
            <span className="text-gold-600 text-[10px] font-body tracking-[0.25em] uppercase">
              Surah Fatir — Quran 35:28
            </span>
            <div className="h-px w-10 bg-gold-500/50" />
          </div>
          <p
            className="font-arabic text-3xl md:text-4xl text-forest-800 leading-relaxed mb-5"
            dir="rtl"
            lang="ar"
          >
            إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ
          </p>
          <p className="text-gray-500 font-body text-base italic mb-2">
            &ldquo;Indeed, it is only those with knowledge among His servants
            who truly fear Allah.&rdquo;
          </p>
          <p className="text-gray-400 font-body text-xs mb-10">
            Surah Fatir, Quran 35:28
          </p>
          <p className="text-gray-600 font-body text-base leading-relaxed max-w-2xl mx-auto">
            This verse is the compass of LBM. True education is not complete
            without the fear and love of Allah. Our students graduate not only
            with CBSE certificates — but with a relationship with their Creator,
            their Book and their purpose.
          </p>
        </div>
      </section>

      {/* HADITH */}
      <section className="py-16 bg-forest-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold-500/40" />
            <span className="text-gold-500 text-[10px] font-body tracking-[0.25em] uppercase">
              Sahih Muslim — 2699
            </span>
            <div className="h-px w-10 bg-gold-500/40" />
          </div>
          <p
            className="font-arabic text-2xl md:text-3xl text-gold-300 leading-relaxed mb-4"
            dir="rtl"
            lang="ar"
          >
            مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ
            طَرِيقًا إِلَى الْجَنَّةِ
          </p>
          <p className="text-gray-300 font-body text-base italic leading-relaxed mb-2">
            &ldquo;Whoever travels a path seeking knowledge, Allah will make
            easy for him a path to Paradise.&rdquo;
          </p>
          <p className="text-gray-600 font-body text-xs">
            Narrated by Abu Hurayrah — Sahih Muslim, Hadith 2699
          </p>
        </div>
      </section>
    </>
  );
}
