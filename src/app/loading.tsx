export default function Loading() {
  return (
    <div className="fixed inset-0 bg-forest-950 flex items-center justify-center z-50">
      <div className="text-center">
        <p className="font-arabic  text-2xl text-gold-400/80 mb-4" dir="rtl" lang="ar">
          بِسْمِ اللَّهِ
        </p>
        <div className="flex gap-1.5 justify-center">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-gold-500/60 animate-pulse"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}