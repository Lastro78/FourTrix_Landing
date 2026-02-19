/**
 * Centralized image URLs for the landing page.
 * Replace with your own assets (e.g. in /public) when ready.
 * Unsplash URLs use ?w= and ?q= for size/quality; Next.js Image will optimize.
 */
const UNSPLASH = "https://images.unsplash.com";

export const landingImages = {
  hero: {
    /** Subtle background/foreground - dark workspace or abstract tech */
    src: `${UNSPLASH}/photo-1558494949-ef010cbdcc31?w=1200&q=80`,
    alt: "Digital studio workspace",
  },
  services: {
    digitalResonance: {
      src: `${UNSPLASH}/photo-1611162616475-46b635cb6868?w=800&q=80`,
      alt: "Social strategy and analytics",
    },
    productEngineering: {
      src: `${UNSPLASH}/photo-1512941937669-90a1b58e7e9c?w=600&q=80`,
      alt: "Product and app development",
    },
    saasArchitecture: {
      src: `${UNSPLASH}/photo-1551288049-bebda4e38f71?w=600&q=80`,
      alt: "SaaS and cloud infrastructure",
    },
    digitalFlagships: {
      src: `${UNSPLASH}/photo-1467232004584-a241de8bcf5d?w=800&q=80`,
      alt: "Web and landing page design",
    },
  },
  process: {
    /** Ambient visual for Strategy → Build → Scale */
    src: `${UNSPLASH}/photo-1552664730-d307ca884978?w=1000&q=80`,
    alt: "Collaboration and process",
  },
  contact: {
    /** Soft background for contact section */
    src: `${UNSPLASH}/photo-1522071820081-009f0129c71c?w=1400&q=70`,
    alt: "Team and partnership",
  },
} as const;
