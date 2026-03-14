"use client";

import { useState } from "react";
import TinderCard from "react-tinder-card";
import { useDogs, Dog } from "../context/DogContext";
import Link from "next/link";

const INTERESTS_EMOJI: Record<string, string> = {
  Fetch: "🎾", Swimming: "🌊", Cuddles: "🤗", Running: "🏃", "Snow Play": "❄️",
  Howling: "🐺", Sniffing: "👃", Treats: "🦴", Napping: "💤", Frisbee: "🥏",
  Tricks: "✨", Digging: "🕳️", Agility: "🏅", Sunbathing: "☀️", Grooming: "💅",
  Playdates: "🐶", "Tug of War": "💪", "Lap Sitting": "👑",
};

function MatchModal({ dog, onClose }: { dog: Dog; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="animate-match-pop glass rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border border-white/40">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-extrabold text-gradient mb-2">It&apos;s a Match!</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">You and <strong className="text-gray-800 dark:text-white">{dog.name}</strong> liked each other!</p>
        <div
          className="w-28 h-28 rounded-full mx-auto mb-6 shadow-xl ring-4 ring-pink-400"
          style={{ backgroundImage: `url(${dog.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            Keep Swiping
          </button>
          <Link href="/matches" className="flex-1 py-3 rounded-2xl bg-gradient-premium text-white font-semibold hover:opacity-90 transition-opacity text-center">
            Send Message 💬
          </Link>
        </div>
      </div>
    </div>
  );
}

const ALL_BREEDS = ["Golden Retriever", "Husky", "Beagle", "Poodle", "Bulldog", "Labrador", "Dachshund", "Shih Tzu", "German Shepherd", "Cavalier King Charles"];

export default function SwipePage() {
  const { dogs, removeDog, addMatch, filters, setFilters } = useDogs();
  const [lastDirection, setLastDirection] = useState<string | null>(null);
  const [matchedDog, setMatchedDog] = useState<Dog | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // Apply filters
  const filteredDogs = dogs.filter((d) => {
    const age = Number(d.age);
    if (filters.breed && d.breed !== filters.breed) return false;
    if (filters.gender && d.gender !== filters.gender) return false;
    if (age < filters.ageMin || age > filters.ageMax) return false;
    return true;
  });

  const swiped = (direction: string, dog: Dog) => {
    setLastDirection(direction);
    if (direction === "right") {
      addMatch(dog);
      setMatchedDog(dog);
    }
    removeDog(dog.id);
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 overflow-hidden relative">
      {/* Match Modal */}
      {matchedDog && <MatchModal dog={matchedDog} onClose={() => setMatchedDog(null)} />}

      {/* Background */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-pink-300 rounded-full mix-blend-overlay filter blur-[100px] opacity-40 animate-pulse pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-purple-300 rounded-full mix-blend-overlay filter blur-[100px] opacity-40 animate-pulse animation-delay-2000 pointer-events-none" />

      {/* Header row */}
      <div className="z-10 text-center mb-6 mt-4 w-full max-w-sm">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Find A Match</h1>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full glass border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:border-pink-300 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" /></svg>
            Filter
          </button>
        </div>
        <p className="text-gray-400 text-sm">Swipe right to like, left to pass</p>
      </div>

      {/* Filter Drawer */}
      {showFilters && (
        <div className="z-20 w-full max-w-sm mb-4 glass rounded-2xl p-5 shadow-lg border border-white/40">
          <h3 className="font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">⚙️ Filters</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Breed</label>
              <select value={filters.breed} onChange={(e) => setFilters({ breed: e.target.value })}
                className="mt-1 w-full px-4 py-2.5 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-pink-400 outline-none">
                <option value="">All Breeds</option>
                {ALL_BREEDS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Gender</label>
              <div className="flex gap-2 mt-1">
                {["", "Male", "Female"].map((g) => (
                  <button key={g} onClick={() => setFilters({ gender: g })}
                    className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-colors ${filters.gender === g ? "bg-gradient-premium text-white border-transparent" : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-pink-300"}`}>
                    {g || "All"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Age Range: {filters.ageMin}–{filters.ageMax} yrs</label>
              <div className="flex gap-2 mt-1 items-center">
                <input type="range" min={0} max={20} value={filters.ageMin} onChange={(e) => setFilters({ ageMin: Number(e.target.value) })} className="flex-1 accent-pink-500" />
                <input type="range" min={0} max={20} value={filters.ageMax} onChange={(e) => setFilters({ ageMax: Number(e.target.value) })} className="flex-1 accent-pink-500" />
              </div>
            </div>
            <button onClick={() => setFilters({ breed: "", gender: "", ageMin: 0, ageMax: 20, distance: 50 })} className="w-full py-2 text-sm font-semibold text-pink-500 hover:text-pink-700 transition-colors">
              ↺ Reset Filters
            </button>
          </div>
        </div>
      )}

      {/* Card Stack */}
      <div className="relative w-full max-w-sm h-[480px] z-20">
        {filteredDogs.length === 0 ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center glass rounded-3xl p-8 text-center">
            <span className="text-6xl mb-4">😢</span>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">No more dogs!</h2>
            <p className="text-gray-500 mb-6 text-sm">You&apos;ve seen everyone nearby. Try adjusting your filters or add a new pup.</p>
            <Link href="/create" className="px-6 py-3 rounded-full bg-gradient-premium text-white font-semibold hover:scale-105 transition-transform shadow-lg">
              Add a New Dog
            </Link>
          </div>
        ) : (
          filteredDogs.map((dog) => (
            <TinderCard
              key={dog.id}
              className="absolute inset-0 w-full cursor-grab active:cursor-grabbing"
              onSwipe={(dir) => swiped(dir, dog)}
              onCardLeftScreen={() => {}}
              preventSwipe={["up", "down"]}
            >
              <div
                className="relative w-full h-full bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden"
                style={{ backgroundImage: `url(${dog.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                {/* Gender badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-md ${dog.gender === "Female" ? "bg-pink-500" : "bg-blue-500"}`}>
                    {dog.gender === "Female" ? "♀" : "♂"} {dog.gender}
                  </span>
                </div>

                {/* Info overlay */}
                <div className="absolute bottom-0 left-0 p-5 text-white w-full">
                  <div className="flex items-baseline justify-between mb-1">
                    <h2 className="text-3xl font-extrabold tracking-tight drop-shadow-md">{dog.name}</h2>
                    <span className="text-xl font-semibold opacity-90">{dog.age}y</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-white/80 text-sm font-medium mb-3">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {dog.breed} • {dog.distance || dog.location}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dog.interests?.slice(0, 3).map((interest) => (
                      <span key={interest} className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white border border-white/30">
                        {INTERESTS_EMOJI[interest] || "🐾"} {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </TinderCard>
          ))
        )}
      </div>

      {/* Action Buttons */}
      {filteredDogs.length > 0 && (
        <div className="z-10 flex items-center gap-6 mt-8">
          <button
            onClick={() => { const top = filteredDogs[filteredDogs.length - 1]; if (top) swiped("left", top); }}
            className="w-16 h-16 rounded-full bg-white dark:bg-gray-800 shadow-lg flex items-center justify-center text-red-400 border border-red-100 dark:border-red-900 hover:scale-110 hover:shadow-xl transition-all"
            aria-label="Pass"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <button
            onClick={() => { const top = filteredDogs[filteredDogs.length - 1]; if (top) swiped("right", top); }}
            className="w-20 h-20 rounded-full bg-gradient-premium shadow-xl shadow-pink-400/40 flex items-center justify-center text-white hover:scale-110 hover:shadow-2xl transition-all"
            aria-label="Like"
          >
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>
        </div>
      )}

      {/* Last direction feedback */}
      {lastDirection && (
        <div className="absolute bottom-24 sm:bottom-12 left-1/2 -translate-x-1/2 z-30 animate-bounce">
          <div className="glass px-6 py-3 rounded-full shadow-lg border border-white/40">
            <span className="text-base font-bold text-gradient">
              {lastDirection === "right" ? "❤️ Liked!" : "❌ Passed."}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}