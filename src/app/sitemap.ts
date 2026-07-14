import { MetadataRoute } from "next";
import { getArticles, CATEGORIES } from "@/lib/articles";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://bharatmachinist.com";
  const currentDate = new Date().toISOString();

  // Core Static Pages
  const staticPages = ["", "/about", "/contact"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: "daily" as const,
    priority: 1.0,
  }));

  // Category Pages
  const categoryPages = CATEGORIES.map((cat) => ({
    url: `${baseUrl}/${cat.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Individual Articles Pages
  const articlesPages = getArticles().map((article) => {
    // Map YYYY-MM-DD to ISO date string format
    let lastMod = currentDate;
    try {
      lastMod = new Date(article.date).toISOString();
    } catch (e) {
      console.error(e);
    }
    
    return {
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: lastMod,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  return [...staticPages, ...categoryPages, ...articlesPages];
}
