import { Suspense } from "react";
import ProductsCatalogClient from "@/components/ProductsCatalogClient";
import { products } from "@/data/products";

export const metadata = {
  title: "Buy Disposable Vapes & IQOS TEREA in Noida | Vape Shop Noida",
  description:
    "Shop 100% genuine disposable vapes (up to 80K puffs), IQOS TEREA, pod kits & nic salts in Noida. Free 30-45 min express delivery & Instant UPI.",
  keywords: [
    "vape shop in noida",
    "vape shop noida",
    "smoke shop near me",
    "vape stores near me",
    "buy vape online noida",
    "free vape delivery noida",
    "disposable vapes noida",
    "geek bar noida",
    "ebcreate bc5000 noida",
    "yuoto vape noida",
    "geekvape coils noida",
    "iqos terea noida",
    "elf bar trio 40000 noida",
    "vape delivery noida sector 18",
    "vape delivery noida sector 62",
    "vape delivery noida sector 76",
  ],
  alternates: {
    canonical: "https://vapeshopinnoida.com/products",
  },
  openGraph: {
    title: "All Vape Devices, IQOS TEREA & Disposables | Vape Shop in Noida",
    description:
      "Browse disposable vapes, IQOS TEREA sticks, refillable pod kits & nic salts at Vape Shop in Noida. 100% authentic with free 30-45 mins express delivery across Noida & NCR.",
    url: "https://vapeshopinnoida.com/products",
    siteName: "Vape Shop in Noida",
    images: [
      {
        url: "/herobanner/banner3.webp",
        width: 1600,
        height: 658,
        alt: "Vape Shop Noida - Disposable Vapes, IQOS TEREA & Pod Systems",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "All Vape Devices, IQOS TEREA & Disposables | Vape Shop in Noida",
    description:
      "Buy 100% genuine disposable vapes, IQOS TEREA & pod kits with free 30-45 mins express delivery in Noida.",
    images: ["/herobanner/banner3.webp"],
  },
};

export default function ProductsPage() {
  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Vape Products Catalog - Vape Shop Noida",
    url: "https://vapeshopinnoida.com/products",
    description:
      "Official collection of disposable vapes, IQOS TEREA sticks, pod systems, and e-liquids delivered in Noida with free 30-45 mins express shipping.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://vapeshopinnoida.com/products/${product.slug}`,
        name: product.name,
      })),
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd) }}
      />
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <ProductsCatalogClient />
      </Suspense>
    </main>
  );
}
