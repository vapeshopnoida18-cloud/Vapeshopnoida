import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import FloatingContactButtons from "@/components/FloatingContactButtons";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { SITE_URL, STORE_NAP, getStoreSchema } from "@/data/siteConfig";

export const metadata = {
  title: {
    default: "Vape Shop Noida | Original Vapes – 30-Min Free Delivery",
    template: "%s",
  },
  description:
    "Buy 100% original disposable vapes, Elf Bar, IGET, Geek Bar, IQOS & pod kits in Noida. Free 30-45 min express doorstep delivery across all sectors with UPI.",
  keywords: [
    "vape shop noida",
    "vape shop in noida",
    "vape stores near me",
    "smoke shop near me",
    "vape near me",
    "free vape delivery noida",
    "vape delivery noida",
    "vape shop near me noida",
    "vape store noida",
    "vape shop noida sector 18",
    "vape shop noida sector 62",
    "vape shop noida sector 76",
    "vape shop noida sector 137",
    "vape shop greater noida",
    "vape delivery ghaziabad",
    "vape shop delhi",
    "vape shop gurugram",
    "disposable vape noida",
    "geek bar noida",
    "elf bar noida",
    "elfbar ice king noida",
    "lost mary noida",
    "iget vape noida",
    "iget move b50000 noida",
    "iqos iluma noida",
    "vgod nic salt noida",
  ],
  metadataBase: new URL("https://vapeshopinnoida.com"),
  // No global canonical in layout — each page sets its own specific canonical
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Vape Shop Noida | Original Vapes – 30-Min Free Delivery",
    description:
      "Buy 100% original disposable vapes, Elf Bar, IGET, Geek Bar, IQOS & pod kits in Noida. Free 30-45 min express doorstep delivery across Noida & NCR.",
    url: "https://vapeshopinnoida.com",
    siteName: "Vape Shop Noida",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/herobanner/banner3.webp",
        width: 1600,
        height: 658,
        alt: "Vape Shop Noida - 30-45 Min Free Express Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vape Shop Noida | Original Vapes – 30-Min Free Delivery",
    description:
      "Buy 100% original disposable vapes, Elf Bar, IGET, IQOS & pod kits in Noida with 30-45 mins free express delivery.",
    images: ["/herobanner/banner3.webp"],
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Sector 76, Noida, Uttar Pradesh, India",
    "geo.position": `${STORE_NAP.latitude};${STORE_NAP.longitude}`,
    ICBM: `${STORE_NAP.latitude}, ${STORE_NAP.longitude}`,
  },
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    getStoreSchema(),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Vape Shop Noida",
      alternateName: ["Vape Shop in Noida", "Vape Store Noida"],
      description:
        "Buy 100% genuine disposable vapes, pods and e-liquids in Noida with 30-45 mins free express delivery across Noida, Greater Noida, Ghaziabad, Delhi & Gurugram.",
      publisher: {
        "@id": `${SITE_URL}/#store`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/products?search={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-gray-900 font-sans selection:bg-[#325f98] selection:text-white">
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <CartDrawer />
            <FloatingContactButtons />
            <main className="flex-1">{children}</main>
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
