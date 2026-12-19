import Link from "next/link";
import Image from "next/image";
import {
  FiTruck,
  FiShield,
  FiBookOpen,
  FiHeadphones,
  FiMapPin,
  FiMail,
  FiGlobe,
  FiChevronRight,
  FiClock,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_NUMBER } from "@/data/products";

export default function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%20want%20to%20order%20vapes%20with%20express%20delivery%20in%20Noida.`;

  const productGuides = [
    { name: "Disposable Vapes", href: "/products?category=disposable" },
    { name: "Pod Systems", href: "/products?category=pods" },
    { name: "Vape Kits", href: "/products?category=pods" },
    { name: "Nicotine Salts (E-Liquids)", href: "/products?category=eliquids" },
    { name: "Replacement Coils & Pods", href: "/products/geekvape-q-replacement-pod-cartridge" },
    { name: "All Delivery Areas", href: "/vape-delivery" },
  ];

  const infoLinks = [
    { name: "Vaping Laws in India", href: "/#legal-info" },
    { name: "Is Vaping Legal in Noida?", href: "/#legal-info" },
    { name: "E-Cigarette Act, 2019", href: "/#legal-info" },
    { name: "Health Risks of Vaping", href: "/#legal-info" },
    { name: "How to Quit Vaping", href: "/#legal-info" },
    { name: "FAQs", href: "/#faq-section" },
  ];

  // Express Vape Delivery Locations in Noida & NCR (All link to canonical /vape-delivery/[slug] pages)
  const expressLocations = [
    { name: "Sector 18", slug: "sector-18-noida" },
    { name: "Sector 62", slug: "sector-62-noida" },
    { name: "Sector 50", slug: "sector-50-noida" },
    { name: "Sector 137", slug: "sector-137-noida" },
    { name: "Sector 76", slug: "sector-76-noida" },
    { name: "Sector 63", slug: "sector-63-noida" },
    { name: "Sector 15", slug: "sector-15-noida" },
    { name: "Sector 44", slug: "sector-44-botanical-garden" },
    { name: "Sector 93", slug: "sector-93-noida" },
    { name: "Sector 128", slug: "sector-128-noida" },
    { name: "Sector 144", slug: "sector-144-noida" },
    { name: "Noida Extension", slug: "noida-extension" },
    { name: "Greater Noida", slug: "greater-noida" },
    { name: "Noida Expressway", slug: "noida-expressway" },
    { name: "Sector 104", slug: "sector-104-noida" },
    { name: "Sector 100", slug: "sector-110-noida" },
    { name: "Sector 78", slug: "sector-77-78-noida" },
    { name: "Sector 52", slug: "sector-51-52-noida" },
    { name: "Sector 34", slug: "sector-32-city-centre-noida" },
    { name: "Sector 29", slug: "sector-27-29-noida" },
    { name: "Sector 12", slug: "sector-12-22-noida" },
    { name: "Sector 16", slug: "sector-16-noida" },
    { name: "Sector 27", slug: "sector-27-29-noida" },
    { name: "Sector 41", slug: "sector-41-noida" },
    { name: "Sector 75", slug: "sector-75-noida" },
    { name: "Sector 120", slug: "sector-120-121-122-noida" },
    { name: "Sector 121", slug: "sector-120-121-122-noida" },
    { name: "Sector 122", slug: "sector-120-121-122-noida" },
    { name: "Sector 125", slug: "sector-125-126-noida" },
    { name: "Sector 135", slug: "sector-135-noida" },
    { name: "Sector 142", slug: "sector-142-noida" },
    { name: "Sector 150", slug: "sector-150-noida" },
    { name: "Indirapuram", slug: "indirapuram-ghaziabad" },
    { name: "Vaishali", slug: "vaishali-vasundhara-ghaziabad" },
    { name: "Vasundhara", slug: "vaishali-vasundhara-ghaziabad" },
    { name: "Greater Noida West", slug: "noida-extension" },
    { name: "Pari Chowk", slug: "greater-noida" },
    { name: "Beta 1", slug: "greater-noida" },
    { name: "Alpha 1", slug: "greater-noida" },
    { name: "Knowledge Park", slug: "greater-noida" },
  ];

  // Natural Google High-Intent Search Queries & Landing Pages
  const topGoogleKeywords = [
    { title: "Vape Shop Noida", href: "/" },
    { title: "All Vape Devices Noida", href: "/products" },
    { title: "All Noida Delivery Areas", href: "/vape-delivery" },
    { title: "Disposable Vapes Noida", href: "/products?category=disposable" },
    { title: "Buy Vape Online Noida", href: "/products" },
    { title: "Smoke Shop Near Me", href: "/vape-delivery/vape-shop-near-me-noida" },
    { title: "Vape Home Delivery Noida", href: "/vape-delivery/vape-home-delivery-noida" },
    { title: "IQOS TEREA Noida", href: "/vape-delivery/iqos-terea-noida" },
    { title: "Elf Bar Vape Noida", href: "/vape-delivery/elf-bar-vape-noida" },
    { title: "Disposable Vape Noida", href: "/vape-delivery/disposable-vape-noida" },
    { title: "Late Night Vape Noida", href: "/vape-delivery/night-vape-delivery-noida" },
    { title: "Sector 76 Delivery", href: "/vape-delivery/sector-76-noida" },
    { title: "Sector 18 Atta Market", href: "/vape-delivery/sector-18-noida" },
    { title: "Sector 62 Electronic City", href: "/vape-delivery/sector-62-noida" },
    { title: "Sector 50 Central Hub", href: "/vape-delivery/sector-50-noida" },
    { title: "Sector 75 Noida", href: "/vape-delivery/sector-75-noida" },
    { title: "Sector 104 High Street", href: "/vape-delivery/sector-104-noida" },
    { title: "Sector 128 Wish Town", href: "/vape-delivery/sector-128-noida" },
    { title: "Sector 137 Expressway", href: "/vape-delivery/sector-137-noida" },
    { title: "Sector 142 Advant", href: "/vape-delivery/sector-142-noida" },
    { title: "Greater Noida & Pari Chowk", href: "/vape-delivery/greater-noida" },
    { title: "Noida Extension (Gaur City)", href: "/vape-delivery/noida-extension" },
    { title: "Indirapuram & Ghaziabad", href: "/vape-delivery/ghaziabad" },
    { title: "Delhi NCR Doorstep Delivery", href: "/vape-delivery/delhi-ncr" },
    { title: "Gurugram Same-Day Delivery", href: "/vape-delivery/gurugram" },
    { title: "Geek Bar Burj 80000", href: "/products/geek-bar-burj-80000-disposable-vape" },
    { title: "Lost Mary Mega 70000", href: "/products/lost-mary-mega-fullview-70000-disposable-vape" },
    { title: "Yuoto Digi 15000", href: "/products/yuoto-digi-15000-disposable-vape" },
    { title: "Elf Bar BC5000", href: "/products/ebcreate-bc5000-disposable-pod-device" },
    { title: "Voopoo Drag H40 Kit", href: "/products/voopoo-drag-h40-pro-pod-mod-kit" },
    { title: "Vaporesso XROS 5 Kit", href: "/products/vaporesso-xros-5-pod-kit" },
    { title: "Uwell Caliburn A2 Pod", href: "/products/uwell-caliburn-a2-pod-system" },
    { title: "IGET Move 50000 Puffs", href: "/products/iget-move-b50000-disposable-vape" },
    { title: "IQOS ILUMA i Prime", href: "/products/iqos-iluma-i-prime-heated-tobacco-kit" },
    { title: "Nasty Juice Nic Salt 30ml", href: "/products/nasty-juice-nic-salt-series-30ml" },
    { title: "Crown Bar 40K MegaMax", href: "/products/crown-bar-40k-megamax-disposable-vape" },
    { title: "30-45 Min Free Delivery", href: "/vape-delivery" },
    { title: "Instant UPI Doorstep Payment", href: "/contact" },
  ];

  return (
    <footer
      aria-label="Official Footer"
      className="relative bg-[#050b17] text-gray-300 border-t border-slate-800/80 overflow-hidden"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-6 relative z-10">
        {/* ========================================================= */}
        {/* TOP FLOATING CARD: 4 Highlights */}
        {/* ========================================================= */}
        <section aria-label="Store Service Highlights" className="bg-[#0b1329]/90 border border-blue-900/40 rounded-2xl p-5 sm:p-6 mb-12 shadow-2xl backdrop-blur-md">
          <h2 className="sr-only">Vape Shop Noida Service Highlights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {/* Item 1 */}
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
                <FiTruck className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white leading-snug">
                  Noida &amp; Delhi NCR Focus
                </h3>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                  Information &amp; resources for Noida, Greater Noida &amp; Delhi NCR
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
                <FiShield className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white leading-snug">
                  Verified Information
                </h3>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                  Trusted &amp; up-to-date vaping regulations
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
                <FiBookOpen className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white leading-snug">
                  Laws &amp; Safety Guide
                </h3>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                  Know India&apos;s e-cigarette rules and health guidance
                </p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
                <FiHeadphones className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white leading-snug">
                  Query Support
                </h3>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                  Get answers to your vaping-related questions
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* MAIN 4-COLUMN FOOTER BODY */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10">
          {/* Column 1: Brand & Tagline + Buttons */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block" aria-label="Vape Shop in Noida Home">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-44 brightness-0 invert">
                  <Image
                    src="/logo.webp"
                    alt="Vape Shop in Noida Logo"
                    fill
                    sizes="176px"
                    className="object-contain object-left"
                  />
                </div>
              </div>
            </Link>

            <div className="text-[11px] tracking-wider uppercase font-semibold text-blue-400">
              E-Cigarette Information &amp; Delivery Hub
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-normal">
              Your trusted platform for vaping regulations, authentic device guides, and express doorstep delivery. Enjoy genuine verified devices, scratch QR security, and lightning-fast 30-45 minute service across Sector 76, Sector 18, Greater Noida, and Delhi NCR.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#06241a] hover:bg-[#093527] border border-emerald-500 text-emerald-400 text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:shadow-emerald-500/20"
              >
                <FaWhatsapp className="w-4 h-4 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: PRODUCT GUIDES */}
          <div className="lg:col-span-2 space-y-3">
            <div className="relative inline-block pb-1">
              <h2 className="text-xs font-bold text-white uppercase tracking-wider">
                Product Guides
              </h2>
              <div className="w-8 h-0.5 bg-blue-500 mt-1 rounded-full" />
            </div>
            <ul className="space-y-2.5 text-xs text-gray-400">
              {productGuides.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between group hover:text-white transition-colors"
                  >
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {item.name}
                    </span>
                    <FiChevronRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-blue-400 transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: INFORMATION */}
          <div className="lg:col-span-3 space-y-3">
            <div className="relative inline-block pb-1">
              <h2 className="text-xs font-bold text-white uppercase tracking-wider">
                Information
              </h2>
              <div className="w-8 h-0.5 bg-blue-500 mt-1 rounded-full" />
            </div>
            <ul className="space-y-2.5 text-xs text-gray-400">
              {infoLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between group hover:text-white transition-colors"
                  >
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {item.name}
                    </span>
                    <FiChevronRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-blue-400 transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: GET IN TOUCH */}
          <div className="lg:col-span-3 space-y-3">
            <div className="relative inline-block pb-1">
              <h2 className="text-xs font-bold text-white uppercase tracking-wider">
                Get In Touch
              </h2>
              <div className="w-8 h-0.5 bg-blue-500 mt-1 rounded-full" />
            </div>

            <div className="space-y-3 text-xs text-gray-300">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <FiMapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span className="text-gray-300 leading-relaxed">
                  Shop no 38,39, Lower Ground Floor, Street 76, Market, Amarpali Silicon City, Sector 76, Noida, Uttar Pradesh 201316
                </span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2.5">
                <FiMail className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href="mailto:vapeshopnoida18@gmail.com"
                  className="text-gray-300 hover:text-blue-400 transition-colors underline-offset-2 hover:underline"
                >
                  vapeshopnoida18@gmail.com
                </a>
              </div>

              {/* Website */}
              <div className="flex items-center gap-2.5">
                <FiGlobe className="w-4 h-4 text-blue-400 shrink-0" />
                <Link
                  href="/"
                  className="text-gray-300 hover:text-blue-400 transition-colors"
                >
                  www.vapeshopinnoida.com
                </Link>
              </div>

              {/* WhatsApp Helpline */}
              <div className="flex items-center gap-2.5">
                <FaWhatsapp className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-emerald-400 transition-colors"
                >
                  +91 74191 82564 (WhatsApp Helpline)
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* EXPRESS VAPE DELIVERY LOCATIONS IN NOIDA & NCR            */}
        {/* ========================================================= */}
        <section
          aria-label="Express Vape Delivery Locations in Noida and NCR"
          className="border-t border-slate-800/80 pt-6 pb-6"
        >
          <h2 className="text-xs sm:text-[13px] font-bold text-white uppercase tracking-wider mb-3.5">
            EXPRESS VAPE DELIVERY LOCATIONS IN NOIDA &amp; NCR
          </h2>
          <div className="flex flex-wrap gap-2">
            {expressLocations.map((loc, idx) => (
              <Link
                key={`${loc.name}-${idx}`}
                href={`/vape-delivery/${loc.slug}`}
                title={`Vape Shop in ${loc.name} Noida`}
                className="text-xs bg-[#0f172a] hover:bg-[#1e293b] border border-slate-700/80 hover:border-blue-400/60 text-gray-200 hover:text-white px-3 py-1.5 rounded-lg transition-all duration-150 font-medium"
              >
                {loc.name}
              </Link>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* POPULAR NOIDA SEARCHES & TOP DEVICES                      */}
        {/* ========================================================= */}
        <section
          aria-label="Popular Local Searches and Vape Products"
          className="border-t border-slate-800/80 pt-5 pb-6"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Popular Local Searches &amp; Top Devices in Noida:
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {topGoogleKeywords.map((kw, idx) => (
              <Link
                key={idx}
                href={kw.href}
                className="text-[11px] bg-slate-900/90 hover:bg-blue-900/40 border border-slate-800 hover:border-blue-500/50 text-gray-400 hover:text-blue-300 px-2.5 py-1 rounded-md transition-all duration-150"
              >
                {kw.title}
              </Link>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* BOTTOM COPYRIGHT & POLICY BAR */}
        {/* ========================================================= */}
        <div className="border-t border-slate-800/80 pt-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © 2026 Vape Shop in Noida. All Rights Reserved.
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-gray-400">
            <Link href="/about" className="hover:text-white transition-colors">
              About Us
            </Link>
            <span>|</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
            <span>|</span>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>|</span>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
          </div>

          <div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded-full shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              <FaWhatsapp className="w-4 h-4 text-white" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
