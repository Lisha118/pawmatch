"use client";

import { useState } from "react";
import { useDogs } from "../context/DogContext";
import { useRouter } from "next/navigation";

const INTEREST_OPTIONS = ["Fetch", "Swimming", "Cuddles", "Running", "Snow Play", "Howling", "Sniffing", "Treats", "Napping", "Frisbee", "Tricks", "Digging", "Agility", "Sunbathing", "Grooming", "Playdates", "Tug of War", "Lap Sitting"];

const INTERESTS_EMOJI: Record<string, string> = {
  Fetch: "🎾", Swimming: "🌊", Cuddles: "🤗", Running: "🏃", "Snow Play": "❄️",
  Howling: "🐺", Sniffing: "👃", Treats: "🦴", Napping: "💤", Frisbee: "🥏",
  Tricks: "✨", Digging: "🕳️", Agility: "🏅", Sunbathing: "☀️", Grooming: "💅",
  Playdates: "🐶", "Tug of War": "💪", "Lap Sitting": "👑",
};

export default function CreateDog() {
  const { addDog } = useDogs();
  const router = useRouter();

  const [name, setName] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"Male" | "Female">("Male");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleInterest = (interest: string) => {
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !breed || !age || !image || !location) return;
    setIsSubmitting(true);
    setTimeout(() => {
      addDog({ name, breed, age, gender, location, bio, interests, image });
      setIsSubmitting(false);
      router.push("/swipe");
    }, 600);
  };

  const inputCls = "w-full px-5 py-3.5 bg-white/60 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all outline-none shadow-sm backdrop-blur-sm text-gray-900 dark:text-white placeholder-gray-400";
  const labelCls = "block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-pink-200 rounded-full mix-blend-overlay filter blur-[120px] opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-200 rounded-full mix-blend-overlay filter blur-[100px] opacity-50 pointer-events-none" />

      <div className="w-full max-w-lg glass p-8 sm:p-10 rounded-[2rem] shadow-2xl z-10 border border-white/50 backdrop-blur-xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-premium mb-4 shadow-lg text-2xl text-white">🐾</div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Create Dog Profile</h1>
          <p className="text-gray-500 mt-2 font-medium">Join the pack, find your match.</p>
        </div>

        <form onSubmit={submit} className="space-y-5">
          {/* Name */}
          <div>
            <label className={labelCls}>Dog&apos;s Name *</label>
            <input required className={inputCls} placeholder="e.g. Max" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          {/* Breed & Age row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Breed *</label>
              <input required className={inputCls} placeholder="e.g. Husky" value={breed} onChange={(e) => setBreed(e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Age (years) *</label>
              <input required type="number" min="0" max="30" className={inputCls} placeholder="e.g. 3" value={age} onChange={(e) => setAge(e.target.value)} />
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className={labelCls}>Gender *</label>
            <div className="flex gap-3">
              {(["Male", "Female"] as const).map((g) => (
                <button type="button" key={g} onClick={() => setGender(g)}
                  className={`flex-1 py-3 rounded-2xl font-semibold text-sm border-2 transition-all ${gender === g ? "bg-gradient-premium text-white border-transparent shadow-md" : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-pink-300"}`}>
                  {g === "Male" ? "♂ Male" : "♀ Female"}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className={labelCls}>Location *</label>
            <input required className={inputCls} placeholder="e.g. San Francisco, CA" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>

          {/* Image URL */}
          <div>
            <label className={labelCls}>Photo URL *</label>
            <input required type="url" className={inputCls} placeholder="https://placedog.net/500/400" value={image} onChange={(e) => setImage(e.target.value)} />
            {image && (
              <div className="mt-3 w-32 h-32 rounded-2xl overflow-hidden shadow-md border border-gray-200 dark:border-gray-700 mx-auto"
                style={{ backgroundImage: `url(${image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
            )}
          </div>

          {/* Bio */}
          <div>
            <label className={labelCls}>Bio</label>
            <textarea rows={3} className={`${inputCls} resize-none`} placeholder="Tell the world about your pup! 🐾" value={bio} onChange={(e) => setBio(e.target.value)} />
          </div>

          {/* Interests */}
          <div>
            <label className={labelCls}>Interests ({interests.length} selected)</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {INTEREST_OPTIONS.map((interest) => {
                const selected = interests.includes(interest);
                return (
                  <button type="button" key={interest} onClick={() => toggleInterest(interest)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all hover:scale-105 ${selected ? "bg-gradient-premium text-white border-transparent shadow-sm" : "border-gray-200 dark:border-gray-700 text-gray-500 hover:border-pink-300"}`}>
                    {INTERESTS_EMOJI[interest] || "🐾"} {interest}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit */}
          <button type="submit" disabled={isSubmitting}
            className="w-full mt-6 bg-gradient-premium text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-pink-400/40 hover:-translate-y-1 transition-all duration-200 disabled:opacity-70 disabled:hover:translate-y-0">
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                Creating Profile...
              </span>
            ) : "🐾 Create Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}