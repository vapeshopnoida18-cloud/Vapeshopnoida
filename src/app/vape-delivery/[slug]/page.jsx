import { notFound } from "next/navigation";
import { locations, getLocationBySlug } from "@/data/locations";
import { SITE_URL } from "@/data/siteConfig";
import LocationDetailClient from "@/components/LocationDetailClient";

export function generateStaticParams() {
  return locations.map((loc) => ({
    slug: loc.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    return {
      title: "Location Not Found | Vape Shop Noida",
      description: "Fast express vape delivery across Noida & NCR.",
    };
  }

  const pageUrl = `${SITE_URL}/vape-delivery/${location.slug}`;

  return {
    title: location.title,
    description: location.metaDescription,
    keywords: location.keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: location.title,
      description: location.metaDescription,
      url: pageUrl,
      siteName: "Vape Shop Noida",
      images: [
        {
          url: `${SITE_URL}/herobanner/banner3.webp`,
          width: 1600,
          height: 658,
          alt: location.h1,
        },
      ],
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: location.title,
      description: location.metaDescription,
      images: [`${SITE_URL}/herobanner/banner3.webp`],
    },
  };
}

export default async function LocationPage({ params }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/vape-delivery/${location.slug}`;

  // Structured Data: WebPage + Express Delivery Service linked to canonical Store NAP (avoids duplicate LocalBusiness nodes across 35 sector pages)
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: location.title,
        description: location.metaDescription,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#store`,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "Service",
        name: `Express Vape Delivery in ${location.name}`,
        serviceType: "Express Doorstep Vape Delivery",
        provider: {
          "@id": `${SITE_URL}/#store`,
        },
        areaServed: {
          "@type": "Place",
          name: location.name,
        },
        description: location.metaDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
          description: `Free ${location.deliveryTime} express delivery in ${location.name}`,
        },
      },
    ],
  };

  // Structured Data: FAQPage
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: location.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  // Structured Data: BreadcrumbList
  const breadcrumbSchema = {
    "@context": "https://schema.org",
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
        name: "Delivery Areas",
        item: `${SITE_URL}/vape-delivery`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.name,
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LocationDetailClient location={location} />
    </>
  );
}

