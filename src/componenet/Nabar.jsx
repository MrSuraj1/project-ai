import { useState } from "react";
import { TfiAlignJustify } from "react-icons/tfi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="border-b border-blue-200 px-4 py-3">
      <div className="flex items-center justify-between">

        <h1 className="text-xl font-bold text-red-700 border px-3 py-1">
          AI-Smart-Expense
        </h1>

        <div className="hidden sm:flex gap-4">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/dashboard" className="hover:text-blue-600">CREATE</a>
          <a href="/profile" className="hover:text-blue-600">LOGIN</a>
        </div>

        <button
          className="sm:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <TfiAlignJustify />
        </button>
      </div>

      {menuOpen && (
        <div className="sm:hidden flex flex-col mt-3 gap-2">
          <a href="/" className="border p-2 rounded">Home</a>
          <a href="/dashboard" className="border p-2 rounded">Dashboard</a>
          <a href="/profile" className="border p-2 rounded">Profile</a>
        </div>
      )}
    </nav>
  );
}
