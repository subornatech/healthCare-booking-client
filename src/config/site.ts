import { env } from "@/config/env";

export const siteConfig = {
  name: "CareSync",
  tagline: "Your Health. Our Priority.",
  description:
    "A secure healthcare specialist booking and telehealth platform for patients, operators, and administrators.",
  url: env.appUrl,
  ogImage: `${env.appUrl}/opengraph-image.png`,
  links: {
    support: "mailto:support@caresync.example",
    privacy: "/privacy",
    terms: "/terms",
  },
} as const;

export type SiteConfig = typeof siteConfig;
