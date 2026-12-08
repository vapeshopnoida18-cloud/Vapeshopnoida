import Link from "next/link";

export default function SeoLegalInfo() {
  const cards = [
    {
      title: "Noida Express (30–45m)",
      titleColor: "text-[#325f98]",
      text: "Direct doorstep dispatch to Sector 18 (Atta Market), Sector 50, Sector 62, Sector 75, Sector 76, Sector 137, and all Noida residential sectors with Instant UPI payment.",
    },
    {
      title: "Greater Noida & Expressway Delivery",
      titleColor: "text-indigo-800",
      text: "Fast same-day express couriers along Noida-Greater Noida Expressway, Pari Chowk, Knowledge Park, Delta, Beta, and Greater Noida West (Noida Extension).",
    },
    {
      title: "Delhi NCR & Regional Coverage",
      titleColor: "text-rose-800",
      text: "Same-day delivery to Indirapuram, Vaishali, Vasundhara, Mayur Vihar, and surrounding Delhi NCR localities with 100% authentic scratch verification QR code.",
    },
  ];

  const trendingSearches = [
    { label: "Geek Bar Burj 80K", href: "/products/geek-bar-burj-80000-disposable-vape" },
    { label: "Yuoto Digi 15000", href: "/products/yuoto-digi-15000-disposable-vape" },
    { label: "Crown Bar 40K MegaMax", href: "/products/crown-bar-40k-megamax-disposable-vape" },
    { label: "Lost Mary 70K Fullview", href: "/products/lost-mary-mega-fullview-70000-disposable-vape" },
    { label: "Elf Bar BC5000", href: "/products/ebcreate-bc5000-disposable-pod-device" },
    { label: "Voopoo Drag H40 Pro", href: "/products/voopoo-drag-h40-pro-pod-mod-kit" },
    { label: "Vaporesso XROS 5", href: "/products/vaporesso-xros-5-pod-kit" },
    { label: "Uwell Caliburn A2", href: "/products/uwell-caliburn-a2-pod-system" },
    { label: "IGET Move 50000", href: "/products/iget-move-b50000-disposable-vape" },
    { label: "Nasty Juice Nic Salt", href: "/products/nasty-juice-nic-salt-series-30ml" },
    { label: "Vape Delivery Sector 18", href: "/vape-delivery/sector-18-noida" },
    { label: "Sector 62 Electronic City", href: "/vape-delivery/sector-62-noida" },
    { label: "Sector 137 Expressway", href: "/vape-delivery/sector-137-noida" },
    { label: "Atta Market Vape Delivery", href: "/vape-delivery/sector-18-noida" },
    { label: "Sector 76 Silicon City", href: "/vape-delivery/sector-76-noida" },
    { label: "All Noida Delivery Sectors", href: "/vape-delivery" },
  ];

  return (
    <section
      id="legal-info"
      aria-label="Local Coverage and Information"
      className="site-section site-container"
    >
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.04)] p-5 sm:p-8 md:p-10 transition-all">
        {/* Top Header */}
        <div className="text-left mb-6 sm:mb-8">
          <h2 className="text-base sm:text-xl md:text-2xl font-extrabold text-gray-900 tracking-tight mb-2 sm:mb-2.5">
            Authentic Vapes, Pods &amp; E-Liquids Delivery Across Noida
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-4xl font-normal">
            Your trusted destination for 100% genuine vaping devices, disposable pod bars, refillable kits, and imported nicotine salt e-liquids in Noida, Greater Noida, and Delhi NCR. We provide lightning-fast 30-45 minute doorstep delivery with genuine factory scratch-code verification.
          </p>
        </div>

        {/* 3 Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 mb-7 sm:mb-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-gray-50/50 hover:bg-white rounded-2xl border border-gray-200/80 hover:border-[#325f98]/40 hover:shadow-md transition-all duration-200 p-4 sm:p-5 flex flex-col justify-start"
            >
              <h3 className={`text-sm sm:text-base font-bold ${card.titleColor} mb-1.5`}>
                {card.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed font-normal">
                {card.text}
              </p>
            </div>
          ))}
        </div>

        {/* Trending Searches */}
        <div className="pt-6 border-t border-gray-100">
          <span className="block text-[11px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
            TRENDING SEARCHES IN NOIDA, GREATER NOIDA &amp; DELHI NCR:
          </span>

          <div className="flex flex-wrap gap-2">
            {trendingSearches.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex items-center text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 hover:text-[#325f98] hover:border-[#325f98]/50 px-3 py-1.5 rounded-xl border border-gray-200 transition-colors shadow-2xs cursor-pointer"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
