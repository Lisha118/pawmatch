"use client";

import { useDogs } from "../../context/DogContext";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

const INTERESTS_EMOJI: Record<string, string> = {
  Fetch: "🎾", Swimming: "🌊", Cuddles: "🤗", Running: "🏃", "Snow Play": "❄️",
  Howling: "🐺", Sniffing: "👃", Treats: "🦴", Napping: "💤", Frisbee: "🥏",
  Tricks: "✨", Digging: "🕳️", Agility: "🏅", Sunbathing: "☀️", Grooming: "💅",
  Playdates: "🐶", "Tug of War": "💪", "Lap Sitting": "👑",
};

export default function ProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { dogs, likedDogs, toggleLike, addMatch } = useDogs();

  const dogId = Array.isArray(params.id) ? params.id[0] : params.id;
  const dog = dogs.find((d) => d.id.toString() === dogId);

  if (!dog) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="glass p-8 rounded-3xl text-center max-w-sm">
          <span className="text-5xl">🔍</span>
          <h2 className="text-2xl font-bold mt-4 mb-2 text-gray-800 dark:text-white">Profile not found</h2>
          <button onClick={() => router.push("/feed")} className="mt-4 px-6 py-2.5 bg-gradient-premium text-white rounded-full font-semibold">
            Back to Feed
          </button>
        </div>
      </div>
    );
  }

  const isLiked = likedDogs.has(dog.id);

  const handleLike = () => {
    toggleLike(dog.id);
    addMatch(dog);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-blob pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-blob animation-delay-2000 pointer-events-none" />

      <div className="max-w-2xl mx-auto p-4 sm:p-6 z-10 relative pb-24">
        {/* Back button */}
        <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-500 hover:text-pink-500 transition-colors mb-4 font-medium text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back
        </button>

        {/* Hero Image */}
        <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden shadow-2xl mb-6">
          <div className="w-full h-full" style={{ backgroundImage: `url(${dog.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

          {/* Gender badge */}
          <span className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-sm font-bold text-white shadow-lg ${dog.gender === "Female" ? "bg-pink-500" : "bg-blue-500"}`}>
            {dog.gender === "Female" ? "♀" : "♂"} {dog.gender}
          </span>

          {/* Name overlay */}
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="flex items-end justify-between">
              <div>
                <h1 className="text-4xl font-extrabold drop-shadow-lg">{dog.name}</h1>
                <p className="text-white/80 text-sm font-medium">{dog.breed} • {dog.age} years old</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="glass rounded-3xl p-6 shadow-lg mb-4">
          {/* Location */}
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm font-medium mb-4">
            <svg className="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {dog.location}
            {dog.distance && <span className="text-pink-400 font-semibold">• {dog.distance}</span>}
          </div>

          {/* Bio */}
          {dog.bio && (
            <div className="mb-5">
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-2">About</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{dog.bio}</p>
            </div>
          )}

          {/* Interests */}
          {dog.interests?.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">Interests</h2>
              <div className="flex flex-wrap gap-2">
                {dog.interests.map((interest) => (
                  <span key={interest} className="chip text-sm py-1.5">
                    {INTERESTS_EMOJI[interest] || "🐾"} {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Breed", value: dog.breed, icon: "🐕" },
            { label: "Age", value: `${dog.age} yrs`, icon: "🎂" },
            { label: "Gender", value: dog.gender, icon: dog.gender === "Female" ? "♀️" : "♂️" },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-3 text-center shadow-sm">
              <div className="text-xl mb-1">{stat.icon}</div>
              <p className="text-xs text-gray-400 font-medium">{stat.label}</p>
              <p className="font-bold text-gray-800 dark:text-white text-sm truncate">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button onClick={handleLike}
            className={`flex-1 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg hover:scale-105 ${isLiked ? "bg-gradient-premium text-white shadow-pink-400/30" : "bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-pink-400 hover:text-pink-500"}`}>
            {isLiked ? "❤️ Liked!" : "🤍 Like"}
          </button>
          <Link href="/matches" className="flex-1 py-4 rounded-2xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 font-bold text-center hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors flex items-center justify-center gap-2">
            💬 Message
          </Link>
        </div>
      </div>
    </div>
  );
}
