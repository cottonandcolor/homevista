"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import ListingCard from "@/components/ListingCard";
import { Listing } from "@/lib/types";
import { Heart } from "lucide-react";
import Link from "next/link";

const FAVORITES_KEY = "homevista_favorites";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]") as string[];
    if (stored.length === 0) { setLoading(false); return; }

    Promise.all(stored.map((id) => fetch(`/api/listings/${id}`).then((r) => r.json())))
      .then((data) => {
        setFavorites(data.filter((d) => d && d.id));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleToggle = (id: string) => {
    const stored = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]") as string[];
    const updated = stored.filter((s) => s !== id);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    setFavorites((prev) => prev.filter((l) => l.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
            <Heart className="w-5 h-5 text-red-500" fill="currentColor" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Saved Listings</h1>
            <p className="text-gray-500 text-sm">{favorites.length} saved propert{favorites.length !== 1 ? "ies" : "y"}</p>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-24">
            <Heart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-700 mb-2">No saved listings yet</h2>
            <p className="text-gray-400 mb-6">Click the heart icon on any listing to save it here.</p>
            <Link
              href="/listings"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Browse Listings
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {favorites.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                isFavorited
                onToggleFavorite={handleToggle}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
