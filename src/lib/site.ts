export const SITE_NAME = "Fasal Dost";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export interface RouteDef {
  path: string;
  key: string;
  label: string;
  title?: string;
  description: string;
  /** Legal placeholders must not be indexed until reviewed text replaces them. */
  indexable: boolean;
}

export const ROUTES: RouteDef[] = [
  { path: "", key: "home", label: "Home", title: "Understand your plants", description: "Fasal Dost is an image-based plant identification and plant-health product. Start with a photograph and explore what your plant may be showing.", indexable: true },
  { path: "/about", key: "about", label: "About", title: "About Fasal Dost", description: "What Fasal Dost is, who it is for and the focus of the product today.", indexable: true },
  { path: "/mission", key: "mission", label: "Our mission", description: "Making useful plant-health understanding easier to reach, with a clear distinction between today's product and long-term vision.", indexable: true },
  { path: "/product", key: "product", label: "Product", title: "Product overview", description: "One focused experience: plant identification and plant-disease identification from a photograph.", indexable: true },
  { path: "/how-it-works", key: "how-it-works", label: "How it works", description: "A straightforward journey from photograph to result, with honest notes on uncertainty.", indexable: true },
  { path: "/plant-identification", key: "plant-identification", label: "Plant identification", description: "How image-based identification can suggest what plant or crop may be shown, and where its limits are.", indexable: true },
  { path: "/plant-disease-identification", key: "plant-disease-identification", label: "Plant disease identification", description: "Understand possible signs of plant-health problems from an image, and why an AI result is not a confirmed diagnosis.", indexable: true },
  { path: "/supported-crops", key: "supported-crops", label: "Supported crops", description: "The crops in Fasal Dost's initial crop picker, with a clear note on coverage.", indexable: true },
  { path: "/languages", key: "languages", label: "Languages", title: "Supported languages", description: "The twelve target languages for Fasal Dost, including right-to-left support for Arabic and Urdu.", indexable: true },
  { path: "/resources", key: "resources", label: "Resources", description: "Practical information about plant photographs, observations and reading AI-generated assessments.", indexable: true },
  { path: "/faq", key: "faq", label: "FAQ", title: "Frequently asked questions", description: "Clear answers about scope, image analysis, coverage, privacy and languages.", indexable: true },
  { path: "/contact", key: "contact", label: "Contact", description: "Send the Fasal Dost team a product question, feedback or general enquiry.", indexable: true },
  { path: "/privacy-policy", key: "privacy-policy", label: "Privacy Policy", description: "Privacy policy page (legal placeholder pending review).", indexable: false },
  { path: "/terms", key: "terms", label: "Terms of Service", description: "Terms of service page (legal placeholder pending review).", indexable: false },
];
