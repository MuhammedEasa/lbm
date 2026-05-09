import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | LBM CBSE School for Girls",
  description:
    "Get in touch with LBM CBSE School for Girls — phone, email, location and school hours.",
};

export default function ContactPage() {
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
            <span className="text-gray-400">Contact</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Contact <span className="text-gold-400 font-semibold">Us</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg">
                We&apos;re here to answer your questions — about admissions,
                school life, fees or anything else. Reach out and we will
                respond promptly.
              </p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-7 hover:border-gold-500/15 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-gold-500/40" />
                <span className="text-gold-500 text-[10px] font-body tracking-[0.25em] uppercase">
                  Sahih Muslim — Hadith 2699
                </span>
              </div>
              <p
                className="font-arabic text-3xl md:text-4xl text-gold-300 leading-loose mb-4"
                dir="rtl"
                lang="ar"
              >
                مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ
                لَهُ طَرِيقًا إِلَى الْجَنَّةِ
              </p>
              <p className="text-gray-300 font-body text-sm italic leading-relaxed mb-1">
                &ldquo;Whoever travels a path seeking knowledge, Allah will make
                easy for him a path to Paradise.&rdquo;
              </p>
              <p className="text-gray-600 text-xs font-body">
                Narrated by Abu Hurayrah — Sahih Muslim, Hadith 2699
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-14 pt-8 border-t border-white/8">
            {[
              { value: "2", label: "Phone Lines" },
              { value: "Mon–Sat", label: "Office Hours" },
              { value: "8 AM", label: "Opens" },
              { value: "Ayathil", label: "Kollam" },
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

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-gold-500" />
                <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
                  Get in Touch
                </span>
              </div>
              <h2 className="font-display text-4xl font-light text-forest-900 mb-10">
                We&apos;d love to{" "}
                <span className="font-semibold">hear from you</span>
              </h2>

              <div className="space-y-5">
                <div className="flex gap-4 p-5 bg-cream rounded-2xl border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-forest-700" />
                  </div>
                  <div>
                    <p className="text-xs font-body text-gray-400 uppercase tracking-wide mb-1">
                      Phone
                    </p>
                    <a
                      href="tel:+919562596666"
                      className="block font-body font-semibold text-forest-900 hover:text-forest-700 transition-colors"
                    >
                      +91 95625 96666
                    </a>
                    <a
                      href="tel:+919895122818"
                      className="block font-body font-semibold text-forest-900 hover:text-forest-700 transition-colors"
                    >
                      +91 98951 22818
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-5 bg-cream rounded-2xl border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-forest-700" />
                  </div>
                  <div>
                    <p className="text-xs font-body text-gray-400 uppercase tracking-wide mb-1">
                      Email
                    </p>
                    <a
                      href="mailto:lbmcbseschool@gmail.com"
                      className="font-body font-semibold text-forest-900 hover:text-forest-700 transition-colors"
                    >
                      lbmcbseschool@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 p-5 bg-cream rounded-2xl border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-forest-700" />
                  </div>
                  <div>
                    <p className="text-xs font-body text-gray-400 uppercase tracking-wide mb-1">
                      Address
                    </p>
                    <p className="font-body font-semibold text-forest-900 leading-relaxed">
                      Hujjaj Palli Road, Ayathil,
                      <br />
                      Kollam 691004, Kerala
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-5 bg-cream rounded-2xl border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-forest-700" />
                  </div>
                  <div>
                    <p className="text-xs font-body text-gray-400 uppercase tracking-wide mb-1">
                      School Hours
                    </p>
                    <p className="font-body font-semibold text-forest-900">
                      Monday – Saturday
                    </p>
                    <p className="font-body text-gray-500 text-sm">
                      8:30 AM – 3:30 PM
                    </p>
                    <p className="font-body text-gray-400 text-xs mt-0.5">
                      Office open from 8:00 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map embed + Ayah */}
            <div className="space-y-5">
              <div className="rounded-2xl overflow-hidden border border-gray-100 h-80">
                <div className="rounded-2xl overflow-hidden border border-gray-100 h-80">
                  <iframe
                    title="LBM CBSE School for Girls — Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3941.8244585650214!2d76.62841817477454!3d8.89590689105863!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05fd92d00c31f9%3A0x6eebb460a34a9c04!2sLBM%20CBSE%20SCHOOL%20FOR%20GIRLS!5e0!3m2!1sen!2sae!4v1777808300752!5m2!1sen!2sae"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div className="bg-forest-900 rounded-2xl p-6 border border-forest-700">
                <p
                  className="font-arabic text-2xl text-gold-400 leading-relaxed mb-3"
                  dir="rtl"
                  lang="ar"
                >
                  مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ
                  لَهُ طَرِيقًا إِلَى الْجَنَّةِ
                </p>
                <p className="text-gray-300 font-body text-sm italic leading-relaxed mb-1">
                  &ldquo;Whoever travels a path seeking knowledge, Allah will
                  make easy for him a path to Paradise.&rdquo;
                </p>
                <p className="text-gray-600 text-xs font-body">
                  — Sahih Muslim 2699
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
