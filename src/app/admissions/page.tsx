import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Phone,
  Mail,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Admissions | LBM CBSE School for Girls",
  description:
    "Apply to LBM CBSE School for Girls — admissions process, eligibility, documents and contact.",
};

const steps = [
  {
    n: "01",
    title: "Enquiry",
    desc: "Call or email the admissions office to confirm seat availability for the required class. Our team will guide you through the process from the first conversation.",
    detail:
      "You can visit the school in person or contact us by phone or email.",
  },
  {
    n: "02",
    title: "Application Form",
    desc: "Collect the admission form from the school office. Fill it completely and accurately, attach a recent passport-size photograph of the student.",
    detail: "Forms are available at the office during working hours.",
  },
  {
    n: "03",
    title: "Document Submission",
    desc: "Submit the completed form along with the required documents. The admissions team will verify and provide an acknowledgment.",
    detail:
      "All documents are kept confidential and used only for school records.",
  },
  {
    n: "04",
    title: "Student Interaction",
    desc: "For Class I and above, a brief and friendly oral or written interaction is conducted — not an exam, but a way to understand the child's current level and ensure she is placed appropriately.",
    detail: "Parents are welcome to be present during the interaction.",
  },
  {
    n: "05",
    title: "Seat Confirmation",
    desc: "Upon selection, fee payment confirms the seat. The school issues an admission letter with class allocation and reporting details.",
    detail: "Seats are confirmed only upon fee payment.",
  },
  {
    n: "06",
    title: "Orientation",
    desc: "Before the academic year begins, new students and their parents attend a brief orientation — covering school expectations, timetable, uniform and Islamic culture of the school.",
    detail: "A warm welcome into the LBM family.",
  },
];

const documents = [
  "Birth Certificate (original + copy)",
  "Aadhaar Card of student and parents/guardian",
  "Transfer Certificate (TC) from previous school — for Class I and above",
  "Previous academic year Report Card or Progress Report",
  "4 recent passport-size photographs of the student",
  "Address proof (any government-issued document)",
];

const eligibility = [
  { cls: "LKG", age: "3 years and above" },
  { cls: "UKG", age: "4 years and above" },
  { cls: "Class I", age: "5 years and above" },
  { cls: "Class II–X", age: "Age appropriate — Transfer Certificate required" },
];

const whyJoin = [
  {
    title: "CBSE Curriculum",
    desc: "Nationally recognised board, strong academic foundation from the very first year.",
  },
  {
    title: "Islamic Environment",
    desc: "A school where your daughter can be fully herself — her faith celebrated, not sidelined.",
  },
  {
    title: "Girls-Only Space",
    desc: "Safe, nurturing and exclusively for girls — the ideal environment for focused growth.",
  },
  {
    title: "Quran & Academics",
    desc: "Both together. She will not have to choose between her deen and her education.",
  },
  {
    title: "Qualified Teachers",
    desc: "Subject specialists who know every student by name and genuinely invest in her progress.",
  },
  {
    title: "Community of Families",
    desc: "Joining LBM means joining a community — families, teachers and students who share your values.",
  },
];

