import Link from "next/link";
import { FiMapPin, FiClock, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_NUMBER } from "@/data/products";

export default function ServiceAreas() {
  const areas = [
    {
      name: "Sector 18 & Atta Market",
      slug: "sector-18-noida",
      subtext: "Central Commercial & Retail Hub",
      badge: "30 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 62 & Electronic City",
      slug: "sector-62-noida",
      subtext: "Corporate Tech Parks & Institutional Area",
      badge: "35 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 76 & Silicon City",
      slug: "sector-76-noida",
      subtext: "Express Hub & Storefront Vicinity",
      badge: "15-20 Mins",
      badgeStyle: "bg-blue-50 text-[#325f98] border border-blue-200/60",
    },
    {
      name: "Sector 75 & 78 Capetown",
      slug: "sector-75-noida",
      subtext: "High-Rise Gated Residential Societies",
      badge: "15-20 Mins",
      badgeStyle: "bg-blue-50 text-[#325f98] border border-blue-200/60",
    },
    {
      name: "Sector 74, 77 & 78 Noida",
      slug: "sector-74-noida",
      subtext: "Cape Town, Prateek Wisteria & Moderne",
      badge: "15 Mins",
      badgeStyle: "bg-blue-50 text-[#325f98] border border-blue-200/60",
    },
    {
      name: "Sector 51 & 52 Metro Hub",
      slug: "sector-52-noida",
      subtext: "Blue/Aqua Line Metro & Kendriya Vihar",
      badge: "20 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 37 Botanical Garden",
      slug: "sector-37-noida",
      subtext: "Botanical Garden Metro & Arun Vihar",
      badge: "25-30 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 120 & 121 Cleo County",
      slug: "sector-120-noida",
      subtext: "Cleo County, Prateek Laurel & Zodiac",
      badge: "20-25 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 150 Luxury Societies",
      slug: "sector-150-noida",
      subtext: "ATS, Godrej, Tata Eureka & Ace Parkway",
      badge: "35-40 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 50 & Central Noida",
      slug: "sector-50-noida",
      subtext: "Central Residential Sectors & Markets",
      badge: "25 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 104 & Starling Mall",
      slug: "sector-104-noida",
      subtext: "High-Street Cafes & Sector 100/105 Belt",
      badge: "25-30 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 137 & Expressway",
      slug: "sector-137-noida",
      subtext: "Expressway High-Rise Condominiums",
      badge: "35 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 128 Jaypee Wish Town",
      slug: "sector-128-noida",
      subtext: "Jaypee Wish Town & Golf Course Societies",
      badge: "25-35 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Sector 142 & Advant Navis",
      slug: "sector-142-noida",
      subtext: "Corporate IT Park & Commercial Corridor",
      badge: "30-35 Mins",
      badgeStyle: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    },
    {
      name: "Greater Noida & Pari Chowk",
      slug: "greater-noida",
      subtext: "Knowledge Park, Delta & Alpha Sectors",
      badge: "45 Mins",
      badgeStyle: "bg-indigo-50 text-indigo-700 border border-indigo-200/60",
    },
    {
      name: "Noida Extension (Gaur City)",
      slug: "noida-extension",
      subtext: "Greater Noida West High-Rise Belt",
      badge: "35-45 Mins",
      badgeStyle: "bg-indigo-50 text-indigo-700 border border-indigo-200/60",
    },
    {
      name: "Indirapuram & Ghaziabad",
      slug: "ghaziabad",
      subtext: "Indirapuram, Vaishali & Vasundhara Fleet",
      badge: "Same Day",
      badgeStyle: "bg-amber-50 text-amber-700 border border-amber-200/60",
    },
  ];

  return (
    <section
      aria-label="Doorstep Service Areas Across Noida and NCR"
      className="site-section site-container"
    >
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 sm:p-8 md:p-10 transition-all">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <span className="text-[11px] sm:text-xs font-bold text-[#325f98] uppercase tracking-widest block mb-1.5">
            LOCAL DELIVERY HUBS
          </span>
          <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight mb-2 sm:mb-2.5">
            Express Vape Delivery Coverage in Noida
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Enjoy 100% Free Express 30-45 Min Doorstep Delivery across all residential and commercial sectors in Noida, Greater Noida, Ghaziabad, Delhi, and Gurugram.
          </p>
        </div>

        {/* Area Cards Grid with Direct Internal Links for Google Indexing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {areas.map((area) => (
            <Link
              key={area.slug}
              href={`/vape-delivery/${area.slug}`}
              title={`View Vape Delivery in ${area.name}`}
              className="group relative bg-white hover:bg-gray-50/70 rounded-2xl border border-gray-200/85 hover:border-[#325f98]/40 hover:shadow-md hover:shadow-[#325f98]/8 transition-all duration-200 p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Location Pin Icon */}
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#325f98]/10 text-[#325f98] group-hover:bg-[#325f98] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200 shadow-xs">
                  <FiMapPin className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                </div>

                {/* Title & Subtext */}
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-gray-900 truncate group-hover:text-[#325f98] transition-colors">
                    {area.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-gray-500 mt-0.5">
                    <FiClock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="truncate">{area.subtext}</span>
                  </div>
                </div>
              </div>

              {/* Status Badge & Arrow */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span
                  className={`text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${area.badgeStyle}`}
                >
                  {area.badge}
                </span>
                <FiArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#325f98] group-hover:translate-x-0.5 transition-all" />
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Trust Micro-Bar */}
        <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-600 font-medium">
          <span className="flex items-center gap-1.5 text-gray-700">
            <FiCheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>30-45 Mins Free Delivery in All Sectors</span>
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="flex items-center gap-1.5 text-gray-700">
            <FiCheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>100% Free Shipping &amp; Instant UPI</span>
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <Link
            href="/vape-delivery"
            className="inline-flex items-center gap-1 text-[#325f98] font-bold hover:underline"
          >
            <span>View All 35+ Noida &amp; NCR Locations</span>
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span className="hidden sm:inline text-gray-300">•</span>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20there%2C%20what%20is%20the%20delivery%20time%20to%20my%20sector%20in%20Noida%3F`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#325f98] font-semibold hover:underline"
          >
            <FaWhatsapp className="w-3.5 h-3.5 text-emerald-600" />
            <span>Check My Sector Delivery Time</span>
          </a>
        </div>
      </div>
    </section>
  );
}
