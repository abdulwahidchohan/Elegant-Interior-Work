export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  blurDataURL: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  tags: string[];
  year: number;
  location: string;
  dominantColors?: string[];
  panoramaImageUrl?: string;
}

const realImage = (filename: string) => `/images/real/${encodeURIComponent(filename)}`;
const defaultBlurDataURL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "open-plan-workspace",
    title: "Open-Plan Workspace",
    category: "Commercial",
    description:
      "A collaborative studio layout with acoustic ceiling panels, geometric partitions, and warm wood flooring for focused teamwork.",
    imageUrl: realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (1).jpeg"),
    blurDataURL: defaultBlurDataURL,
    tags: ["workplace", "open-plan", "acoustic"],
    year: 2024,
    location: "Private Client",
    dominantColors: ["#E6E2DA", "#2A2A2A", "#A8753D"],
  },
  {
    id: "illuminated-facade",
    title: "Illuminated Facade",
    category: "Residential",
    description:
      "Layered facade lighting and classical detailing give this multi-story residence a landmark presence after dusk.",
    imageUrl: realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (2).jpeg"),
    blurDataURL: defaultBlurDataURL,
    tags: ["facade", "lighting", "exterior"],
    year: 2024,
    location: "Private Client",
    dominantColors: ["#D5B689", "#F1C15A", "#3A2C1B"],
  },
  {
    id: "balcony-residence",
    title: "Balcony Residence",
    category: "Residential",
    description:
      "A daylit facade with wrought-iron balconies, carved trims, and a refined street presence.",
    imageUrl: realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (3).jpeg"),
    blurDataURL: defaultBlurDataURL,
    tags: ["balcony", "stonework", "exterior"],
    year: 2023,
    location: "Private Client",
    dominantColors: ["#D5B98E", "#7E7A72", "#2B2B2B"],
  },
  {
    id: "geometric-marble-bath",
    title: "Geometric Marble Bath",
    category: "Residential",
    description:
      "A crisp marble bath with a geometric feature wall, recessed ceiling lighting, and spa-grade fixtures.",
    imageUrl: realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (4).jpeg"),
    blurDataURL: defaultBlurDataURL,
    tags: ["bathroom", "marble", "pattern"],
    year: 2023,
    location: "Private Client",
    dominantColors: ["#F4F2EE", "#A4A1A0", "#3A3A3A"],
  },
  {
    id: "monochrome-spa-bath",
    title: "Monochrome Spa Bath",
    category: "Residential",
    description:
      "High-contrast stone, a floating vanity, and a rain shower create a tailored spa retreat.",
    imageUrl: realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (5).jpeg"),
    blurDataURL: defaultBlurDataURL,
    tags: ["bathroom", "spa", "monochrome"],
    year: 2023,
    location: "Private Client",
    dominantColors: ["#F5F5F5", "#1F1F1F", "#8A8A8A"],
  },
  {
    id: "marble-stair-landing",
    title: "Marble Stair Landing",
    category: "Residential",
    description:
      "A glass balustrade frames a bookmatched marble feature wall with linear ceiling lighting.",
    imageUrl: realImage("WhatsApp Image 2026-05-09 at 3.04.12 PM (6).jpeg"),
    blurDataURL: defaultBlurDataURL,
    tags: ["staircase", "marble", "lighting"],
    year: 2024,
    location: "Private Client",
    dominantColors: ["#F2F2F0", "#C7BFB4", "#6B4C3B"],
  },
];
