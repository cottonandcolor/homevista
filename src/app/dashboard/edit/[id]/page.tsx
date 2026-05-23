"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import ListingForm from "@/components/ListingForm";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Listing } from "@/lib/types";

export default function EditListingPage() {
  const { id } = useParams<{ id: string }>();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/listings/${id}`)
      .then((r) => r.json())
      .then((data) => { setListing(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Edit Listing</h1>
          <p className="text-gray-500 text-sm mt-1">Update your property listing details.</p>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-24 gap-3 text-gray-400">
            <Loader2 className="w-6 h-6 animate-spin" /> Loading listing...
          </div>
        ) : !listing ? (
          <div className="text-center py-20 text-gray-500">
            Listing not found.{" "}
            <Link href="/dashboard" className="text-blue-600 hover:underline">Go back</Link>
          </div>
        ) : (
          <ListingForm listing={listing} mode="edit" />
        )}
      </div>
    </div>
  );
}
