"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { Listing } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import {
  PlusCircle, Edit2, Trash2, FileSpreadsheet,
  TrendingUp, Home, Eye, Clock, Loader2, MoreVertical
} from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  PENDING: "bg-yellow-100 text-yellow-700",
  SOLD: "bg-red-100 text-red-700",
  DRAFT: "bg-gray-100 text-gray-600",
};

const STATUS_OPTIONS = ["ACTIVE", "PENDING", "SOLD", "DRAFT"];

export default function DashboardPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    const res = await fetch("/api/listings?status=ALL&limit=100");
    const data = await res.json();
    setListings(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this listing? This cannot be undone.")) return;
    setDeletingId(id);
    await fetch(`/api/listings/${id}`, { method: "DELETE" });
    setListings((prev) => prev.filter((l) => l.id !== id));
    setDeletingId(null);
  };

  const handleStatusChange = async (id: string, status: string) => {
    setUpdatingId(id);
    const res = await fetch(`/api/listings/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const updated = await res.json();
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, status: updated.status } : l)));
    setUpdatingId(null);
  };

  const filtered = statusFilter === "ALL"
    ? listings
    : listings.filter((l) => l.status === statusFilter);

  const stats = [
    { label: "Total Listings", value: listings.length, icon: Home, color: "bg-blue-50 text-blue-600" },
    { label: "Active", value: listings.filter((l) => l.status === "ACTIVE").length, icon: TrendingUp, color: "bg-green-50 text-green-600" },
    { label: "Pending", value: listings.filter((l) => l.status === "PENDING").length, icon: Clock, color: "bg-yellow-50 text-yellow-600" },
    { label: "Sold", value: listings.filter((l) => l.status === "SOLD").length, icon: Eye, color: "bg-red-50 text-red-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
            <p className="text-gray-500 text-sm mt-0.5">Manage your property listings</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/dashboard/import"
              className="flex items-center gap-2 border border-gray-200 bg-white text-gray-700 px-4 py-2 rounded-xl font-medium text-sm hover:border-green-300 hover:text-green-600 transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4" /> CSV Import
            </Link>
            <Link
              href="/dashboard/new"
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors"
            >
              <PlusCircle className="w-4 h-4" /> Add Listing
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold text-gray-800">{s.value}</div>
              <div className="text-sm text-gray-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 mb-5 overflow-x-auto">
          {["ALL", ...STATUS_OPTIONS].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                statusFilter === s
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-blue-300"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Listings Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20 gap-3 text-gray-400">
            <Loader2 className="w-6 h-6 animate-spin" /> Loading...
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
            <p className="text-4xl mb-3">📋</p>
            <p className="text-gray-500 font-medium">No listings yet</p>
            <Link href="/dashboard/new" className="mt-3 inline-block text-blue-600 text-sm hover:underline">
              Add your first listing →
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Property</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Price</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Details</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((listing) => {
                    const img = listing.images?.[0] || "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=200&q=60";
                    return (
                      <tr key={listing.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative w-14 h-10 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                              <Image src={img} alt="" fill className="object-cover" sizes="56px" />
                            </div>
                            <div className="min-w-0">
                              <Link
                                href={`/listings/${listing.id}`}
                                className="font-medium text-gray-800 hover:text-blue-600 truncate block max-w-44"
                              >
                                {listing.title}
                              </Link>
                              <span className="text-xs text-gray-400 truncate block">{listing.city}, {listing.state}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-semibold text-gray-800">{formatPrice(listing.price)}</td>
                        <td className="px-4 py-3 text-gray-500">{listing.type}</td>
                        <td className="px-4 py-3">
                          <select
                            value={listing.status}
                            onChange={(e) => handleStatusChange(listing.id, e.target.value)}
                            disabled={updatingId === listing.id}
                            className={`text-xs font-semibold px-2 py-1 rounded-full border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400 ${STATUS_COLORS[listing.status]}`}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3 text-gray-500 text-xs">
                          {listing.beds}bd · {listing.baths}ba · {listing.sqft?.toLocaleString()} sqft
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <Link
                              href={`/dashboard/edit/${listing.id}`}
                              className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => handleDelete(listing.id)}
                              disabled={deletingId === listing.id}
                              className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50"
                            >
                              {deletingId === listing.id
                                ? <Loader2 className="w-4 h-4 animate-spin" />
                                : <Trash2 className="w-4 h-4" />
                              }
                            </button>
                            <Link
                              href={`/listings/${listing.id}`}
                              className="p-2 rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
