import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-forest-950 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "url('/patterns/star.svg')", backgroundSize: "60px 60px" }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-forest-950 to-forest-900" />
      <div className="absolute top-1/2 right-16 w-80 h-80 rounded-full border border-gold-500/8 -translate-y-1/2 pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-lg">
        <p className="font-display text-8xl md:text-9xl font-bold text-white/5 select-none leading-none mb-2">404</p>
        <p className="font-arabic  text-2xl md:text-3xl text-gold-400 leading-relaxed mb-3" dir="rtl" lang="ar">
          وَقُل رَّبِّ زِدْنِي عِلْمًا
        </p>
        <p className="text-gray-500 text-xs font-body italic mb-8">
          &ldquo;My Lord, increase me in knowledge.&rdquo; — Quran 20:114
        </p>
        <h1 className="font-display text-3xl font-light text-white mb-3">
          Page <span className="text-gold-400 font-semibold">Not Found</span>
        </h1>
        <p className="text-gray-400 font-body text-sm leading-relaxed mb-8">
          This page doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            href="/"
            className="px-7 py-3 bg-gold-500 hover:bg-gold-400 text-forest-950 font-body font-bold text-sm rounded-full transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/contact"
            className="px-7 py-3 border border-white/20 hover:border-white/40 text-white font-body text-sm rounded-full transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}