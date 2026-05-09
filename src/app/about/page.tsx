import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | LBM CBSE School for Girls",
  description:
    "Learn about Latheefa Beevi Memorial CBSE School for Girls — our story, mission, values and the vision that drives us.",
};

const values = [
  {
    arabic: "الْعِلْمُ",
    arabicMeaning: "Knowledge",
    title: "Academic Excellence",
    desc: "We uphold rigorous CBSE standards with dedicated faculty, structured learning and an environment where every student is challenged to reach her potential.",
  },
  {
    arabic: "الْإِيمَانُ",
    arabicMeaning: "Faith",
    title: "Islamic Identity",
    desc: "A girl who knows her deen knows herself. Quran, Tajweed, Seerah and daily Islamic practice are the foundation on which everything else is built.",
  },
  {
    arabic: "الْأَخْلَاقُ",
    arabicMeaning: "Character",
    title: "Moral Character",
    desc: "Academic certificates open doors. Character determines what you do when you walk through them. We invest deeply in adab, empathy and leadership.",
  },
];

const milestones = [
  {
    year: "Founded",
    text: "Established in memory of Latheefa Beevi, with a vision to give girls in Ayathil access to quality CBSE education rooted in Islamic values.",
  },
  {
    year: "Growth",
    text: "Expanded classes from pre-primary through secondary, building a full LKG to Class 10 journey under one roof.",
  },
  {
    year: "Today",
    text: "A trusted institution in Kollam district — known for academic results, Hifz graduates, and students who carry both knowledge and character.",
  },
];

const stats = [
  { value: "LKG-10", label: "Classes" },
  { value: "CBSE", label: "Affiliation" },
  { value: "Girls", label: "Only School" },
  { value: "Kollam", label: "District" },
];

const achievements = [
  {
    title: "Former DGP Guest Lecture",
    desc: "Former Director General of Police Alexander Jacob addressed LBM students on leadership and public service.",
    tag: "Event",
  },
  {
    title: "Student Exhibitions",
    desc: "Annual exhibitions showcase creative and academic projects to parents, faculty and guests.",
    tag: "Academic",
  },
  {
    title: "Hifz Graduates",
    desc: "Students successfully completing Hifz alongside CBSE studies — a testament to the school's dual-track support.",
    tag: "Islamic",
  },
  {
    title: "CBSE Board Results",
    desc: "Consistent Class X board results reflecting quality of teaching and the school's academic preparation.",
    tag: "Academic",
  },
  {
    title: "Islamic Quiz Competitions",
    desc: "Students represent LBM with pride in inter-school Islamic knowledge competitions.",
    tag: "Islamic",
  },
  {
    title: "Community Trust",
    desc: "Built over years of service to Ayathil — families choose LBM generation after generation.",
    tag: "Community",
  },
];

