export const SITE_NAME = "Fasal Dost";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export interface RouteDef { path: string; key: string; label: string; description: string; inNav?: boolean }

export const ROUTES: RouteDef[] = [
  { path: "", key: "home", label: "Home", description: "Fasal Dost helps you identify plants and plant diseases from a photo, with clear guidance and honest limits." },
  { path: "/about", key: "about", label: "About", description: "Who Fasal Dost is, why it exists and how it is built.", inNav: true },
  { path: "/mission", key: "mission", label: "Mission", description: "The mission behind Fasal Dost: practical plant knowledge for growers, in their language.", inNav: true },
  { path: "/product", key: "product", label: "Product", description: "An overview of what Fasal Dost does today: plant identification and plant disease identification.", inNav: true },
  { path: "/how-it-works", key: "how-it-works", label: "How it works", description: "How Fasal Dost turns a plant photo into an identification and guidance.", inNav: true },
  { path: "/plant-identification", key: "plant-identification", label: "Plant identification", description: "Identify a plant from a photo with Fasal Dost." },
  { path: "/plant-disease-identification", key: "plant-disease-identification", label: "Plant disease identification", description: "Identify possible plant diseases from a photo, with honest guidance on limits." },
  { path: "/supported-crops", key: "supported-crops", label: "Supported crops", description: "The crops Fasal Dost supports." },
  { path: "/supported-languages", key: "supported-languages", label: "Languages", description: "The languages Fasal Dost supports, including right-to-left languages.", inNav: true },
  { path: "/resources", key: "resources", label: "Resources", description: "Practical guides and notes from the Fasal Dost team.", inNav: true },
  { path: "/faq", key: "faq", label: "FAQ", description: "Answers to common questions about Fasal Dost.", inNav: true },
  { path: "/contact", key: "contact", label: "Contact", description: "Contact the Fasal Dost team." },
  { path: "/privacy", key: "privacy", label: "Privacy Policy", description: "How this website handles your information." },
  { path: "/terms", key: "terms", label: "Terms of Service", description: "Terms for using this website." },
];

export const SOCIAL_IMAGE = "/images/og-default.png";
