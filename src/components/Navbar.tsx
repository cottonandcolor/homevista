"use client";

import Link from "next/link";
import { useState } from "react";
import { Home, Menu, X, Heart, LayoutDashboard, PlusCircle } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
            <Home className="w-6 h-6" />
            HomeVista
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/listings" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Browse Listings
            </Link>
            <Link href="/favorites" className="text-gray-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-1">
              <Heart className="w-4 h-4" /> Favorites
            </Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-1">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Link>
            <Link
              href="/dashboard/new"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-1"
            >
              <PlusCircle className="w-4 h-4" /> Add Listing
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-2">
          <Link href="/listings" className="block py-2 text-gray-700 font-medium" onClick={() => setOpen(false)}>
            Browse Listings
          </Link>
          <Link href="/favorites" className="block py-2 text-gray-700 font-medium" onClick={() => setOpen(false)}>
            Favorites
          </Link>
          <Link href="/dashboard" className="block py-2 text-gray-700 font-medium" onClick={() => setOpen(false)}>
            Dashboard
          </Link>
          <Link href="/dashboard/new" className="block py-2 text-blue-600 font-semibold" onClick={() => setOpen(false)}>
            + Add Listing
          </Link>
        </div>
      )}
    </nav>
  );
}
