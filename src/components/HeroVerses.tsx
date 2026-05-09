"use client";
import { useState, useEffect } from "react";

const verses = [
  {
    arabic: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ",
    translation: "Read in the name of your Lord who created",
    source: "Surah Al-ʿAlaq — Quran 96:1",
  },
  {
    arabic: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    translation: "And say: My Lord, increase me in knowledge",
    source: "Surah Ta-Ha — Quran 20:114",
  },
  {
    arabic: "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ",
    translation: "Allah raises those who believe and those given knowledge, by degrees",
    source: "Surah Al-Mujadila — Quran 58:11",
  },
  {
    arabic: "إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ",
    translation: "Indeed, only those with knowledge truly fear Allah",
    source: "Surah Fatir — Quran 35:28",
  },
];

export default function HeroVerses() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrent((p) => (p + 1) % verses.length);
        setVisible(true);
      }, 500);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const v = verses[current];

  return (
    <div className="hidden lg:flex flex-col justify-center h-full">
      <div className="relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-10 bg-gold-500/40" />
          <span className="text-gold-500/60 text-[10px] font-body tracking-[0.25em] uppercase">Quran</span>
        </div>

        <div
          className="transition-all duration-500"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(10px)" }}
        >
          <p
            className="font-arabic  text-4xl md:text-5xl lg:text-5xl xl:text-6xl text-gold-300/90 leading-relaxed mb-5 text-right"
            dir="rtl"
            lang="ar"
          >
            {v.arabic}
          </p>
          <p className="text-gray-400/80 font-body text-base leading-relaxed italic mb-2 text-right">
            &ldquo;{v.translation}&rdquo;
          </p>
          <p className="text-gray-600 font-body text-xs tracking-wide text-right">{v.source}</p>
        </div>

        <div className="flex gap-1.5 justify-end mt-6">
          {verses.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setVisible(false);
                setTimeout(() => { setCurrent(i); setVisible(true); }, 300);
              }}
              className={`rounded-full transition-all duration-300 ${
                i === current ? "w-6 h-1.5 bg-gold-500" : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Verse ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}