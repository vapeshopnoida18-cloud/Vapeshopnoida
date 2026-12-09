import HeroSlider from "@/components/HeroSlider";
import QuickFeatures from "@/components/QuickFeatures";
import SeoIntro from "@/components/SeoIntro";
import FeaturedProducts from "@/components/FeaturedProducts";
import HomeSeoArticle from "@/components/HomeSeoArticle";
import KnowledgeHub from "@/components/KnowledgeHub";
import HomeReviews from "@/components/HomeReviews";
import VideoShowcase from "@/components/VideoShowcase";
import ServiceAreas from "@/components/ServiceAreas";
import SeoLegalInfo from "@/components/SeoLegalInfo";
import HomeFaq from "@/components/HomeFaq";

import { products } from "@/data/products";
import { homeFaqs } from "@/data/homeFaqs";
import { SITE_URL } from "@/data/siteConfig";

export const metadata = {
  title: "Vape Shop Noida | Original Vapes – 30-Min Free Delivery",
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
    "buy vape online noida",
    "vape shop near me noida",
    "vape shop noida sector 18",
    "vape shop noida sector 62",
    "vape shop noida sector 76",
    "vape shop noida sector 137",
    "vape shop greater noida",
    "vape delivery ghaziabad",
    "vape delivery delhi ncr",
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
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Vape Shop Noida | Original Vapes – 30-Min Free Delivery",
    description:
      "Buy 100% original disposable vapes, Elf Bar, IGET, Geek Bar, IQOS & pod kits in Noida. Free 30-45 min express doorstep delivery across Noida & NCR.",
    url: SITE_URL,
    siteName: "Vape Shop Noida",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/herobanner/banner3.webp`,
        width: 1600,
        height: 658,
        alt: "Vape Shop Noida - Express 30-45 Mins Free Doorstep Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vape Shop Noida | Original Vapes – 30-Min Free Delivery",
    description:
      "Buy 100% original disposable vapes, Elf Bar, IGET, IQOS & pod kits in Noida with 30-45 min free express doorstep delivery across Sector 18, 62, 76 & Noida.",
    images: [`${SITE_URL}/herobanner/banner3.webp`],
  },
};

export default function Home() {
  const featuredItemListJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Vape Shop Noida | Original Vapes – 30-Min Free Delivery",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#store` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/herobanner/banner3.webp`,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "ItemList",
        name: "Featured Vape Devices, Disposables & IQOS Kits in Noida",
        itemListElement: products.slice(0, 20).map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `${SITE_URL}/products/${p.slug}`,
          name: p.name,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: homeFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(featuredItemListJsonLd) }}
      />

      {/* 1. Hero Banner Slider */}
      <HeroSlider />

      {/* 2. Quick Action Features (100% Genuine, Doorstep UPI, WhatsApp Order, Top Trending) */}
      <QuickFeatures />

      {/* 3. High-Ranking SEO Pillar Intro with Primary H1 Above Product Grid */}
      <SeoIntro />

      {/* 4. Featured Vape Devices & Disposables Product Cards */}
      <FeaturedProducts />

      {/* 5. Editorial SEO Content Block (Competitor-Outranking Structure) */}
      <HomeSeoArticle />

      {/* 6. Vaping Guides, Authenticity & Noida Insights Hub */}
      <KnowledgeHub />

      {/* 6. Verified Customer Reviews & Ratings for Noida */}
      <HomeReviews />

      {/* 6. Authentic Verification & Scratch QR Video Showcase */}
      <VideoShowcase />

      {/* 7. Key Service Areas Across Noida, Greater Noida & Delhi NCR */}
      <ServiceAreas />

      {/* 8. E-Cigarette Laws, Safety & Local Information */}
      <SeoLegalInfo />

      {/* 9. Frequently Asked Questions (FAQ) with Schema.org */}
      <HomeFaq />
    </>
  );
}
