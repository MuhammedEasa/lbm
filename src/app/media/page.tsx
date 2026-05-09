import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Media Center | LBM CBSE School for Girls",
  description: "Photos, events and media from LBM CBSE School for Girls.",
};

function YTIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const events = [
  {
    title: "Former DGP Alexander Jacob — Guest Lecture",
    img: "/images/event.jpeg",
    desc: "A landmark event — Former Director General of Police Alexander Jacob addressed students on leadership, discipline and public service.",
  },
  {
    title: "Student Exhibition Day",
    img: "/images/event2.jpeg",
    desc: "Students showcased their creative and academic projects to parents, faculty and invited guests — a proud celebration of learning.",
  },
];

const gallery = [
  { src: "/images/students.jpeg", alt: "Students — Group" },
  { src: "/images/students1.jpeg", alt: "Students — Outdoor" },
  { src: "/images/students2.jpeg", alt: "Students — Campus" },
  { src: "/images/event2.jpeg", alt: "Islamic Programme" },
  { src: "/images/classroom.jpeg", alt: "Classroom Learning" },
  { src: "/images/campus.jpeg", alt: "Campus" },
];

export default function MediaPage() {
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
            <span className="text-gray-400">Media Center</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <h1 className="font-display text-5xl md:text-6xl font-light text-white leading-tight mb-5">
                Media{" "}
                <span className="text-gold-400 font-semibold">Center</span>
              </h1>
              <p className="text-gray-400 font-body text-base leading-relaxed max-w-lg mb-6">
                Events, gallery and community moments from LBM — a visual record
                of our school&apos;s growing journey.
              </p>
              <a
                href="https://www.youtube.com/@AlHafizsahadMedia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-red-700/50 text-red-400 hover:bg-red-900/20 transition-colors text-sm font-body font-medium"
              >
                <YTIcon size={14} /> Al Hafiz Sahad Media on YouTube
              </a>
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
                إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ
              </p>
              <p className="text-gray-300 font-body text-sm italic leading-relaxed mb-1">
                &ldquo;Indeed, the most noble of you in the sight of Allah is
                the most righteous.&rdquo;
              </p>
              <p className="text-gray-600 text-xs font-body">
                Surah Al-Hujurat, Quran 49:13
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 mt-14 pt-8 border-t border-white/8">
            {[
              { value: "Events", label: "Annual" },
              { value: "Gallery", label: "Photos" },
              { value: "YouTube", label: "Channel" },
              { value: "Growing", label: "Community" },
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

      {/* EVENTS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Events
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-10">
            Notable <span className="font-semibold">Events</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {events.map(({ title, img, desc }) => (
              <div
                key={title}
                className="rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-200"
              >
                <div className="relative h-56">
                  <Image
                    src={img}
                    alt={title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-forest-900 mb-2">
                    {title}
                  </h3>
                  <p className="text-sm font-body text-gray-500 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold-500" />
            <span className="text-gold-600 text-xs font-body tracking-[0.2em] uppercase font-semibold">
              Gallery
            </span>
          </div>
          <h2 className="font-display text-4xl font-light text-forest-900 mb-10">
            School <span className="font-semibold">Gallery</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map(({ src, alt }, i) => (
              <div
                key={src}
                className={`relative rounded-2xl overflow-hidden ${i === 0 ? "md:col-span-2 h-64" : "h-48"}`}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
