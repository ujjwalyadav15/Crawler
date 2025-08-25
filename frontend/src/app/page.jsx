"use client";

import { useState } from "react";
import { string } from "yup";
import Header from "../../components/header";
import Link from 'next/link';

export default function Home() {
  const [string, setString] = useState("");

  return (
    <main className="min-h-screen bg-black text-gray-200 flex flex-col items-center px-6 relative overflow-hidden">


      {/* Neon Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="w-[600px] h-[600px] bg-green-500/20 rounded-full blur-3xl absolute -top-40 -left-40 animate-pulse"></div>
        <div className="w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl absolute bottom-0 right-0 animate-pulse"></div>
      </div>

      {/* Header */}
      <header className="w-full py-6 flex justify-between items-center border-b border-green-500/30 relative z-10">
        <h1 className="text-2xl md:text-3xl font-mono text-green-400 tracking-widest drop-shadow-[0_0_10px_#22c55e]">
          DARK WEB CRAWLER
        </h1>
        <nav>
          <ul className="flex gap-6 text-sm text-gray-400">
            <li className="hover:text-green-400 cursor-pointer transition">Home</li>
            <li className="hover:text-green-400 cursor-pointer transition">About</li>
            <li className="hover:text-green-400 cursor-pointer transition">GitHub</li>
            <Link href="/login">
              <li className="hover:text-green-400 cursor-pointer transition">Login</li>
            </Link>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mt-20 relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-green-400 drop-shadow-[0_0_15px_#22c55e] animate-pulse">
          Monitor Your Data Breaches
        </h2>
        <p className="mt-4 text-gray-400 max-w-2xl font-mono">
          Our crawler scans the <span className="text-purple-400">dark web</span>
          to detect compromised emails, passwords, and sensitive data.
        </p>

        {/* Input box */}
        <div className="mt-8 flex gap-2">
          <input
            type="text"
            value={string}
            onChange={(e) => setString(e.target.value)}
            placeholder="Enter Company Name or Domain..."
            className="px-4 py-3 rounded-lg bg-black border border-green-400/40 text-gray-200 w-80 focus:outline-none focus:ring-2 focus:ring-green-400 font-mono placeholder-gray-500"
          />
          <button className="px-6 py-3 bg-green-500 text-black font-bold rounded-lg hover:bg-green-400 transition shadow-[0_0_15px_#22c55e]">
            Scan
          </button>
        </div>
      </section>

      {/* Sample Results */}
      <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl relative z-10">
        {[
          { title: "3 Breaches Found", desc: "Your email was found in 3 data leaks." },
          { title: "Passwords Exposed", desc: "Leaked credentials detected on forums." },
          { title: "Last Seen: Aug 2025", desc: "Latest activity from dark web scan." }
        ].map((card, i) => (
          <div
            key={i}
            className="p-6 rounded-xl bg-black/60 border border-green-400/40 backdrop-blur hover:border-purple-400 transition transform hover:-translate-y-2 hover:shadow-[0_0_20px_#a855f7]"
          >
            <h3 className="text-lg font-semibold text-green-400 drop-shadow-[0_0_10px_#22c55e]">
              {card.title}
            </h3>
            <p className="text-sm text-gray-400 mt-2">{card.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="mt-20 py-6 text-sm text-gray-500 border-t border-green-500/30 w-full text-center relative z-10">
        © 2025 Dark Web Crawler | Built with <span className="text-green-400">Next.js</span> & <span className="text-purple-400">TailwindCSS</span>
      </footer>
    </main>
  );
}
