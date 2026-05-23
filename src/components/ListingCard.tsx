"use client";

import Link from "next/link";
import Image from "next/image";
import { Bed, Bath, Square, MapPin, Heart } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Listing } from "@/lib/types";
import { useState, useEffect } from "react";

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  SOLD: "bg-red-100 text-red-700",
  DRAFT: "bg-gray-100 text-gray-600",
};

interface ListingCardProps {
  listing: Listing;
  isFavorited?: boolean;
  onToggleFavorite?: (id: string) => void;
}

export default function ListingCard({ listing, isFavorited = false, onToggleFavorite }: ListingCardProps) {
  const [favorited, setFavorited] = useState(isFavorited);

  useEffect(() => {
    const stored: string[] = JSON.parse(localStorage.getItem("homevista_favorites") || "[]");
    setFavorited(stored.includes(listing.id));
  }, [listing.id]);

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    const next = !favorited;
    setFavorited(next);
    const stored: string[] = JSON.parse(localStorage.getItem("homevista_favorites") || "[]");
    const updated = next
      ? [...new Set([...stored, listing.id])]
      : stored.filter((id) => id !== listing.id);
    localStorage.setItem("homevista_favorites", JSON.stringify(updated));
    onToggleFavorite?.(listing.id);
  };

  const imageUrl = listing.images?.[0] || "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80";

  return (
    <Link href={`/listings/${listing.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
        <div className="relative h-52 overflow-hidden">
          <Image
            src={imageUrl}
            alt={listing.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-3 left-3">
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${STATUS_COLORS[listing.status] || STATUS_COLORS.ACTIVE}`}>
              {listing.status}
            </span>
          </div>
          <button
            onClick={handleFavorite}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all ${
              favorited ? "bg-red-500 text-white" : "bg-white/80 text-gray-500 hover:bg-white hover:text-red-500"
            }`}
          >
            <Heart className="w-4 h-4" fill={favorited ? "currentColor" : "none"} />
          </button>
          <div className="absolute bottom-3 left-3">
            <span className="bg-white/90 backdrop-blur-sm text-blue-600 text-xs font-semibold px-2 py-1 rounded-full">
              {listing.type}
            </span>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 text-base leading-snug line-clamp-1 group-hover:text-blue-600 transition-colors">
              {listing.title}
            </h3>
            <span className="text-blue-600 font-bold text-base whitespace-nowrap">
              {formatPrice(listing.price)}
            </span>
          </div>

          <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{listing.city}, {listing.state}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-gray-50 pt-3">
            <span className="flex items-center gap-1">
              <Bed className="w-4 h-4 text-gray-400" />
              {listing.beds} Beds
            </span>
            <span className="flex items-center gap-1">
              <Bath className="w-4 h-4 text-gray-400" />
              {listing.baths} Baths
            </span>
            <span className="flex items-center gap-1">
              <Square className="w-4 h-4 text-gray-400" />
              {listing.sqft.toLocaleString()} sqft
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