export default function AboutPage() {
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
            <span className="text-gray-400">About Us</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                About{" "}
                <span className="text-gold-400 font-semibold">LBM School</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg">
                A school born from love, built on faith, and dedicated to
                shaping the next generation of educated, grounded Muslim women.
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
            {stats.map(({ value, label }) => (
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

      {/* MISSION & VISION */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  Who We Are
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-light text-forest-900 leading-tight mb-6">
                A School Built on
                <br />
                <span className="font-semibold">Purpose & Prayer</span>
              </h2>
              <p className="text-gray-600 font-body text-base leading-relaxed mb-5">
                Latheefa Beevi Memorial CBSE School for Girls is more than an
                institution — it is a promise kept. Founded in cherished memory
                of Latheefa Beevi, the school stands as a living tribute where
                daughters of this community receive an education that honours
                both their intellect and their faith.
              </p>
              <p className="text-gray-600 font-body text-base leading-relaxed mb-8">
                Located on Hujjaj Palli Road, Ayathil, Kollam, we serve students
                from LKG through Class 10 with full CBSE affiliation — guided
                always by the light of Islam.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-forest-50 rounded-2xl border border-forest-100">
                  <p className="font-display text-xl font-semibold text-forest-900 mb-2">
                    Our Mission
                  </p>
                  <p className="text-xs font-body text-gray-500 leading-relaxed">
                    To provide girls with a world-class CBSE education deeply
                    rooted in Islamic values, producing confident, knowledgeable
                    and spiritually grounded young women.
                  </p>
                </div>
                <div className="p-5 bg-gold-500/5 rounded-2xl border border-gold-500/15">
                  <p className="font-display text-xl font-semibold text-forest-900 mb-2">
                    Our Vision
                  </p>
                  <p className="text-xs font-body text-gray-500 leading-relaxed">
                    A generation of Muslim women who lead their families and
                    communities with wisdom, faith, and the highest academic and
                    moral standards.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 relative">
              <div className="relative h-120 rounded-3xl overflow-hidden">
                <Image
                  src="/images/campus.jpeg"
                  alt="LBM School Building"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-forest-950/50 to-transparent" />
              </div>
              <div className="absolute -left-6 bottom-10 bg-white rounded-2xl shadow-xl p-5 max-w-50 border border-gray-100">
                <p
                  className="font-arabic text-xl text-forest-800 leading-loose mb-2"
                  dir="rtl"
                  lang="ar"
                >
                  وَقُل رَّبِّ زِدْنِي عِلْمًا
                </p>
                <p className="text-[10px] text-gray-500 font-body leading-relaxed">
                  &ldquo;My Lord, increase me in knowledge.&rdquo;
                  <span className="block text-gray-400 mt-0.5">
                    — Quran 20:114
                  </span>
                </p>
              </div>
              <div className="absolute -bottom-4 -right-4 w-28 h-28 rounded-2xl bg-gold-500/8 border border-gold-500/15 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  Our Story
                </span>
              </div>
              <h2 className="font-display text-4xl font-light text-forest-900 leading-tight mb-6">
                In Memory of
                <br />
                <span className="font-semibold">Latheefa Beevi</span>
              </h2>
              <p className="text-gray-600 font-body text-base leading-relaxed mb-5">
                This school carries a name with deep meaning. Latheefa Beevi was
                a woman whose memory inspired those who loved her to do
                something lasting — to invest in the futures of girls who might
                otherwise not have access to quality education that also
                honoured their faith.
              </p>
              <p className="text-gray-600 font-body text-base leading-relaxed mb-5">
                What began as a vision has grown into a fully affiliated CBSE
                institution serving girls from Kindergarten through Class 10.
                Every classroom, every lesson, every Quran recitation within
                these walls is a continuation of that original intention.
              </p>
              <p className="text-gray-600 font-body text-base leading-relaxed">
                We are located in Ayathil, a community we are proud to serve —
                and our students carry the school&apos;s name with honour.
              </p>
            </div>
            <div className="space-y-0">
              {milestones.map(({ year, text }, i) => (
                <div key={year} className="relative flex gap-5 pb-10 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-forest-900 border-2 border-gold-500/40 flex items-center justify-center shrink-0 z-10">
                      <div className="w-2 h-2 rounded-full bg-gold-400" />
                    </div>
                    {i < milestones.length - 1 && (
                      <div className="w-px flex-1 bg-forest-200 mt-2" />
                    )}
                  </div>
                  <div className="pt-2">
                    <p className="font-display text-sm font-semibold text-gold-600 mb-1 tracking-wide uppercase">
                      {year}
                    </p>
                    <p className="text-gray-600 font-body text-sm leading-relaxed">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-24 bg-forest-950 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full border border-gold-500/8 translate-x-1/3 -translate-y-1/2 pointer-events-none" />
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10 bg-gold-500/50" />
              <span className="text-gold-500 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                What We Stand For
              </span>
              <div className="h-px w-10 bg-gold-500/50" />
            </div>
            <h2 className="font-display text-4xl font-light text-white leading-tight">
              Our Three{" "}
              <span className="text-gold-400 font-semibold">Core Values</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map(({ arabic, arabicMeaning, title, desc }) => (
              <div
                key={title}
                className="bg-white/5 border border-white/8 hover:border-gold-500/25 rounded-2xl p-8 transition-all duration-300 group"
              >
                <div className="mb-6">
                  <p
                    className="font-arabic text-4xl text-gold-400/80 group-hover:text-gold-400 transition-colors mb-1 leading-loose"
                    dir="rtl"
                    lang="ar"
                  >
                    {arabic}
                  </p>
                  <p className="text-gold-600/70 text-[11px] font-body tracking-[0.2em] uppercase">
                    {arabicMeaning}
                  </p>
                </div>
                <div className="h-px bg-white/8 mb-6" />
                <h3 className="font-display text-2xl font-semibold text-white mb-3">
                  {title}
                </h3>
                <p className="text-gray-400 font-body text-sm leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPAL MESSAGE */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4">
              <div className="relative">
                <div className="relative h-105 rounded-3xl overflow-hidden">
                  <Image
                    src="/images/principal.jpg"
                    alt="School Principal"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-forest-950/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="font-display text-lg font-semibold text-white leading-tight">
                      School Principal
                    </p>
                    <p className="text-gold-400 text-xs font-body mt-0.5">
                      LBM CBSE School for Girls
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-xl bg-gold-500/10 border border-gold-500/20 -z-10" />
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  From the Principal
                </span>
              </div>
              <div className="relative">
                <div className="absolute -top-4 -left-2 text-forest-100 font-display text-8xl leading-none select-none">
                  &ldquo;
                </div>
                <blockquote className="relative z-10 font-display text-2xl md:text-3xl font-light text-forest-900 leading-relaxed mb-6 pl-6">
                  We do not merely want our students to pass exams. We want them
                  to understand why they are learning, who they are serving, and
                  how their knowledge can be a light for their families and this
                  ummah.
                </blockquote>
              </div>
              <p className="text-gray-600 font-body text-base leading-relaxed mb-6 pl-6">
                At LBM, our teachers are not just instructors — they are guides.
                Our classrooms are spaces where a child&apos;s relationship with
                Allah and with knowledge is nurtured simultaneously.
              </p>
              <div className="pl-6 flex items-center gap-4">
                <div className="h-px w-8 bg-gold-500/50" />
                <div>
                  <p className="font-display text-lg font-semibold text-forest-900">
                    Principal
                  </p>
                  <p className="text-xs font-body text-gray-400">
                    LBM CBSE School for Girls, Ayathil
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="py-16 bg-forest-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            {stats.map(({ value, label }) => (
              <div key={label} className="py-6 px-8 text-center">
                <p className="font-display text-3xl font-semibold text-gold-400">
                  {value}
                </p>
                <p className="text-[11px] font-body text-gray-400 mt-1 tracking-widest uppercase">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Recognition
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            Notable <span className="font-semibold">Moments</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {achievements.map(({ title, desc, tag }) => (
              <div
                key={title}
                className="bg-cream border border-gray-100 rounded-2xl p-6 hover:border-forest-200 hover:shadow-sm transition-all duration-200"
              >
                <span className="text-[10px] font-body tracking-[0.2em] uppercase font-semibold text-gold-600 mb-3 block">
                  {tag}
                </span>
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

      {/* TIMINGS + UNIFORM */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  School Hours
                </span>
              </div>
              <h2 className="font-display text-3xl font-light text-forest-900 mb-6">
                Timings & <span className="font-semibold">Schedule</span>
              </h2>
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                {[
                  { label: "School Hours", value: "8:30 AM – 3:30 PM" },
                  { label: "Office Hours", value: "8:00 AM – 4:00 PM" },
                  { label: "Working Days", value: "Monday – Saturday" },
                  {
                    label: "Friday",
                    value: "Short day — Jumu\u02bfah respected",
                  },
                  {
                    label: "School Holidays",
                    value: "As per Kerala govt & CBSE calendar",
                  },
                ].map(({ label, value }, i, arr) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between px-6 py-4 ${i !== arr.length - 1 ? "border-b border-gray-100" : ""}`}
                  >
                    <span className="font-body text-sm text-gray-500">
                      {label}
                    </span>
                    <span className="font-body text-sm font-semibold text-forest-900 text-right max-w-[55%]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  Dress Code
                </span>
              </div>
              <h2 className="font-display text-3xl font-light text-forest-900 mb-6">
                School <span className="font-semibold">Uniform</span>
              </h2>
              <div className="bg-forest-900 rounded-2xl border border-forest-700 p-6">
                <ul className="space-y-3">
                  {[
                    "Standardized school uniform designed for modesty and professional appearance",
                    "Age-appropriate dress guidelines for students across all grade levels",
                    "Uniform designs that reflect our school’s commitment to discipline and unity",
                    "Detailed uniform specifications and supplier info provided at admission",
                    "Expectation for all students to adhere to the school’s shared dress code",
                    "A collective school identity expressed through a respectful and neat look",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                      <span className="text-gray-300 font-body text-sm leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AFFILIATION */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-10 bg-gold-500/50" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Recognition
            </span>
            <div className="h-px w-10 bg-gold-500/50" />
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-6">
            Affiliated & <span className="font-semibold">Accredited</span>
          </h2>
          <p className="text-gray-600 font-body text-base leading-relaxed mb-10 max-w-2xl mx-auto">
            LBM CBSE School for Girls is affiliated with the Central Board of
            Secondary Education (CBSE), New Delhi. Our students sit CBSE board
            examinations from Class 10 onward.
          </p>
          <div className="inline-flex items-center gap-6 bg-cream border border-gray-200 rounded-2xl px-10 py-6">
            {[
              { n: "CBSE", l: "Affiliated" },
              { n: "Kerala", l: "State" },
              { n: "Kollam", l: "District" },
            ].map(({ n, l }, i, arr) => (
              <div key={l} className="flex items-center gap-6">
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-forest-900">
                    {n}
                  </p>
                  <p className="text-[10px] font-body text-gray-400 tracking-widest uppercase mt-0.5">
                    {l}
                  </p>
                </div>
                {i < arr.length - 1 && (
                  <div className="w-px h-10 bg-gray-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p
            className="font-arabic text-3xl text-forest-800 leading-loose mb-2"
            dir="rtl"
            lang="ar"
          >
            إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ
          </p>
          <p className="text-gray-400 text-xs font-body italic mb-10">
            &ldquo;Indeed, it is only those with knowledge among His servants
            who truly fear Allah.&rdquo; — Surah Fatir, Quran 35:28
          </p>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-4">
            Join the <span className="font-semibold">LBM Family</span>
          </h2>
          <p className="text-gray-500 font-body text-base leading-relaxed mb-8 max-w-xl mx-auto">
            Admissions are open for all classes. We welcome families who share
            our commitment to education, faith and excellence.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-forest-800 hover:bg-forest-700 text-white font-body font-semibold text-sm rounded-full transition-colors"
            >
              Apply for Admission <ArrowRight size={15} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-gray-300 hover:border-forest-400 text-gray-700 hover:text-forest-800 font-body text-sm rounded-full transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
