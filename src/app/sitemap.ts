import type { MetadataRoute } from "next";
import {
  ALL_EXAMS,
  CATEGORIES,
  COUNTRIES,
  getAllTopicDrills,
} from "@/lib/exam-factory";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://apruebaya.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/preguntas-trampa`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((c) => ({
    url: `${baseUrl}/categoria/${c.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const countryRoutes: MetadataRoute.Sitemap = COUNTRIES.map((c) => ({
    url: `${baseUrl}/pais/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const examRoutes: MetadataRoute.Sitemap = ALL_EXAMS.map((exam) => ({
    url: `${baseUrl}/simulacros/${exam.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.95,
  }));

  const trickRoutes: MetadataRoute.Sitemap = ALL_EXAMS.map((exam) => ({
    url: `${baseUrl}/simulacros/${exam.slug}/preguntas-trampa`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const topicRoutes: MetadataRoute.Sitemap = getAllTopicDrills().map((drill) => ({
    url: `${baseUrl}/simulacros/${drill.examSlug}/tema/${drill.topicSlug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...countryRoutes,
    ...examRoutes,
    ...trickRoutes,
    ...topicRoutes,
  ];
}
