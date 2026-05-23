"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import MortgageCalculator from "@/components/MortgageCalculator";
import { Listing } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import {
  Bed, Bath, Square, MapPin, Calendar, Ruler,
  Heart, Share2, ArrowLeft, CheckCircle, Phone, Mail,
  ChevronLeft, ChevronRight
} from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  SOLD: "bg-red-100 text-red-700",
  DRAFT: "bg-gray-100 text-gray-600",
};

const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
];

export default function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [imgIndex, setImgIndex] = useState(0);
  const [favorited, setFavorited] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch(`/api/listings/${id}`)
      .then((r) => r.json())
      .then((data) => { setListing(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="text-center py-32">
          <p className="text-5xl mb-4">🏚️</p>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Listing not found</h2>
          <Link href="/listings" className="text-blue-600 hover:underline">Back to listings</Link>
        </div>
      </div>
    );
  }

  const images = listing.images?.length ? listing.images : PLACEHOLDER_IMAGES;
  const amenitiesList = listing.amenities?.length ? listing.amenities : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Back */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-200">
              <div className="relative h-80 sm:h-[480px]">
                <Image
                  src={images[imgIndex]}
                  alt={listing.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 67vw"
                  priority
                />
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() => setImgIndex((i) => (i - 1 + images.length) % images.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                      onClick={() => setImgIndex((i) => (i + 1) % images.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-700" />
                    </button>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setImgIndex(i)}
                          className={`w-2 h-2 rounded-full transition-all ${i === imgIndex ? "bg-white w-5" : "bg-white/60"}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 p-3 overflow-x-auto">
                  {images.map((src, i) => (
                    <button
                      key={i}
                      onClick={() => setImgIndex(i)}
                      className={`relative w-20 h-16 shrink-0 rounded-xl overflow-hidden border-2 transition-all ${i === imgIndex ? "border-blue-500" : "border-transparent opacity-70"}`}
                    >
                      <Image src={src} alt="" fill className="object-cover" sizes="80px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Title & Status */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STATUS_COLORS[listing.status]}`}>
                      {listing.status}
                    </span>
                    <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-2 py-0.5 rounded-full">
                      {listing.type}
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900">{listing.title}</h1>
                  <div className="flex items-center gap-1.5 text-gray-500 mt-1">
                    <MapPin className="w-4 h-4" />
                    <span>{listing.address}, {listing.city}, {listing.state} {listing.zip}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600">{formatPrice(listing.price)}</div>
                  <div className="text-sm text-gray-400">
                    {listing.sqft ? `${Math.round(listing.price / listing.sqft).toLocaleString()}/sqft` : ""}
                  </div>
                </div>
              </div>

              {/* Key Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-5 border-t border-gray-100">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                    <Bed className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-bold text-gray-800">{listing.beds}</div>
                  <div className="text-xs text-gray-400">Bedrooms</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                    <Bath className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-bold text-gray-800">{listing.baths}</div>
                  <div className="text-xs text-gray-400">Bathrooms</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                    <Square className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-bold text-gray-800">{listing.sqft?.toLocaleString()}</div>
                  <div className="text-xs text-gray-400">Sq Ft</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-gray-400 mb-1">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-bold text-gray-800">{listing.yearBuilt || "—"}</div>
                  <div className="text-xs text-gray-400">Year Built</div>
                </div>
              </div>

              {listing.lotSize && (
                <div className="flex items-center gap-2 mt-3 text-sm text-gray-500">
                  <Ruler className="w-4 h-4" />
                  <span>Lot size: {listing.lotSize.toLocaleString()} sqft</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-semibold text-gray-800 mb-3">About this Property</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{listing.description || "No description provided."}</p>
            </div>

            {/* Amenities */}
            {amenitiesList.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="font-semibold text-gray-800 mb-4">Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {amenitiesList.map((a) => (
                    <div key={a} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Map Embed */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="font-semibold text-gray-800 mb-4">Location</h2>
              <div className="rounded-xl overflow-hidden border border-gray-100">
                <iframe
                  title="Property Location"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(`${listing.address}, ${listing.city}, ${listing.state}`)}&output=embed`}
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            {/* Action Buttons */}
            <div className="bg-white rounded-2xl p-5 shadow-sm flex gap-3">
              <button
                onClick={() => setFavorited(!favorited)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border font-medium text-sm transition-all ${
                  favorited
                    ? "bg-red-50 border-red-200 text-red-600"
                    : "border-gray-200 text-gray-600 hover:border-red-200 hover:text-red-500"
                }`}
              >
                <Heart className="w-4 h-4" fill={favorited ? "currentColor" : "none"} />
                {favorited ? "Saved" : "Save"}
              </button>
              <button
                onClick={handleShare}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:border-blue-200 hover:text-blue-500 font-medium text-sm transition-all"
              >
                <Share2 className="w-4 h-4" />
                {copied ? "Copied!" : "Share"}
              </button>
            </div>

            {/* Contact Agent */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-4">Contact Agent</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-lg">
                  {listing.agent?.name?.[0] || "A"}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{listing.agent?.name || "Agent"}</p>
                  <p className="text-xs text-gray-400">{listing.agent?.email}</p>
                </div>
              </div>
              <div className="space-y-2">
                <a
                  href={`mailto:${listing.agent?.email}?subject=Inquiry about ${listing.title}`}
                  className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors"
                >
                  <Mail className="w-4 h-4" /> Email Agent
                </a>
                <a
                  href="tel:+15555555555"
                  className="flex items-center justify-center gap-2 w-full border border-gray-200 text-gray-700 py-2.5 rounded-xl font-medium text-sm hover:bg-gray-50 transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call Agent
                </a>
              </div>
            </div>

            {/* Mortgage Calculator */}
            <MortgageCalculator defaultPrice={listing.price} />
          </div>
        </div>
      </div>
    </div>
  );
}
