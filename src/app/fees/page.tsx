import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Fees | LBM CBSE School for Girls",
  description:
    "Fee structure at LBM CBSE School for Girls — transparent, fair and accessible.",
};

const notes = [
  "Fees are reviewed and communicated at the start of each academic year.",
  "Fee concessions are available for meritorious students and families with genuine financial need — speak with the office in confidence.",
  "Transport fees are separate and depend on route distance from the school.",
  "CBSE board examination fees are payable directly as per board notification for Class X.",
  "The full and current fee schedule is provided at the time of admission enquiry.",
  "Fees once paid are non-refundable except in circumstances as per school policy.",
];

const includes = [
  {
    title: "Quality Education",
    desc: "CBSE curriculum taught by qualified, dedicated subject teachers across all classes.",
  },
  {
    title: "Islamic Education",
    desc: "Quran, Tajweed, Arabic and Islamic Studies — included as core school subjects.",
  },
  {
    title: "Smart Classrooms",
    desc: "Digital learning infrastructure across classrooms for interactive lessons.",
  },
  {
    title: "Lab Access",
    desc: "Science and computer laboratory access for all applicable classes.",
  },
  {
    title: "Library Use",
    desc: "Full access to the school library, reference books and Islamic literature.",
  },
  {
    title: "Co-curricular",
    desc: "School events, Islamic programmes, sports day, literary competitions and more.",
  },
];

const faqs = [
  {
    q: "Are fees paid monthly or termly?",
    a: "Fee payment schedules — monthly or termly — are confirmed at the time of admission. Please contact the school office for current payment cycles.",
  },
  {
    q: "Is a fee concession available?",
    a: "Yes. The school offers concessions for academically strong students and families with financial difficulties. All requests are handled with full confidentiality.",
  },
  {
    q: "What happens if a fee is delayed?",
    a: "Parents are requested to inform the school in advance of any difficulty. The school takes a compassionate approach and works with families on a case-by-case basis.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No. All applicable fees are disclosed at the time of admission. Any additional charges (such as for specific activities or board exams) are communicated transparently in advance.",
  },
  {
    q: "Is transport included in fees?",
    a: "Transport is a separate service with its own fee structure based on route distance. Contact the office for your area&apos;s transport availability and charges.",
  },
];

