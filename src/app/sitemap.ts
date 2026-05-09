import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.lbmcbseschool.com";

  const routes: {
    url: string;
    priority: number;
    changeFrequency: "monthly" | "yearly" | "weekly";
  }[] = [
    { url: "/",                  priority: 1.0,  changeFrequency: "monthly" },
    { url: "/about",             priority: 0.9,  changeFrequency: "monthly" },
    { url: "/academics",         priority: 0.9,  changeFrequency: "monthly" },
    { url: "/islamic-education", priority: 0.9,  changeFrequency: "monthly" },
    { url: "/admissions",        priority: 0.95, changeFrequency: "monthly" },
    { url: "/student-life",      priority: 0.7,  changeFrequency: "monthly" },
    { url: "/faculty",           priority: 0.7,  changeFrequency: "yearly"  },
    { url: "/facilities",        priority: 0.7,  changeFrequency: "yearly"  },
    { url: "/media",             priority: 0.6,  changeFrequency: "weekly"  },
    { url: "/fees",              priority: 0.8,  changeFrequency: "yearly"  },
    { url: "/contact",           priority: 0.8,  changeFrequency: "yearly"  },
    { url: "/policies",          priority: 0.6,  changeFrequency: "yearly"  },
  ];

  return routes.map(({ url, priority, changeFrequency }) => ({
    url: `${base}${url}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}