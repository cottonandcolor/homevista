import Link from "next/link";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import { Home, TrendingUp, Shield, Clock, ChevronRight } from "lucide-react";

const STATS = [
  { label: "Active Listings", value: "12,400+" },
  { label: "Cities Covered", value: "850+" },
  { label: "Homes Sold", value: "48,000+" },
  { label: "Happy Clients", value: "32,000+" },
];

const PROPERTY_TYPES = [
  { label: "Houses", icon: "🏠", href: "/listings?type=HOUSE" },
  { label: "Condos", icon: "🏢", href: "/listings?type=CONDO" },
  { label: "Apartments", icon: "🏗️", href: "/listings?type=APARTMENT" },
  { label: "Townhouses", icon: "🏘️", href: "/listings?type=TOWNHOUSE" },
  { label: "Land", icon: "🌳", href: "/listings?type=LAND" },
];

const FEATURES = [
  { icon: TrendingUp, title: "Best Market Prices", desc: "Access real-time market data and get the best deal on every property." },
  { icon: Shield, title: "Verified Listings", desc: "Every listing is verified by our team before going live." },
  { icon: Clock, title: "Fast & Easy", desc: "Add a listing in under 5 minutes. Browse and filter in seconds." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <section
        className="relative min-h-[600px] flex items-center justify-center px-4"
        style={{
          background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #0ea5e9 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=60')", backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="relative z-10 max-w-3xl w-full text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Home className="w-4 h-4" /> Find Your Dream Home
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Discover the Perfect<br />
            <span className="text-sky-300">Place to Live</span>
          </h1>
          <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">
            Browse thousands of listings, connect with agents, and find your home — all in one place.
          </p>
          <SearchBar />
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-blue-200 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Browse by Type</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {PROPERTY_TYPES.map((pt) => (
            <Link
              key={pt.label}
              href={pt.href}
              className="flex flex-col items-center gap-2 bg-white rounded-2xl px-8 py-6 shadow-sm hover:shadow-md hover:border-blue-300 border border-gray-100 transition-all min-w-28"
            >
              <span className="text-3xl">{pt.icon}</span>
              <span className="font-medium text-gray-700 text-sm">{pt.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-10 text-center">Why HomeVista?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="text-center p-6">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to list your property?</h2>
        <p className="text-blue-100 mb-8 text-lg">Add a single listing or bulk import via CSV — it&apos;s free to get started.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/dashboard/new"
            className="bg-white text-blue-600 font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors flex items-center gap-2"
          >
            Add a Listing <ChevronRight className="w-4 h-4" />
          </Link>
          <Link
            href="/listings"
            className="border border-white/50 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors"
          >
            Browse Listings
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
        <p>© {new Date().getFullYear()} HomeVista. Built with Next.js & Prisma.</p>
      </footer>
    </div>
  );
}
