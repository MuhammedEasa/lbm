"use client";
import Link from "next/link";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-forest-950 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "url('/patterns/star.svg')", backgroundSize: "60px 60px" }}
      />
      <div className="relative z-10 text-center px-6 max-w-lg">
        <p className="font-arabic  text-3xl text-gold-400 mb-5" dir="rtl" lang="ar">
          إِنَّ مَعَ الْعُسْرِ يُسْرًا
        </p>
        <p className="text-gray-500 text-xs font-body italic mb-8">
          &ldquo;Indeed, with hardship comes ease.&rdquo; — Surah Ash-Sharh, Quran 94:6
        </p>
        <h1 className="font-display text-3xl font-light text-white mb-3">
          Something went <span className="text-gold-400 font-semibold">wrong</span>
        </h1>
        <p className="text-gray-400 font-body text-sm leading-relaxed mb-8">
          An unexpected error occurred. Please try again or return to the home page.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={reset}
            className="px-7 py-3 bg-gold-500 hover:bg-gold-400 text-forest-950 font-body font-bold text-sm rounded-full transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-7 py-3 border border-white/20 hover:border-white/40 text-white font-body text-sm rounded-full transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}