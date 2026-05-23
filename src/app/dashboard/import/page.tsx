"use client";

import Navbar from "@/components/Navbar";
import CsvUpload from "@/components/CsvUpload";
import { CsvRow } from "@/components/CsvUpload";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ImportPage() {
  const handleImport = async (rows: CsvRow[]) => {
    await fetch("/api/listings/bulk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rows, agentEmail: "demo@homevista.com" }),
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Bulk CSV Import</h1>
          <p className="text-gray-500 text-sm mt-1">
            Import multiple listings at once using a CSV file. Download the template to get started.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <CsvUpload onImport={handleImport} />
        </div>

        <div className="bg-blue-50 rounded-2xl p-5 text-sm text-blue-700">
          <p className="font-semibold mb-2">Tips for a successful import:</p>
          <ul className="space-y-1 list-disc list-inside text-blue-600">
            <li>Download the template and fill it in using Excel or Google Sheets</li>
            <li>Image URLs must be publicly accessible (Cloudinary, Unsplash, etc.)</li>
            <li>Separate multiple amenities with commas: <code className="bg-blue-100 px-1 rounded">Pool,Garage,AC</code></li>
            <li>Valid property types: HOUSE, CONDO, TOWNHOUSE, APARTMENT, LAND</li>
            <li>Valid statuses: ACTIVE, DRAFT, PENDING, SOLD</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
