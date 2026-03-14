import Link from "next/link";

export default function Home() {
  const stats = [
    { value: "12K+", label: "Dog Owners" },
    { value: "2.4K+", label: "Happy Dogs" },
    { value: "1.8K+", label: "Matches Made" },
  ];

  const features = [
    { icon: "🐾", title: "Swipe & Match", desc: "Swipe right to like, left to pass. Instant match notifications!" },
    { icon: "💬", title: "Pup Chat", desc: "Connect with other dog owners the moment you match." },
    { icon: "🔍", title: "Smart Filters", desc: "Filter by breed, age, gender, and distance from you." },
    { icon: "📸", title: "Rich Profiles", desc: "Show off your pup's best photos, bio, and interests." },
  ];

  return (
    <main className="flex flex-col items-center min-h-screen p-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />

      {/* Hero */}
      <div className="z-10 flex flex-col items-center text-center max-w-2xl glass p-10 sm:p-14 rounded-3xl shadow-2xl mt-8">
        <div className="w-24 h-24 bg-white/50 rounded-full flex items-center justify-center mb-6 shadow-inner backdrop-blur-md">
          <span className="text-5xl">🐕</span>
        </div>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">
          Meet Your<br />
          <span className="text-gradient">Perfect Match</span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-300 mb-8 leading-relaxed max-w-md">
          The #1 dating app exclusively for dogs. Swipe right on your favourite furry friends and set up the ultimate playdate.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/swipe" className="group inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-white bg-gradient-premium rounded-full shadow-lg hover:shadow-pink-400/40 hover:scale-105 transition-all duration-200">
            Start Swiping
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </Link>
          <Link href="/feed" className="inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-pink-600 dark:text-pink-400 bg-pink-50 dark:bg-pink-900/20 border border-pink-200 dark:border-pink-800 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/40 transition-all hover:scale-105">
            Browse Feed 🐶
          </Link>
        </div>
        <p className="mt-5 text-sm text-gray-400 font-medium">Join thousands of happy paws today! 🐾</p>
      </div>

      {/* Stats */}
      <div className="z-10 grid grid-cols-3 gap-4 sm:gap-8 mt-10 w-full max-w-2xl">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-2xl p-4 sm:p-6 text-center shadow-md">
            <p className="text-2xl sm:text-4xl font-extrabold text-gradient">{s.value}</p>
            <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 w-full max-w-2xl mb-8">
        {features.map((f) => (
          <div key={f.title} className="glass rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group">
            <div className="text-3xl mb-3 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">{f.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}