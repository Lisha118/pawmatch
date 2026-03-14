"use client";

import { useDogs } from "../context/DogContext";
import Link from "next/link";

export default function MatchesPage() {
  const { matches, chats } = useDogs();

  const getLastMessage = (dogId: string | number) => {
    const msgs = chats[dogId.toString()];
    if (!msgs || msgs.length === 0) return null;
    return msgs[msgs.length - 1];
  };

  const hasUnread = (dogId: string | number) => {
    const msgs = chats[dogId.toString()];
    if (!msgs) return false;
    return msgs[msgs.length - 1]?.sender === "dog";
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-200 rounded-full mix-blend-overlay filter blur-[100px] opacity-40 pointer-events-none" />

      <div className="w-full max-w-2xl z-10 mt-4">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Your Matches 💌</h1>
          {matches.length > 0 && (
            <span className="px-3 py-1 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-full text-sm font-bold">
              {matches.length} match{matches.length !== 1 ? "es" : ""}
            </span>
          )}
        </div>
        <p className="text-gray-500 mb-6 text-sm">These pups swiped right on you too! 🐾</p>

        {matches.length === 0 ? (
          <div className="glass rounded-3xl p-12 text-center flex flex-col items-center shadow-lg">
            <span className="text-6xl mb-4">🎾</span>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">It&apos;s a little quiet here...</h2>
            <p className="text-gray-500 mb-6 text-sm max-w-xs">You haven&apos;t matched with any dogs yet. Get swiping to find your new best friend!</p>
            <Link href="/swipe" className="px-6 py-3 rounded-full bg-gradient-premium text-white font-semibold hover:scale-105 transition-transform shadow-lg">
              Start Swiping ❤️
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {matches.map((dog) => {
              const lastMsg = getLastMessage(dog.id);
              const unread = hasUnread(dog.id);
              return (
                <Link
                  key={dog.id}
                  href={`/matches/${dog.id}`}
                  className="flex items-center gap-4 p-4 glass rounded-2xl hover:bg-white/60 dark:hover:bg-gray-800/60 transition-all group border border-transparent hover:border-pink-200 dark:hover:border-pink-800 shadow-sm hover:shadow-md"
                >
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-16 h-16 rounded-full shadow-md group-hover:scale-105 transition-transform ring-2 ring-white dark:ring-gray-800"
                      style={{ backgroundImage: `url(${dog.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
                    />
                    {/* Online dot */}
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 rounded-full border-2 border-white dark:border-gray-900" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className={`text-base font-bold truncate ${unread ? "text-pink-600 dark:text-pink-400" : "text-gray-900 dark:text-gray-100 group-hover:text-pink-500"} transition-colors`}>
                        {dog.name}
                      </h3>
                      <span className="text-xs text-gray-400 flex-shrink-0">{dog.breed}</span>
                    </div>
                    <p className={`text-sm truncate ${unread ? "font-semibold text-gray-700 dark:text-gray-300" : "text-gray-400"}`}>
                      {lastMsg ? (lastMsg.sender === "user" ? "You: " : `${dog.name}: `) + lastMsg.text : `Say hi to ${dog.name}! 👋`}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    {unread && <span className="w-2.5 h-2.5 rounded-full bg-pink-500 shadow-md shadow-pink-400/40" />}
                    <div className="w-9 h-9 rounded-full bg-pink-50 dark:bg-gray-800 flex items-center justify-center text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
