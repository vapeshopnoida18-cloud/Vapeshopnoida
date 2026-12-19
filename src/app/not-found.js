import Link from "next/link";
import { FiArrowRight, FiHome, FiMapPin, FiShoppingBag } from "react-icons/fi";

export const metadata = {
  title: "Page Not Found | Vape Shop Noida",
  description:
    "The page you requested could not be found. Browse our authentic vape catalog or Noida sector delivery pages.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-[#f8fafc] flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-10 text-center space-y-5">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#325f98] text-xs font-bold uppercase tracking-widest">
          404 • Page Not Found
        </span>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          Looking for Vape Shop Noida?
        </h1>

        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
          This URL has moved or does not exist. Explore our 100% original disposable vapes, pod kits, and 30–45 minute free delivery sectors below.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#325f98] hover:bg-[#254977] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <FiHome className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-gray-50 border border-gray-300 text-gray-800 text-xs sm:text-sm font-semibold transition-colors"
          >
            <FiShoppingBag className="w-4 h-4" />
            <span>All Vape Products</span>
          </Link>

          <Link
            href="/vape-delivery"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-semibold transition-colors"
          >
            <FiMapPin className="w-4 h-4" />
            <span>Noida Sectors</span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
