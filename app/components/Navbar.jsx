"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar({ onToggleSidebar, isSidebarOpen }) {
  const router = useRouter();
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const savedBalance = localStorage.getItem("balance");
    setBalance(savedBalance ? parseFloat(savedBalance) : 0);
  }, []);

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md w-full fixed top-0 left-0 z-50">
      <h1 className="text-2xl font-bold text-blue-600">Social Dashboard</h1>

      <div className="flex items-center gap-4">
        {/* 💰 Balance */}
        <div className="flex items-center bg-gray-100 text-gray-800 px-2 py-1 rounded-lg shadow-sm sm:px-4 sm:py-2">
          <span className="ml-1 text-blue-600 font-bold">
            ${balance.toFixed(2)}
          </span>
        </div>

        {/* 🚀 Fund Button */}
        <button
          onClick={() => router.push("/fund")}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-2 py-1 rounded-lg hover:opacity-90 transition sm:px-4 sm:py-2"
        >
          Fund Account
        </button>

        {/* 🍔 Hamburger Menu or X (mobile) */}
        <button
          className="sm:hidden p-2 rounded-md border border-gray-300 hover:bg-gray-100"
          onClick={onToggleSidebar}
        >
          {isSidebarOpen ? (
            <X className="w-6 h-6 text-gray-800" />
          ) : (
            <Menu className="w-6 h-6 text-gray-800" />
          )}
        </button>
      </div>
    </nav>
  );
}