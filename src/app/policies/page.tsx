import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Policies | LBM CBSE School for Girls",
  description:
    "Policies at LBM CBSE School for Girls — inclusion, privacy, student conduct, admissions and more. An Islamic school open to all.",
};

const sections = [
  {
    id: "inclusion",
    tag: "Inclusion",
    title: "Open to All — Our Inclusion Policy",
    content: [
      {
        heading: "LBM is an Islamic school. It is also open to all.",
        body: "Latheefa Beevi Memorial CBSE School for Girls was founded on Islamic values and operates with an Islamic identity. At the same time, we welcome students from all faith backgrounds. We believe education is a right for every child, and we are committed to providing a safe, respectful, and academically excellent environment for every student in our care.",
      },
      {
        heading: "For non-Muslim students",
        body: "Non-Muslim students are fully welcome at LBM. While our curriculum includes Quranic recitation and Islamic Studies for Muslim students, these classes are not mandatory for students of other faiths. Non-Muslim students are not required to participate in religious worship, prayer, or any act of Islamic observance. We respect the religious freedom of every family.",
      },
      {
        heading: "Respect is mutual",
        body: "Our school operates in an Islamic environment, which includes daily schedules that respect prayer times and a culture of 'Adab' (respect and good conduct). All students, regardless of faith, are expected to respect the school's environment—just as the school fully respects theirs. We do not discriminate on the basis of religion, and we do not pressure any student toward any specific belief.",
      },
      {
        heading: "A shared commitment to character",
        body: "What unites every student at LBM is a commitment to honesty, respect, hard work, and good character. These are universal values shared across all faiths and communities, forming the common ground on which every student at LBM grows.",
      },
    ],
  },
  {
    id: "privacy",
    tag: "Privacy",
    title: "Privacy Policy",
    content: [
      {
        heading: "Information Collection",
        body: "When you contact us through this website via phone, email, or our enquiry form, we collect the name, phone number, and email address you provide. This information is used solely to respond to your specific enquiry.",
      },
      {
        heading: "Data Usage & Third Parties",
        body: "We do not use your personal information for marketing purposes, nor do we share it with any third party. This website uses Google Maps to display our location and provides links to our official YouTube channel (Al Hafiz Sahad Media); these services are governed by Google's privacy policies.",
      },
      {
        heading: "Student Records",
        body: "All student academic records and personal data are maintained securely by the school administration and are accessible only to authorized staff and the parents or guardians of the student concerned.",
      },
      {
        heading: "Cookies",
        body: "This website does not use tracking or advertising cookies. We prioritize a clean, private browsing experience for our visitors.",
      },
      {
        heading: "Your Rights",
        body: "You may contact us at any time to request access to, correction of, or deletion of personal information you have shared with us. Contact: lbmcbseschool@gmail.com.",
      },
    ],
  },
  {
    id: "student-conduct",
    tag: "Student Conduct",
    title: "Student Conduct Policy",
    content: [
      {
        heading: "Expected conduct",
        body: "All students at LBM are expected to conduct themselves with honesty, respect for teachers and fellow students, and responsibility for their own learning. Disruptive, dishonest or disrespectful behaviour is taken seriously.",
      },
      {
        heading: "Zero tolerance for bullying",
        body: "LBM has a strict zero-tolerance policy toward bullying in any form — physical, verbal or social. Any incident of bullying will be addressed promptly and firmly, with the wellbeing of all students as the first priority.",
      },
      {
        heading: "Use of devices",
        body: "Mobile phones and personal electronic devices are not permitted during school hours unless specifically authorised by a teacher for an academic purpose. The school is not responsible for personal devices brought onto school premises.",
      },
      {
        heading: "Dress code",
        body: "All students are required to wear the school uniform in accordance with the LBM dress code. The dress code reflects the school's Islamic values and applies to all students. Details are provided at the time of admission.",
      },
      {
        heading: "Academic honesty",
        body: "Copying, cheating in assessments or submitting work that is not one's own is a serious offence. LBM upholds the highest standards of academic integrity in line with CBSE guidelines.",
      },
    ],
  },
  {
    id: "attendance",
    tag: "Attendance",
    title: "Attendance Policy",
    content: [
      {
        heading: "Minimum attendance requirement",
        body: "CBSE regulations require a minimum of 75% attendance for a student to be eligible to sit board examinations. LBM strongly encourages all students to maintain attendance above this threshold throughout the academic year.",
      },
      {
        heading: "Leave of absence",
        body: "Parents or guardians must notify the school in advance of any planned absence. In the case of illness, a written note from the parent or guardian is required upon the student's return.",
      },
      {
        heading: "Punctuality",
        body: "Students are expected to arrive before the school bell. Repeated late arrivals will be noted and parents will be informed. Punctuality is considered part of a student's conduct record.",
      },
    ],
  },
  {
    id: "fees-policy",
    tag: "Fees",
    title: "Fees & Financial Policy",
    content: [
      {
        heading: "Transparent fee structure",
        body: "The full fee structure is shared with families at the time of admission enquiry. There are no hidden charges. Any additional fees — such as for specific activities or CBSE board examinations — are communicated clearly and in advance.",
      },
      {
        heading: "Payment",
        body: "Fee payment schedules (monthly or termly) are confirmed at the time of admission. The school requests that fees be paid on time to ensure uninterrupted school operations.",
      },
      {
        heading: "Concessions",
        body: "Fee concessions are available for families with genuine financial need and for academically meritorious students. All concession requests are handled in confidence by the school administration. Please contact the office directly.",
      },
      {
        heading: "Non-payment",
        body: "The school takes a compassionate approach to fee difficulties. Parents are requested to communicate any hardship to the administration in advance rather than allowing arrears to accumulate.",
      },
      {
        heading: "Refund policy",
        body: "Fees paid are non-refundable except in circumstances as defined by school policy, which will be communicated at the time of admission.",
      },
    ],
  },
  {
    id: "safeguarding",
    tag: "Safeguarding",
    title: "Child Safety & Safeguarding",
    content: [
      {
        heading: "The safety of every child is our first responsibility",
        body: "LBM is committed to the safety, wellbeing and dignity of every student. All staff are expected to maintain professional boundaries with students at all times and to act in the best interests of the children in their care.",
      },
      {
        heading: "Reporting concerns",
        body: "Any concern about the safety or welfare of a student — whether raised by a student, parent or staff member — will be taken seriously and acted upon promptly. Parents and students are encouraged to report concerns to the school principal or administration without fear.",
      },
      {
        heading: "Safe environment",
        body: "LBM is an exclusively girls' school. Access to school premises is managed and monitored. Visitors must report to the office and receive authorisation before entering the school building or grounds.",
      },
      {
        heading: "Anti-harassment",
        body: "Any form of harassment — by students, staff or external parties — is strictly prohibited. The school will act decisively in any such case in accordance with applicable law and CBSE regulations.",
      },
    ],
  },
  {
    id: "grievance",
    tag: "Grievance",
    title: "Grievance & Feedback",
    content: [
      {
        heading: "We listen",
        body: "LBM welcomes feedback from parents, guardians and students. If you have a concern about any aspect of your child's experience at the school, we encourage you to raise it directly with the class teacher in the first instance, and then with the principal if unresolved.",
      },
      {
        heading: "Formal grievance",
        body: "For formal grievances, parents may submit a written complaint to the school office addressed to the Principal. All formal grievances will be acknowledged within five working days and addressed in a fair and timely manner.",
      },
      {
        heading: "Contact",
        body: "Email: lbmcbseschool@gmail.com | Phone: +91 95625 96666 or +91 98951 22818",
      },
    ],
  },
];
export default function PoliciesPage() {
  return (
    <>
      {/* HERO  */}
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
            <span className="text-gray-400">Our Policies</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Our{" "}
                <span className="text-gold-400 font-semibold">Policies</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg">
                LBM is an Islamic school with an open door. Our policies reflect
                our commitment to every student — regardless of background — and
                to the trust every family places in us.
              </p>
            </div>

            <div className="bg-white/5 border border-white/8 rounded-2xl p-7 hover:border-gold-500/15 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold-500/40" />
                <span className="text-gold-500 text-[10px] font-body tracking-[0.25em] uppercase">
                  Surah Al-Hujurat — Quran 49:13
                </span>
              </div>
              <p
                className="font-arabic text-4xl md:text-5xl text-gold-300 leading-loose mb-4"
                dir="rtl"
                lang="ar"
              >
                يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ
                وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا
              </p>
              <p className="text-gray-300 font-body text-sm italic leading-relaxed mb-1">
                &ldquo;O mankind, We created you from male and female and made
                you peoples and tribes that you may know one another.&rdquo;
              </p>
              <p className="text-gray-600 text-xs font-body">
                Surah Al-Hujurat, Quran 49:13
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-14 pt-8 border-t border-white/8">
            {[
              { value: "Open", label: "To All" },
              { value: "Safe", label: "Environment" },
              { value: "Respectful", label: "Of All" },
              { value: "Transparent", label: "Policies" },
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

      {/* JUMP LINKS */}
      <section className="py-8  border-b border-gray-100 sticky top-[calc(var(--navbar-h,64px))] z-30 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-2">
            {sections.map(({ id, tag }) => (
              <a
                key={id}
                href={`#${id}`}
                className="px-4 py-1.5 rounded-full border border-gray-200 text-xs font-body font-medium text-gray-600 hover:border-forest-400 hover:text-forest-800 hover:bg-forest-50 transition-all"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* POLICY SECTIONS */}
      <div className="max-w-4xl mx-auto px-6">
        {sections.map(({ id, tag, title, content }, si) => (
          <section
            key={id}
            id={id}
            className={`py-16 ${si !== sections.length - 1 ? "border-b border-gray-100" : ""}`}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-gold-500" />
              <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                {tag}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-light text-forest-900 mb-10 leading-tight">
              {title}
            </h2>

            <div className="space-y-7">
              {content.map(({ heading, body }) => (
                <div
                  key={heading}
                  className={`pl-5 border-l-2 ${si === 0 ? "border-gold-500" : "border-forest-200"}`}
                >
                  <h3 className="font-display text-xl font-semibold text-forest-900 mb-2">
                    {heading}
                  </h3>
                  <p className="font-body text-base text-gray-600 leading-relaxed">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* CONTACT STRIP */}
      <section className="py-16 bg-forest-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "url('/patterns/star.svg')",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-3xl font-light text-white mb-3">
                Questions about our{" "}
                <span className="text-gold-400 font-semibold">policies?</span>
              </h3>
              <p className="text-gray-400 font-body text-sm leading-relaxed">
                We are happy to clarify anything on this page. Reach out to the
                school administration directly.
              </p>
            </div>
            <div className="space-y-3">
              <a
                href="tel:+919562596666"
                className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 hover:border-gold-500/30 rounded-xl transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-forest-800 flex items-center justify-center shrink-0">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-gold-400"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.63A2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.29 6.29l1.28-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wide">
                    Phone
                  </p>
                  <p className="text-white font-body text-sm group-hover:text-gold-400 transition-colors">
                    +91 95625 96666
                  </p>
                </div>
              </a>
              <a
                href="mailto:lbmcbseschool@gmail.com"
                className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 hover:border-gold-500/30 rounded-xl transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-forest-800 flex items-center justify-center shrink-0">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-gold-400"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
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
      </section>
    </>
  );
}
