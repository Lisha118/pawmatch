"use client";

import { useState } from "react";
import { useDogs } from "../context/DogContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const { login } = useDogs();
  const router = useRouter();
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownerName || !email || !password) { setError("Please fill in all fields."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    setError("");
    setIsLoading(true);
    setTimeout(() => {
      login(email, ownerName);
      setIsLoading(false);
      router.push("/create");
    }, 800);
  };

  const inputCls = "w-full px-5 py-3.5 bg-white/60 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all outline-none shadow-sm text-gray-900 dark:text-white placeholder-gray-400";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-300 rounded-full mix-blend-overlay filter blur-[100px] opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-overlay filter blur-[100px] opacity-40 pointer-events-none" />

      <div className="w-full max-w-md glass p-8 sm:p-10 rounded-[2rem] shadow-2xl z-10 border border-white/50">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <span className="text-3xl">🐶</span>
            <span className="font-extrabold text-2xl text-gradient">PawMatch</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Create an account</h1>
          <p className="text-gray-500 mt-1 text-sm">Join thousands of happy dog owners.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 px-4 py-3 rounded-2xl">{error}</p>}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Your Name</label>
            <input className={inputCls} placeholder="John Doe" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Email</label>
            <input type="email" className={inputCls} placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Password</label>
            <input type="password" className={inputCls} placeholder="Min. 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <p className="text-xs text-gray-400 ml-1">By signing up, you agree to our Terms of Service and Privacy Policy.</p>
          <button type="submit" disabled={isLoading}
            className="w-full mt-2 bg-gradient-premium text-white py-4 rounded-2xl font-bold text-base shadow-lg hover:shadow-pink-400/40 hover:-translate-y-0.5 transition-all disabled:opacity-70">
            {isLoading ? "Creating account..." : "Create Account 🐾"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-pink-500 font-semibold hover:text-pink-600 transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
