import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DogProvider } from "./context/DogContext";
import Link from "next/link";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PawMatch | Dating for Dogs",
  description: "Find the perfect match for your dog. Swipe, match, and play!",
};

/* ─── Mobile Bottom Nav ─────────────────────────────────────── */
function BottomNav() {
  return (
    <nav className="bottom-nav flex items-center justify-around sm:hidden" aria-label="Mobile navigation">
      <Link href="/" className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-pink-500 transition-colors px-2 py-1">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
        <span className="text-[10px] font-semibold">Home</span>
      </Link>
      <Link href="/feed" className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-pink-500 transition-colors px-2 py-1">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
        <span className="text-[10px] font-semibold">Feed</span>
      </Link>
      <Link href="/swipe" className="flex flex-col items-center gap-0.5 px-2 py-1">
        <div className="w-12 h-12 -mt-6 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-400/40 hover:scale-110 transition-transform">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
        </div>
        <span className="text-[10px] font-semibold text-pink-500">Swipe</span>
      </Link>
      <Link href="/matches" className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-purple-500 transition-colors px-2 py-1">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        <span className="text-[10px] font-semibold">Chats</span>
      </Link>
      <Link href="/create" className="flex flex-col items-center gap-0.5 text-gray-500 hover:text-pink-500 transition-colors px-2 py-1">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        <span className="text-[10px] font-semibold">Add Dog</span>
      </Link>
    </nav>
  );
}

/* ─── Tablet Top Nav ─────────────────────────────────────────── */
function TopNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass shadow-sm hidden sm:flex xl:hidden" aria-label="Tablet navigation">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between w-full">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl transition-transform group-hover:scale-110">🐶</span>
          <span className="font-bold text-xl tracking-tight text-gradient">PawMatch</span>
        </Link>
        <div className="flex gap-5 items-center">
          <Link href="/feed" className="font-medium text-gray-600 hover:text-pink-500 transition-colors dark:text-gray-300">Feed</Link>
          <Link href="/swipe" className="font-medium text-gray-600 hover:text-pink-500 transition-colors dark:text-gray-300">Swipe</Link>
          <Link href="/matches" className="font-medium text-gray-600 hover:text-purple-500 transition-colors dark:text-gray-300">Matches</Link>
          <Link href="/create" className="px-4 py-2 rounded-full bg-gradient-premium text-white font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 text-sm">
            + Add Dog
          </Link>
        </div>
      </div>
    </nav>
  );
}

/* ─── Desktop Sidebar Nav ─────────────────────────────────────── */
function SidebarNav() {
  const navItems = [
    { href: "/", label: "Home", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /> },
    { href: "/feed", label: "Discover", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /> },
    { href: "/swipe", label: "Swipe", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />, highlight: true },
    { href: "/matches", label: "Matches", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /> },
    { href: "/create", label: "Add Dog", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /> },
    { href: "/login", label: "Login", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" /> },
  ];

  return (
    <aside className="sidebar-nav hidden xl:flex xl:flex-col" aria-label="Desktop sidebar navigation">
      <Link href="/" className="flex items-center gap-2.5 mb-10 px-2">
        <span className="text-3xl">🐶</span>
        <span className="font-extrabold text-2xl tracking-tight text-gradient">PawMatch</span>
      </Link>
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-semibold text-sm transition-all hover:bg-pink-50 dark:hover:bg-gray-800 hover:text-pink-600 dark:hover:text-pink-400 text-gray-600 dark:text-gray-300 group ${item.highlight ? "bg-gradient-premium text-white! hover:text-white! hover:bg-none" : ""}`}
          >
            <svg className={`w-5 h-5 flex-shrink-0 ${item.highlight ? "text-white" : "group-hover:text-pink-500"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto px-2 py-4 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 border border-pink-100 dark:border-gray-700">
        <p className="text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">🐾 PawMatch</p>
        <p className="text-xs text-gray-400">Find your dog&apos;s soulmate today!</p>
      </div>
    </aside>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <DogProvider>
          {/* Mobile bottom nav */}
          <BottomNav />
          {/* Tablet top nav */}
          <TopNav />
          {/* Desktop sidebar */}
          <SidebarNav />

          {/* Main content — offset for sidebar on xl, top bar on sm-xl, bottom bar on mobile */}
          <div className="pb-20 sm:pb-0 sm:pt-16 xl:pt-0 xl:pl-60 min-h-screen">
            {children}
          </div>
        </DogProvider>
      </body>
    </html>
  );
}
