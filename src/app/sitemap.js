import { products } from "@/data/products";
import { locations } from "@/data/locations";
import { SITE_URL } from "@/data/siteConfig";

export default function sitemap() {
  const baseUrl = SITE_URL;
  const now = new Date();

  // 1. Core Primary Static Pages
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/vape-delivery`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  // 2. Location-Wise Delivery Landing Pages (All Noida Sectors & NCR Hubs)
  const locationRoutes = locations.map((loc) => ({
    url: `${baseUrl}/vape-delivery/${loc.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: loc.slug.includes("noida") ? 0.92 : 0.88,
  }));

  // 3. All Product Detail Pages (with Image Sitemap support)
  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
    images: [`${baseUrl}${encodeURI(product.image)}`],
  }));

  return [...staticRoutes, ...locationRoutes, ...productRoutes];
}
