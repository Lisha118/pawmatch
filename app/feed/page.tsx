"use client";

import { useDogs, Dog } from "../context/DogContext";
import Link from "next/link";
import { useState } from "react";

const INTERESTS_EMOJI: Record<string, string> = {
  Fetch: "🎾", Swimming: "🌊", Cuddles: "🤗", Running: "🏃", "Snow Play": "❄️",
  Howling: "🐺", Sniffing: "👃", Treats: "🦴", Napping: "💤", Frisbee: "🥏",
  Tricks: "✨", Digging: "🕳️", Agility: "🏅", Sunbathing: "☀️", Grooming: "💅",
  Playdates: "🐶", "Tug of War": "💪", "Lap Sitting": "👑",
};

const ALL_BREEDS = ["Golden Retriever", "Husky", "Beagle", "Poodle", "Bulldog", "Labrador", "Dachshund", "Shih Tzu", "German Shepherd", "Cavalier King Charles"];

function DogCard({ dog, liked, onLike }: { dog: Dog; liked: boolean; onLike: () => void }) {
  return (
    <div className="glass rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all group hover:-translate-y-1 flex flex-col">
      <Link href={`/profile/${dog.id}`} className="block relative">
        <div className="h-56 w-full" style={{ backgroundImage: `url(${dog.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {/* Gender badge */}
          <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold text-white shadow-md ${dog.gender === "Female" ? "bg-pink-500" : "bg-blue-500"}`}>
            {dog.gender === "Female" ? "♀" : "♂"} {dog.gender}
          </span>
          <div className="absolute bottom-3 left-4 right-4">
            <div className="flex items-baseline justify-between">
              <h3 className="text-xl font-extrabold text-white drop-shadow">{dog.name}</h3>
              <span className="text-white/85 font-semibold text-sm">{dog.age}y</span>
            </div>
            <p className="text-white/70 text-xs font-medium">{dog.breed}</p>
          </div>
        </div>
      </Link>

      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Location */}
        <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-xs font-medium">
          <svg className="w-3.5 h-3.5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          {dog.distance || dog.location}
        </div>

        {/* Interests */}
        <div className="flex flex-wrap gap-1.5 flex-1">
          {dog.interests?.slice(0, 3).map((i) => (
            <span key={i} className="chip">{INTERESTS_EMOJI[i] || "🐾"} {i}</span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto pt-2">
          <button
            onClick={(e) => { e.preventDefault(); onLike(); }}
            className={`flex-1 py-2.5 rounded-2xl font-semibold text-sm transition-all flex items-center justify-center gap-1.5 ${liked ? "bg-gradient-premium text-white shadow-md" : "border border-gray-200 dark:border-gray-700 text-gray-500 hover:border-pink-400 hover:text-pink-500"}`}
          >
            {liked ? "❤️ Liked" : "🤍 Like"}
          </button>
          <Link href={`/profile/${dog.id}`} className="flex-1 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 font-semibold text-sm text-center text-gray-500 hover:border-purple-400 hover:text-purple-500 transition-all">
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function FeedPage() {
  const { dogs, likedDogs, toggleLike, filters, setFilters } = useDogs();
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState("");

  const filteredDogs = dogs.filter((d) => {
    const age = Number(d.age);
    if (filters.breed && d.breed !== filters.breed) return false;
    if (filters.gender && d.gender !== filters.gender) return false;
    if (age < filters.ageMin || age > filters.ageMax) return false;
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.breed.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-200 rounded-full mix-blend-overlay filter blur-[100px] opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 mt-2">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Discover Dogs 🐾</h1>
          <p className="text-gray-500 mt-1">Find your dog&apos;s perfect companion nearby</p>
        </div>

        {/* Search + Filter bar */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input
              className="w-full pl-12 pr-4 py-3 glass rounded-2xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-pink-400 outline-none text-sm placeholder-gray-400 dark:text-white"
              placeholder="Search by name or breed..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-3 rounded-2xl glass border text-sm font-semibold transition-colors flex items-center gap-2 ${showFilters ? "border-pink-400 text-pink-600" : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300"}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" /></svg>
            Filter
          </button>
        </div>

        <div className="flex gap-6">
          {/* Filter Sidebar (tablet/desktop) */}
          {showFilters && (
            <div className="hidden sm:block w-64 flex-shrink-0">
              <div className="glass rounded-3xl p-6 shadow-md sticky top-20">
                <h3 className="font-bold text-gray-800 dark:text-white mb-5">⚙️ Filters</h3>
                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Breed</label>
                    <select value={filters.breed} onChange={(e) => setFilters({ breed: e.target.value })}
                      className="mt-2 w-full px-3 py-2.5 bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-pink-400 outline-none dark:text-white">
                      <option value="">All Breeds</option>
                      {ALL_BREEDS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Gender</label>
                    <div className="flex gap-2 mt-2">
                      {["", "Male", "Female"].map((g) => (
                        <button key={g} onClick={() => setFilters({ gender: g })}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${filters.gender === g ? "bg-gradient-premium text-white border-transparent" : "border-gray-200 dark:border-gray-700 text-gray-500 hover:border-pink-300"}`}>
                          {g || "All"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Age: {filters.ageMin}–{filters.ageMax} yrs</label>
                    <div className="space-y-2 mt-2">
                      <input type="range" min={0} max={20} value={filters.ageMin} onChange={(e) => setFilters({ ageMin: Number(e.target.value) })} className="w-full accent-pink-500" />
                      <input type="range" min={0} max={20} value={filters.ageMax} onChange={(e) => setFilters({ ageMax: Number(e.target.value) })} className="w-full accent-pink-500" />
                    </div>
                  </div>
                  <button onClick={() => setFilters({ breed: "", gender: "", ageMin: 0, ageMax: 20, distance: 50 })}
                    className="w-full py-2.5 text-sm font-semibold text-pink-500 hover:text-pink-700 border border-pink-200 rounded-xl transition-colors">
                    ↺ Reset All
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Mobile filter accordion */}
          {showFilters && (
            <div className="sm:hidden fixed inset-x-0 bottom-20 z-40 px-4">
              <div className="glass rounded-3xl p-5 shadow-2xl border border-white/40 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-gray-800 dark:text-white">Filters</h3>
                  <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                <select value={filters.breed} onChange={(e) => setFilters({ breed: e.target.value })}
                  className="w-full px-3 py-2.5 bg-white/80 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none dark:text-white">
                  <option value="">All Breeds</option>
                  {ALL_BREEDS.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
                <div className="flex gap-2">
                  {["", "Male", "Female"].map((g) => (
                    <button key={g} onClick={() => setFilters({ gender: g })}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${filters.gender === g ? "bg-gradient-premium text-white border-transparent" : "border-gray-200 text-gray-500"}`}>
                      {g || "All"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Dog Grid */}
          <div className="flex-1">
            {filteredDogs.length === 0 ? (
              <div className="glass rounded-3xl p-12 text-center">
                <span className="text-5xl">🔍</span>
                <h2 className="text-xl font-bold mt-4 mb-2 text-gray-800 dark:text-white">No dogs found</h2>
                <p className="text-gray-500 text-sm mb-4">Try adjusting your search or filters.</p>
                <button onClick={() => { setSearch(""); setFilters({ breed: "", gender: "", ageMin: 0, ageMax: 20, distance: 50 }); }}
                  className="px-6 py-2.5 rounded-full bg-gradient-premium text-white font-semibold text-sm">
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-400 mb-4">{filteredDogs.length} pups found</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredDogs.map((dog) => (
                    <DogCard key={dog.id} dog={dog} liked={likedDogs.has(dog.id)} onLike={() => toggleLike(dog.id)} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
