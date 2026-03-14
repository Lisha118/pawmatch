"use client";

import { useDogs } from "../../context/DogContext";
import { useParams, useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const QUICK_EMOJIS = ["🐾", "❤️", "🎾", "🍖", "🐶", "😍", "👋", "🔥"];

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const { matches, chats, sendMessage } = useDogs();

  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const matchId = Array.isArray(params.id) ? params.id[0] : params.id;
  const dog = matches.find((m) => m.id.toString() === matchId);
  const messages = chats[matchId as string] || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (!dog) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="glass p-8 rounded-3xl text-center max-w-sm">
          <span className="text-5xl">💬</span>
          <h2 className="text-2xl font-bold mt-4 mb-2 text-gray-800 dark:text-white">Match not found</h2>
          <button onClick={() => router.push("/matches")} className="mt-4 px-6 py-2.5 bg-gradient-premium text-white rounded-full font-semibold">
            Back to Matches
          </button>
        </div>
      </div>
    );
  }

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    sendMessage(dog.id, text.trim(), "user");
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const dogReplies = [
        "Woof woof! 🐾",
        "Bark! That made me wag my tail!",
        "*pant pant* 😛",
        "Did you say W-A-L-K?!",
        "Arooo! 🌙",
        "Sniff sniff... I like you! 🐶",
        "*zooms around excitedly* 🏃",
        "Bork! Bork bork! 🐕",
      ];
      const randomReply = dogReplies[Math.floor(Math.random() * dogReplies.length)];
      sendMessage(dog.id, randomReply, "dog");
      setIsTyping(false);
    }, 1500 + Math.random() * 500);
  };

  const handleFormSend = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputText);
  };

  return (
    <div className="flex flex-col h-[calc(100dvh-5rem)] sm:h-[calc(100dvh-4rem)] xl:h-[100dvh] relative overflow-hidden bg-gray-50/50 dark:bg-gray-900/50">

      {/* Chat Header */}
      <div className="glass z-20 px-4 sm:px-6 py-3 flex items-center justify-between shadow-sm flex-shrink-0 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push("/matches")} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <Link href={`/profile/${dog.id}`} className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <div className="relative">
              <div className="w-11 h-11 rounded-full shadow-md ring-2 ring-white dark:ring-gray-800"
                style={{ backgroundImage: `url(${dog.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white dark:border-gray-900" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 dark:text-white leading-tight">{dog.name}</h2>
              <p className="text-xs text-green-500 font-medium">{dog.breed} • Online</p>
            </div>
          </Link>
        </div>
        <Link href={`/profile/${dog.id}`} className="text-gray-400 hover:text-pink-500 transition-colors p-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </Link>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 w-full max-w-3xl mx-auto self-center w-full">
        <div className="text-center text-xs text-gray-400 my-4">
          ❤️ Matched with {dog.name} today
        </div>

        {messages.map((msg) => {
          const isUser = msg.sender === "user";
          return (
            <div key={msg.id} className={`flex ${isUser ? "justify-end" : "justify-start"} gap-2`}>
              {!isUser && (
                <div className="w-8 h-8 rounded-full flex-shrink-0 mt-auto"
                  style={{ backgroundImage: `url(${dog.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
              )}
              <div className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm ${
                isUser
                  ? "bg-gradient-premium text-white rounded-br-sm"
                  : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-bl-sm border border-gray-100 dark:border-gray-700"
              }`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <div className={`text-[10px] mt-1 text-right ${isUser ? "text-white/70" : "text-gray-400"}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start gap-2">
            <div className="w-8 h-8 rounded-full flex-shrink-0"
              style={{ backgroundImage: `url(${dog.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
            <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1 items-center h-4">
                <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce animation-delay-2000" style={{ animationDelay: "0.15s" }} />
                <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0.30s" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="glass flex-shrink-0 border-t border-gray-200/50 dark:border-gray-700/50 pb-safe">
        {/* Quick emoji bar */}
        <div className="flex gap-2 px-4 pt-3 overflow-x-auto scrollbar-hide max-w-3xl mx-auto">
          {QUICK_EMOJIS.map((emoji) => (
            <button key={emoji} onClick={() => handleSend(emoji)}
              className="text-xl hover:scale-125 transition-transform flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full hover:bg-pink-50 dark:hover:bg-gray-800">
              {emoji}
            </button>
          ))}
        </div>

        <form onSubmit={handleFormSend} className="max-w-3xl mx-auto flex gap-3 p-3 sm:p-4">
          <input
            type="text"
            className="flex-1 px-5 py-3.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all shadow-inner placeholder-gray-400 dark:text-white text-sm"
            placeholder={`Message ${dog.name}...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="w-12 h-12 rounded-full bg-gradient-premium text-white flex items-center justify-center shadow-lg hover:shadow-pink-400/40 hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100 flex-shrink-0"
          >
            <svg className="w-5 h-5 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          </button>
        </form>
      </div>
    </div>
  );
}