export default function FeesPage() {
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
            <span className="text-gray-400">Fees</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Fee{" "}
                <span className="text-gold-400 font-semibold">Structure</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg">
                We believe quality education should be accessible. Our fees are
                set with the community in mind — fair, transparent and with
                concession options for those who need them.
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
              { value: "Fair", label: "Pricing" },
              { value: "Concessions", label: "Available" },
              { value: "Transparent", label: "Policy" },
              { value: "Contact", label: "For Details" },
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
      {/* WHAT&apos;S INCLUDED */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              What You Get
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            What Fees <span className="font-semibold">Include</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {includes.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-cream border border-gray-100 rounded-2xl p-6 hover:border-forest-200 hover:shadow-sm transition-all duration-200"
              >
                <div className="w-1.5 h-6 bg-gold-500 rounded-full mb-4" />
                <h3 className="font-display text-lg font-semibold text-forest-900 mb-2">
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

      {/* FEE TABLES */}
      <section className="py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Fee Structure
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-4">
            Fees by <span className="font-semibold">Class Stage</span>
          </h2>
          <p className="text-gray-500 font-body text-base mb-12 max-w-2xl leading-relaxed">
            Our fee structure is shared directly during the admissions enquiry —
            tailored to your child&apos;s class and any applicable concessions.
            Contact us to get the full picture.
          </p>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            {[
              {
                stage: "Pre-Primary",
                classes: "LKG & UKG",
                note: "Admission fee + monthly tuition + annual charges",
              },
              {
                stage: "Primary",
                classes: "Class I – V",
                note: "Admission fee + monthly tuition + annual charges",
              },
              {
                stage: "Middle",
                classes: "Class VI – VIII",
                note: "Admission fee + monthly tuition + annual charges + lab fee",
              },
              {
                stage: "Secondary",
                classes: "Class IX – X",
                note: "Admission fee + monthly tuition + annual charges + CBSE board fee",
              },
            ].map(({ stage, classes, note }, i) => (
              <div
                key={stage}
                className={`rounded-2xl p-7 border flex items-start justify-between gap-4 ${
                  i === 3
                    ? "bg-forest-900 border-forest-700"
                    : "bg-white border-gray-100"
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-body tracking-[0.2em] uppercase font-semibold mb-1 ${i === 3 ? "text-gold-500" : "text-gold-600"}`}
                  >
                    {stage}
                  </p>
                  <p
                    className={`font-display text-2xl font-semibold mb-2 ${i === 3 ? "text-white" : "text-forest-900"}`}
                  >
                    {classes}
                  </p>
                  <p
                    className={`text-xs font-body leading-relaxed ${i === 3 ? "text-gray-400" : "text-gray-400"}`}
                  >
                    {note}
                  </p>
                </div>
                <a
                  href="tel:+919562596666"
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-body font-semibold transition-colors ${
                    i === 3
                      ? "bg-gold-500/20 text-gold-400 hover:bg-gold-500/30"
                      : "bg-forest-50 text-forest-700 hover:bg-forest-100"
                  }`}
                >
                  Enquire
                </a>
              </div>
            ))}
          </div>

          <div className="bg-forest-900 border border-forest-700 rounded-2xl p-7">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-gold-400 text-lg font-display font-bold">
                  i
                </span>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-white mb-2">
                  Why we share fees directly
                </p>
                <p className="text-gray-400 font-body text-sm leading-relaxed mb-4">
                  Fee structures can change each academic year and concessions
                  are determined individually. Rather than publish figures that
                  may mislead, we prefer a direct conversation — so every family
                  gets accurate, current information and any applicable relief.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="tel:+919562596666"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold-500 hover:bg-gold-400 text-forest-950 font-body font-bold text-xs rounded-full transition-colors"
                  >
                    Call Now
                  </a>
                  <a
                    href="mailto:lbmcbseschool@gmail.com"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 hover:border-white/40 text-gray-300 hover:text-white font-body text-xs rounded-full transition-colors"
                  >
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NOTES */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-7">
            <h3 className="font-display text-xl font-semibold text-amber-900 mb-5">
              Fee Policy Notes
            </h3>
            <ul className="space-y-2.5">
              {notes.map((n) => (
                <li key={n} className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                  <span className="text-amber-800 font-body text-sm leading-relaxed">
                    {n}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Common Questions
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-10">
            Fee <span className="font-semibold">FAQs</span>
          </h2>
          <div className="space-y-3">
            {faqs.map(({ q, a }) => (
              <details
                key={q}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none hover:bg-forest-50 transition-colors">
                  <span className="font-body font-semibold text-forest-900 text-sm">
                    {q}
                  </span>
                  <ChevronRight
                    size={16}
                    className="text-gray-400 shrink-0 group-open:rotate-90 transition-transform duration-200"
                  />
                </summary>
                <div className="px-6 pb-5">
                  <p
                    className="font-body text-sm text-gray-500 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: a }}
                  />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-16 bg-forest-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="font-display text-3xl font-light text-white mb-3">
            Need exact{" "}
            <span className="text-gold-400 font-semibold">fee details?</span>
          </h3>
          <p className="text-gray-400 font-body text-sm mb-8">
            Contact the office — we&apos;ll walk you through everything clearly.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="tel:+919562596666"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 hover:bg-gold-400 text-forest-950 font-body text-sm font-bold rounded-full transition-colors"
            >
              <Phone size={14} /> +91 95625 96666
            </a>
            <a
              href="mailto:lbmcbseschool@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 hover:border-white/40 text-gray-300 hover:text-white font-body text-sm rounded-full transition-colors"
            >
              <Mail size={14} /> lbmcbseschool@gmail.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
