import Navbar from "@/components/Navbar";
import ListingForm from "@/components/ListingForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewListingPage() {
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
          <h1 className="text-2xl font-bold text-gray-900">Add New Listing</h1>
          <p className="text-gray-500 text-sm mt-1">Fill in the details below to publish your property listing.</p>
        </div>
        <ListingForm mode="create" />
      </div>
    </div>
  );
}