const faqs = [
  {
    q: "Is LBM affiliated with CBSE?",
    a: "Yes. LBM CBSE School for Girls is affiliated with the Central Board of Secondary Education (CBSE), New Delhi.",
  },
  {
    q: "Is this school only for Muslim students?",
    a: "No. While LBM is an Islamic school with core values, admissions are open to all. The curriculum is tailored so that Islamic and Quran studies are for Muslim students, while all students benefit from our shared moral and ethical environment.",
  },
  {
    q: "Is transport available?",
    a: "Yes. School bus routes are available covering surrounding areas. Contact the office for specific route details and transport fees.",
  },
  {
    q: "What is the medium of instruction?",
    a: "English is the primary medium of instruction, following CBSE guidelines. Malayalam, Hindi and Arabic are taught as separate subjects.",
  },
  {
    q: "Can my daughter pursue Hifz alongside studies?",
    a: "Yes. LBM offers after-school Hifz support for students who wish to memorise the Quran alongside their CBSE curriculum.",
  },
  {
    q: "Are fee concessions available?",
    a: "Yes. The school offers concessions for meritorious students and families with genuine financial need. Please speak with the admissions office in confidence.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      {/* HERO */}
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
            <span className="text-gray-400">Admissions</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Begin Your
                <br />
                Daughter&apos;s{" "}
                <span className="text-gold-400 font-semibold">Journey</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg mb-8">
                We welcome families who seek a school where CBSE academic
                excellence and Islamic identity walk hand in hand. Admissions
                open for LKG through Class 10.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:+919562596666"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 hover:bg-gold-400 text-forest-950 font-body font-bold text-sm rounded-full transition-colors"
                >
                  <Phone size={14} /> Call to Enquire
                </a>
                <a
                  href="mailto:lbmcbseschool@gmail.com"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/25 text-white hover:border-white/50 font-body text-sm rounded-full transition-colors"
                >
                  <Mail size={14} /> Email Us
                </a>
              </div>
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
              { value: "LKG–10", label: "All Classes" },
              { value: "Open", label: "Admissions" },
              { value: "Girls", label: "Only" },
              { value: "CBSE", label: "Affiliated" },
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
      {/* WHY JOIN */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Why LBM
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            Why Families Choose <span className="font-semibold">LBM</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {whyJoin.map(({ title, desc }, i) => (
              <div
                key={title}
                className={`p-6 rounded-2xl border transition-all duration-200 hover:shadow-md ${
                  i === 0
                    ? "bg-forest-900 border-forest-700"
                    : "bg-cream border-gray-100 hover:border-forest-200"
                }`}
              >
                <div className={`flex items-center gap-2 mb-3`}>
                  <CheckCircle2
                    size={16}
                    className={i === 0 ? "text-gold-400" : "text-forest-600"}
                  />
                  <h3
                    className={`font-display text-lg font-semibold ${i === 0 ? "text-white" : "text-forest-900"}`}
                  >
                    {title}
                  </h3>
                </div>
                <p
                  className={`text-sm font-body leading-relaxed ${i === 0 ? "text-gray-400" : "text-gray-500"}`}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Process
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            How Admissions <span className="font-semibold">Work</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map(({ n, title, desc, detail }) => (
              <div
                key={n}
                className="bg-white rounded-2xl border border-gray-100 p-7 hover:border-forest-200 hover:shadow-sm transition-all duration-200 group"
              >
                <p className="font-display text-5xl font-bold text-forest-100 group-hover:text-forest-200 transition-colors mb-4 leading-none">
                  {n}
                </p>
                <h3 className="font-display text-xl font-semibold text-forest-900 mb-2">
                  {title}
                </h3>
                <p className="text-sm font-body text-gray-500 leading-relaxed mb-3">
                  {desc}
                </p>
                <div className="border-t border-gray-100 pt-3">
                  <p className="text-xs font-body text-gray-400 leading-relaxed">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ELIGIBILITY + DOCS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-gold-500" />
              <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                Eligibility
              </span>
            </div>
            <h3 className="font-display text-3xl font-light text-forest-900 mb-6">
              Age Criteria
            </h3>
            <div className="bg-cream rounded-2xl border border-gray-100 overflow-hidden">
              {eligibility.map(({ cls, age }, i) => (
                <div
                  key={cls}
                  className={`flex items-center justify-between px-6 py-4 ${i !== eligibility.length - 1 ? "border-b border-gray-100" : ""}`}
                >
                  <span className="font-display text-lg font-semibold text-forest-900">
                    {cls}
                  </span>
                  <span className="font-body text-sm text-gray-500 text-right max-w-[60%]">
                    {age}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs font-body text-gray-400 mt-3 leading-relaxed">
              Age is calculated as of 1st June of the year of admission, as per
              CBSE guidelines.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-gold-500" />
              <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                Documents
              </span>
            </div>
            <h3 className="font-display text-3xl font-light text-forest-900 mb-6">
              Required Documents
            </h3>
            <div className="bg-forest-900 rounded-2xl border border-forest-700 p-7">
              <ul className="space-y-3">
                {documents.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                    <span className="text-gray-300 font-body text-sm leading-relaxed">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-5 border-t border-forest-700">
                <p className="text-gray-500 text-xs font-body leading-relaxed">
                  Additional documents may be requested in specific
                  circumstances. Contact the admissions office for guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE + QUOTE */}
      <section className="py-0 bg-white">
        <div className="max-w-6xl mx-auto px-6 pb-20">
          <div className="relative h-72 rounded-3xl overflow-hidden">
            <Image
              src="/images/students.jpeg"
              alt="LBM Students"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-linear-to-r from-forest-950/80 via-forest-950/40 to-transparent" />
            <div className="absolute left-10 top-1/2 -translate-y-1/2 max-w-sm">
              <p className="font-display text-2xl text-white font-light leading-snug mb-2">
                Every seat at LBM is a{" "}
                <span className="text-gold-400 font-semibold">commitment</span>{" "}
                — to your daughter and to her future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Common Questions
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-12">
            Frequently Asked <span className="font-semibold">Questions</span>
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
                  <p className="font-body text-sm text-gray-500 leading-relaxed">
                    {a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-20 bg-forest-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl font-light text-white mb-4">
            Ready to <span className="text-gold-400 font-semibold">Apply?</span>
          </h2>
          <p className="text-gray-400 font-body text-base mb-10 leading-relaxed">
            Contact our admissions office — we are happy to answer every
            question and walk you through the process personally.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto">
            <a
              href="tel:+919562596666"
              className="flex flex-col items-center gap-2 p-5 bg-white/5 border border-white/10 hover:border-gold-500/30 rounded-2xl transition-colors group"
            >
              <Phone size={18} className="text-gold-400" />
              <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                Primary
              </p>
              <p className="font-body font-semibold text-white text-sm group-hover:text-gold-400 transition-colors">
                +91 95625 96666
              </p>
            </a>
            <a
              href="tel:+919895122818"
              className="flex flex-col items-center gap-2 p-5 bg-white/5 border border-white/10 hover:border-gold-500/30 rounded-2xl transition-colors group"
            >
              <Phone size={18} className="text-gold-400" />
              <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                Secondary
              </p>
              <p className="font-body font-semibold text-white text-sm group-hover:text-gold-400 transition-colors">
                +91 98951 22818
              </p>
            </a>
          </div>
          <a
            href="mailto:lbmcbseschool@gmail.com"
            className="inline-flex items-center gap-2 mt-4 px-7 py-3 border border-white/20 hover:border-gold-500/40 text-gray-300 hover:text-white font-body text-sm rounded-full transition-colors"
          >
            <Mail size={14} /> lbmcbseschool@gmail.com
          </a>
        </div>
      </section>
    </>
  );
}
