"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <h1 className="text-xl font-bold">My App</h1>
      <nav className="space-x-4">
        <link rel="stylesheet" href="/login" >
         <button className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600">
            Login
          </button>
        </link>
        <Link href="/signup">
          <button className="bg-green-500 px-4 py-2 rounded hover:bg-green-600">
            Signup
          </button>
        </Link>
      </nav>
    </header>
  );
}
