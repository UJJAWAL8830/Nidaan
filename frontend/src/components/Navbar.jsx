"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const pathname = usePathname();
  const { user } = useAuth();

  // Hide navbar on login page
  if (pathname === "/login" || !user) return null;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-sm text-white sticky">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
              AETRIX
            </Link>
            <div className="hidden md:flex space-x-4">
              <Link
                href="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === "/" ? "bg-white/20 text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/chat"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === "/chat" ? "bg-white/20 text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                Triage Chat
              </Link>
              <Link
                href="/hospitals"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === "/hospitals" ? "bg-white/20 text-white" : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                Hospitals
              </Link>
            </div>
          </div>
          <div className="flex items-center">
             <div className="flex items-center gap-3 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold shadow-inner">
                    {user?.displayName ? user.displayName.charAt(0).toUpperCase() : "U"}
                </div>
                <span className="text-sm font-medium hidden sm:block">{user?.displayName || "User"}</span>
             </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
