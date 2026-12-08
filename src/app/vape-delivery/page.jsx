import Link from "next/link";
import { FiMapPin, FiClock, FiArrowRight, FiCheckCircle, FiShield } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { locations } from "@/data/locations";
import { WHATSAPP_NUMBER } from "@/data/products";
import { SITE_URL } from "@/data/siteConfig";

export const metadata = {
  title: "Vape Delivery Locations in Noida & NCR | Vape Shop Noida",
  description:
    "Explore all 27+ Noida sectors & Delhi NCR locations served by Vape Shop Noida with 15-45 min free express doorstep delivery. Sector 18, 62, 76, 137, Greater Noida & more.",
  keywords: [
    "vape shop noida locations",
    "vape delivery noida sectors",
    "vape shop in noida sector 18",
    "vape shop in noida sector 62",
    "vape shop in noida sector 76",
    "vape shop in noida sector 137",
    "vape delivery greater noida",
    "vape delivery delhi ncr",
  ],
  alternates: {
    canonical: `${SITE_URL}/vape-delivery`,
  },
  openGraph: {
    title: "Vape Delivery Locations in Noida & NCR | Vape Shop Noida",
    description:
      "Free 15-45 min express vape delivery across all Noida sectors, Expressway, Greater Noida, Ghaziabad, Delhi & Gurugram.",
    url: `${SITE_URL}/vape-delivery`,
    siteName: "Vape Shop Noida",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/herobanner/banner3.webp`,
        width: 1600,
        height: 658,
        alt: "Vape Shop Noida Delivery Areas",
      },
    ],
  },
};

export default function VapeDeliveryHubPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Vape Shop Noida, please share delivery time for my Noida sector."
  )}`;

  const hubJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/vape-delivery#webpage`,
        url: `${SITE_URL}/vape-delivery`,
        name: "Vape Delivery Locations in Noida & Delhi NCR",
        description:
          "Complete directory of Noida sectors, Expressway hubs, Greater Noida, Ghaziabad, Delhi NCR, and Gurugram areas with express vape delivery.",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: SITE_URL,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Delivery Locations",
              item: `${SITE_URL}/vape-delivery`,
            },
          ],
        },
      },
      {
        "@type": "ItemList",
        name: "Vape Shop Noida Delivery Locations",
        itemListElement: locations.map((loc, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `Vape Shop in ${loc.name}`,
          url: `${SITE_URL}/vape-delivery/${loc.slug}`,
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#f8fafc] text-gray-900 py-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 space-y-6 sm:space-y-8">
        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-10 text-center">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-gray-400 mb-3 flex items-center justify-center gap-2"
          >
            <Link href="/" className="hover:text-[#325f98] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Delivery Locations</span>
          </nav>

          <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold text-[#325f98] bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full uppercase tracking-widest mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {locations.length} Active Noida &amp; NCR Delivery Zones
          </span>

          <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
            Vape Shop Noida – <span className="text-[#325f98]">All Delivery Locations</span>
          </h1>

          <p className="text-xs sm:text-sm text-gray-600 mt-3 max-w-2xl mx-auto leading-relaxed">
            Dispatched directly from our Sector 76 Amarpali Silicon City hub. Select your Noida sector or NCR locality below for 15-45 minute free express doorstep delivery with scratch QR verification and instant UPI.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-gray-700">
            <span className="inline-flex items-center gap-1.5">
              <FiCheckCircle className="w-4 h-4 text-emerald-600" />
              100% Free Express Delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiShield className="w-4 h-4 text-[#325f98]" />
              Scratch QR Verified Original Stock
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {locations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/vape-delivery/${loc.slug}`}
              className="group bg-white rounded-2xl border border-gray-200/85 hover:border-[#325f98]/50 hover:shadow-lg transition-all duration-200 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#325f98]/10 text-[#325f98] group-hover:bg-[#325f98] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <FiMapPin className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    <FiClock className="w-3 h-3" />
                    {loc.deliveryTime}
                  </span>
                </div>

                <h2 className="text-base font-bold text-gray-900 group-hover:text-[#325f98] transition-colors">
                  Vape Shop in {loc.name}
                </h2>
                <p className="text-xs text-gray-500 mt-1">{loc.subtext}</p>
                <p className="text-xs text-gray-600 mt-2.5 line-clamp-2 leading-relaxed">
                  {loc.intro}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#325f98]">
                <span>View {loc.name} Delivery</span>
                <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
