"use client";

import { useState } from "react";
import { useDogs } from "../context/DogContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const { login } = useDogs();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setError("");
    setIsLoading(true);
    setTimeout(() => {
      login(email);
      setIsLoading(false);
      router.push("/");
    }, 800);
  };

  const handleGoogle = () => {
    setIsLoading(true);
    setTimeout(() => {
      login("user@gmail.com", "Google User");
      setIsLoading(false);
      router.push("/");
    }, 700);
  };

  const inputCls = "w-full px-5 py-3.5 bg-white/60 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all outline-none shadow-sm text-gray-900 dark:text-white placeholder-gray-400";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-300 rounded-full mix-blend-overlay filter blur-[100px] opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-overlay filter blur-[100px] opacity-40 pointer-events-none" />

      <div className="w-full max-w-md glass p-8 sm:p-10 rounded-[2rem] shadow-2xl z-10 border border-white/50">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <span className="text-3xl">🐶</span>
            <span className="font-extrabold text-2xl text-gradient">PawMatch</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">Welcome back!</h1>
          <p className="text-gray-500 mt-1 text-sm">Sign in to find your dog&apos;s match.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 px-4 py-3 rounded-2xl">{error}</p>}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Email</label>
            <input type="email" className={inputCls} placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">Password</label>
            <input type="password" className={inputCls} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" disabled={isLoading}
            className="w-full mt-2 bg-gradient-premium text-white py-4 rounded-2xl font-bold text-base shadow-lg hover:shadow-pink-400/40 hover:-translate-y-0.5 transition-all disabled:opacity-70">
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          <span className="text-xs text-gray-400 font-medium">or</span>
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
        </div>

        <button onClick={handleGoogle} disabled={isLoading}
          className="w-full py-3.5 flex items-center justify-center gap-3 border-2 border-gray-200 dark:border-gray-700 rounded-2xl font-semibold text-gray-700 dark:text-gray-200 hover:border-pink-300 hover:bg-white dark:hover:bg-gray-800 transition-all">
          <svg className="w-5 h-5" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
          Continue with Google
        </button>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-pink-500 font-semibold hover:text-pink-600 transition-colors">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
