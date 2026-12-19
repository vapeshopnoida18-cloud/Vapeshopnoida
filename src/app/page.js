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

import { products } from "@/data/products";
import { homeFaqs } from "@/data/homeFaqs";
import { SITE_URL } from "@/data/siteConfig";

export const metadata = {
  title: "Vape Shop Noida | 100% Original Vapes – 30-Min Delivery",
  description:
  description:
    "#1 Vape Shop in Noida for 100% genuine disposable vapes (Elf Bar, Geek Bar, Lost Mary), IQOS TEREA & pods. 30-45 min free delivery & Instant UPI.",
  keywords: [
    "vape shop noida",
    "vape shop in noida",
    "vape store noida",
    "vape delivery noida",
    "buy vape online noida",
    "disposable vape noida",
    "vape shop sector 18 noida",
    "vape shop sector 62 noida",
    "vape shop sector 76 noida",
    "vape shop greater noida",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Vape Shop Noida | 100% Original Vapes – 30-Min Delivery",
    description:
      "Vape Shop Noida (Sector 76) – Buy 100% original disposable vapes, Elf Bar, Geek Bar, Lost Mary, IGET, IQOS & pod kits with 30-min free delivery across Noida.",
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
    title: "Vape Shop Noida | 100% Original Vapes – 30-Min Delivery",
    description:
      "Vape Shop Noida – Buy 100% original disposable vapes, Elf Bar, IGET, IQOS & pod kits with 30-min free doorstep delivery across Noida & NCR.",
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
        name: "Vape Shop Noida | 100% Original Vapes – 30-Min Delivery",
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
        name: "Featured Vape Devices, Disposables, IQOS TEREA & Pods in Noida",
        numberOfItems: products.length,
        itemListElement: products.map((p, idx) => ({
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
